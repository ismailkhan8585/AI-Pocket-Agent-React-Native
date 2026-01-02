import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation, useRouter } from "expo-router";
import colors from "@/shared/colors";
import EmojiPicker from "rn-emoji-keyboard";
import { doc, setDoc } from "firebase/firestore";
import { firestoredb } from "@/config/Firbaseconfig";
import { useUser } from "@clerk/clerk-expo";

const index = () => {
  const navigation = useNavigation();
  const [emoji, setemoji] = useState("😎");
  const [agentname, setagentname] = useState<string>()
  const [Instruction, setInstruction] = useState<string>()
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const{user}= useUser()
  const router = useRouter()
  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTitle: "Create Agent",
    });
  }, []);


const CreateAgentName=async()=>{
  if (!agentname||!Instruction||!emoji) {
    Alert.alert('Please Enter All details')
    return;
  }
const agentId = Date.now().toString()
  await setDoc(doc(firestoredb,"agents",agentId),{
    emoji: emoji,
    agentName : agentname,
    agentId: agentId,
    prompt:Instruction,
    UserEmail:user?.primaryEmailAddress?.emailAddress
  })
  Alert.alert("Confirmation",'Agent Created successfully',[
    {
      text:'ok',
      onPress:()=>console.log("ok"),
      style:'cancel'
      
    },
    {
      text:'Try Now',
      onPress:()=>router.push({
        pathname:'/Chat/indexe',
        params:{
           agentName:agentname,
        initialText:'',
        agentPrompt:Instruction,
        agentId:agentId,
        emoji:emoji
        }
      })
    }
  ])
setagentname(""),
  setInstruction("")

}

  return (
    <View style={{ padding: 20 }}>
      <View
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={{
            padding: 15,
            borderWidth: 1,
            borderRadius: 15,
            borderColor: colors.LIGHT_GRAY,
            backgroundColor: colors.white,
          }}
          onPress={() => setIsOpen(true)}
        >
          <Text style={{ fontSize: 30 }}>{emoji}</Text>
        </TouchableOpacity>
        <EmojiPicker
          onEmojiSelected={(e) => setemoji(e.emoji)}
          open={isOpen}
          onClose={() => setIsOpen(false)}
        />
      </View>
      <View>
        <Text>Agent/AssistantName</Text>
        <TextInput placeholder="Agent Name"
        value={agentname}
        onChangeText={(v)=>setagentname(v)}
        style={styles.input}/>
      </View>
      <View style={{paddingTop:15}}>
        <Text>Instruction</Text>
        <TextInput placeholder="you are software Engineer" 
         value={Instruction}
         onChangeText={(v)=>setInstruction(v)}
        style={[styles.input,{height:200,textAlignVertical:'top'}]} multiline={true} />
      </View>
      <TouchableOpacity style={{
        padding:15,
        backgroundColor:colors.primary,
        marginTop:20,
        borderRadius:15
        
      }} onPress={CreateAgentName}>
        <Text style={{
          color:colors.white,
          textAlign:'center',
          fontSize:18
        }}>
          Create Agent
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  input:{
backgroundColor:colors.white,
borderRadius:10,
padding:15,
fontSize:18,
marginTop:5,
paddingTop:15,
paddingBottom:15
  }
});
