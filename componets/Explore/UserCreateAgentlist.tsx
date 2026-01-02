import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import { collection, doc, getDocs, query, where } from "firebase/firestore";

type Agent = {
  agentId: string;
  agentName: string;
  prompt: string;
  emoji: string;
};
import { firestoredb } from "@/config/Firbaseconfig";
import { useUser } from "@clerk/clerk-expo";
import { ArrowRight } from "lucide-react-native";
import colors from "@/shared/colors";
import { useRouter } from "expo-router";

const UserCreateAgentlist = () => {
  const [agentList, setagentList] = useState<Agent[]>([]);
  const { user } = useUser();
  const router  = useRouter()

  useEffect(() => {
    user && GetUserAgents();
  }, [user]);

  const GetUserAgents = async () => {
    const q = query(
      collection(firestoredb, "agents"),
      where("UserEmail", "==", user?.primaryEmailAddress?.emailAddress)
      
    );
    setagentList([])

    const querySnapshot = await getDocs(q);

    querySnapshot.forEach((doc) => {
      // console.log(doc.data()),
      //  @ts-ignore

      setagentList((prev) => [
        ...prev,
        {
          ...doc.data(),
          agentId: doc.id,
        },
      ]);
    });
  };

  return (
    <View style={{ marginTop: 10, marginBottom: 10 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>My Agent</Text>
      <FlatList
        data={agentList}
        renderItem={({ item, index }) => (
         
          <TouchableOpacity style={{
            display:'flex',
            flexDirection:'row',
            padding:5,
            borderWidth:0.5,
            borderColor:colors.LIGHT_GRAY,
            alignItems:'center',
            justifyContent:'space-between',
            backgroundColor:colors.white,
            borderRadius:15,
            marginTop:10
          }} onPress={()=>router.push({
              pathname:'/Chat/indexe',
        params:{
           agentName:item.agentName,
        initialText:'',
        agentPrompt:item.prompt,
        agentId:item.agentId,
        emoji:item.emoji
        }
          })}>
            <View style={{
              display:'flex',
              flexDirection:'row',
              gap:10,
              alignItems:'center'
            }}>
            <Text style={{fontSize:25}}>{item.emoji}</Text>
            <Text style={{fontSize:20,fontWeight:'semibold'}}>{item.agentName}</Text>
            </View>
            <ArrowRight/>
          </TouchableOpacity>
          
        )}
      />
    </View>
  );
};

export default UserCreateAgentlist;

const styles = StyleSheet.create({});
