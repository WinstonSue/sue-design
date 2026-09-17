#!/usr/bin/env node

import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillRoot = path.join(packageRoot, "skill");
const referencesRoot = path.join(skillRoot, "references");
const skillFile = path.join(skillRoot, "SKILL.md");
const srcIndexFile = path.join(packageRoot, "src/index.ts");
const allowedFrontmatterKeys = new Set(["name", "description"]);

const requiredScenarioHeadings = [
  "## 业务目标",
  "## 场景结构",
  "## 核心交互",
  "## 状态与数据流",
  "## Sue 组件组合",
  "## 复用建议",
  "## 反模式",
  "## 本场景相关 `PATTERNS.md` / `code/` 链接",
];

const legacyBusinessScenariosName = ["ant", "design", "pro", "business", "scenarios"].join("-");

const forbiddenFlatReferenceNames = [
  legacyBusinessScenariosName,
  "data-workflows",
  "forms-and-overlays",
  "layout-and-navigation",
  "page-patterns",
  "pro-patterns",
];

const forbiddenRoutePatterns = [
  /upstreamRoutes/,
  /\/dashboard\//,
  /\/form\//,
  /\/exception\//,
  /references\/(?:user-login|user-register|user-register-result|admin-permission|list-table|list-basic|list-card|search-articles|search-projects|search-applications|profile-basic|profile-advanced|result-success|result-fail|account-center|account-settings|welcome|chatbot-assistant)\//,
];

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) {
    throw new Error("SKILL.md must start with YAML frontmatter.");
  }

  const frontmatter = {};
  for (const line of match[1].split("\n")) {
    const item = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!item) continue;
    const [, key, rawValue] = item;
    frontmatter[key] = unquote(rawValue.trim());
  }
  return frontmatter;
}

function unquote(value) {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

async function assertFile(relativePath) {
  const target = path.join(skillRoot, ...relativePath.split("/"));
  const result = await stat(target);
  if (!result.isFile()) {
    throw new Error(`${relativePath} must be a file.`);
  }
}

async function assertDirectory(target) {
  const result = await stat(target);
  if (!result.isDirectory()) {
    throw new Error(`${path.relative(skillRoot, target)} must be a directory.`);
  }
}

async function pathExists(target) {
  try {
    await stat(target);
    return true;
  } catch (error) {
    if (error?.code === "ENOENT") {
      return false;
    }
    throw error;
  }
}

async function collectEntries(rootDir) {
  const entries = [];

  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      entries.push({ entry, fullPath });
      if (entry.isDirectory()) {
        await walk(fullPath);
      }
    }
  }

  await walk(rootDir);
  return entries;
}

function scenarioSlugFromReferencePath(fullPath) {
  const relative = path.relative(referencesRoot, fullPath).split(path.sep);
  return relative[0];
}

function extractStringValues(source, propertyName) {
  const values = [];
  const singleValuePattern = new RegExp(`${propertyName}:\\s*"([^"]+)"`, "g");
  const arrayPattern = new RegExp(`${propertyName}:\\s*\\[([^\\]]*)\\]`, "g");

  for (const match of source.matchAll(singleValuePattern)) {
    values.push(match[1]);
  }

  for (const match of source.matchAll(arrayPattern)) {
    for (const valueMatch of match[1].matchAll(/"([^"]+)"/g)) {
      values.push(valueMatch[1]);
    }
  }

  return values;
}

function assertNoForbiddenPatterns(label, content) {
  for (const pattern of forbiddenRoutePatterns) {
    if (pattern.test(content)) {
      throw new Error(`${label} contains forbidden route-bound pattern: ${pattern}`);
    }
  }
}

async function main() {
  const content = await readFile(skillFile, "utf8");
  const srcIndex = await readFile(srcIndexFile, "utf8");
  const frontmatter = parseFrontmatter(content);
  const unexpectedKeys = Object.keys(frontmatter).filter((key) => !allowedFrontmatterKeys.has(key));
  if (unexpectedKeys.length > 0) {
    throw new Error(`SKILL.md has unexpected frontmatter key(s): ${unexpectedKeys.join(", ")}`);
  }

  if (frontmatter.name !== "design-web-scenarios") {
    throw new Error("SKILL.md frontmatter name must be design-web-scenarios.");
  }

  const description = frontmatter.description || "";
  if (!description) {
    throw new Error("SKILL.md frontmatter description is required.");
  }
  if (description.length > 1024) {
    throw new Error(`SKILL.md description is too long: ${description.length}.`);
  }
  if (/[<>]/.test(description)) {
    throw new Error("SKILL.md description must not contain angle brackets.");
  }

  await assertDirectory(referencesRoot);

  const entries = await collectEntries(referencesRoot);
  const scenarioDirs = (await readdir(referencesRoot, { withFileTypes: true }))
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)
    .sort();
  const knownScenarioSet = new Set(scenarioDirs);

  for (const fileName of forbiddenFlatReferenceNames.map(name => `${name}.md`)) {
    if (await pathExists(path.join(referencesRoot, fileName))) {
      throw new Error(`旧扁平 reference 仍存在：references/${fileName}`);
    }
    if (content.includes(fileName) || srcIndex.includes(fileName)) {
      throw new Error(`Skill files must not reference old flat file ${fileName}.`);
    }
  }

  for (const scenario of scenarioDirs) {
    const scenarioFile = path.join(referencesRoot, scenario, "SCENARIO.md");
    if (!(await pathExists(scenarioFile))) {
      throw new Error(`references/${scenario}/SCENARIO.md is required.`);
    }

    const scenarioContent = await readFile(scenarioFile, "utf8");
    for (const heading of requiredScenarioHeadings) {
      if (!scenarioContent.includes(heading)) {
        throw new Error(`references/${scenario}/SCENARIO.md missing heading: ${heading}`);
      }
    }
    if (!content.includes(`references/${scenario}/SCENARIO.md`)) {
      throw new Error(`SKILL.md must link references/${scenario}/SCENARIO.md.`);
    }
    if (!srcIndex.includes(`references/${scenario}/SCENARIO.md`)) {
      throw new Error(`src/index.ts must reference references/${scenario}/SCENARIO.md.`);
    }
    assertNoForbiddenPatterns(`references/${scenario}/SCENARIO.md`, scenarioContent);
  }

  for (const { entry, fullPath } of entries) {
    const relative = path.relative(referencesRoot, fullPath).split(path.sep).join("/");
    const slug = scenarioSlugFromReferencePath(fullPath);

    if (!knownScenarioSet.has(slug)) {
      throw new Error(`references/${relative} is outside a known scenario directory.`);
    }

    if (entry.isFile() && entry.name.endsWith(".md") && !["SCENARIO.md", "PATTERNS.md"].includes(entry.name)) {
      throw new Error(`Markdown reference must be SCENARIO.md or PATTERNS.md inside a scenario directory: ${relative}`);
    }

    if (entry.isFile() && entry.name === "PATTERNS.md" && path.basename(path.dirname(fullPath)) !== slug) {
      throw new Error(`PATTERNS.md must live directly inside its scenario directory: ${relative}`);
    }

    if (entry.isDirectory() && entry.name === "code" && path.basename(path.dirname(fullPath)) !== slug) {
      throw new Error(`code/ must live directly inside its scenario directory: ${relative}`);
    }
  }

  assertNoForbiddenPatterns("SKILL.md", content);
  assertNoForbiddenPatterns("src/index.ts", srcIndex);

  const referencedFiles = [
    ...extractStringValues(srcIndex, "skillReference"),
    ...extractStringValues(srcIndex, "codeReferences"),
  ];

  for (const reference of referencedFiles) {
    const target = path.join(skillRoot, ...reference.split("/"));
    if (!(await pathExists(target))) {
      throw new Error(`src/index.ts references missing skill file: ${reference}`);
    }
  }

  for (const scenario of scenarioDirs) {
    const patternsFile = path.join(referencesRoot, scenario, "PATTERNS.md");
    const patternsContent = await readFile(patternsFile, "utf8");
    const codeDir = path.join(referencesRoot, scenario, "code");
    const codeFiles = (await pathExists(codeDir))
      ? (await readdir(codeDir)).filter((name) => /\.(tsx|ts|jsx|js)$/.test(name))
      : [];
    const hasReactCode = codeFiles.some((name) => /\.react\.(tsx|ts)$/.test(name));
    if (!hasReactCode && !patternsContent.includes("## React recipe")) {
      throw new Error(`references/${scenario} must provide a React recipe in PATTERNS.md or code/*.react.ts(x)`);
    }

    for (const fileName of codeFiles) {
      const relative = `references/${scenario}/code/${fileName}`;
      const isReactCode = /\.react\.(tsx|ts)$/.test(fileName);
      const isVueCode = /\.vue\.(tsx|ts)$/.test(fileName);
      if (!isReactCode && !isVueCode) {
        throw new Error(`${relative} must use *.vue.ts(x) or *.react.ts(x).`);
      }
      const codeContent = await readFile(path.join(codeDir, fileName), "utf8");
      if (isReactCode) {
        if (/@sue\/design-web-vue/.test(codeContent) || /from ["']vue["']/.test(codeContent)) {
          throw new Error(`${relative} is a React recipe but contains Vue imports.`);
        }
      }
      if (isVueCode) {
        if (/@sue\/design-web-react/.test(codeContent) || /from ["']react["']/.test(codeContent)) {
          throw new Error(`${relative} is a Vue recipe but contains React imports.`);
        }
      }
    }
  }

  console.log("design-web-scenarios skill is valid.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
