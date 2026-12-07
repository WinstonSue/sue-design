#!/usr/bin/env node

import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { components, tokens } from "../spec-assets/index.ts";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetRoot = path.join(packageRoot, "spec-assets");
const forbiddenFieldNames = new Set([
  "an" + "tdvComponentId",
  "category",
  "eventMap",
  "figmaComponent",
  "figmaComponentKey",
  "id",
  "importName",
  "importSource",
  "propMap",
  "tag",
]);
const requiredComponentFields = [
  "componentType",
  "variantSchema",
  "variants",
  "sizes",
  "states",
  "slotSchema",
  "tokenUsage",
  "props",
];
const errors = [];

async function main() {
  const componentAssets = new Map();
  const tokenKeys = getTokenKeys(tokens);

  await assertNoImplementationAssets();
  await assertNoJsonAssets();
  await assertResetCss();
  assertNoForbiddenFields("tokens.ts", tokens);
  assertTokens(tokens);
  assertFoundation(tokens.foundation);
  for (const key of Object.keys(tokens.darkAliasTokens)) {
    if (!(key in tokens.aliasTokens)) errors.push(`darkAliasTokens.${key} has no light alias`);
  }

  for (const [componentName, asset] of Object.entries(components)) {
    const label = `components.${componentName}`;
    assertNoForbiddenFields(label, asset);
    assertComponent(componentName, asset);

    if (componentAssets.has(asset.componentType)) {
      errors.push(`${label} duplicates componentType ${asset.componentType}`);
    }
    componentAssets.set(asset.componentType, asset);
  }

  for (const asset of componentAssets.values()) {
    assertTokenUsage(asset, tokenKeys);
  }

  if (errors.length > 0) {
    console.error(`design-spec asset validation failed with ${errors.length} error(s):`);
    for (const error of errors) {
      console.error(`- ${error}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(`design-spec asset validation passed: ${componentAssets.size} components.`);
}

async function assertNoImplementationAssets() {
  const files = await listFiles(packageRoot);
  for (const file of files) {
    const basename = path.basename(file);
    if (basename === "mapping-rules.json" || basename === "figma-render-rules.ts") {
      errors.push(`${path.relative(packageRoot, file)} must not exist in @w-sue/design-spec`);
    }
  }
}

async function assertNoJsonAssets() {
  const files = await listFiles(assetRoot);
  for (const file of files) {
    if (file.endsWith(".json")) {
      errors.push(`${path.relative(packageRoot, file)} must be migrated to TS source assets`);
    }
  }
}

async function assertResetCss() {
  const resetPath = path.join(assetRoot, "reset.css");
  try {
    const info = await stat(resetPath);
    if (!info.isFile() || info.size === 0) {
      errors.push("spec-assets/reset.css must be a non-empty file");
      return;
    }
    const text = await readFile(resetPath, "utf8");
    if (/@import\s+['"][^'"]*design-web/.test(text)) {
      errors.push("spec-assets/reset.css must not import design-web packages");
    }
  } catch {
    errors.push("spec-assets/reset.css is required");
  }
}

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name === "node_modules" || entry.name === "dist") {
      continue;
    }

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await listFiles(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

function assertTokens(value) {
  if (!isObject(value)) {
    errors.push("tokens.ts must export an object");
    return;
  }

  for (const field of ["source", "seedTokens", "aliasTokens", "componentTokens"]) {
    if (!(field in value)) {
      errors.push(`tokens.ts is missing ${field}`);
    }
  }

  if (value.source !== "design-spec") {
    errors.push('tokens.source must be "design-spec" (SSOT)');
  }

  for (const field of ["seedTokens", "aliasTokens", "componentTokens"]) {
    if (field in value && !isObject(value[field])) {
      errors.push(`tokens.ts ${field} must be an object`);
    }
  }
}

function assertComponent(expectedType, asset) {
  const label = `components.${expectedType}`;

  if (!isObject(asset)) {
    errors.push(`${label} must be an object`);
    return;
  }

  for (const field of requiredComponentFields) {
    if (!(field in asset)) {
      errors.push(`${label} is missing ${field}`);
    }
  }

  if (asset.componentType !== expectedType) {
    errors.push(`${label} componentType must be ${expectedType}`);
  }

  for (const field of ["variants", "sizes", "states", "props"]) {
    if (!Array.isArray(asset[field])) {
      errors.push(`${label} ${field} must be an array`);
    }
  }

  for (const field of ["variantSchema", "slotSchema", "tokenUsage"]) {
    if (!isObject(asset[field])) {
      errors.push(`${label} ${field} must be an object`);
    }
  }
}

function assertTokenUsage(asset, tokenKeys) {
  for (const [usageName, tokenRef] of Object.entries(asset.tokenUsage ?? {})) {
    if (typeof tokenRef !== "string") {
      errors.push(`${asset.componentType}.tokenUsage.${usageName} must be a string`);
      continue;
    }

    if (!tokenKeys.has(tokenRef)) {
      errors.push(`${asset.componentType}.tokenUsage.${usageName} references unknown token ${tokenRef}`);
    }
  }
}

function getTokenKeys(value) {
  const keys = new Set([
    ...Object.keys(value.seedTokens ?? {}),
    ...Object.keys(value.aliasTokens ?? {}),
  ]);

  for (const [componentName, componentTokens] of Object.entries(value.componentTokens ?? {})) {
    if (!isObject(componentTokens)) {
      errors.push(`tokens.ts componentTokens.${componentName} must be an object`);
      continue;
    }

    for (const tokenName of Object.keys(componentTokens)) {
      keys.add(`${componentName}.${tokenName}`);
    }
  }

  return keys;
}

function assertNoForbiddenFields(label, value) {
  for (const key of findForbiddenFields(value)) {
    errors.push(`${label} contains forbidden downstream mapping field ${key}`);
  }
}

function findForbiddenFields(value) {
  const result = [];
  visit(value);
  return result;

  function visit(current) {
    if (Array.isArray(current)) {
      for (const child of current) {
        visit(child);
      }
      return;
    }

    if (!isObject(current)) {
      return;
    }

    for (const [key, child] of Object.entries(current)) {
      if (forbiddenFieldNames.has(key)) {
        result.push(key);
      }
      visit(child);
    }
  }
}

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

function assertFoundation(f) {
  if (!isObject(f)) { errors.push('foundation is required'); return; }
  if (JSON.stringify(Object.keys(f.gray.light)) !== JSON.stringify(Object.keys(f.gray.dark))) errors.push('gray steps must match');
  for (const mode of ['light', 'dark']) {
    if (Object.values(f.gray[mode]).some(value => !/^#[0-9a-f]{6}$/i.test(value))) errors.push(`invalid ${mode} gray`);
  }
  const radius = Object.values(f.radiusScale);
  if (radius.some((value, i) => !Number.isFinite(value) || value <= 0 || (i > 0 && value <= radius[i - 1]))) errors.push('radius must increase');
  for (const [name, layer] of Object.entries(f.elevation)) {
    if (!['hairline', 'drop'].includes(layer.role) || !/^(?:inset )?-?[\d.]+(?:px)?(?: -?[\d.]+(?:px)?){3}$/.test(layer.offset) ||
      ['light', 'dark'].some(mode => !Number.isFinite(layer[mode]) || layer[mode] < 0 || layer[mode] > 1)) errors.push(`invalid elevation ${name}`);
  }
  for (const [name, layers] of Object.entries(f.shadow)) {
    if (!layers.length || layers.some(layer => !(layer in f.elevation))) errors.push(`unknown elevation in ${name}`);
  }
  for (const mode of ['light', 'dark']) {
    const palette = f.neutralPalette[mode];
    if (palette.text.length !== 4 || palette.fill.length !== 4 || palette.solid.length !== 3) errors.push(`invalid neutralPalette ${mode}`);
  }
}
