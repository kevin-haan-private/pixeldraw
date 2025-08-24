import React from "react";
import { TouchableOpacity } from "react-native";
import { Icon } from "../icon";
import { useTheme } from "../../theme";
import { ThemeToggleProps } from "./theme-toggle.types";
import { createThemeToggleStyles } from "./theme-toggle.styles";

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ onThemeChange }) => {
  const { theme, toggleTheme, followSystem, systemTheme } = useTheme();
  const styles = createThemeToggleStyles(theme.colors);

  const handleToggle = () => {
    toggleTheme();
    onThemeChange?.(theme.isDark);
  };

  const getIcon = () => {
    if (followSystem) {
      return systemTheme === "dark" ? "moon" : "sunny";
    }
    return theme.isDark ? "sunny" : "moon";
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handleToggle}>
      <Icon name={getIcon()} size={24} color={theme.colors.text} />
    </TouchableOpacity>
  );
};
