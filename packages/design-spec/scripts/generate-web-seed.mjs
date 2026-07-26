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
    file: path.join(repoRoot, "packages/design-web-vue/src/theme/themes/seedTokens.generated.ts"),
  },
  {
    label: "design-web-react",
    file: path.join(repoRoot, "packages/design-web-react/components/theme/themes/seedTokens.generated.ts"),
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

function renderTokensCss() {
  const lines = [
    "/* @generated from @sue/design-spec tokens — DO NOT EDIT. */",
    ":root {",
  ];
  for (const [key, value] of Object.entries(tokens.seedTokens)) {
    if (typeof value === "boolean") continue;
    const cssName = key.replace(/([A-Z])/g, "-$1").toLowerCase();
    lines.push(`  --sue-seed-${cssName}: ${value};`);
  }
  for (const [key, value] of Object.entries(tokens.aliasTokens ?? {})) {
    if (typeof value !== "string" && typeof value !== "number") continue;
    const cssName = key.replace(/([A-Z])/g, "-$1").toLowerCase();
    lines.push(`  --sue-${cssName}: ${value};`);
  }
  lines.push("}");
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
  for (const target of targets) {
    await writeOrCheck(target.file, seedContent);
  }

  const tokensCssPath = path.join(packageRoot, "spec-assets/tokens.css");
  await writeOrCheck(tokensCssPath, renderTokensCss());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
