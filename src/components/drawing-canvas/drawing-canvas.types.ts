export type DrawingCanvasProps = {
  gridSize: number;
  canvas: PixelData[][];
  onCanvasChange: (canvas: PixelData[][]) => void;
  isDrawing: boolean;
  disabled?: boolean;
};

export type PixelData = {
  filled: boolean;
  color: string;
};
