import { Dimensions } from "react-native";

const { width: screenWidth } = Dimensions.get("window");
export const CANVAS_SIZE = Math.min(screenWidth - 40, 300);
