import React, { createContext, useContext } from "react";

export type UiLanguage = "id" | "en";

export interface UiLanguageContextValue {
  lang: UiLanguage;
  isEn: boolean;
  setLang: (lang: UiLanguage) => void;
  tr: (idText: string, enText: string) => string;
}

const defaultValue: UiLanguageContextValue = {
  lang: "id",
  isEn: false,
  setLang: () => {},
  tr: (idText: string) => idText,
};

export const UiLanguageContext =
  createContext<UiLanguageContextValue>(defaultValue);

export function useUiLanguage(): UiLanguageContextValue {
  return useContext(UiLanguageContext);
}
