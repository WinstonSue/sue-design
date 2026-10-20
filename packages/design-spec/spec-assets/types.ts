export type TokenValue = string | number | boolean;
export type TokenGroup = Record<string, TokenValue>;

export interface NeutralPalette {
  bgBase: string;
  textBase: string;
  shadowBase: string;
  text: readonly number[];
  fill: readonly number[];
  solid: readonly number[];
  layout: number;
  container: number;
  elevated: number;
  spotlight: number;
  border: number;
  borderSecondary: number;
  mask: number;
}

export interface ElevationLayer {
  role: 'hairline' | 'drop';
  offset: string;
  light: number;
  dark: number;
}

export interface Foundation {
  gray: { light: Record<string, string>; dark: Record<string, string> };
  alpha: { base: { light: string; dark: string }; steps: Record<string, number> };
  neutralPalette: { light: NeutralPalette; dark: NeutralPalette };
  radiusScale: Record<string, number>;
  elevation: Record<string, ElevationLayer>;
  shadow: Record<string, readonly string[]>;
  motion: { enter: string; exit: string; move: string; basic: number; relaxed: number };
  control: { size: Record<string, number>; icon: Record<string, number> };
}

export interface Tokens {
  source: string;
  foundation: Foundation;
  darkAliasTokens: TokenGroup;
  seedTokens: TokenGroup;
  aliasTokens: TokenGroup;
  componentTokens: Record<string, TokenGroup>;
}

export type VariantSchema = Record<string, string>;
export type SlotKind = "text" | "icon" | "node";

export interface SlotSpec {
  kind: SlotKind;
  targetNodeName: string;
  sourcePath: string;
}

export type SlotSchema = Record<string, SlotSpec>;
export type TokenUsage = Record<string, string>;

export interface ComponentSpec {
  componentType: string;
  variantSchema: VariantSchema;
  variants: string[];
  sizes: string[];
  states: string[];
  slotSchema: SlotSchema;
  tokenUsage: TokenUsage;
  props: string[];
}

export interface ComponentInput {
  componentType: string;
  variantSchema?: VariantSchema;
  variants: readonly string[];
  sizes?: readonly string[];
  states?: readonly string[];
  slotSchema?: SlotSchema;
  tokenUsage?: TokenUsage;
  props: readonly string[];
}
