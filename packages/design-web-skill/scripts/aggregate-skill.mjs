#!/usr/bin/env node

import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function parseArgs(argv) {
  const options = {
    input: "skill",
    output: "dist/skill",
    packageRoot: process.cwd(),
    resources: [],
    rewrites: [],
    excludes: [],
    dryRun: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = argv[index + 1];

    if (arg === "--input" || arg === "-i") {
      options.input = requireValue(arg, next);
      index += 1;
    } else if (arg === "--output" || arg === "-o") {
      options.output = requireValue(arg, next);
      index += 1;
    } else if (arg === "--package-root") {
      options.packageRoot = requireValue(arg, next);
      index += 1;
    } else if (arg === "--resource") {
      options.resources.push(parseResource(requireValue(arg, next)));
      index += 1;
    } else if (arg === "--rewrite") {
      options.rewrites.push(parseRewrite(requireValue(arg, next)));
      index += 1;
    } else if (arg === "--exclude") {
      options.excludes.push(normalizeRelativePath(requireValue(arg, next)));
      index += 1;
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

function parseResource(value) {
  const separatorIndex = value.indexOf(":");
  if (separatorIndex <= 0 || separatorIndex === value.length - 1) {
    throw new Error(`--resource expects <source>:<target>, received ${value}`);
  }

  return {
    source: value.slice(0, separatorIndex),
    target: value.slice(separatorIndex + 1),
  };
}

function parseRewrite(value) {
  const separatorIndex = value.indexOf("=");
  if (separatorIndex <= 0) {
    throw new Error(`--rewrite expects <from>=<to>, received ${value}`);
  }

  return {
    from: value.slice(0, separatorIndex),
    to: value.slice(separatorIndex + 1),
  };
}

function printHelp() {
  console.log(`Usage: node scripts/aggregate-skill.mjs [options]

Options:
  --package-root <dir>       Package root. Default: current working directory.
  -i, --input <dir>          Skill source directory, relative to package root.
  -o, --output <dir>         Skill output directory, relative to package root.
      --resource <src:dest>  Copy an extra resource directory into the output.
      --rewrite <from=to>    Rewrite markdown references in SKILL.md files.
      --exclude <path>       Exclude a path relative to the input directory.
      --dry-run              Print planned operations without writing.
  -h, --help                 Show this help.
`);
}

function resolveFromPackage(packageRoot, value) {
  return path.isAbsolute(value) ? value : path.resolve(packageRoot, value);
}

function resolvePackageRoot(value) {
  return path.isAbsolute(value) ? value : path.resolve(value);
}

async function collectFiles(rootDir, shouldInclude) {
  const files = [];

  async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (entry.isFile() && shouldInclude(entry, fullPath)) {
        files.push(fullPath);
      }
    }
  }

  await walk(rootDir);
  return files;
}

function parseMarkdownDocument(content) {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---\n?/);

  if (!frontmatterMatch) {
    if (content.startsWith("---")) {
      throw new Error("Invalid frontmatter format.");
    }

    return {
      frontmatter: {},
      body: content,
      hasFrontmatter: false,
    };
  }

  return {
    frontmatter: parseSimpleYaml(frontmatterMatch[1]),
    body: content.slice(frontmatterMatch[0].length),
    hasFrontmatter: true,
  };
}

function parseSimpleYaml(source) {
  const result = {};

  for (const line of source.split("\n")) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (match) {
      result[match[1]] = unquoteYamlScalar(match[2].trim());
    }
  }

  return result;
}

function unquoteYamlScalar(value) {
  if (!value) {
    return value;
  }

  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    try {
      return JSON.parse(value);
    } catch {
      return value.slice(1, -1);
    }
  }

  return value;
}

function buildSkillDocument(content, rewrites) {
  const document = parseMarkdownDocument(content);

  if (!document.hasFrontmatter) {
    return applyRewrites(content, rewrites);
  }

  const name = document.frontmatter.name;
  const description = document.frontmatter.description;

  if (!name) {
    throw new Error("Missing frontmatter name.");
  }

  if (!description) {
    throw new Error(`Missing frontmatter description for ${name}.`);
  }

  return [
    "---",
    `name: ${JSON.stringify(name)}`,
    `description: ${JSON.stringify(description)}`,
    "---",
    "",
    applyRewrites(document.body.trim(), rewrites),
    "",
  ].join("\n");
}

function applyRewrites(content, rewrites) {
  return rewrites.reduce((current, rewrite) => current.replaceAll(rewrite.from, rewrite.to), content);
}

function relativeFrom(rootDir, absolutePath) {
  return path.relative(rootDir, absolutePath).split(path.sep).join("/");
}

function normalizeRelativePath(value) {
  return value.split(path.sep).join("/").replace(/^\.\/+/, "").replace(/\/+$/, "");
}

function shouldCopyInputPath(inputDir, sourcePath, excludes) {
  if (excludes.length === 0) {
    return true;
  }

  const relativePath = normalizeRelativePath(relativeFrom(inputDir, sourcePath));
  return !excludes.some((exclude) => relativePath === exclude || relativePath.startsWith(`${exclude}/`));
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const packageRoot = resolvePackageRoot(options.packageRoot);
  const inputDir = resolveFromPackage(packageRoot, options.input);
  const outputDir = resolveFromPackage(packageRoot, options.output);

  const plannedResources = options.resources.map((resource) => ({
    source: resolveFromPackage(packageRoot, resource.source),
    target: path.join(outputDir, ...resource.target.split("/")),
  }));

  if (options.dryRun) {
    console.log(`Would copy ${relativeFrom(packageRoot, inputDir)} to ${relativeFrom(packageRoot, outputDir)}`);
    for (const exclude of options.excludes) {
      console.log(`Would exclude ${exclude}`);
    }
    for (const resource of plannedResources) {
      console.log(`Would copy ${relativeFrom(packageRoot, resource.source)} to ${relativeFrom(packageRoot, resource.target)}`);
    }
    return;
  }

  await rm(outputDir, { recursive: true, force: true });
  await mkdir(path.dirname(outputDir), { recursive: true });
  await cp(inputDir, outputDir, {
    recursive: true,
    filter: (sourcePath) => shouldCopyInputPath(inputDir, sourcePath, options.excludes),
  });

  for (const resource of plannedResources) {
    await rm(resource.target, { recursive: true, force: true });
    await mkdir(path.dirname(resource.target), { recursive: true });
    await cp(resource.source, resource.target, { recursive: true });
  }

  const skillFiles = await collectFiles(outputDir, (entry) => entry.name === "SKILL.md");

  for (const skillFile of skillFiles) {
    const content = await readFile(skillFile, "utf8");
    let output;
    try {
      output = buildSkillDocument(content, options.rewrites);
    } catch (error) {
      const label = relativeFrom(packageRoot, skillFile);
      const message = error instanceof Error ? error.message : error;
      throw new Error(`${label}: ${message}`);
    }
    await writeFile(skillFile, output);
  }

  console.error(`Aggregated ${skillFiles.length} skill file(s) into ${relativeFrom(packageRoot, outputDir)}.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
