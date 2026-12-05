import type React from "react";
import type { ThemeConfigJSON, ThemeRecord } from "@/types/database";
import type { ThemeDefinition } from "@/types/theme";
import { javaneseRoyalNoirTheme } from "./javanese-royal-noir";
import { luxuryEditorialTheme } from "./luxury-editorial";
import { royalLuxuryTheme } from "./royal-luxury";
import { modernMinimalistTheme } from "./modern-minimalist";
import { romanticFloralTheme } from "./romantic-floral";
import { darkCinematicTheme } from "./dark-cinematic";

export const THEME_PRESETS: ThemeDefinition[] = [
  javaneseRoyalNoirTheme,
  luxuryEditorialTheme,
  royalLuxuryTheme,
  modernMinimalistTheme,
  romanticFloralTheme,
  darkCinematicTheme,
];

export const THEME_REGISTRY: Record<string, ThemeDefinition> = Object.fromEntries(
  THEME_PRESETS.map((theme) => [theme.slug, theme])
);

function hexToRgba(hex: string, alpha: number): string {
  const sanitized = hex.replace("#", "").trim();
  if (sanitized.length !== 6) {
    return `rgba(197, 160, 89, ${alpha})`;
  }
  const r = parseInt(sanitized.slice(0, 2), 16);
  const g = parseInt(sanitized.slice(2, 4), 16);
  const b = parseInt(sanitized.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return `rgba(197, 160, 89, ${alpha})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function hexToRgbChannels(hex: string): string {
  const sanitized = hex.replace("#", "").trim();
  if (sanitized.length !== 6) {
    return "22 22 24";
  }
  const r = parseInt(sanitized.slice(0, 2), 16);
  const g = parseInt(sanitized.slice(2, 4), 16);
  const b = parseInt(sanitized.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return "22 22 24";
  }
  return `${r} ${g} ${b}`;
}

/**
 * Menggabungkan preset tema lokal, konfigurasi dari database Supabase,
 * serta custom_styles per undangan (jika ada).
 */
export function resolveThemeDefinition(
  themeRecord?: ThemeRecord | null,
  customStyles?: Record<string, unknown> | null
): ThemeDefinition {
  const slug = themeRecord?.slug || "javanese-royal-noir";
  const basePreset = THEME_REGISTRY[slug] || javaneseRoyalNoirTheme;
  const dbConfig = (themeRecord?.config || {}) as Partial<ThemeConfigJSON>;
  const customColors = (customStyles?.colors || {}) as Partial<ThemeDefinition["colors"]>;
  return {
    ...basePreset,
    name: themeRecord?.name || basePreset.name,
    description: themeRecord?.description || basePreset.description,
    colors: {
      ...basePreset.colors,
      ...(dbConfig.colors || {}),
      ...customColors,
    },
    frameStyle:
      (customStyles?.frameStyle as ThemeDefinition["frameStyle"]) ||
      dbConfig.frameStyle ||
      basePreset.frameStyle,
    ornamentStyle:
      (customStyles?.ornamentStyle as ThemeDefinition["ornamentStyle"]) ||
      dbConfig.ornamentStyle ||
      basePreset.ornamentStyle,
    motionPreset:
      (customStyles?.motionPreset as ThemeDefinition["motionPreset"]) ||
      dbConfig.motionPreset ||
      basePreset.motionPreset,
  };
}

/**
 * Menghasilkan CSS Custom Properties (Hex + RGB Channels) untuk container undangan
 */
export function buildThemeCssVariables(theme: ThemeDefinition): React.CSSProperties {
  return {
    "--bg-primary": theme.colors.bgPrimary,
    "--bg-secondary": theme.colors.bgSecondary,
    "--bg-accent-dark": theme.colors.bgAccentDark,
    "--bg-cinematic": theme.colors.bgCinematic,
    "--text-primary": theme.colors.textPrimary,
    "--text-secondary": theme.colors.textSecondary,
    "--text-inverse": theme.colors.textInverse,
    "--accent-gold": theme.colors.accentGold,

    "--bg-primary-rgb": hexToRgbChannels(theme.colors.bgPrimary),
    "--bg-secondary-rgb": hexToRgbChannels(theme.colors.bgSecondary),
    "--bg-accent-dark-rgb": hexToRgbChannels(theme.colors.bgAccentDark),
    "--bg-cinematic-rgb": hexToRgbChannels(theme.colors.bgCinematic),
    "--text-primary-rgb": hexToRgbChannels(theme.colors.textPrimary),
    "--text-secondary-rgb": hexToRgbChannels(theme.colors.textSecondary),
    "--text-inverse-rgb": hexToRgbChannels(theme.colors.textInverse),
    "--accent-gold-rgb": hexToRgbChannels(theme.colors.accentGold),

    "--border-hairline": hexToRgba(theme.colors.accentGold, 0.38),
  } as React.CSSProperties;
}