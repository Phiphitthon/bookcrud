import React from "react";
import { View, StyleSheet } from "react-native";
import { Title, Muted } from "../src/ui/components/Text";

export default function BookDetail({ route }) {
  const { book } = route.params;

  return (
    <View style={styles.container}>
      <Title>{book.title}</Title>
      <Muted>Book ID: {book.id}</Muted>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
