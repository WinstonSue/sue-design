import fs from "node:fs";
import path from "node:path";

import { die } from "./log";

export type NpmPublishConfig = {
  packages: string[];
};

export type LoadedConfig = {
  rootDir: string;
  packages: string[];
};

function isNpmPublishConfig(value: unknown): value is NpmPublishConfig {
  if (!value || typeof value !== "object") {
    return false;
  }

  const packages = (value as { packages?: unknown }).packages;
  return Array.isArray(packages) && packages.every((item) => typeof item === "string" && item.length > 0);
}

export function findConfigPath(startDir: string): string | null {
  let current = path.resolve(startDir);

  while (true) {
    const candidate = path.join(current, "npm-publish.config.json");
    if (fs.existsSync(candidate)) {
      return candidate;
    }

    const parent = path.dirname(current);
    if (parent === current) {
      return null;
    }

    current = parent;
  }
}

export function loadConfig(cwd = process.cwd()): LoadedConfig {
  const configPath = findConfigPath(cwd);
  if (!configPath) {
    die("Missing npm-publish.config.json. Create one at the repository root to register package names.");
  }

  const raw = fs.readFileSync(configPath, "utf8");
  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch {
    die(`Could not parse ${configPath} as JSON.`);
  }

  if (!isNpmPublishConfig(parsed) || parsed.packages.length === 0) {
    die(`${configPath} must contain a non-empty "packages" array of package names.`);
  }

  return {
    rootDir: path.dirname(configPath),
    packages: parsed.packages,
  };
}
