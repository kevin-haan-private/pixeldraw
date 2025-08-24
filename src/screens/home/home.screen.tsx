import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../theme";
import { LanguageSwitcher } from "../../components/language-switcher";
import { ThemeToggle } from "../../components/theme-toggle";
import { HomeScreenProps } from "./home.types";
import { createHomeStyles } from "./home.styles";
import { useSettingsStore } from "../../stores/settings.store";
import { useGameStore } from "../../stores/game.store";

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createHomeStyles(theme.colors);

  const { gameSettings, setGameSettings } = useSettingsStore();

  const { startGame } = useGameStore();

  const handleStartGame = () => {
    const settings = {
      player1Name: gameSettings.player1Name || t("player1"),
      player2Name: gameSettings.player2Name || t("player2"),
      gridSize: gameSettings.gridSize,
      timeLimit: gameSettings.timeLimit,
    };

    startGame(settings);
    navigation.navigate("Game");
  };

  const handleQuickStart = () => {
    const settings = {
      player1Name: t("player1"),
      player2Name: t("player2"),
      gridSize: 20,
      timeLimit: 60,
    };

    startGame(settings);
    navigation.navigate("Game");
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.gradient}
      >
        <ScrollView style={styles.scrollContent}>
          <LanguageSwitcher />
          <ThemeToggle />
          <View style={styles.header}>
            <Text style={styles.title}>{t("appTitle")}</Text>
            <Text style={styles.subtitle}>{t("appSubtitle")}</Text>
          </View>

          <View style={styles.settingsContainer}>
            <Text style={styles.sectionTitle}>{t("players")}</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t("player1")}:</Text>
              <TextInput
                style={styles.input}
                value={gameSettings.player1Name}
                onChangeText={text => setGameSettings({ player1Name: text })}
                placeholder={t("enterName")}
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t("player2")}:</Text>
              <TextInput
                style={styles.input}
                value={gameSettings.player2Name}
                onChangeText={text => setGameSettings({ player2Name: text })}
                placeholder={t("enterName")}
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>
          </View>

          <View style={styles.settingsContainer}>
            <Text style={styles.sectionTitle}>{t("gameSettings")}</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t("gridSize")}</Text>
              <TextInput
                style={styles.input}
                value={gameSettings.gridSize.toString()}
                onChangeText={text => {
                  const size = parseInt(text) || 20;
                  setGameSettings({ gridSize: size });
                }}
                keyboardType="numeric"
                placeholder="20"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t("timeLimit")}</Text>
              <TextInput
                style={styles.input}
                value={gameSettings.timeLimit.toString()}
                onChangeText={text => {
                  const time = parseInt(text) || 60;
                  setGameSettings({ timeLimit: time });
                }}
                keyboardType="numeric"
                placeholder="60"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleStartGame}
            >
              <Text style={styles.primaryButtonText}>{t("startGame")}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleQuickStart}
            >
              <Text style={styles.secondaryButtonText}>{t("quickStart")}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.rulesContainer}>
            <Text style={styles.rulesTitle}>{t("gameRules")}</Text>
            <Text style={styles.rulesText}>{t("gameRulesText")}</Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};
