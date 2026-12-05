import type { ThemeDefinition } from "@/types/theme";
import { darkCinematicTheme } from "./dark-cinematic";

export const javaneseRoyalNoirTheme: ThemeDefinition = {
  ...darkCinematicTheme,
  slug: "javanese-royal-noir",
  name: "Javanese Royal Noir",
  description:
    "Tema hitam pekat obsidian dan emas metalik dengan ornamen Gunungan Wayang serta pembatas Batik Kawung.",
  colors: {
    ...darkCinematicTheme.colors,
    bgPrimary: "#0A0908",
    bgSecondary: "#15120E",
    bgAccentDark: "#D4AF37",
    bgCinematic: "#050404",
    textPrimary: "#F5EFE6",
    textSecondary: "#B8AFA2",
    textInverse: "#0A0908",
    accentGold: "#D4AF37",
  },
  ornamentStyle: "javanese-noir" as ThemeDefinition["ornamentStyle"],
};