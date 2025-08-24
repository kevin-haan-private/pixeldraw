import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import { DrawingCanvas } from "../../components/drawing-canvas";
import { GameScreenProps } from "./game.types";
import { createGameStyles } from "./game.styles";
import { useTheme } from "../../theme";
import { LanguageSwitcher } from "../../components/language-switcher";
import { useGameStore } from "../../stores";

export const GameScreen: React.FC<GameScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createGameStyles(theme.colors);

  const {
    gameState,
    isGameActive,
    addGuess,
    updateCanvas,
    updateTimer,
    nextRound,
    endGame,
  } = useGameStore();

  const [guess, setGuess] = useState("");

  const handleTimeUp = useCallback(() => {
    Alert.alert(t("timeUp"), `${t("wordWas")} "${gameState?.currentWord}"`, [
      {
        text: t("nextRound"),
        onPress: () => nextRound(),
      },
    ]);
  }, [t, gameState?.currentWord, nextRound]);

  useEffect(() => {
    if (!isGameActive || !gameState) {
      navigation.navigate("Home");
      return;
    }
  }, [isGameActive, gameState, navigation]);

  useEffect(() => {
    if (gameState?.gameStatus === "drawing" && gameState?.timeRemaining > 0) {
      const timer = global.setInterval(() => {
        updateTimer(gameState.timeRemaining - 1);
      }, 1000);

      return () => global.clearInterval(timer);
    }
  }, [gameState?.gameStatus, gameState?.timeRemaining, updateTimer]);

  useEffect(() => {
    if (gameState?.timeRemaining === 0) {
      handleTimeUp();
    }
  }, [gameState?.timeRemaining, handleTimeUp]);

  const handleCanvasChange = useCallback(
    (newCanvas: any[][]) => {
      updateCanvas(newCanvas);
    },
    [updateCanvas]
  );

  const handleGuess = () => {
    if (!guess.trim() || !gameState) return;

    addGuess(guess.trim());
    setGuess("");
  };

  const handleNextRound = () => {
    nextRound();
  };

  const handleEndGame = () => {
    endGame();
    navigation.navigate("Home");
  };

  if (!gameState) {
    return null;
  }

  const currentDrawer = gameState.players.find(p => p.isDrawing);
  const currentGuesser = gameState.players.find(p => !p.isDrawing);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContent}>
        <LanguageSwitcher />

        <View style={styles.header}>
          <Text style={styles.roundText}>
            {t("round")} {gameState.roundNumber}/{gameState.maxRounds}
          </Text>
          <Text style={styles.timerText}>{gameState.timeRemaining}s</Text>
        </View>

        <View style={styles.playerInfo}>
          <View style={styles.playerCard}>
            <Text style={styles.playerName}>{currentDrawer?.name}</Text>
            <Text style={styles.playerRole}>{t("drawing")}</Text>
            <Text style={styles.playerScore}>
              {currentDrawer?.score} {t("points")}
            </Text>
          </View>

          <View style={styles.playerCard}>
            <Text style={styles.playerName}>{currentGuesser?.name}</Text>
            <Text style={styles.playerRole}>{t("guessing")}</Text>
            <Text style={styles.playerScore}>
              {currentGuesser?.score} {t("points")}
            </Text>
          </View>
        </View>

        <DrawingCanvas
          gridSize={gameState.gridSize}
          canvas={gameState.canvas}
          onCanvasChange={handleCanvasChange}
          isDrawing={gameState.gameStatus === "drawing"}
        />

        {gameState.gameStatus === "guessing" && (
          <View style={styles.guessSection}>
            <Text style={styles.guessTitle}>{t("makeGuess")}</Text>
            <View style={styles.guessInputContainer}>
              <TextInput
                style={styles.guessInput}
                value={guess}
                onChangeText={setGuess}
                placeholder={t("enterGuess")}
                placeholderTextColor={theme.colors.textSecondary}
                onSubmitEditing={handleGuess}
              />
              <TouchableOpacity
                style={styles.guessButton}
                onPress={handleGuess}
              >
                <Text style={styles.guessButtonText}>{t("guess")}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {gameState.guesses.length > 0 && (
          <View style={styles.guessesSection}>
            <Text style={styles.guessesTitle}>{t("guessesList")}</Text>
            {gameState.guesses.map((guessItem, index) => (
              <Text key={index} style={styles.guessItem}>
                {guessItem}
              </Text>
            ))}
          </View>
        )}

        {gameState.gameStatus === "roundComplete" && (
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleNextRound}
            >
              <Text style={styles.primaryButtonText}>{t("nextRound")}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleEndGame}
            >
              <Text style={styles.secondaryButtonText}>{t("endGame")}</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
