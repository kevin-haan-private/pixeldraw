import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/AppNavigator";

export type GameScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, "Game">;
  route: RouteProp<RootStackParamList, "Game">;
};

export type Player = {
  id: string;
  name: string;
  score: number;
  isDrawing: boolean;
};

export type GameState = {
  id: string;
  players: Player[];
  currentWord: string;
  currentDrawer: string;
  gridSize: number;
  timeRemaining: number;
  gameStatus: "waiting" | "drawing" | "guessing" | "finished";
  canvas: PixelData[][];
  guesses: string[];
  roundNumber: number;
  maxRounds: number;
};

export type PixelData = {
  filled: boolean;
  color: string;
};

export type GameSettings = {
  gridSize: number;
  timeLimit: number;
  maxRounds: number;
  wordList: string[];
};

export type GameResult = {
  word: string;
  correctGuess: boolean;
  timeTaken: number;
  score: number;
};
