import { StyleSheet } from "react-native";
import { SIZES } from "../../constants/game";
import {
  COLOR_BUTTON_SIZE,
  SELECTED_INDICATOR_SIZE,
  CHECKMARK_FONT_SIZE,
} from "./color-palette.consts";

export const styles = StyleSheet.create({
  checkmark: {
    color: "#FFFFFF",
    fontSize: CHECKMARK_FONT_SIZE,
    fontWeight: "bold",
  },
  colorButton: {
    alignItems: "center",
    borderRadius: COLOR_BUTTON_SIZE / 2,
    elevation: 4,
    height: COLOR_BUTTON_SIZE,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    width: COLOR_BUTTON_SIZE,
  },
  container: {
    marginVertical: SIZES.medium,
  },
  paletteContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SIZES.base,
    justifyContent: "center",
  },
  selectedIndicator: {
    alignItems: "center",
    backgroundColor: "#6366F1",
    borderRadius: SELECTED_INDICATOR_SIZE / 2,
    height: SELECTED_INDICATOR_SIZE,
    justifyContent: "center",
    position: "absolute",
    right: -2,
    top: -2,
    width: SELECTED_INDICATOR_SIZE,
  },
  title: {
    color: "#1F2937",
    fontSize: SIZES.medium,
    fontWeight: "600",
    marginBottom: SIZES.small,
  },
});
