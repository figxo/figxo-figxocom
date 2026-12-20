import React, { createContext, useContext } from "react";
import type { SeoModuleId } from "../seo/pageMeta";

export interface ToolNavigationContextValue {
  activeModule: SeoModuleId;
  navigateToModule: (moduleId: SeoModuleId) => void;
}

const defaultValue: ToolNavigationContextValue = {
  activeModule: "dashboard",
  navigateToModule: () => {},
};

export const ToolNavigationContext =
  createContext<ToolNavigationContextValue>(defaultValue);

export function useToolNavigation(): ToolNavigationContextValue {
  return useContext(ToolNavigationContext);
}
