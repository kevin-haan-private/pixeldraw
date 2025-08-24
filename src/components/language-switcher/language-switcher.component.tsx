import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { Icon } from "../icon";
import { useTranslation } from "react-i18next";
import { LanguageSwitcherProps } from "./language-switcher.types";
import { styles } from "./language-switcher.styles";
import { setStoredLanguage } from "../../i18n";

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  onLanguageChange,
}) => {
  const { i18n, t } = useTranslation();

  const toggleLanguage = () => {
    const newLanguage = i18n.language === "de" ? "en" : "de";
    i18n.changeLanguage(newLanguage);
    setStoredLanguage();
    onLanguageChange?.(newLanguage);
  };

  const currentLanguage = i18n.language === "de" ? t("german") : t("english");

  return (
    <TouchableOpacity style={styles.container} onPress={toggleLanguage}>
      <Icon name="language" size={20} color="#FFFFFF" />
      <Text style={styles.buttonText}>{currentLanguage}</Text>
    </TouchableOpacity>
  );
};
