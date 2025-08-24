import { create } from "zustand";
import { GameState, Player, PixelData } from "../types/game";

type GameStore = {
  gameState: GameState | null;
  isGameActive: boolean;
  currentRound: number;
  totalRounds: number;

  startGame: (settings: {
    player1Name: string;
    player2Name: string;
    gridSize: number;
    timeLimit: number;
  }) => void;

  endGame: () => void;
  nextRound: () => void;
  updateCanvas: (canvas: PixelData[][]) => void;
  addGuess: (guess: string) => void;
  updateTimer: (timeRemaining: number) => void;
  switchPlayer: () => void;
  resetGame: () => void;
};

const createInitialGameState = (settings: {
  player1Name: string;
  player2Name: string;
  gridSize: number;
  timeLimit: number;
}): GameState => ({
  id: `game_${Date.now()}`,
  players: [
    {
      id: "player1",
      name: settings.player1Name,
      score: 0,
      isDrawing: true,
    },
    {
      id: "player2",
      name: settings.player2Name,
      score: 0,
      isDrawing: false,
    },
  ],
  currentWord: "Haus",
  currentDrawer: "player1",
  gridSize: settings.gridSize,
  timeRemaining: settings.timeLimit,
  gameStatus: "drawing",
  canvas: Array(settings.gridSize)
    .fill(null)
    .map(() =>
      Array(settings.gridSize).fill({
        filled: false,
        color: "#000000",
      })
    ),
  guesses: [],
  roundNumber: 1,
  maxRounds: 5,
});

export const useGameStore = create<GameStore>((set, get) => ({
  gameState: null,
  isGameActive: false,
  currentRound: 1,
  totalRounds: 5,

  startGame: settings => {
    const gameState = createInitialGameState(settings);
    set({
      gameState,
      isGameActive: true,
      currentRound: 1,
    });
  },

  endGame: () => {
    set({
      gameState: null,
      isGameActive: false,
      currentRound: 1,
    });
  },

  nextRound: () => {
    const { gameState } = get();
    if (!gameState) return;

    const newRound = gameState.roundNumber + 1;
    if (newRound > gameState.maxRounds) {
      get().endGame();
      return;
    }

    const updatedGameState: GameState = {
      ...gameState,
      roundNumber: newRound,
      currentWord: "Haus",
      timeRemaining: gameState.timeRemaining,
      gameStatus: "drawing",
      canvas: Array(gameState.gridSize)
        .fill(null)
        .map(() =>
          Array(gameState.gridSize).fill({
            filled: false,
            color: "#000000",
          })
        ),
      guesses: [],
    };

    set({
      gameState: updatedGameState,
      currentRound: newRound,
    });
  },

  updateCanvas: canvas => {
    const { gameState } = get();
    if (!gameState) return;

    set({
      gameState: { ...gameState, canvas },
    });
  },

  addGuess: guess => {
    const { gameState } = get();
    if (!gameState) return;

    const isCorrect =
      guess.toLowerCase().trim() === gameState.currentWord.toLowerCase();

    if (isCorrect) {
      const currentGuesser = gameState.players.find(p => !p.isDrawing);
      if (currentGuesser) {
        const updatedPlayers = gameState.players.map(player =>
          player.id === currentGuesser.id
            ? { ...player, score: player.score + 10 }
            : player
        );

        set({
          gameState: {
            ...gameState,
            players: updatedPlayers,
            gameStatus: "roundComplete",
          },
        });
      }
    } else {
      set({
        gameState: {
          ...gameState,
          guesses: [...gameState.guesses, guess],
        },
      });
    }
  },

  updateTimer: timeRemaining => {
    const { gameState } = get();
    if (!gameState) return;

    set({
      gameState: { ...gameState, timeRemaining },
    });
  },

  switchPlayer: () => {
    const { gameState } = get();
    if (!gameState) return;

    const updatedPlayers = gameState.players.map(player => ({
      ...player,
      isDrawing: !player.isDrawing,
    }));

    const newDrawer = updatedPlayers.find(p => p.isDrawing)?.id || "player1";

    set({
      gameState: {
        ...gameState,
        players: updatedPlayers,
        currentDrawer: newDrawer,
      },
    });
  },

  resetGame: () => {
    set({
      gameState: null,
      isGameActive: false,
      currentRound: 1,
    });
  },
}));
