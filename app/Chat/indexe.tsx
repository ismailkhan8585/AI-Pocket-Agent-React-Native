import {
  FlatList,
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Pressable,
  ToastAndroid,
  Image,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { Send, Plus, Camera, Copy, X } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "@/shared/colors";
import { AICHATMODEL } from "@/shared/GlobalApi";
import * as Clipboard from 'expo-clipboard';
import * as ImagePicker from 'expo-image-picker';
import { doc, setDoc } from "firebase/firestore";
import { firestoredb } from "@/config/Firbaseconfig";
import { useUser } from "@clerk/clerk-expo";

const Index = () => {
  const navigation = useNavigation();
  const { agentName, agentPrompt,initialText,chatId,emoji,messagesList } = useLocalSearchParams();
  const [Message, setMessage] = useState<MessageType[]>([]);
  const [input, setInput] = useState<string>();
  const flatListRef = useRef<FlatList<any>>(null); // ✅ added
  const [file, setfile] = useState<string|null>()
  const [docId, setdocId] = useState<string|null>()
  const {user} = useUser()

  type MessageType = {
    role: string;
    content: string;
  };

useEffect(() => {
  navigation.setOptions({
    headerShown: true,
    headerTitle: agentName,
    headerRight: () => <Plus />,
  });

  if (!chatId) {
    const id = Date.now().toString();
    setdocId(id);
  } else {
    setdocId(chatId.toString());
  }

  if (messagesList) {
    const parsedMessages = JSON.parse(messagesList as string);
    setMessage(parsedMessages); 
  }
}, []);


  useEffect(() => {
    //@ts-ignore
    setInput(initialText)
    if (agentPrompt) {
      setMessage((prev) => [
        ...prev,
        { role: "system", content: agentPrompt.toString() },
      ]);
    }
  }, [agentPrompt]);

 const onSendMessage = async () => {
  if (!input?.trim()) return;

  const newMessage = { role: "user", content: input };
  const updatedMessages = [...Message, newMessage];
  setMessage(updatedMessages);
  setInput("");

  // Add loading indicator message
  const loadingMsg = { role: "assistant", content: "__loading" };
  setMessage((prev) => [...prev, loadingMsg]);

  try {
    const result = await AICHATMODEL(updatedMessages);
    console.log(result);

    if (result?.aiResponse) {
      const aiMessage = { role: "assistant", content: result.aiResponse };

      // Replace the loading message with the AI response
      setMessage((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = aiMessage;
        return updated;
      });
    }
  } catch (error) {
    console.error("❌ Chat error:", error);
    // Replace loading with error message
    setMessage((prev) => {
      const updated = [...prev];
      updated[updated.length - 1] = {
        role: "assistant",
        content: "Something went wrong. Please try again.",
      };
      return updated;
    });
  }
};

const CopyToCLipboard = async (message: string) => {
  try {
    await Clipboard.setStringAsync(message);
    ToastAndroid.show('Copied to Clipboard', ToastAndroid.SHORT);
  } catch (error) {
    console.error("Clipboard error:", error);
  }
};

// for Image
 const pickImage = async()=>{
  const result = await  ImagePicker.launchImageLibraryAsync({
     mediaTypes: ['images'],
     allowsEditing:false,
     quality:0.5,

  })
  if (!result.canceled) {
    setfile(result.assets[0].uri)
  }
 }

 useEffect(()=>{
  const SaveMessages = async ()=>{

  if (Message.length>0&&docId) {
    await setDoc(doc(firestoredb,'chats',docId),{
      userEmail:user?.primaryEmailAddress?.emailAddress,
      messages:Message,
      docId:docId,
      agentName:agentName,
       agentPrompt:null,
       emoji:null,
       lastModified:Date.now()
    },{merge:true})
  }
  }
  SaveMessages()

 },[Message])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 70}
      >
        <FlatList
          ref={flatListRef}
          data={Message}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
          contentContainerStyle={{ padding: 10, paddingBottom: 60 }}
          //@ts-ignore
          renderItem={({ item }) =>
            item.role !== "system" && (
              <View
                style={[
                  styles.messageContiner,
                  item.role === "user"
                    ? styles.userMessage
                    : styles.assistantMessage,
                ]}
              >
                {item.content === "__loading" ? (
                  <ActivityIndicator size={"small"} color={colors.black} />
                ) : (
                  <Text
                    style={[
                      styles.messageText,
                      item.role === "user"
                        ? styles.userText
                        : styles.assistantText,
                    ]}
                  >
                    {item.content}
                    {item.role == "assistant"&&
                    <Pressable onPress={()=>CopyToCLipboard(item.content)} >
                    <Copy color={colors.gray}/>
                    </Pressable>
                    }
                  </Text>
                )}
              </View>
            )
          }
        />
        <View>
          {
            file&&(
              <View style={{marginBottom:6,display:'flex',flexDirection:'row',paddingLeft:10}}>
                <Image source={{uri:file}} style={{width:100,height:100,borderRadius:6}}/>
                <TouchableOpacity onPress={()=>setfile(null)}>
                  <X/>
                </TouchableOpacity>
              </View>
            )
          }
        {/* input box */}
        <View style={styles.inputContainer}>
          <TouchableOpacity style={{ marginRight: 10 }} onPress={pickImage}>
            <Camera size={27} />
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor="#888"
            onChangeText={(v) => setInput(v)}
            value={input}
          />

          <TouchableOpacity
            style={{
              backgroundColor: colors.primary,
              padding: 10,
              borderRadius: 99,
            }}
            onPress={onSendMessage}
          >
            <Send color={colors.white} size={16} />
          </TouchableOpacity>
        </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({
  messageContiner: {
    maxWidth: "75%",
    marginVertical: 4,
    padding: 10,
    borderRadius: 10,
  },
  userMessage: {
    backgroundColor: colors.primary,
    alignSelf: "flex-end",
    borderBottomRightRadius: 2,
  },
  assistantMessage: {
    backgroundColor: colors.LIGHT_GRAY,
    alignSelf: "flex-start",
    borderBottomLeftRadius: 2,
  },
  messageText: { fontSize: 16 },
  userText: { color: colors.white },
  assistantText: { color: colors.black },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: colors.white,
  },
  input: {
    flex: 1,
    padding: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: colors.white,
    marginRight: 8,
    paddingHorizontal: 15,
  },
});
