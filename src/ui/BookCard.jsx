import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import Card from "./Card";
import { Title } from "./Text";

export default function BookCard({ book, onPress }) {
  return (
    <TouchableOpacity onPress={() => onPress?.(book)}>
      <Card style={styles.card}>
        <Title>{book.title}</Title>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 10 },
});
