import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { firestoredb } from "@/config/Firbaseconfig";
import { useUser } from "@clerk/clerk-expo";
import { MessageCircle } from "lucide-react-native";
import colors from "@/shared/colors";
import { useRouter } from "expo-router";

type History = {
  agentName: string;
  docId: string;
  emoji: string;
  lastModified: string;
  messages: any[];
};

const History = () => {
  const [historyList, sethistoryList] = useState<History[]>();
  const { user } = useUser();
  const router = useRouter()

  const onCLickHandle=(item:History)=>{
    router.push({
      pathname:'/Chat/indexe',
      params:{
         initialText:'',
        chatId:item.docId,
        emoji:item.emoji,
          agentName: item.agentName ?? 'Chat',
        messagesList:JSON.stringify( item.messages)
      }
    })
  }

  useEffect(() => {
    user && GetCharHistory();
  }, [user]);
 const GetCharHistory = async () => {
  const q = query(
    collection(firestoredb, "chats"),
    where("userEmail", "==", user?.primaryEmailAddress?.emailAddress)
  );

  const querySnapshot = await getDocs(q);

  const chats: History[] = [];
  querySnapshot.forEach((doc) => {
    chats.push(doc.data() as History);
  });

  sethistoryList(chats); // ✅ set once
};


  return (
    <View style={{ padding: 20 }}>
      <FlatList
        data={historyList}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={{
              display: "flex",
              flexDirection: "row",
              padding: 10,
              backgroundColor: colors.white,
              marginBottom: 10,
              borderRadius: 10,
            }}
            onPress={()=>onCLickHandle(item)}
          >
            <View
              style={{
                padding: 15,
                marginRight: 10,
                backgroundColor: colors.LIGHT_GRAY,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 10,
              }}
            >
              {item.emoji ? (
                <Text style={{ fontSize: 20 }}>{item.emoji}</Text>
              ) : (
                <MessageCircle size={20} color="black" />
              )}
            </View>
            <View
              style={{
                width: "80%",
              }}
            >
              <Text style={{ fontSize: 20, fontWeight: "bold" }}>
                {item.agentName}
              </Text>
              <Text
                numberOfLines={2}
                style={{
                  color: colors.gray,
                }}
              >
                {item.messages[item.messages.length - 1]?.content}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default History;

const styles = StyleSheet.create({});
