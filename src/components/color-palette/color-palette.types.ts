export type ColorPaletteProps = {
  selectedColor: string;
  onColorSelect: (color: string) => void;
  disabled?: boolean;
};
