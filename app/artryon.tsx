import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ARTryOn() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AR Try-On Experience</Text>
      <Text>This is where the AR magic happens!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 }
});