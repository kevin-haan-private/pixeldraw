import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { Icon } from "../icon";
import { useTranslation } from "react-i18next";
import { COLOR_PALETTE } from "../../constants/game";
import { ColorPaletteProps } from "./color-palette.types";
import { styles } from "./color-palette.styles";

export const ColorPalette: React.FC<ColorPaletteProps> = ({
  selectedColor,
  onColorSelect,
  disabled = false,
}) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("colors")}</Text>
      <View style={styles.paletteContainer}>
        {COLOR_PALETTE.map(colorItem => (
          <TouchableOpacity
            key={colorItem.color}
            style={[
              styles.colorButton,
              {
                backgroundColor: colorItem.color,
                borderColor:
                  selectedColor === colorItem.color ? "#4A90E2" : "#E0E0E0",
                borderWidth: selectedColor === colorItem.color ? 3 : 1,
                opacity: disabled ? 0.5 : 1,
              },
            ]}
            onPress={() => !disabled && onColorSelect(colorItem.color)}
            disabled={disabled}
          >
            {selectedColor === colorItem.color && (
              <View style={styles.selectedIndicator}>
                <Icon name="checkmark" size={16} color="#FFFFFF" />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
