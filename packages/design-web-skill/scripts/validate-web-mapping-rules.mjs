#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { components } from "../../design-spec/spec-assets/index.ts";
import { reactMappingRules, webMappingRules } from "../skill-references/skill-assets/index.ts";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(packageRoot, "../..");
const validTargets = new Set(["vue3-tsx", "react"]);
const validRenderStrategies = new Set(["component", "manual", "service"]);
const expectedImportSource = {
  "vue3-tsx": "@sue/design-web-vue",
  react: "@sue/design-web-react",
};

const errors = [];

function extractNamedExports(source) {
  const names = new Set();

  for (const match of source.matchAll(/export\s*\{([^}]+)\}/g)) {
    for (const part of match[1].split(",")) {
      const item = part.trim();
      if (!item) {
        continue;
      }

      const renamed = item.match(/\bas\s+(\w+)\s*$/);
      if (renamed) {
        names.add(renamed[1]);
        continue;
      }

      const bare = item.match(/^(\w+)$/);
      if (bare) {
        names.add(bare[1]);
      }
    }
  }

  for (const match of source.matchAll(/export\s+const\s+(\w+)/g)) {
    names.add(match[1]);
  }

  for (const match of source.matchAll(/export\s+(?:async\s+)?function\s+(\w+)/g)) {
    names.add(match[1]);
  }

  return names;
}

async function readBarrelExports(relativePath) {
  const source = await readFile(path.join(repoRoot, relativePath), "utf8");
  return extractNamedExports(source);
}

function validateRuleSet(ruleSet, labelPrefix, barrelExports) {
  if (!validTargets.has(ruleSet.target)) {
    errors.push(`${labelPrefix}.target is invalid: ${ruleSet.target}`);
  }

  const expectedSource = expectedImportSource[ruleSet.target];
  const aliases = new Map();

  for (const [index, rule] of ruleSet.rules.entries()) {
    const label = `${labelPrefix}.rules[${index}]`;
    const component = components[rule.componentType];

    if (!component) {
      errors.push(`${label} references unknown componentType ${rule.componentType}`);
      continue;
    }

    if (rule.importSource !== expectedSource) {
      errors.push(`${label} importSource must be ${expectedSource}`);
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

    if (
      rule.renderStrategy !== "manual"
      && rule.importName
      && !barrelExports.has(rule.importName)
    ) {
      errors.push(`${label} importName ${rule.importName} is not exported by ${expectedSource}`);
    }
  }

  const covered = new Set(ruleSet.rules.map((rule) => rule.componentType));
  for (const componentType of Object.keys(components)) {
    if (!covered.has(componentType)) {
      errors.push(`${labelPrefix} is missing componentType ${componentType}`);
    }
  }

  return covered.size;
}

const [vueExports, reactExports] = await Promise.all([
  readBarrelExports("packages/design-web-vue/src/components.ts"),
  readBarrelExports("packages/design-web-react/components/index.ts"),
]);

const vueCovered = validateRuleSet(webMappingRules, "webMappingRules", vueExports);
const reactCovered = validateRuleSet(reactMappingRules, "reactMappingRules", reactExports);

if (errors.length > 0) {
  console.error(`web mapping rule validation failed with ${errors.length} error(s):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log(`web mapping rule validation passed: vue=${vueCovered} react=${reactCovered} components.`);
}
