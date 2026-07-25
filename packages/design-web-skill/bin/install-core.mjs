#!/usr/bin/env node

import { cp, mkdir, readdir, readFile, rm, stat } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";

const agentTargets = {
  codex: { directory: ".codex", label: "Codex" },
  cursor: { directory: ".cursor", label: "Cursor" },
  claude: { directory: ".claude", label: "Claude" },
};

const fallbackTarget = {
  directory: ".agents",
  label: "Codex-compatible fallback",
};

function parseArgs(argv) {
  const options = {
    agents: [],
    paths: [],
    skillName: process.env.SKILL_NAME,
    skillDir: process.env.SKILL_DIR,
    skillSources: parseSkillSources(process.env.SKILL_SOURCES),
    global: false,
    listTargets: false,
    dryRun: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = argv[index + 1];

    if (arg === "--agent" || arg === "-a") {
      options.agents.push(parseAgent(requireValue(arg, next)));
      index += 1;
    } else if (arg === "--all") {
      options.agents.push(...Object.keys(agentTargets));
    } else if (arg === "--global" || arg === "-g") {
      options.global = true;
    } else if (arg === "--path" || arg === "-p") {
      options.paths.push(requireValue(arg, next));
      index += 1;
    } else if (arg === "--skill-name") {
      options.skillName = requireValue(arg, next);
      index += 1;
    } else if (arg === "--skill-dir") {
      options.skillDir = requireValue(arg, next);
      index += 1;
    } else if (arg === "--force" || arg === "-f") {
      // Kept as a no-op for backward compatibility. Existing skills are replaced by default.
    } else if (arg === "--list-targets") {
      options.listTargets = true;
    } else if (arg === "--dry-run") {
      options.dryRun = true;
    } else if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return options;
}

function requireValue(flag, value) {
  if (!value || value.startsWith("-")) {
    throw new Error(`${flag} requires a value`);
  }
  return value;
}

function parseAgent(value) {
  if (!Object.hasOwn(agentTargets, value)) {
    throw new Error(`Unknown agent "${value}". Expected one of: ${Object.keys(agentTargets).join(", ")}`);
  }

  return value;
}

function printHelp() {
  console.log(`Usage: npx <skill-package> [options]

Installs this package's skill folder(s) into local AI agent skill directories.

Options:
  -a, --agent <name>      Install for codex, cursor, or claude. Repeatable.
      --all               Install for all known agents.
  -g, --global            Install into user-level agent directories.
  -p, --path <dir>        Install into a custom skills directory. Repeatable.
      --skill-name <name> Override the installed folder name.
      --skill-dir <dir>   Override the source skill directory.
      --list-targets      Print known target directories.
      --dry-run           Print planned installs without writing.
  -h, --help              Show this help.

Default behavior:
  - Without --global/--path, find the Git root and scan .codex, .cursor, and .claude there.
  - With --global, scan ~/.codex, ~/.cursor, and ~/.claude.
  - If none exists in the selected scope, install into .agents/skills as a fallback.
`);
}

function parseSkillSources(value) {
  if (!value) {
    return [];
  }

  let parsed;
  try {
    parsed = JSON.parse(value);
  } catch (error) {
    throw new Error(`Invalid SKILL_SOURCES JSON: ${error instanceof Error ? error.message : error}`);
  }

  if (!Array.isArray(parsed)) {
    throw new Error("SKILL_SOURCES must be a JSON array.");
  }

  return parsed.map((source, index) => {
    if (!source || typeof source !== "object") {
      throw new Error(`SKILL_SOURCES[${index}] must be an object.`);
    }

    if (typeof source.skillDir !== "string" || !source.skillDir) {
      throw new Error(`SKILL_SOURCES[${index}].skillDir must be a non-empty string.`);
    }

    if (source.skillName !== undefined && typeof source.skillName !== "string") {
      throw new Error(`SKILL_SOURCES[${index}].skillName must be a string when provided.`);
    }

    return {
      skillDir: source.skillDir,
      skillName: source.skillName,
    };
  });
}

function expandHome(value) {
  if (value === "~") {
    return os.homedir();
  }

  if (value.startsWith("~/")) {
    return path.join(os.homedir(), value.slice(2));
  }

  return value;
}

async function pathExists(targetPath) {
  try {
    await stat(targetPath);
    return true;
  } catch (error) {
    if (error && error.code === "ENOENT") {
      return false;
    }

    throw error;
  }
}

async function listDirs(targetPath) {
  try {
    const entries = await readdir(targetPath, { withFileTypes: true });
    return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  } catch (error) {
    if (error && error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function hasSkillFile(targetPath) {
  return pathExists(path.join(targetPath, "SKILL.md"));
}

async function resolveSkillName(skillDir, explicitName) {
  if (explicitName) {
    return explicitName;
  }

  const skillFile = path.join(skillDir, "SKILL.md");
  const content = await readFile(skillFile, "utf8");
  const match = content.match(/^name:\s*(.+)$/m);

  if (!match) {
    throw new Error(`Could not find name in ${skillFile}`);
  }

  return unquoteYamlScalar(match[1].trim());
}

function unquoteYamlScalar(value) {
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    try {
      return JSON.parse(value);
    } catch {
      return value.slice(1, -1);
    }
  }

  return value;
}

function resolveGitRoot() {
  const result = spawnSync("git", ["rev-parse", "--show-toplevel"], {
    cwd: process.cwd(),
    encoding: "utf8",
  });

  const gitRoot = result.stdout?.trim();

  if (result.status !== 0 || !gitRoot) {
    throw new Error("Could not find a Git root. Run inside a Git repository, or use --global/--path.");
  }

  return path.resolve(gitRoot);
}

function resolveBaseRoot(options) {
  return options.global ? os.homedir() : resolveGitRoot();
}

function scopeName(options) {
  return options.global ? "global" : "project";
}

function agentDirectory(baseRoot, agent) {
  return path.join(baseRoot, agentTargets[agent].directory);
}

function agentSkillsDirectory(baseRoot, agent) {
  return path.join(agentDirectory(baseRoot, agent), "skills");
}

function fallbackSkillsDirectory(baseRoot) {
  return path.join(baseRoot, fallbackTarget.directory, "skills");
}

function describeTargetBase(options, baseRoot) {
  return options.global ? baseRoot : `Git root ${baseRoot}`;
}

async function resolveTargets(options) {
  const customTargets = options.paths.map((targetPath) => ({
    path: path.resolve(expandHome(targetPath)),
    label: "custom",
  }));

  if (customTargets.length > 0) {
    return dedupeTargets(customTargets);
  }

  const baseRoot = resolveBaseRoot(options);
  const scope = scopeName(options);

  if (options.agents.length > 0) {
    return dedupeTargets(options.agents.map((agent) => ({
      path: agentSkillsDirectory(baseRoot, agent),
      label: `${scope} ${agentTargets[agent].label}`,
    })));
  }

  const existingTargets = [];

  for (const [agent, target] of Object.entries(agentTargets)) {
    if (await pathExists(agentDirectory(baseRoot, agent))) {
      existingTargets.push({
        path: agentSkillsDirectory(baseRoot, agent),
        label: `${scope} ${target.label}`,
      });
    }
  }

  if (existingTargets.length > 0) {
    return dedupeTargets(existingTargets);
  }

  return [
    {
      path: fallbackSkillsDirectory(baseRoot),
      label: `${scope} ${fallbackTarget.label}`,
      fallback: true,
      fallbackBase: describeTargetBase(options, baseRoot),
    },
  ];
}

function dedupeTargets(targets) {
  const seen = new Set();
  const result = [];

  for (const target of targets) {
    if (seen.has(target.path)) {
      continue;
    }

    seen.add(target.path);
    result.push(target);
  }

  return result;
}

async function installSkill({ sourceDir, skillName, targetRoot, dryRun }) {
  const targetDir = path.join(targetRoot, skillName);
  const targetExists = await pathExists(targetDir);

  if (dryRun) {
    return {
      status: targetExists ? "would-replace" : "would-install",
      targetDir,
    };
  }

  await mkdir(targetRoot, { recursive: true });

  if (targetExists) {
    await rm(targetDir, { recursive: true, force: true });
  }

  await cp(sourceDir, targetDir, {
    recursive: true,
    filter: (source) => {
      const relativeSource = path.relative(sourceDir, source);
      return !relativeSource.split(path.sep).includes("node_modules");
    },
  });

  return {
    status: targetExists ? "replaced" : "installed",
    targetDir,
  };
}

async function resolveSkillSources(options) {
  if (options.skillSources.length > 0) {
    if (options.skillDir || options.skillName) {
      throw new Error("--skill-dir and --skill-name cannot be combined with package multi-skill installs.");
    }

    return options.skillSources.map((source) => ({
      sourceDir: path.resolve(source.skillDir),
      explicitName: source.skillName,
    }));
  }

  if (!options.skillDir) {
    throw new Error("Missing SKILL_DIR. Package bin wrappers should set this automatically.");
  }

  return [
    {
      sourceDir: path.resolve(options.skillDir),
      explicitName: options.skillName,
    },
  ];
}

async function main() {
  const options = parseArgs(process.argv.slice(2));

  if (options.listTargets) {
    await printKnownTargets();
    return;
  }

  const skillSources = await resolveSkillSources(options);
  const skills = [];

  for (const source of skillSources) {
    if (!(await hasSkillFile(source.sourceDir))) {
      throw new Error(`Skill source must contain SKILL.md: ${source.sourceDir}`);
    }

    skills.push({
      sourceDir: source.sourceDir,
      skillName: await resolveSkillName(source.sourceDir, source.explicitName),
    });
  }

  const targets = await resolveTargets(options);
  const results = [];

  for (const target of targets) {
    if (target.fallback) {
      console.log(`No .codex, .cursor, or .claude directory found under ${target.fallbackBase}; using fallback ${target.path}.`);
    }
  }

  for (const target of targets) {
    for (const skill of skills) {
      const result = await installSkill({
        sourceDir: skill.sourceDir,
        skillName: skill.skillName,
        targetRoot: target.path,
        dryRun: options.dryRun,
      });
      results.push({ ...result, skillName: skill.skillName, label: target.label });
    }
  }

  for (const result of results) {
    const prefix = formatStatus(result.status);
    console.log(`${prefix} ${result.skillName} -> ${result.targetDir} [${result.label}]`);
  }
}

async function printKnownTargets() {
  await printProjectTargets();
  await printTargetGroup("global", os.homedir());
}

async function printProjectTargets() {
  try {
    await printTargetGroup("project", resolveGitRoot());
  } catch (error) {
    console.log(`project: unavailable (${error instanceof Error ? error.message : error})`);
  }
}

async function printTargetGroup(scope, baseRoot) {
  console.log(`${scope}: ${baseRoot}`);

  for (const [agent, target] of Object.entries(agentTargets)) {
    const targetPath = agentSkillsDirectory(baseRoot, agent);
    const marker = (await pathExists(agentDirectory(baseRoot, agent))) ? "agent exists" : "agent not found";
    const installed = (await listDirs(targetPath)).join(", ") || "none";
    console.log(`  - ${targetPath} (${target.label}, ${marker}; installed: ${installed})`);
  }

  const fallbackPath = fallbackSkillsDirectory(baseRoot);
  const fallbackMarker = (await pathExists(path.dirname(fallbackPath))) ? "agent exists" : "agent not found";
  const fallbackInstalled = (await listDirs(fallbackPath)).join(", ") || "none";
  console.log(`  - ${fallbackPath} (${fallbackTarget.label}, ${fallbackMarker}; installed: ${fallbackInstalled})`);
}

function formatStatus(status) {
  if (status === "would-replace") {
    return "Would replace";
  }

  if (status === "would-install") {
    return "Would install";
  }

  if (status === "replaced") {
    return "Replaced";
  }

  return "Installed";
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
