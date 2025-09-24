import { ThemedView } from '@/components/themed-view';
import { router } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, ImageBackground, Button } from 'react-native';

export default function HomePage() {
  return (
    <><View style={styles.container}>
      {/* Gornja trećina - slika */}
      <ImageBackground
        source={{ uri: 'https://picsum.photos/800/600' }} // generična slika, zamijeni kasnije autom
        style={styles.image}
        resizeMode="cover"
      >
        <Text style={styles.imageText}>Dobrodošli!</Text>
      </ImageBackground>

      {/* Donje dvije trećine - placeholder za troškove */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Vaši troškovi</Text>
        <View style={styles.costBox}>
          <Text style={styles.costText}>Ukupni troškovi: 0 KM</Text>
          <Text style={styles.costText}>Gorivo: 0 KM</Text>
          <Text style={styles.costText}>Servis: 0 KM</Text>
          <Text style={styles.costText}>Ostalo: 0 KM</Text>
        </View>
      </View>
    </View><ThemedView style={styles.container}>
        <Button title="Vozila" onPress={() => router.push('./vehicles')} />
        <Button title="Login" onPress={() => router.push('./login')} />
        <Button title="Register" onPress={() => router.push('./register')} />
      </ThemedView></>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9',
  },
  image: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 10,
  },
  content: {
    flex: 2,
    padding: 20,
    backgroundColor: '#e9eef5',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  costBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    elevation: 3,
  },
  costText: {
    fontSize: 16,
    marginBottom: 5,
  },
});
