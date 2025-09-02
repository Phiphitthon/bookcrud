import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useTheme } from "../../../context/ThemeContext";

export default function ThemeToggle() {
  const { isDarkMode, toggleTheme, color } = useTheme();

  return (
    <TouchableOpacity style={[styles.button, { backgroundColor: color.card }]} onPress={toggleTheme}>
      <Text style={[styles.text, { color: color.text, fontFamily: "PJS_500" }]}>
        {isDarkMode ? "🌙 Dark" : "☀️ Light"}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  text: {
    fontSize: 14,
  },
});
// app/about.jsx