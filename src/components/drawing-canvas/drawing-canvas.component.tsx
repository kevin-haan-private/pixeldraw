import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Icon } from "../icon";
import { useTranslation } from "react-i18next";
import { COLORS } from "../../constants/game";
import { DrawingCanvasProps, PixelData } from "./drawing-canvas.types";
import { ColorPalette } from "../color-palette";
import { styles } from "./drawing-canvas.styles";
import { CANVAS_SIZE } from "./drawing-canvas.consts";

export const DrawingCanvas: React.FC<DrawingCanvasProps> = ({
  gridSize,
  canvas,
  onCanvasChange,
  isDrawing,
  disabled = false,
}) => {
  const [selectedColor, setSelectedColor] = useState("#000000");
  const [isEraser, setIsEraser] = useState(false);

  const { t } = useTranslation();
  const pixelSize = CANVAS_SIZE / gridSize;

  const updatePixel = (x: number, y: number) => {
    if (disabled || !isDrawing) return;

    const newCanvas = canvas.map(row => [...row]);
    newCanvas[y][x] = {
      filled: isEraser ? false : true,
      color: isEraser ? "#FFFFFF" : selectedColor,
    };
    onCanvasChange(newCanvas);
  };

  const handlePixelPress = (x: number, y: number) => {
    if (disabled || !isDrawing) return;

    updatePixel(x, y);
  };

  const handleTouchEnd = () => {
    // Touch ended
  };

  const toggleEraser = () => {
    setIsEraser(!isEraser);
  };

  const renderPixel = (x: number, y: number, pixelData: PixelData) => (
    <TouchableOpacity
      key={`${x}-${y}`}
      style={[
        styles.pixel,
        {
          width: pixelSize,
          height: pixelSize,
          backgroundColor: pixelData.filled ? pixelData.color : COLORS.canvas,
          borderWidth: 0.5,
          borderColor: COLORS.grid,
        },
      ]}
      onPress={() => handlePixelPress(x, y)}
      onPressIn={() => handlePixelPress(x, y)}
      onLongPress={() => handlePixelPress(x, y)}
      activeOpacity={0.7}
      disabled={disabled || !isDrawing}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {isDrawing ? t("drawWord") : t("guessWord")}
      </Text>

      {isDrawing && (
        <View style={styles.toolsContainer}>
          <ColorPalette
            selectedColor={selectedColor}
            onColorSelect={color => {
              setSelectedColor(color);
              setIsEraser(false);
            }}
            disabled={disabled}
          />

          <TouchableOpacity
            style={[
              styles.eraserButton,
              {
                backgroundColor: isEraser ? COLORS.primary : COLORS.lightGray,
              },
            ]}
            onPress={toggleEraser}
            disabled={disabled}
          >
            <Icon
              name="eraser"
              size={20}
              color={isEraser ? COLORS.white : COLORS.dark}
            />
            <Text
              style={[
                styles.eraserText,
                { color: isEraser ? COLORS.white : COLORS.dark },
              ]}
            >
              {isEraser ? t("eraserActive") : t("eraser")}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <View
        style={[
          styles.canvas,
          {
            width: CANVAS_SIZE,
            height: CANVAS_SIZE,
          },
        ]}
        onTouchEnd={handleTouchEnd}
      >
        {canvas.map((row, y) => (
          <View key={y} style={styles.row}>
            {row.map((pixelData, x) => renderPixel(x, y, pixelData))}
          </View>
        ))}
      </View>

      <Text style={styles.instructions}>
        {isDrawing
          ? isEraser
            ? t("tapToErase")
            : t("tapToDraw")
          : t("watchAndGuess")}
      </Text>
    </View>
  );
};
