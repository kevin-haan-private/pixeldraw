import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type GameSettings = {
  player1Name: string;
  player2Name: string;
  gridSize: number;
  timeLimit: number;
};

export type AppSettings = {
  language: "de" | "en";
  theme: "light" | "dark" | "system";
};

type SettingsStore = {
  gameSettings: GameSettings;
  appSettings: AppSettings;
  setGameSettings: (settings: Partial<GameSettings>) => void;
  setAppSettings: (settings: Partial<AppSettings>) => void;
  resetGameSettings: () => void;
  resetAppSettings: () => void;
};

const DEFAULT_GAME_SETTINGS: GameSettings = {
  player1Name: "",
  player2Name: "",
  gridSize: 20,
  timeLimit: 60,
};

const DEFAULT_APP_SETTINGS: AppSettings = {
  language: "de",
  theme: "system",
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    set => ({
      gameSettings: DEFAULT_GAME_SETTINGS,
      appSettings: DEFAULT_APP_SETTINGS,

      setGameSettings: newSettings =>
        set(state => ({
          gameSettings: { ...state.gameSettings, ...newSettings },
        })),

      setAppSettings: newSettings =>
        set(state => ({
          appSettings: { ...state.appSettings, ...newSettings },
        })),

      resetGameSettings: () => set({ gameSettings: DEFAULT_GAME_SETTINGS }),

      resetAppSettings: () => set({ appSettings: DEFAULT_APP_SETTINGS }),
    }),
    {
      name: "pixeldraw-settings",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
