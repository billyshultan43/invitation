import type { ThemeDefinition } from "@/types/theme";
import { royalLuxuryTheme } from "./royal-luxury";

export const luxuryEditorialTheme: ThemeDefinition = {
  ...royalLuxuryTheme,
  slug: "luxury-editorial",
  name: "Formal",
  concept: "formal",
  description:
    "Nuansa krem hangat dan beludru olive klasik dengan amplop segel lilin, bingkai ukir, dan tipografi kaligrafi formal.",
  colors: {
    bgPrimary: "#F6EAD4",
    bgSecondary: "#EDE0C8",
    bgAccentDark: "#525B3E",
    bgCinematic: "#3E462E",
    textPrimary: "#3A3629",
    textSecondary: "#6B6654",
    textInverse: "#F6EAD4",
    accentGold: "#B5A48B",
  },
  frameStyle: "arch",
  ornamentStyle: "minimal-line",
  motionPreset: "editorial-smooth",
};