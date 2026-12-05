import type { ThemeDefinition } from "@/types/theme";

export const luxuryEditorialTheme: ThemeDefinition = {
  slug: "luxury-editorial",
  name: "Luxury Editorial",
  tagline: "Timeless Ivory & Deep Burgundy",
  description:
    "Palet hangat Ivory, Champagne Silk, Deep Burgundy, dan aksen Burnished Gold dengan bingkai lengkung editorial.",
  colors: {
    bgPrimary: "#FAF7F2",
    bgSecondary: "#EFE6D8",
    bgAccentDark: "#4A1525",
    bgCinematic: "#161618",
    textPrimary: "#161618",
    textSecondary: "#5C544D",
    textInverse: "#FAF7F2",
    accentGold: "#C5A059",
  },
  frameStyle: "arch",
  ornamentStyle: "star-hairline",
  motionPreset: "editorial-smooth",
  surface: {
    showPaperGrain: true,
    isDarkBase: false,
  },
};