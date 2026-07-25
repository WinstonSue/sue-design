#!/usr/bin/env node

import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const defaultInput = "skill";
const defaultAssets = "skill-assets";
const defaultOutput = "dist/design-ui-skill";
const assetPathPrefix = "skill-assets";
const skillFileName = "SKILL.md";

function parseArgs(argv) {
  const options = {
    input: defaultInput,
    assets: defaultAssets,
    output: defaultOutput,
    dryRun: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = argv[index + 1];

    if (arg === "--input" || arg === "-i") {
      options.input = requireValue(arg, next);
      index += 1;
    } else if (arg === "--assets") {
      options.assets = requireValue(arg, next);
      index += 1;
    } else if (arg === "--output" || arg === "-o") {
      options.output = requireValue(arg, next);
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

function printHelp() {
  console.log(`Usage: node scripts/aggregate-skill.mjs [options]

Options:
  -i, --input <dir>          Skill source directory. Default: ${defaultInput}
      --assets <dir>         TS asset source directory. Default: ${defaultAssets}
  -o, --output <dir>         Skill output directory. Default: ${defaultOutput}
      --dry-run              Print target files and embedded assets without writing.
  -h, --help                 Show this help.
`);
}

function resolveFromPackage(value) {
  return path.isAbsolute(value) ? value : path.resolve(packageRoot, value);
}

async function collectFiles(rootDir, shouldInclude) {
  const files = [];

  async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (entry.isFile() && shouldInclude(entry)) {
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
    return {
      frontmatter: {},
      body: content.trim(),
    };
  }

  return {
    frontmatter: parseSimpleYaml(frontmatterMatch[1]),
    body: content.slice(frontmatterMatch[0].length).trim(),
  };
}

function parseSimpleYaml(source) {
  const result = {};

  for (const line of source.split("\n")) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (match) {
      result[match[1]] = match[2].trim();
    }
  }

  return result;
}

function yamlEscape(value) {
  return JSON.stringify(value);
}

function buildSkillDocument({ document, assets }) {
  const name = document.frontmatter.name;
  const description = document.frontmatter.description;

  if (!name) {
    throw new Error("Missing frontmatter name.");
  }

  if (!description) {
    throw new Error("Missing frontmatter description.");
  }

  const sections = [
    "---",
    `name: ${yamlEscape(name)}`,
    `description: ${yamlEscape(description)}`,
    "---",
    "",
    rewriteAssetPaths(document.body),
  ];
  const embeddedAssets = buildEmbeddedAssets(assets);

  if (embeddedAssets) {
    sections.push("", embeddedAssets);
  }

  sections.push("");
  return sections.join("\n");
}

function rewriteAssetPaths(content) {
  return content
    .replaceAll("packages/ui-spec/spec-assets", "packages/design-spec/spec-assets")
    .replaceAll("packages/design-ui-skill/skill-assets", assetPathPrefix);
}

function buildEmbeddedAssets(assets) {
  if (assets.length === 0) {
    return "";
  }

  const sections = assets.map(({ content, relativePath }) =>
    [`## ${assetPathPrefix}/${relativePath}`, "", "```ts", content.trimEnd(), "```"].join("\n"),
  );

  return ["# 内嵌 TS 资产", "", ...sections].join("\n\n");
}

function relativeFrom(rootDir, absolutePath) {
  return path.relative(rootDir, absolutePath).split(path.sep).join("/");
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const inputDir = resolveFromPackage(options.input);
  const assetDir = resolveFromPackage(options.assets);
  const outputDir = resolveFromPackage(options.output);
  const markdownFiles = (await collectFiles(inputDir, (entry) => entry.name === skillFileName))
    .sort((left, right) => relativeFrom(inputDir, left).localeCompare(relativeFrom(inputDir, right), "en"));
  const assetFiles = (await collectFiles(assetDir, (entry) => entry.name.endsWith(".ts")))
    .sort((left, right) => relativeFrom(assetDir, left).localeCompare(relativeFrom(assetDir, right), "en"));
  const assets = [];

  for (const absolutePath of assetFiles) {
    assets.push({
      relativePath: relativeFrom(assetDir, absolutePath),
      content: await readFile(absolutePath, "utf8"),
    });
  }

  const outputs = [];
  for (const absolutePath of markdownFiles) {
    const relativePath = relativeFrom(inputDir, absolutePath);
    const document = parseMarkdownDocument(await readFile(absolutePath, "utf8"));
    outputs.push({
      outputFile: path.join(outputDir, ...relativePath.split("/")),
      sourceRelativePath: relativePath,
      content: buildSkillDocument({
        document,
        assets: relativePath.includes("figma-render-rules") ? assets : [],
      }),
    });
  }

  if (options.dryRun) {
    console.log(`Would write ${outputs.length} skill files under ${outputDir}:`);
    for (const output of outputs) {
      console.log(`- ${relativeFrom(packageRoot, output.outputFile)} from ${output.sourceRelativePath}`);
    }
    return;
  }

  await rm(outputDir, { recursive: true, force: true });

  for (const output of outputs) {
    await mkdir(path.dirname(output.outputFile), { recursive: true });
    await writeFile(output.outputFile, output.content, "utf8");
  }

  console.log(`Wrote ${outputs.length} skill files under ${outputDir}.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
