#!/usr/bin/env node
/**
 * Generate seedTokens fragments for design-web-vue / design-web-react from design-spec SSOT.
 * Usage:
 *   node scripts/generate-web-seed.mjs           # write files
 *   node scripts/generate-web-seed.mjs --check   # exit 1 if drift
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { tokens } from "../spec-assets/index.ts";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(packageRoot, "../..");
const checkOnly = process.argv.includes("--check");

  const targets = [
  {
    label: "design-web-vue",
    seed: path.join(repoRoot, "packages/design-web-vue/src/theme/themes/seedTokens.generated.ts"),
    shadow: path.join(repoRoot, "packages/design-web-vue/src/theme/themes/shadowLayers.generated.ts"),
  },
  {
    label: "design-web-react",
    seed: path.join(repoRoot, "packages/design-web-react/components/theme/themes/seedTokens.generated.ts"),
    shadow: path.join(repoRoot, "packages/design-web-react/components/theme/themes/shadowLayers.generated.ts"),
  },
];

function serializeValue(value) {
  if (typeof value === "string") {
    if (value.includes("\n")) {
      return `\`${value.replace(/`/g, "\\`")}\``;
    }
    return JSON.stringify(value);
  }
  return JSON.stringify(value);
}

function renderGenerated() {
  const lines = [
    "/* eslint-disable */",
    "/**",
    " * @generated from @sue/design-spec seedTokens — DO NOT EDIT.",
    " * Regenerate: pnpm --filter @sue/design-spec run generate:web-seed",
    " */",
    "export const specSeedTokens = {",
  ];

  for (const [key, value] of Object.entries(tokens.seedTokens)) {
    lines.push(`  ${key}: ${serializeValue(value)},`);
  }

  lines.push("} as const;");
  lines.push("");
  return `${lines.join("\n")}\n`;
}

function token2CSSVar(token, prefix = "") {
  const body = `${prefix ? `${prefix}-` : ""}${token}`
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z0-9]+)/g, "$1-$2")
    .replace(/([a-z])([A-Z0-9])/g, "$1-$2")
    .toLowerCase();
  return `--${body}`;
}

function legacyCssName(key) {
  return key.replace(/([A-Z])/g, "-$1").toLowerCase();
}

function numericUnit(key) {
  if (
    /^(lineHeight|opacity|zIndex|fontWeight)/.test(key) ||
    key === "motionUnit" ||
    key === "motionBase"
  ) {
    return "unitless";
  }
  if (/Duration$/.test(key) || key.startsWith("motionDuration")) {
    return "s";
  }
  if (
    /^(fontSize|size|borderRadius|controlHeight|controlPadding|padding|margin|lineWidth|screen)/.test(key) ||
    key === "controlOutlineWidth" ||
    key === "sizeUnit" ||
    key === "sizeStep" ||
    key === "sizePopupArrow"
  ) {
    return "px";
  }
  throw new Error(`[generate-web-seed] unclassified numeric token: ${key}`);
}

function serializeCssValue(key, value) {
  if (typeof value !== "number") return String(value);
  const unit = numericUnit(key);
  if (unit === "px") return `${value}px`;
  if (unit === "s") return `${value}s`;
  return String(value);
}

function splitTopLevel(value) {
  const parts = [];
  let current = "";
  let depth = 0;
  for (const char of String(value)) {
    if (char === "(") depth += 1;
    if (char === ")") depth -= 1;
    if (char === "," && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = "";
      continue;
    }
    current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function parseShadowLayers(value) {
  return splitTopLevel(value)
    .map((part) => {
      const match = part.match(/^(.*)\s+rgba\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*([\d.]+)\s*\)$/);
      if (!match) {
        throw new Error(`[generate-web-seed] cannot parse shadow layer: ${part}`);
      }
      return { offset: match[1].trim(), alpha: Number(match[2]) };
    });
}

function renderShadowLayers() {
  const names = ["boxShadow", "boxShadowSecondary", "boxShadowTertiary"];
  const lines = [
    "/* eslint-disable */",
    "/**",
    " * @generated from @sue/design-spec alias shadow tokens — DO NOT EDIT.",
    " * Regenerate: pnpm --filter @sue/design-spec run generate:web-seed",
    " */",
    "export const shadowLayers = {",
  ];
  for (const name of names) {
    const layers = parseShadowLayers(tokens.aliasTokens[name]);
    lines.push(`  ${name}: [`);
    for (const layer of layers) {
      lines.push(`    { offset: ${JSON.stringify(layer.offset)}, alpha: ${layer.alpha} },`);
    }
    lines.push("  ],");
  }
  lines.push("} as const;");
  lines.push("");
  return `${lines.join("\n")}\n`;
}

function foundationCss(mode) {
  const f = tokens.foundation;
  const lines = [];
  const put = (name, value) => lines.push(`  --sue-${name}: ${value};`);
  const rgb = mode === 'light' ? '13, 13, 13' : '255, 255, 255';
  for (const [step, value] of Object.entries(f.gray[mode])) put(`gray-${step}`, value);
  put('alpha-base', f.alpha.base[mode]);
  for (const [step, value] of Object.entries(f.alpha.steps)) {
    put(`alpha-${step}`, `rgba(${rgb}, ${value})`);
    put(`alpha-${step}-opacity`, value);
  }
  for (const [step, value] of Object.entries(f.radiusScale)) put(`radius-${step}`, `${value}px`);
  put('shadow-hairline-width', '1px');
  for (const [name, layer] of Object.entries(f.elevation)) {
    const color = layer.role === 'hairline' && mode === 'dark' ? '255, 255, 255' : '0, 0, 0';
    const offset = layer.role === 'hairline' ? '0 0 0 var(--sue-shadow-hairline-width)' : layer.offset;
    put(`elevation-${name}`, `${offset} rgba(${color}, ${layer[mode]})`);
  }
  put('shadow-hairline', 'var(--sue-elevation-hairline)');
  for (const [name, value] of Object.entries(f.motion)) put(`motion-${name}`, typeof value === 'number' ? `${value}ms` : value);
  for (const [kind, scale] of Object.entries(f.control))
    for (const [size, value] of Object.entries(scale)) put(`control-${kind}-${size}`, `${value}px`);
  return lines;
}

function renderTokensCss() {
  const lines = [
    "/* @generated from @sue/design-spec tokens — DO NOT EDIT. */",
    ":root, [data-theme=\"light\"] {",
    ...foundationCss("light"),
  ];
  for (const [key, value] of Object.entries(tokens.seedTokens)) {
    if (typeof value === "boolean") continue;
    lines.push(`  ${token2CSSVar(key, "sue-seed")}: ${serializeCssValue(key, value)};`);
  }
  for (const [key, value] of Object.entries(tokens.aliasTokens ?? {})) {
    if (typeof value !== "string" && typeof value !== "number") continue;
    lines.push(`  ${token2CSSVar(key, "sue")}: ${serializeCssValue(key, value)};`);
  }
  lines.push("}", '[data-theme="dark"] {', ...foundationCss("dark"));
  for (const [key, value] of Object.entries(tokens.darkAliasTokens)) {
    if (typeof value === "string" || typeof value === "number")
      lines.push(`  ${token2CSSVar(key, "sue")}: ${serializeCssValue(key, value)};`);
  }
  lines.push("}", "@media (resolution >= 1.5dppx) {", ':root, [data-theme] { --sue-shadow-hairline-width: 0.5px; }', "}", "");
  return `${lines.join("\n")}\n`;
}

function renderCssRenameMap() {
  const lines = [
    "# tokens.css 变量替换",
    "",
    "旧名称按每个大写字母拆开，和运行时 `token2CSSVar` 不一致。下表只列出名称发生变化的别名 token。数值 token 同时补上 `px` / `s` / 无单位。",
    "",
    "| 旧变量 | 新变量 |",
    "| --- | --- |",
  ];
  for (const key of Object.keys(tokens.aliasTokens ?? {})) {
    const previous = `--sue-${legacyCssName(key)}`;
    const next = token2CSSVar(key, "sue");
    if (previous !== next) {
      lines.push(`| \`${previous}\` | \`${next}\` |`);
    }
  }
  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function writeOrCheck(file, content) {
  await mkdir(path.dirname(file), { recursive: true });
  if (checkOnly) {
    let existing = "";
    try {
      existing = await readFile(file, "utf8");
    } catch {
      console.error(`[generate-web-seed] missing ${file}`);
      process.exitCode = 1;
      return;
    }
    if (existing !== content) {
      console.error(`[generate-web-seed] drift detected: ${file}`);
      process.exitCode = 1;
    }
    return;
  }
  await writeFile(file, content, "utf8");
  console.log(`[generate-web-seed] wrote ${path.relative(repoRoot, file)}`);
}

async function main() {
  if (tokens.source !== "design-spec") {
    console.error('tokens.source must be "design-spec"');
    process.exitCode = 1;
    return;
  }

  const seedContent = renderGenerated();
  const shadowContent = renderShadowLayers();
  for (const target of targets) {
    await writeOrCheck(target.seed, seedContent);
    await writeOrCheck(target.shadow, shadowContent);
  }

  const tokensCssPath = path.join(packageRoot, "spec-assets/tokens.css");
  await writeOrCheck(tokensCssPath, renderTokensCss());
  const renameMapPath = path.join(repoRoot, "docs/reliability/tokens-css-renames.md");
  await writeOrCheck(renameMapPath, renderCssRenameMap());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
