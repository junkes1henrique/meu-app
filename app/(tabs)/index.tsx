import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const [item, setItem] = useState("");
  const [lista, setLista] = useState<string[]>([]);

  function adicionarItem() {
    if (item.trim() === "") return;

    setLista([...lista, item]);
    setItem("");
  }


  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Mercado</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite um item (ex: arroz)"
        value={item}
        onChangeText={setItem}
      />

      <Button title="Adicionar" onPress={adicionarItem} />

      <View style={styles.lista}>
        {lista.map((produto, index) => (
          <Text key={index} style={styles.item}>
            • {produto}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  lista: {
    marginTop: 20,
  },
  item: {
    fontSize: 18,
    paddingVertical: 4,
  },
});