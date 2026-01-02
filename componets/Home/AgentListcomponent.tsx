import { FlatList, StyleSheet, View } from "react-native";
import React from "react";
import { Agents } from "@/shared/AgentList";
import AgentCard from "./AgentCard";

const AgentListcomponent = () => {
  return (
    <View>
      <FlatList
        data={Agents}
        numColumns={2}
        /* @ts-ignore */
        renderItem={({ item, index }) =>
          item.Featured&& (
            <View
              style={{
                flex: 1,
                padding: 5,
              }}
            >
              {/* @ts-ignore */}
              <AgentCard agent={item} key={index} />
            </View>
          )
        }
      />
    </View>
  );
};

export default AgentListcomponent;

const styles = StyleSheet.create({});
