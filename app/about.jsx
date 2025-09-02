import { View, StyleSheet, Image } from "react-native";
import { useTheme } from "../src/context/ThemeContext";
import Card from "../src/ui/components/Card";
import { Title, Muted } from "../src/ui/components/Text";


export default function Card({ children, style }) {
  const { color } = useTheme();
  return <View style={[styles.card, { backgroundColor: color.card }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    marginVertical: 8,
  },
});
