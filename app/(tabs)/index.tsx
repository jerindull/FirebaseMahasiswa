import React, { useState } from "react";
import { View, Text, TextInput, Image, Button, Alert, StyleSheet, ScrollView } from "react-native";

export default function VoteScreen() {
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [fakultas, setFakultas] = useState("");
  const [prodi, setProdi] = useState("");
  const [vote, setVote] = useState<string | null>(null);

  const handleVote = (kandidat: string) => {
    // Validasi input
    if (!nama.trim() || !nim.trim() || !fakultas.trim() || !prodi.trim()) {
      Alert.alert("Peringatan", "Harap isi semua data (Nama, NIM, Fakultas, dan Prodi) terlebih dahulu!");
      return;
    }

    setVote(kandidat);
    Alert.alert(
      "Terima kasih!",
      Anda (${nama}, ${nim}) telah memilih ${kandidat} dari ${fakultas} - ${prodi}.
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Pemilihan Ketua Himpunan</Text>

      {/* Form Data Diri */}
      <TextInput
        style={styles.input}
        placeholder="Masukkan Nama Lengkap"
        value={nama}
        onChangeText={setNama}
      />

      <TextInput
        style={styles.input}
        placeholder="Masukkan NIM"
        value={nim}
        onChangeText={setNim}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Masukkan Fakultas"
        value={fakultas}
        onChangeText={setFakultas}
      />

      <TextInput
        style={styles.input}
        placeholder="Masukkan Program Studi"
        value={prodi}
        onChangeText={setProdi}
      />

      {/* Kandidat 1 */}
      <View style={styles.card}>
        <Image
          source={require("../../assets/images/jerico.jpg")}
          style={styles.image}
        />
        <Text style={styles.name}>Kandidat 1: Andi Pratama</Text>
        <Button title="Vote Andi" onPress={() => handleVote("Andi Pratama")} />
      </View>

      {/* Kandidat 2 */}
      <View style={styles.card}>
        <Image
          source={require("../../assets/images/hasan.jpg")}
          style={styles.image}
        />
        <Text style={styles.name}>Kandidat 2: Budi Santoso</Text>
        <Button title="Vote Budi" onPress={() => handleVote("Budi Santoso")} />
      </View>

      {vote && (
        <Text style={styles.result}>
          Anda telah memilih: {vote}
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f2f2f2",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    width: "100%",
    padding: 10,
    marginBottom: 12,
    backgroundColor: "white",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    width: "100%",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    marginBottom: 8,
  },
  result: {
    marginTop: 20,
    fontSize: 16,
    color: "green",
    fontWeight: "bold",
  },
});