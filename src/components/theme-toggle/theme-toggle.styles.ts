import { StyleSheet } from "react-native";
import { SIZES } from "../../constants/game";
import { ThemeColors } from "../../theme";

export const createThemeToggleStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    button: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: SIZES.radius,
      borderWidth: 1,
      elevation: 3,
      paddingHorizontal: SIZES.medium,
      paddingVertical: SIZES.small,
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    buttonText: {
      color: colors.text,
      fontSize: SIZES.font,
      fontWeight: "bold",
    },
    container: {
      left: 20,
      position: "absolute",
      top: 50,
      zIndex: 1000,
    },
  });
