import type { ThemeDefinition } from "@/types/theme";
import { darkCinematicTheme } from "./dark-cinematic";

export const javaneseRoyalNoirTheme: ThemeDefinition = {
  ...darkCinematicTheme,
  slug: "javanese-royal-noir",
  concept: "adat",
  name: "Tema Adat",
  tagline: "Konsep Adat • Royal Noir & Emas Klasik",
  description:
    "Tema konsep busana adat dengan latar hitam pekat obsidian, aksen emas metalik, ornamen Gunungan, serta pembatas motif tradisional.",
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