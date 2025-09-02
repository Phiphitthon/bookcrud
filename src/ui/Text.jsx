import React from "react";
import { Text as RNText, StyleSheet } from "react-native";

export const Title = ({ children, style }) => (
  <RNText style={[styles.title, style]}>{children}</RNText>
);

export const Muted = ({ children, style }) => (
  <RNText style={[styles.muted, style]}>{children}</RNText>
);

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: "bold", color: "#222" },
  muted: { fontSize: 14, color: "#666" },
});
