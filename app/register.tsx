import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function RegisterScreen() {
  const router = useRouter();

  const [ime, setIme] = useState('');
  const [prezime, setPrezime] = useState('');
  const [datumRodjenja, setDatumRodjenja] = useState('');
  const [email, setEmail] = useState('');
  const [sifra, setSifra] = useState('');
  const [potvrdaSifre, setPotvrdaSifre] = useState('');
  const [promotions, setPromotions] = useState(false);

  const handleRegister = () => {
    if (sifra !== potvrdaSifre) {
      alert('Šifre se ne podudaraju!');
      return;
    }
    alert(`Registrirani ste kao ${ime} ${prezime}`);
    router.push('/login');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registracija</Text>

      <TextInput
        style={styles.input}
        placeholder="Ime"
        value={ime}
        onChangeText={setIme}
      />
      <TextInput
        style={styles.input}
        placeholder="Prezime"
        value={prezime}
        onChangeText={setPrezime}
      />
      <TextInput
        style={styles.input}
        placeholder="Datum rođenja (dd.mm.gggg)"
        value={datumRodjenja}
        onChangeText={setDatumRodjenja}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Šifra"
        secureTextEntry
        value={sifra}
        onChangeText={setSifra}
      />
      <TextInput
        style={styles.input}
        placeholder="Potvrda šifre"
        secureTextEntry
        value={potvrdaSifre}
        onChangeText={setPotvrdaSifre}
      />

      <Button title="Registriraj se" onPress={handleRegister} />
      <Button title="Već imate račun? Prijava" onPress={() => router.push('/login')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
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
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    marginLeft: 8,
    flexShrink: 1,
  },
});
