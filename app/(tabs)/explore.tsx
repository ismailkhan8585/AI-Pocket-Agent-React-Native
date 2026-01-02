import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'
import AgentBnner from '@/componets/Home/AgentBnner'
import AgentListcomponent from '@/componets/Home/AgentListcomponent'
import UserCreateAgentlist from '@/componets/Explore/UserCreateAgentlist'

const Explore = () => {
  return (
    <FlatList
      data={[1]} // dummy data to render header
      renderItem={() => null}
      ListHeaderComponent={
        <View style={{ padding: 20 }}>
          <AgentBnner />
          <UserCreateAgentlist />

          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            marginTop: 10
          }}>
            Featured Agent
          </Text>

          <AgentListcomponent />
        </View>
      }
    />
  )
}

export default Explore

const styles = StyleSheet.create({})
