import React, { createContext, useContext, useState, useEffect } from "react";
import { Appearance } from "react-native";
import { Theme, ThemeMode } from "./theme.types";
import { LIGHT_COLORS, DARK_COLORS } from "./theme.consts";

type ThemeContextType = {
  theme: Theme;
  themeMode: ThemeMode;
  systemTheme: ThemeMode | null;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode | null) => void;
  followSystem: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

type ThemeProviderProps = {
  children: React.ReactNode;
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [followSystem, setFollowSystem] = useState(true);
  const [manualTheme, setManualTheme] = useState<ThemeMode>("light");
  const [systemTheme, setSystemTheme] = useState<ThemeMode | null>(
    Appearance.getColorScheme() as ThemeMode
  );

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemTheme(colorScheme as ThemeMode);
    });

    return () => subscription.remove();
  }, []);

  const themeMode: ThemeMode = followSystem
    ? systemTheme || "light"
    : manualTheme;

  const theme: Theme = {
    colors: themeMode === "dark" ? DARK_COLORS : LIGHT_COLORS,
    isDark: themeMode === "dark",
  };

  const toggleTheme = () => {
    if (followSystem) {
      setFollowSystem(false);
      setManualTheme(themeMode === "light" ? "dark" : "light");
    } else {
      setManualTheme(prev => (prev === "light" ? "dark" : "light"));
    }
  };

  const setThemeMode = (mode: ThemeMode | null) => {
    if (mode === null) {
      setFollowSystem(true);
    } else {
      setFollowSystem(false);
      setManualTheme(mode);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeMode,
        systemTheme,
        toggleTheme,
        setThemeMode,
        followSystem,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
