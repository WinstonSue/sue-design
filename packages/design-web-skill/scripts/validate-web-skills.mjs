#!/usr/bin/env node

import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const allowedFrontmatterKeys = new Set(["name", "description"]);

const requiredSkills = [
  {
    file: "design-web-skill/SKILL.md",
    name: "design-web-skill",
    agentFile: "design-web-skill/agents/openai.yaml",
    promptToken: "$design-web-skill",
  },
  {
    file: "design-web-components/SKILL.md",
    name: "design-web-components",
    agentFile: "design-web-components/agents/openai.yaml",
    promptToken: "$design-web-components",
  },
];

const requiredFiles = [
  "skill-references/skill-assets/web-mapping-rules.ts",
  "skill-references/skill-assets/index.ts",
  "skill-references/skill-assets/types.ts",
  "skill-references/global-token.md",
  "skill-references/llms-semantic.md",
  "skill-references/components/button/docs.md",
  "skill-references/components/button/demo/basic.md",
  "skill-references/docs/vue/getting-started.md",
];

const forbiddenPaths = [
  "skill",
  "components-skill",
  "skill-assets",
];

function parseFrontmatter(content, label) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) {
    throw new Error(`${label} must start with valid YAML frontmatter.`);
  }

  const frontmatter = {};
  for (const line of match[1].split("\n")) {
    const item = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!item) {
      throw new Error(`${label} contains unsupported frontmatter line: ${line}`);
    }

    const [, key, rawValue] = item;
    frontmatter[key] = unquoteYamlScalar(rawValue.trim());
  }

  return frontmatter;
}

function unquoteYamlScalar(value) {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    try {
      return JSON.parse(value);
    } catch {
      return value.slice(1, -1);
    }
  }

  return value;
}

async function assertFile(relativePath) {
  const fullPath = path.join(packageRoot, ...relativePath.split("/"));
  const result = await stat(fullPath);
  if (!result.isFile()) {
    throw new Error(`${relativePath} must be a file.`);
  }
}

async function assertMissing(relativePath) {
  const fullPath = path.join(packageRoot, ...relativePath.split("/"));
  try {
    await stat(fullPath);
  } catch (error) {
    if (error?.code === "ENOENT") {
      return;
    }
    throw error;
  }

  throw new Error(`${relativePath} must not exist; use the flat design-web-skill source layout.`);
}

function validateFrontmatter(frontmatter, expectedName, label) {
  const keys = Object.keys(frontmatter);
  const unexpectedKeys = keys.filter((key) => !allowedFrontmatterKeys.has(key));
  if (unexpectedKeys.length > 0) {
    throw new Error(`${label} has unexpected frontmatter key(s): ${unexpectedKeys.join(", ")}`);
  }

  if (frontmatter.name !== expectedName) {
    throw new Error(`${label} frontmatter name must be ${expectedName}.`);
  }

  const description = frontmatter.description || "";
  if (!description) {
    throw new Error(`${label} frontmatter description is required.`);
  }

  if (description.length > 1024) {
    throw new Error(`${label} frontmatter description is too long: ${description.length}.`);
  }

  if (/[<>]/.test(description)) {
    throw new Error(`${label} frontmatter description must not contain angle brackets.`);
  }
}

async function validateSkill(skill) {
  const skillContent = await readFile(path.join(packageRoot, skill.file), "utf8");
  const frontmatter = parseFrontmatter(skillContent, skill.file);
  validateFrontmatter(frontmatter, skill.name, skill.file);

  const agentContent = await readFile(path.join(packageRoot, skill.agentFile), "utf8");
  if (!agentContent.includes("display_name:")) {
    throw new Error(`${skill.agentFile} must define interface.display_name.`);
  }
  if (!agentContent.includes("short_description:")) {
    throw new Error(`${skill.agentFile} must define interface.short_description.`);
  }
  if (!agentContent.includes(skill.promptToken)) {
    throw new Error(`${skill.agentFile} default_prompt must mention ${skill.promptToken}.`);
  }
}

async function main() {
  for (const skill of requiredSkills) {
    await validateSkill(skill);
  }

  for (const relativePath of requiredFiles) {
    await assertFile(relativePath);
  }

  for (const relativePath of forbiddenPaths) {
    await assertMissing(relativePath);
  }

  console.log(`web skill structure validation passed: ${requiredSkills.length} skills.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
