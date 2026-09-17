#!/usr/bin/env node

import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(packageRoot, "../..");
const reactPagesDir = path.join(repoRoot, "apps/docs-react/src/pages");
const reactPublicDir = path.join(repoRoot, "apps/docs-react/public");
const vueReferencesDir = path.join(packageRoot, "skill-references");
const outputRoot = path.join(vueReferencesDir, "react");

const skippedComponents = new Set(["changelog"]);
const reactGuideDocs = [
  ["guide/react/getting-started.en-US.md", "docs/react/getting-started.md"],
  ["guide/react/common-props.en-US.md", "docs/react/common-props.md"],
  ["guide/react/customize-theme.en-US.md", "docs/react/customize-theme.md"],
  ["guide/react/i18n.en-US.md", "docs/react/i18n.md"],
];

const semanticPublicFiles = [
  "llms-semantic.md",
  "llms-semantic.json",
  "llms-semantic-cn.md",
];

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) {
    return { attributes: {}, body: content };
  }

  const attributes = {};
  for (const line of match[1].split("\n")) {
    const item = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!item) {
      continue;
    }
    attributes[item[1]] = unquote(item[2].trim());
  }

  return {
    attributes,
    body: content.slice(match[0].length),
  };
}

function unquote(value) {
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    try {
      return JSON.parse(value);
    } catch {
      return value.slice(1, -1);
    }
  }
  return value;
}

function extractSection(content, headingPattern) {
  const match = content.match(new RegExp(`^##\\s+${headingPattern}.*$`, "im"));
  if (!match || match.index === undefined) {
    return "";
  }

  const start = match.index + match[0].length;
  const rest = content.slice(start);
  const next = rest.search(/^##\s+/m);
  return rest.slice(0, next === -1 ? undefined : next).trim();
}

function extractDemos(content) {
  const demos = [];
  const demoRegex = /<demo\b([^>]*)>([\s\S]*?)<\/demo>/gi;

  for (const match of content.matchAll(demoRegex)) {
    const attrs = match[1] ?? "";
    if (/\bdebug\b/i.test(attrs)) {
      continue;
    }

    const srcMatch = attrs.match(/\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/);
    const src = srcMatch?.[1] ?? srcMatch?.[2] ?? srcMatch?.[3];
    if (!src) {
      continue;
    }

    const title = (match[2] ?? "")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim() || path.basename(src, path.extname(src)).replace(/[-_]/g, " ");

    demos.push({
      src,
      title,
      slug: path.basename(src, path.extname(src)),
    });
  }

  return demos;
}

function extractDemoDescription(source) {
  const localeMatch = source.match(/<docs\s+lang=["']en-US["']\s*>([\s\S]*?)<\/docs>/i);
  const fallbackMatch = source.match(/<docs\b[^>]*>([\s\S]*?)<\/docs>/i);
  return (localeMatch?.[1] ?? fallbackMatch?.[1] ?? "").replace(/\r/g, "").trim();
}

function stripDemoDocsBlocks(source) {
  return source.replace(/<docs\b[^>]*>[\s\S]*?<\/docs>\s*/gi, "").trim();
}

function rewriteDocsLinks(markdown) {
  return markdown
    .replace(/\(\/docs\/react\/([^)#]+)(#[^)]+)?\)/g, (_all, page, hash = "") => `(../../docs/react/${page}.md${hash})`)
    .replace(/\(\/components\/([^)#/]+)(#[^)]+)?\)/g, (_all, component, hash = "") => `(../${component}/docs.md${hash})`)
    .replace(/Common props ref：\[Common props\]\([^)]+\)/g, "Common props ref：[Common props](../../docs/react/common-props.md)")
    .replace(/<ComponentTokenTable\b[^>]*\/?>/gi, "See `token.md` for component token definitions.")
    .replace(/<demo\b[^>]*>[\s\S]*?<\/demo>/gi, (tag) => {
      const srcMatch = tag.match(/\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/);
      const src = srcMatch?.[1] ?? srcMatch?.[2] ?? srcMatch?.[3];
      if (!src) {
        return "";
      }
      const slug = path.basename(src, path.extname(src));
      return `See \`demo/${slug}.md\`.`;
    })
    .replace(/<style>[\s\S]*?<\/style>/gi, "")
    .trim();
}

function yamlScalar(value) {
  return JSON.stringify(value ?? "");
}

function toPascalName(slug) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function reactTokenExample(componentName) {
  return [
    "```tsx",
    "import { ConfigProvider } from '@sue/design-web-react';",
    "",
    "<ConfigProvider",
    "  theme={{",
    "    token: {",
    "      // Global token configuration",
    "    },",
    "    components: {",
    `      ${componentName}: {`,
    "        // Token name: value",
    "      },",
    "    },",
    "  }}",
    ">",
    "  ...",
    "</ConfigProvider>",
    "```",
  ].join("\n");
}

function replaceVueTokenExample(markdown, componentName) {
  return markdown.replace(/```vue\n[\s\S]*?```/, reactTokenExample(componentName));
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

async function collectComponentDirs(componentsDir) {
  const entries = await readdir(componentsDir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory() && !skippedComponents.has(entry.name))
    .map((entry) => entry.name)
    .sort();
}

async function writeDemoMarkdown(componentDir, demo, componentPagePath) {
  const demoPath = path.resolve(path.dirname(componentPagePath), demo.src);
  const demoDir = path.join(componentDir, "demo");
  await mkdir(demoDir, { recursive: true });

  let source;
  try {
    source = await readFile(demoPath, "utf8");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    await writeFile(
      path.join(demoDir, `${demo.slug}.md`),
      [`# ${demo.title}`, "", `Demo source not found: \`${demo.src}\``, "", `> ${message}`, ""].join("\n"),
    );
    return { hasSemantic: demo.slug.startsWith("_semantic") };
  }

  const description = extractDemoDescription(source);
  const code = stripDemoDocsBlocks(source);
  const lang = path.extname(demo.src).slice(1) || "tsx";
  const parts = [`# ${demo.title}`, ""];

  if (description) {
    parts.push("## Description (en-US)", "", description, "");
  }

  parts.push("## Source", "", `\`\`\`${lang}`, code, "```", "");
  await writeFile(path.join(demoDir, `${demo.slug}.md`), parts.join("\n"));

  return { hasSemantic: demo.slug.startsWith("_semantic") };
}

async function copyTokenDoc(componentSlug, componentDir) {
  const vueTokenPath = path.join(vueReferencesDir, "components", componentSlug, "token.md");
  if (!(await pathExists(vueTokenPath))) {
    return false;
  }

  const vueToken = await readFile(vueTokenPath, "utf8");
  const reactToken = replaceVueTokenExample(vueToken, toPascalName(componentSlug));
  await writeFile(path.join(componentDir, "token.md"), reactToken);
  return true;
}

async function writeComponentDocs() {
  const componentsDir = path.join(reactPagesDir, "components");
  const slugs = await collectComponentDirs(componentsDir);
  const indexRows = [];

  for (const slug of slugs) {
    const pagePath = path.join(componentsDir, slug, "index.en-US.md");
    if (!(await pathExists(pagePath))) {
      continue;
    }

    const raw = await readFile(pagePath, "utf8");
    const { attributes, body } = parseFrontmatter(raw);
    const title = attributes.title || toPascalName(slug);
    const description = attributes.description || "";
    const demos = extractDemos(body);
    const whenToUse = extractSection(body, "When\\s+to\\s+use");
    const apiStart = body.search(/^##\s+API\b/im);
    const apiAndRest = apiStart === -1 ? "" : rewriteDocsLinks(body.slice(apiStart));

    const outDir = path.join(outputRoot, "components", slug);
    await mkdir(outDir, { recursive: true });

    let semanticCount = 0;
    const demoRows = [];
    for (const demo of demos) {
      const result = await writeDemoMarkdown(outDir, demo, pagePath);
      if (result.hasSemantic) {
        semanticCount += 1;
      }
      demoRows.push(`| ${demo.title} | demo/${demo.slug}.md |`);
    }

    const hasToken = await copyTokenDoc(slug, outDir);
    const docsParts = [
      "---",
      `title: ${yamlScalar(title)}`,
      `description: ${yamlScalar(description)}`,
      "---",
      "",
    ];

    if (whenToUse) {
      docsParts.push("## When To Use", "", whenToUse, "");
    }

    if (demoRows.length > 0) {
      docsParts.push("## Demos", "", "| Demo | Path |", "| --- | --- |", ...demoRows, "");
    }

    if (apiAndRest) {
      docsParts.push(apiAndRest, "");
    }

    await writeFile(path.join(outDir, "docs.md"), docsParts.join("\n"));

    const demoCell = demoRows.length > 0 ? `references/react/components/${slug}/demo/` : "无";
    const tokenCell = hasToken ? `references/react/components/${slug}/token.md` : "无";
    const semanticCell = semanticCount > 0 ? `${semanticCount} 条` : "无";
    indexRows.push(
      `| ${slug} | references/react/components/${slug}/docs.md | ${demoCell} | ${tokenCell} | ${semanticCell} |`,
    );
  }

  const index = [
    "# React 组件参考索引",
    "",
    "仅在宿主使用 `@sue/design-web-react` 时读取本目录。不要打开 `references/components/` 下的 Vue 文档或示例。",
    "",
    "| 组件 | 文档 | 示例 | Token | 语义 |",
    "| --- | --- | --- | --- | --- |",
    ...indexRows,
    "",
  ].join("\n");

  await writeFile(path.join(outputRoot, "INDEX.md"), index);
  return slugs.length;
}

function rewriteGuideLinks(markdown) {
  return markdown
    .replace(/\]\(\/docs\/react\/([^)#]+)(#[^)]+)?\)/g, (_all, page, hash = "") => `](./${page}.md${hash})`)
    .replace(/\]\(\/components\/([^)#/]+)(#[^)]+)?\)/g, (_all, component, hash = "") => `](../../components/${component}/docs.md${hash})`)
    .replace(/<demo\b[^>]*>[\s\S]*?<\/demo>/gi, "")
    .replace(/<style>[\s\S]*?<\/style>/gi, "")
    .trim();
}

async function copyGuideDocs() {
  for (const [sourceRelative, targetRelative] of reactGuideDocs) {
    const source = path.join(reactPagesDir, sourceRelative);
    const target = path.join(outputRoot, targetRelative);
    const raw = await readFile(source, "utf8");
    const { attributes, body } = parseFrontmatter(raw);
    const title = attributes.title || path.basename(targetRelative, ".md");
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(
      target,
      ["---", `title: ${yamlScalar(title)}`, "---", "", rewriteGuideLinks(body), ""].join("\n"),
    );
  }
}

async function copySemanticFiles() {
  for (const fileName of semanticPublicFiles) {
    const source = path.join(reactPublicDir, fileName);
    if (await pathExists(source)) {
      await cp(source, path.join(outputRoot, fileName));
    }
  }
}

async function writeGlobalToken() {
  const vueGlobalToken = await readFile(path.join(vueReferencesDir, "global-token.md"), "utf8");
  const reactGlobalToken = vueGlobalToken
    .replace(
      /```vue\n[\s\S]*?```/,
      [
        "```tsx",
        "import { ConfigProvider } from '@sue/design-web-react';",
        "",
        "<ConfigProvider",
        "  theme={{",
        "    token: {",
        "      // Global token configuration",
        "    },",
        "  }}",
        ">",
        "  ...",
        "</ConfigProvider>",
        "```",
      ].join("\n"),
    )
    .replace("@sue/design-web-vue", "@sue/design-web-react");
  await writeFile(path.join(outputRoot, "global-token.md"), reactGlobalToken);
}

async function main() {
  await rm(outputRoot, { recursive: true, force: true });
  await mkdir(outputRoot, { recursive: true });
  const componentCount = await writeComponentDocs();
  await copyGuideDocs();
  await copySemanticFiles();
  await writeGlobalToken();
  console.log(`Generated React skill references for ${componentCount} components -> skill-references/react`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
