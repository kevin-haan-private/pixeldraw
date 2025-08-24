export type Player = {
  id: string;
  name: string;
  score: number;
  isDrawing: boolean;
};

export type PixelData = {
  filled: boolean;
  color: string;
};

export type GameStatus =
  | "waiting"
  | "drawing"
  | "guessing"
  | "roundComplete"
  | "finished";

export type GameState = {
  id: string;
  players: Player[];
  currentWord: string;
  currentDrawer: string;
  gridSize: number;
  timeRemaining: number;
  gameStatus: GameStatus;
  canvas: PixelData[][];
  guesses: string[];
  roundNumber: number;
  maxRounds: number;
};

export type GameSettings = {
  player1Name: string;
  player2Name: string;
  gridSize: number;
  timeLimit: number;
};

export type GameResult = {
  winner: Player;
  finalScore: number;
  totalRounds: number;
};
