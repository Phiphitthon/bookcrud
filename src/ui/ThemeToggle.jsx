import React from "react";
import { Button } from "react-native";
import { useTheme } from "../../../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return <Button title={`Switch to ${theme === "light" ? "dark" : "light"}`} onPress={toggleTheme} />;
}
