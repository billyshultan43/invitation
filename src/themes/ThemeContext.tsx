"use client";

import React, { createContext, useContext } from "react";
import type { ThemeDefinition } from "@/types/theme";
import { luxuryEditorialTheme } from "./luxury-editorial";
import { buildThemeCssVariables } from "./engine";

interface ThemeContextValue {
  theme: ThemeDefinition;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: luxuryEditorialTheme,
});

interface InvitationThemeProviderProps {
  theme: ThemeDefinition;
  children: React.ReactNode;
}

export function InvitationThemeProvider({
  theme,
  children,
}: InvitationThemeProviderProps) {
  const cssVars = buildThemeCssVariables(theme);

  return (
    <ThemeContext.Provider value={{ theme }}>
      <div
        style={cssVars}
        data-theme-slug={theme.slug}
        data-frame-style={theme.frameStyle}
        data-ornament-style={theme.ornamentStyle}
        className="min-h-dvh w-full"
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useInvitationTheme(): ThemeDefinition {
  return useContext(ThemeContext).theme;
}