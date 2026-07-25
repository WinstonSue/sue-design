import type { ComponentInput, ComponentSpec, VariantSchema } from "./types.ts";

export const variantSchemas = {
  type: { variant: "Type", size: "Size", state: "State" },
  placement: { variant: "Placement", size: "Size", state: "State" },
  direction: { variant: "Direction", size: "Size", state: "State" },
  mode: { variant: "Mode", size: "Size", state: "State" },
  layout: { variant: "Layout", size: "Size", state: "State" },
  picker: { variant: "Picker", size: "Size", state: "State" },
  trigger: { variant: "Trigger", size: "Size", state: "State" },
  theme: { variant: "Theme", size: "Size", state: "State" },
  status: { variant: "Status", size: "Size", state: "State" },
} satisfies Record<string, VariantSchema>;

export const sizePresets = {
  standard: ["sm", "md", "lg"],
  mediumLarge: ["md", "lg"],
  smallMedium: ["sm", "md"],
  mediumOnly: ["md"],
  extended: ["sm", "md", "lg", "xl"],
} as const;

export const statePresets = {
  defaultOnly: ["default"],
  formControl: ["default", "focus", "disabled", "error"],
  disabledOnly: ["default", "disabled"],
  openOnly: ["default", "open"],
  activeDisabled: ["default", "active", "disabled"],
  activeOnly: ["default", "active"],
  loadingOnly: ["default", "loading"],
  selectedDisabled: ["default", "selected", "disabled"],
} as const;

export function defineComponent(input: ComponentInput): ComponentSpec {
  return {
    componentType: input.componentType,
    variantSchema: { ...(input.variantSchema ?? variantSchemas.type) },
    variants: [...input.variants],
    sizes: [...(input.sizes ?? sizePresets.standard)],
    states: [...(input.states ?? statePresets.defaultOnly)],
    slotSchema: cloneRecord(input.slotSchema ?? {}),
    tokenUsage: { ...(input.tokenUsage ?? {}) },
    props: [...input.props],
  };
}

function cloneRecord<T extends object>(value: Record<string, T>): Record<string, T> {
  return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, { ...child }]));
}
