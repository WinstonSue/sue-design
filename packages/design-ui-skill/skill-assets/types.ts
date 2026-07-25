export type RenderMode = "INSTANCE" | "FRAME";
export type ChildLayout = "NONE" | "HORIZONTAL" | "VERTICAL";

export interface FigmaRenderRule {
  componentType: string;
  renderMode: RenderMode;
  childLayout: ChildLayout;
  fallbackToNameMatch: boolean;
  defaultVariant: string;
}

export interface FigmaRenderRules {
  description: string;
  rules: FigmaRenderRule[];
}
