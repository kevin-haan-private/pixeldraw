import { StyleSheet } from "react-native";
import { SIZES } from "../../constants/game";
import { ThemeColors } from "../../theme";

export const createGameStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      flex: 1,
    },
    guessButton: {
      backgroundColor: colors.primary,
      borderRadius: SIZES.radius,
      paddingHorizontal: SIZES.large,
      paddingVertical: SIZES.medium,
    },
    guessButtonText: {
      color: colors.white,
      fontSize: SIZES.font,
      fontWeight: "bold",
    },
    guessInput: {
      borderColor: colors.border,
      borderRadius: SIZES.radius,
      borderWidth: 1,
      flex: 1,
      fontSize: SIZES.font,
      height: SIZES.inputHeight,
      marginRight: SIZES.medium,
      paddingHorizontal: SIZES.medium,
    },
    guessInputContainer: {
      alignItems: "center",
      flexDirection: "row",
    },
    guessItem: {
      color: colors.textSecondary,
      fontSize: SIZES.font,
      marginBottom: SIZES.base,
    },
    guessSection: {
      backgroundColor: colors.surface,
      borderRadius: SIZES.radius,
      marginTop: SIZES.large,
      padding: SIZES.medium,
    },
    guessTitle: {
      color: colors.text,
      fontSize: SIZES.medium,
      fontWeight: "bold",
      marginBottom: SIZES.medium,
    },
    guessesSection: {
      backgroundColor: colors.surface,
      borderRadius: SIZES.radius,
      marginTop: SIZES.large,
      padding: SIZES.medium,
    },
    guessesTitle: {
      color: colors.text,
      fontSize: SIZES.medium,
      fontWeight: "bold",
      marginBottom: SIZES.medium,
    },
    header: {
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: SIZES.large,
    },
    playerCard: {
      alignItems: "center",
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 20,
      borderWidth: 1,
      elevation: 8,
      flex: 1,
      marginHorizontal: SIZES.base,
      padding: SIZES.medium,
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
    },
    playerInfo: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: SIZES.large,
    },
    playerName: {
      color: colors.text,
      fontSize: SIZES.medium,
      fontWeight: "bold",
    },
    playerRole: {
      color: colors.primary,
      fontSize: SIZES.font,
      marginTop: SIZES.base,
    },
    playerScore: {
      color: colors.textSecondary,
      fontSize: SIZES.font,
      marginTop: SIZES.base,
    },
    roundText: {
      color: colors.text,
      fontSize: SIZES.medium,
      fontWeight: "bold",
    },
    scrollContent: {
      flexGrow: 1,
      padding: SIZES.padding,
    },
    timerText: {
      color: colors.primary,
      fontSize: SIZES.large,
      fontWeight: "bold",
    },
    buttonContainer: {
      marginTop: SIZES.large,
    },
    primaryButton: {
      backgroundColor: colors.primary,
      borderRadius: 20,
      paddingVertical: 12,
      alignItems: "center",
      marginBottom: 12,
    },
    primaryButtonText: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.white,
    },
    secondaryButton: {
      backgroundColor: "transparent",
      borderColor: colors.primary,
      borderRadius: 20,
      borderWidth: 2,
      paddingVertical: 12,
      alignItems: "center",
    },
    secondaryButtonText: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.primary,
    },
  });
