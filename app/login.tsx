import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();

  const [korisnickoIme, setKorisnickoIme] = useState('');
  const [sifra, setSifra] = useState('');

  const handleLogin = () => {
    if (!korisnickoIme || !sifra) {
      alert('Unesite korisničko ime i šifru!');
      return;
    }
    alert(`Prijavljeni ste kao ${korisnickoIme}`);
    router.push('../tabs/index'); // nakon login-a vodi na HOMEPAGE
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prijava</Text>

      <TextInput
        style={styles.input}
        placeholder="Korisničko ime"
        value={korisnickoIme}
        onChangeText={setKorisnickoIme}
      />
      <TextInput
        style={styles.input}
        placeholder="Šifra"
        secureTextEntry
        value={sifra}
        onChangeText={setSifra}
      />

      <Button title="Prijavi se" onPress={handleLogin} />
      <Button title="Nemate račun? Registracija" onPress={() => router.push('/register')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
});
