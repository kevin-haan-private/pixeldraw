import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { ViewStyle } from "react-native";

export type IconName =
  | "brush"
  | "eraser"
  | "color-palette"
  | "settings"
  | "play"
  | "pause"
  | "refresh"
  | "home"
  | "game-controller"
  | "language"
  | "moon"
  | "sunny"
  | "close"
  | "checkmark"
  | "arrow-back"
  | "arrow-forward"
  | "timer"
  | "trophy"
  | "person"
  | "people";

type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
  style?: ViewStyle;
};

const iconNameMap: Record<IconName, keyof typeof Ionicons.glyphMap> = {
  brush: "brush",
  eraser: "trash-outline",
  "color-palette": "color-palette",
  settings: "settings",
  play: "play",
  pause: "pause",
  refresh: "refresh",
  home: "home",
  "game-controller": "game-controller",
  language: "language",
  moon: "moon",
  sunny: "sunny",
  close: "close",
  checkmark: "checkmark",
  "arrow-back": "arrow-back",
  "arrow-forward": "arrow-forward",
  timer: "timer",
  trophy: "trophy",
  person: "person",
  people: "people",
};

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = "#000000",
  style,
}) => {
  const iconName = iconNameMap[name];

  if (!iconName) {
    return null;
  }

  return <Ionicons name={iconName} size={size} color={color} style={style} />;
};
