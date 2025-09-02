import React, { useState } from "react";
import { View, TextInput, StyleSheet, Button } from "react-native";
import { useBooks } from "../context/BooksContext";

export default function BookNew() {
  const { addBook } = useBooks();
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (title.trim()) {
      addBook({ id: Date.now().toString(), title });
      setTitle("");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter book title"
        value={title}
        onChangeText={setTitle}
      />
      <Button title="Add Book" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 6,
  },
});
