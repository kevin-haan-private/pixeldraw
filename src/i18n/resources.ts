import { commonDe, commonEn } from "./common";
import { homeDe, homeEn } from "./screens/home";
import { gameDe, gameEn } from "./screens/game";
import { drawingCanvasDe, drawingCanvasEn } from "./components/drawing-canvas";

export const resources = {
  de: {
    translation: {
      ...commonDe,
      ...homeDe,
      ...gameDe,
      ...drawingCanvasDe,
    },
  },
  en: {
    translation: {
      ...commonEn,
      ...homeEn,
      ...gameEn,
      ...drawingCanvasEn,
    },
  },
};
