import { StyleSheet } from "react-native";
import { COLORS, SIZES } from "../../constants/game";

export const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    elevation: 3,
    paddingHorizontal: SIZES.medium,
    paddingVertical: SIZES.small,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: COLORS.primary,
    fontSize: SIZES.font,
    fontWeight: "bold",
  },
  container: {
    position: "absolute",
    right: 20,
    top: 50,
    zIndex: 1000,
  },
});
