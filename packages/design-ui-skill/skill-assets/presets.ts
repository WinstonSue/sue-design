import type { ChildLayout, FigmaRenderRule, RenderMode } from "./types.ts";

export function renderRuleGroup(
  defaults: { renderMode: RenderMode; childLayout: ChildLayout; fallbackToNameMatch: boolean },
  rules: readonly (readonly [componentType: string, defaultVariant: string])[],
): FigmaRenderRule[] {
  return rules.map(([componentType, defaultVariant]) => ({
    componentType,
    ...defaults,
    defaultVariant,
  }));
}
