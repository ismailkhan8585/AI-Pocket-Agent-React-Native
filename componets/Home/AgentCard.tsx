import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import colors from "@/shared/colors";
import { useRouter } from "expo-router";


type props = {
  agent: Agent;
};

type Agent = {
  id: number;
  name: string;
  desc: string;
  image: string;
  initialText: string;
  prompt: string;
  type: string;
  featured: string;

};

const AgentCard = ({ agent }: props) => {
  const router = useRouter()
  return (
    <TouchableOpacity style={{ backgroundColor: colors.white,borderRadius:15,minHeight:200,overflow:'hidden' }} onPress={()=>router.push({
      pathname:'/Chat/indexe',
      params:{
        agentName:agent.name,
        initialText:agent.initialText,
        agentPrompt:agent.prompt,
        agentId:agent.id,
        
        
      }
    })}>
      <View style={{
        padding:15
      }}>
        <Text style={{fontSize:20,fontWeight:'bold'}}>{agent.name}</Text>
        <Text style={{
          color:colors.gray,marginTop:2
        }}>{agent.desc}</Text>
      </View>
      <View style={{position:'absolute',right:0,bottom:0}}>
      {/* @ts-ignore */}
      <Image source={agent.image} style={{width:120,height:120,resizeMode:'contain'}}/>
      </View>
    </TouchableOpacity>
  );
};

export default AgentCard;

const styles = StyleSheet.create({});
