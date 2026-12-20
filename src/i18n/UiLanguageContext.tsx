import React, { createContext, useContext } from "react";

export type UiLanguage = "id" | "en";

export interface UiLanguageContextValue {
  lang: UiLanguage;
  isEn: boolean;
  setLang: (lang: UiLanguage) => void;
  tr: (idText: string, enText: string) => string;
}

const defaultValue: UiLanguageContextValue = {
  lang: "en",
  isEn: true,
  setLang: () => {},
  tr: (_idText: string, enText: string) => enText,
};

export const UiLanguageContext =
  createContext<UiLanguageContextValue>(defaultValue);

export function useUiLanguage(): UiLanguageContextValue {
  return useContext(UiLanguageContext);
}
