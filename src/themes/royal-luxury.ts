import type { ThemeDefinition } from "@/types/theme";

export const royalLuxuryTheme: ThemeDefinition = {
  slug: "royal-luxury",
  name: "Royal Luxury",
  tagline: "Imperial Emerald & Antique Gold",
  description:
    "Nuansa Emerald Gelap dan Imperial Gold dengan bingkai berornamen klasik megah serta transisi anggun.",
  colors: {
    bgPrimary: "#F7F3EB",
    bgSecondary: "#E7DEC8",
    bgAccentDark: "#18332B",
    bgCinematic: "#0E1D18",
    textPrimary: "#14221D",
    textSecondary: "#4C5B54",
    textInverse: "#F7F3EB",
    accentGold: "#D4AF37",
  },
  frameStyle: "arch",
  ornamentStyle: "royal-crest",
  motionPreset: "regal-slow",
  surface: {
    showPaperGrain: true,
    isDarkBase: false,
  },
};