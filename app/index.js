import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 30, fontWeight: 'bold' ,color: 'white'}}>姓名：鍾尚哲</Text>
      <Text style={{ fontSize: 30, fontWeight: 'bold' ,color: 'white'}}>學號：111319017</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
});