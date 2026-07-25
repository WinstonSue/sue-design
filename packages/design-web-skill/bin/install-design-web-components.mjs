#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const installer = path.resolve(packageRoot, "bin/install-core.mjs");
const skillDir = path.join(packageRoot, "dist", "design-web-components");

const result = spawnSync(process.execPath, [installer, ...process.argv.slice(2)], {
  stdio: "inherit",
  env: {
    ...process.env,
    SKILL_DIR: skillDir,
    SKILL_NAME: "design-web-components",
    SKILL_SOURCES: "",
  },
});

process.exit(result.status ?? 1);
