import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import colors from "@/shared/colors";
import { useRouter } from "expo-router";

const AgentBnner = () => {
  const router = useRouter()
  return (
  <View 
  style={{
    backgroundColor: colors.primary,
    borderRadius: 15,
    flexDirection: "row",
    marginTop: 15,
    padding: 10
  }}
>
  <Image
    source={require("../../assets/images/agentGroup.png")}
    style={{
      width: "43%",       // responsive
      height: 120,
      resizeMode: "contain",
    }}
  />

  <View style={{ flex: 1, paddingLeft: 10 }}>
    <Text
      style={{
        fontSize: 19,
        fontWeight: "bold",
        color: colors.white,
      }}
    >
      Create your own Agent
    </Text>

    <TouchableOpacity
      style={{
        backgroundColor: colors.white,
        padding: 7,
        borderRadius: 5,
        marginTop: 10,
      }}
      onPress={() => router.push("/create-agent")}
    >
      <Text
        style={{
          color: colors.primary,
          textAlign: "center",
        }}
      >
        Create own
      </Text>
    </TouchableOpacity>
  </View>
</View>

  );
};

export default AgentBnner;

const styles = StyleSheet.create({});
