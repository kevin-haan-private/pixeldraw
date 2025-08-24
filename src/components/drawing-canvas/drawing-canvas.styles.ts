import { StyleSheet } from "react-native";
import { COLORS, SIZES } from "../../constants/game";

export const styles = StyleSheet.create({
  canvas: {
    borderColor: COLORS.primary,
    borderRadius: SIZES.radius,
    borderWidth: 2,
    overflow: "hidden",
  },
  container: {
    alignItems: "center",
    padding: SIZES.padding,
  },
  eraserButton: {
    borderRadius: SIZES.radius,
    marginTop: SIZES.small,
    paddingHorizontal: SIZES.medium,
    paddingVertical: SIZES.small,
  },
  eraserText: {
    fontSize: SIZES.font,
    fontWeight: "bold",
  },
  instructions: {
    color: COLORS.gray,
    fontSize: SIZES.font,
    marginTop: SIZES.medium,
    textAlign: "center",
  },
  pixel: {},
  row: {
    flexDirection: "row",
  },
  title: {
    color: COLORS.dark,
    fontSize: SIZES.large,
    fontWeight: "bold",
    marginBottom: SIZES.medium,
  },
  toolsContainer: {
    alignItems: "center",
    marginBottom: SIZES.medium,
  },
});
