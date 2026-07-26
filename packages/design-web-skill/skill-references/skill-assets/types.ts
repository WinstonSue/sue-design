export type RenderStrategy = "component" | "manual" | "service";

export interface WebMappingRule {
  componentType: string;
  aliases?: string[];
  importSource: "@sue/design-web-vue";
  importName: string | null;
  renderStrategy: RenderStrategy;
  props: Record<string, string>;
  slots: Record<string, string>;
  events: Record<string, string>;
  notes?: string;
}

export interface WebMappingRules {
  target: "vue3-tsx";
  rules: WebMappingRule[];
}
