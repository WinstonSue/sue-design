#!/usr/bin/env node

import { components } from "../../design-spec/spec-assets/index.ts";
import { figmaRenderRules } from "../skill-assets/index.ts";

const validRenderModes = new Set(["INSTANCE", "FRAME"]);
const validChildLayouts = new Set(["NONE", "HORIZONTAL", "VERTICAL"]);
const errors = [];

for (const [index, rule] of figmaRenderRules.rules.entries()) {
  const label = `figmaRenderRules.rules[${index}]`;
  const component = components[rule.componentType];

  if (!component) {
    errors.push(`${label} references unknown componentType ${rule.componentType}`);
    continue;
  }

  if (!validRenderModes.has(rule.renderMode)) {
    errors.push(`${label} renderMode is invalid: ${rule.renderMode}`);
  }

  if (!validChildLayouts.has(rule.childLayout)) {
    errors.push(`${label} childLayout is invalid: ${rule.childLayout}`);
  }

  if (typeof rule.fallbackToNameMatch !== "boolean") {
    errors.push(`${label} fallbackToNameMatch must be boolean`);
  }

  if (!component.variants.includes(rule.defaultVariant)) {
    errors.push(`${label} defaultVariant ${rule.defaultVariant} is not defined by ${rule.componentType}`);
  }
}

const covered = new Set(figmaRenderRules.rules.map((rule) => rule.componentType));
for (const componentType of Object.keys(components)) {
  if (!covered.has(componentType)) {
    errors.push(`figmaRenderRules is missing componentType ${componentType}`);
  }
}

if (errors.length > 0) {
  console.error(`figma render rule validation failed with ${errors.length} error(s):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log(`figma render rule validation passed: ${covered.size} components.`);
}
