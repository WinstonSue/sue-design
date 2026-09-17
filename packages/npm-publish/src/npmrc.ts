import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { die, log } from "./log";

type NpmrcEntry = {
  key: string;
  value: string;
};

export type PreparedNpmrc = {
  path: string;
  cleanup: () => void;
};

function parseNpmrc(content: string): NpmrcEntry[] {
  const entries: NpmrcEntry[] = [];

  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith(";")) {
      continue;
    }

    const separator = trimmed.indexOf("=");
    if (separator === -1) {
      continue;
    }

    entries.push({
      key: trimmed.slice(0, separator),
      value: trimmed.slice(separator + 1),
    });
  }

  return entries;
}

function entriesToMap(entries: NpmrcEntry[]): Map<string, string> {
  return new Map(entries.map((entry) => [entry.key, entry.value]));
}

function registryToAuthPrefix(registryUrl: string): string {
  const normalized = registryUrl.endsWith("/") ? registryUrl : `${registryUrl}/`;
  const url = new URL(normalized);
  return `//${url.host}${url.pathname}`;
}

function getRegistries(entries: NpmrcEntry[]): string[] {
  const registries = new Set<string>();

  for (const { key, value } of entries) {
    if (key === "registry" || key.endsWith(":registry")) {
      registries.add(value.trim());
    }
  }

  return [...registries];
}

function hasAuthForPrefix(map: Map<string, string>, prefix: string): boolean {
  return (
    map.has(`${prefix}:_authToken`) ||
    (map.has(`${prefix}:username`) && map.has(`${prefix}:_password`))
  );
}

export function preparePublishNpmrc(rootDir: string): PreparedNpmrc {
  const projectPath = path.join(rootDir, ".npmrc");
  const globalPath = process.env.NPM_CONFIG_USERCONFIG || path.join(os.homedir(), ".npmrc");

  if (!fs.existsSync(projectPath)) {
    die(`Missing root .npmrc: ${projectPath}`);
  }

  const outputPath = fs.mkdtempSync(path.join(os.tmpdir(), "npm-publish-"));
  const mergedPath = path.join(outputPath, ".npmrc");

  const projectContent = fs.readFileSync(projectPath, "utf8");
  const projectEntries = parseNpmrc(projectContent);
  const projectMap = entriesToMap(projectEntries);

  const globalEntries = fs.existsSync(globalPath) ? parseNpmrc(fs.readFileSync(globalPath, "utf8")) : [];
  const globalMap = entriesToMap(globalEntries);

  const authKeysToAdd: NpmrcEntry[] = [];

  for (const registry of getRegistries(projectEntries)) {
    let prefix: string;

    try {
      prefix = registryToAuthPrefix(registry);
    } catch {
      log(`Registry auth for ${registry}: invalid registry URL in .npmrc`);
      continue;
    }

    if (hasAuthForPrefix(projectMap, prefix)) {
      log(`Registry auth for ${registry}: using project .npmrc`);
      continue;
    }

    const suffixes = ["_authToken", "username", "_password", "email"];
    let copied = false;

    for (const suffix of suffixes) {
      const key = `${prefix}:${suffix}`;
      const value = globalMap.get(key);
      if (value !== undefined && !projectMap.has(key)) {
        authKeysToAdd.push({ key, value });
        projectMap.set(key, value);
        copied = true;
      }
    }

    log(`Registry auth for ${registry}: ${copied ? "using global npmrc fallback" : "not found in project or global npmrc"}`);
  }

  if (authKeysToAdd.length > 0 && !projectMap.has("always-auth") && globalMap.has("always-auth")) {
    authKeysToAdd.push({ key: "always-auth", value: globalMap.get("always-auth") as string });
  }

  const mergedContent = [
    projectContent.trimEnd(),
    authKeysToAdd.length
      ? [
          "",
          "# Auth merged from global npmrc when missing in project .npmrc",
          ...authKeysToAdd.map(({ key, value }) => `${key}=${value}`),
        ].join("\n")
      : "",
    "",
  ].join("\n");

  fs.writeFileSync(mergedPath, mergedContent);

  return {
    path: mergedPath,
    cleanup: () => {
      fs.rmSync(outputPath, { recursive: true, force: true });
    },
  };
}
