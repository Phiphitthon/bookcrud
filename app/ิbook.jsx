import React from "react";
import { View, StyleSheet } from "react-native";
import { Title } from "../src/ui/components/Text";

export default function Book() {
  return (
    <View style={styles.container}>
      <Title>Book Page</Title>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
