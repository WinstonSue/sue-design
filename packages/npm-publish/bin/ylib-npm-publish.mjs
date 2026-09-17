#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distCli = path.join(packageRoot, "dist/cli.js");
const srcCli = path.join(packageRoot, "src/cli.ts");

if (existsSync(distCli)) {
  await import(pathToFileURL(distCli).href);
} else {
  const require = createRequire(import.meta.url);
  let tsxCli;

  try {
    tsxCli = require.resolve("tsx/cli");
  } catch {
    console.error(
      "Error: @ylib/npm-publish is not built. Run `pnpm --filter @ylib/npm-publish run build` or install tsx.",
    );
    process.exit(1);
  }

  const result = spawnSync(process.execPath, [tsxCli, srcCli, ...process.argv.slice(2)], {
    stdio: "inherit",
  });
  process.exit(result.status ?? 1);
}
