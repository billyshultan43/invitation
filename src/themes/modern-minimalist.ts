import type { ThemeDefinition } from "@/types/theme";

export const modernMinimalistTheme: ThemeDefinition = {
  slug: "modern-minimalist",
  name: "Modern Minimalist",
  tagline: "Pure Alabaster & Architectural Slate",
  description:
    "Kontras bersih Alabaster Putih dan Slate Hitam dengan bingkai persegi panjang modern dan ritme animasi presisi.",
  colors: {
    bgPrimary: "#FFFFFF",
    bgSecondary: "#F3F3F1",
    bgAccentDark: "#18181B",
    bgCinematic: "#09090B",
    textPrimary: "#18181B",
    textSecondary: "#52525B",
    textInverse: "#FFFFFF",
    accentGold: "#A1824A",
  },
  frameStyle: "editorial-rect",
  ornamentStyle: "minimal-line",
  motionPreset: "crisp-snap",
  surface: {
    showPaperGrain: false,
    isDarkBase: false,
  },
};