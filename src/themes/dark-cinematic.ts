import type { ThemeDefinition } from "@/types/theme";

export const darkCinematicTheme: ThemeDefinition = {
  slug: "dark-cinematic",
  name: "Dark Cinematic",
  tagline: "Obsidian Noir & Champagne Glow",
  description:
    "Atmosfer malam Obsidian Gelap dengan sorotan Champagne Gold dan bingkai editorial tegas ala film sinematik.",
  colors: {
    bgPrimary: "#121214",
    bgSecondary: "#1C1C20",
    bgAccentDark: "#2A1219",
    bgCinematic: "#09090B",
    textPrimary: "#F5F1EA",
    textSecondary: "#A89F94",
    textInverse: "#F5F1EA",
    accentGold: "#D6B36A",
  },
  frameStyle: "sharp-frame",
  ornamentStyle: "cinematic-glow",
  motionPreset: "regal-slow",
  surface: {
    showPaperGrain: false,
    isDarkBase: true,
  },
};