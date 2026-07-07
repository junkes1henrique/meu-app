import React, { useState } from "react";
import { Button, FlatList, Text, View } from "react-native";

const produtos = [
  { id: "1", nome: "Arroz", quantidade: 0 },
  { id: "2", nome: "Feijão", quantidade: 0 },
  { id: "3", nome: "Macarrão", quantidade: 0 },
  { id: "4", nome: "Leite", quantidade: 0 },
  { id: "5", nome: "Café", quantidade: 0 },
  { id: "6", nome: "Açúcar", quantidade: 0 },
  { id: "7", nome: "Sal", quantidade: 0 },
  { id: "8", nome: "Óleo", quantidade: 0 },
  { id: "9", nome: "Farinha", quantidade: 0 },
  { id: "10", nome: "Molho de Tomate", quantidade: 0 },
  { id: "11", nome: "Biscoito", quantidade: 0 },
  { id: "12", nome: "Pão", quantidade: 0 },
  { id: "13", nome: "Manteiga", quantidade: 0 },
  { id: "14", nome: "Queijo", quantidade: 0 },
  { id: "15", nome: "Presunto", quantidade: 0 },
  { id: "16", nome: "Ovos", quantidade: 0 },
  { id: "17", nome: "Frango", quantidade: 0 },
  { id: "18", nome: "Carne", quantidade: 0 },
  { id: "19", nome: "Peixe", quantidade: 0 },
  { id: "20", nome: "Banana", quantidade: 0 },
  { id: "21", nome: "Maçã", quantidade: 0 },
  { id: "22", nome: "Laranja", quantidade: 0 },
  { id: "23", nome: "Uva", quantidade: 0 },
  { id: "24", nome: "Tomate", quantidade: 0 },
  { id: "25", nome: "Cebola", quantidade: 0 },
  { id: "26", nome: "Batata", quantidade: 0 },
  { id: "27", nome: "Cenoura", quantidade: 0 },
  { id: "28", nome: "Alface", quantidade: 0 },
  { id: "29", nome: "Brócolis", quantidade: 0 },
  { id: "30", nome: "Refrigerante", quantidade: 0 },
  { id: "31", nome: "Suco", quantidade: 0 },
  { id: "32", nome: "Água", quantidade: 0 },
  { id: "33", nome: "Papel Higiênico", quantidade: 0 },
  { id: "34", nome: "Sabão em Pó", quantidade: 0 },
  { id: "35", nome: "Detergente", quantidade: 0 },
  { id: "36", nome: "Esponja", quantidade: 0 },
  { id: "37", nome: "Amaciante", quantidade: 0 },
  { id: "38", nome: "Shampoo", quantidade: 0 },
  { id: "39", nome: "Sabonete", quantidade: 0 },
  { id: "40", nome: "Creme Dental", quantidade: 0 },
];

function Cabecalho() {
  return (
    <Text
      style={{
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
      }}
    >
      Lista de Mercado
    </Text>
  );
}

function Produto({ item, mais, menos }: any) {
  return (
    <View
      style={{
        borderWidth: 1,
        padding: 10,
        marginBottom: 10,
      }}
    >
      <Text>{item.nome}</Text>

      <Text>Quantidade: {item.quantidade}</Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 10,
        }}
      >
        <Button title="-" onPress={menos} />
        <Button title="+" onPress={mais} />
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const [lista, setLista] = useState(produtos);
  const [total, setTotal] = useState(0);

  function mais(id: string) {
    const novaLista = [...lista];

    for (let i = 0; i < novaLista.length; i++) {
      if (novaLista[i].id === id) {
        novaLista[i].quantidade++;
        break;
      }
    }

    setLista(novaLista);
    setTotal(total + 1);
  }

  function menos(id: string) {
    const novaLista = [...lista];

    for (let i = 0; i < novaLista.length; i++) {
      if (novaLista[i].id === id && novaLista[i].quantidade > 0) {
        novaLista[i].quantidade--;
        break;
      }
    }

    setLista(novaLista);

    if (total > 0) {
      setTotal(total - 1);
    }
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        padding: 20,
        paddingTop: 60,
      }}
    >
      <Cabecalho />

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Produto
            item={item}
            mais={() => mais(item.id)}
            menos={() => menos(item.id)}
          />
        )}
      />

      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginTop: 10,
        }}
      >
        Quantidade Total: {total}
      </Text>
    </View>
  );
}