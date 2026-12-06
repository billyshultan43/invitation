import type { ThemeDefinition } from "@/types/theme";

export const romanticFloralTheme: ThemeDefinition = {
  slug: "romantic-floral",
  concept: "outdoor",
  name: "Outdoor",
  tagline: "Konsep Outdoor • Coastal Mist & Slate Blue",
  description:
    "Konsep outdoor bernuansa pantai dan langit senja lembut dengan kartu kaca transparan (frosted glass), palet biru-slate tenang, serta galeri terbuka.",
  colors: {
    bgPrimary: "#E8EFF1",
    bgSecondary: "#F4EFE6",
    bgAccentDark: "#5A7787",
    bgCinematic: "#3E5663",
    textPrimary: "#2D3E48",
    textSecondary: "#5A7787",
    textInverse: "#FFFFFF",
    accentGold: "#5A7787",
  },
  frameStyle: "editorial-rect",
  ornamentStyle: "minimal-line",
  motionPreset: "editorial-smooth",
  surface: {
    showPaperGrain: false,
    isDarkBase: false,
  },
};