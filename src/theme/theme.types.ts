export type ThemeColors = {
  primary: string;
  secondary: string;
  success: string;
  danger: string;
  warning: string;
  info: string;
  light: string;
  dark: string;
  white: string;
  black: string;
  gray: string;
  lightGray: string;
  canvas: string;
  grid: string;
  pixel: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
};

export type Theme = {
  colors: ThemeColors;
  isDark: boolean;
};

export type ThemeMode = "light" | "dark";
