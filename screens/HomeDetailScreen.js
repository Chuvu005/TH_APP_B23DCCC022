import React from 'react';
import { SafeAreaView, StyleSheet, Text } from 'react-native';

export default function HomeDetailScreen({ route }) {
  const { title, description } = route.params || {};
  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>{title}</Text>
      <Text>{description}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: '#eef2f7',
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#111827',
  },
});


