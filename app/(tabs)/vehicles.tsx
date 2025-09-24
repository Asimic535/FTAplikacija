import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function VehiclesPage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vaša vozila</Text>
      <Text>Ovdje će se prikazivati lista vozila korisnika.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
