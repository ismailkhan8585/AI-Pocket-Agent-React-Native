import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import colors from "@/shared/colors";
import { Settings } from "lucide-react-native";
import AgentListcomponent from "@/componets/Home/AgentListcomponent";
import AgentBnner from "@/componets/Home/AgentBnner";

const Home = () => {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerTitle: () => (
        <Text style={{ fontWeight: "bold", fontSize: 18 }}>
          AI Pocket Agent
        </Text>
      ),
      headerTitleAlign: "center",
      headerLeft: () => (
        <TouchableOpacity
          style={{
            marginLeft: 15,
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            backgroundColor: colors.primary,
            padding: 5,
            paddingHorizontal: 10,
            borderRadius: 5,
          }}
        >
          <Image
            source={require("../../assets/images/dimond.png")}
            style={{ width: 20, height: 20 }}
          />
          <Text style={{ color: colors.white, fontWeight: "bold" }}>Pro</Text>
        </TouchableOpacity>
      ),

      headerRight: () => <Settings style={{ marginRight: 15 }} />,
    });
  }, [navigation]);

  return (
    <FlatList data={[]} renderItem={null} ListHeaderComponent={
    <View
      style={{
        padding: 15,
      }}
    >
      <AgentListcomponent/>
      <AgentBnner />
    </View>
    }/>
  );
};

export default Home;

const styles = StyleSheet.create({});
