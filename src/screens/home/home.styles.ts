import { StyleSheet } from "react-native";
import { ThemeColors } from "../../theme";

export const createHomeStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    gradient: {
      flex: 1,
    },
    scrollContent: {
      flex: 1,
      padding: 16,
    },
    header: {
      alignItems: "center",
      marginBottom: 32,
    },
    title: {
      fontSize: 32,
      fontWeight: "bold",
      color: "white",
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 16,
      color: "white",
      textAlign: "center",
    },
    settingsContainer: {
      backgroundColor: colors.surface,
      borderRadius: 24,
      marginBottom: 32,
      padding: 24,
      borderWidth: 1,
      borderColor: colors.border,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 16,
    },
    inputGroup: {
      marginBottom: 16,
    },
    label: {
      fontSize: 16,
      color: colors.text,
      marginBottom: 8,
    },
    input: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 8,
      fontSize: 14,
      color: colors.text,
      backgroundColor: colors.surface,
    },
    buttonContainer: {
      marginBottom: 32,
    },
    primaryButton: {
      backgroundColor: "white",
      borderRadius: 20,
      paddingVertical: 12,
      alignItems: "center",
      marginBottom: 12,
    },
    primaryButtonText: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.primary,
    },
    secondaryButton: {
      backgroundColor: "transparent",
      borderColor: "white",
      borderRadius: 20,
      borderWidth: 2,
      paddingVertical: 12,
      alignItems: "center",
    },
    secondaryButtonText: {
      fontSize: 18,
      fontWeight: "bold",
      color: "white",
    },
    rulesContainer: {
      backgroundColor: colors.surface,
      borderRadius: 24,
      marginBottom: 16,
      padding: 24,
      borderWidth: 1,
      borderColor: colors.border,
    },
    rulesTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 16,
    },
    rulesText: {
      fontSize: 14,
      color: colors.textSecondary,
      lineHeight: 21,
    },
  });
