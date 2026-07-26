#!/usr/bin/env node

import { components } from "../../design-spec/spec-assets/index.ts";
import { webMappingRules } from "../skill-references/skill-assets/index.ts";

const validTargets = new Set(["vue3-tsx"]);
const validRenderStrategies = new Set(["component", "manual", "service"]);
const errors = [];
const aliases = new Map();

if (!validTargets.has(webMappingRules.target)) {
  errors.push(`webMappingRules.target is invalid: ${webMappingRules.target}`);
}

for (const [index, rule] of webMappingRules.rules.entries()) {
  const label = `webMappingRules.rules[${index}]`;
  const component = components[rule.componentType];

  if (!component) {
    errors.push(`${label} references unknown componentType ${rule.componentType}`);
    continue;
  }

  if (rule.importSource !== "@sue/design-web-vue") {
    errors.push(`${label} importSource must be @sue/design-web-vue`);
  }

  if (!validRenderStrategies.has(rule.renderStrategy)) {
    errors.push(`${label} renderStrategy is invalid: ${rule.renderStrategy}`);
  }

  if (rule.aliases !== undefined && !Array.isArray(rule.aliases)) {
    errors.push(`${label} aliases must be an array when present`);
  }

  for (const alias of rule.aliases ?? []) {
    if (typeof alias !== "string" || alias.trim().length === 0) {
      errors.push(`${label} contains an invalid alias`);
      continue;
    }

    const previous = aliases.get(alias);
    if (previous) {
      errors.push(`${label} duplicates alias ${alias} already used by ${previous}`);
      continue;
    }

    aliases.set(alias, rule.componentType);
  }

  if (rule.renderStrategy === "component" && !rule.importName) {
    errors.push(`${label} component strategy requires importName`);
  }
}

const covered = new Set(webMappingRules.rules.map((rule) => rule.componentType));
for (const componentType of Object.keys(components)) {
  if (!covered.has(componentType)) {
    errors.push(`webMappingRules is missing componentType ${componentType}`);
  }
}

if (errors.length > 0) {
  console.error(`web mapping rule validation failed with ${errors.length} error(s):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log(`web mapping rule validation passed: ${covered.size} components.`);
}
