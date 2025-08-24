import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { resources } from "./resources";

export const getStoredLanguage = async (): Promise<string> => {
  return "de";
};

export const setStoredLanguage = async (): Promise<void> => {
};

i18n.use(initReactI18next).init({
  resources,
  lng: "de",
  fallbackLng: "de",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
