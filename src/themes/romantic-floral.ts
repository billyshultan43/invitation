import type { ThemeDefinition } from "@/types/theme";

export const romanticFloralTheme: ThemeDefinition = {
  slug: "romantic-floral",
  name: "Romantic Floral",
  tagline: "Soft Blush & Dusty Rose",
  description:
    "Sentuhan Soft Blush, Warm Cream, dan Dusty Rose dengan bingkai oval lembut dan ornamen botanikal.",
  colors: {
    bgPrimary: "#FDF8F6",
    bgSecondary: "#F5E6E1",
    bgAccentDark: "#6E3540",
    bgCinematic: "#2A161A",
    textPrimary: "#2C1D20",
    textSecondary: "#6D565B",
    textInverse: "#FDF8F6",
    accentGold: "#C7927E",
  },
  frameStyle: "oval",
  ornamentStyle: "botanical-line",
  motionPreset: "editorial-smooth",
  surface: {
    showPaperGrain: true,
    isDarkBase: false,
  },
};