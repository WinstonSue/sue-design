export type TokenValue = string | number | boolean;
export type TokenGroup = Record<string, TokenValue>;

export interface Tokens {
  source: string;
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
