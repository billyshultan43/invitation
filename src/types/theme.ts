import type { ThemeColorTokens, ThemeConfigJSON } from "./database";

export type FrameStyle = ThemeConfigJSON["frameStyle"];
export type OrnamentStyle = ThemeConfigJSON["ornamentStyle"];
export type MotionPreset = ThemeConfigJSON["motionPreset"];

export interface ThemeDefinition {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  colors: ThemeColorTokens;
  frameStyle: FrameStyle;
  ornamentStyle: OrnamentStyle;
  motionPreset: MotionPreset;
  surface: {
    showPaperGrain: boolean;
    isDarkBase: boolean;
  };
}