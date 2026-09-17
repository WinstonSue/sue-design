import fs from "node:fs";
import path from "node:path";

import { globSync } from "tinyglobby";

import { die } from "./log";

export type WorkspacePackage = {
  name: string;
  version: string;
  dir: string;
  manifestPath: string;
};

type PackageManifest = {
  name?: unknown;
  version?: unknown;
};

function parseWorkspaceGlobs(rootDir: string): string[] {
  const pnpmWorkspacePath = path.join(rootDir, "pnpm-workspace.yaml");
  if (fs.existsSync(pnpmWorkspacePath)) {
    const globs: string[] = [];
    let inPackages = false;

    for (const line of fs.readFileSync(pnpmWorkspacePath, "utf8").split("\n")) {
      if (/^packages:\s*(#.*)?$/.test(line)) {
        inPackages = true;
        continue;
      }

      if (!inPackages) {
        continue;
      }

      if (/^\S/.test(line) && line.trim() !== "") {
        break;
      }

      const match = line.match(/^\s+-\s+["']?([^"'#]+?)["']?\s*(#.*)?$/);
      if (match) {
        globs.push(match[1].trim());
      }
    }

    if (globs.length > 0) {
      return globs;
    }
  }

  const rootManifestPath = path.join(rootDir, "package.json");
  if (fs.existsSync(rootManifestPath)) {
    const rootManifest = JSON.parse(fs.readFileSync(rootManifestPath, "utf8")) as {
      workspaces?: string[] | { packages?: string[] };
    };
    const workspaces = rootManifest.workspaces;
    if (Array.isArray(workspaces)) {
      return workspaces;
    }
    if (workspaces && Array.isArray(workspaces.packages)) {
      return workspaces.packages;
    }
  }

  die("Could not find pnpm-workspace.yaml or package.json workspaces in the repository root.");
}

function toManifestGlob(workspaceGlob: string): string {
  const trimmed = workspaceGlob.replace(/\/$/, "");
  if (trimmed.endsWith("/**")) {
    return `${trimmed}/package.json`;
  }
  if (trimmed.endsWith("/*")) {
    return `${trimmed}/package.json`;
  }
  return `${trimmed}/package.json`;
}

export function listWorkspacePackages(rootDir: string): WorkspacePackage[] {
  const globs = parseWorkspaceGlobs(rootDir).map(toManifestGlob);
  const manifestPaths = globSync(globs, {
    cwd: rootDir,
    absolute: true,
    onlyFiles: true,
    ignore: ["**/node_modules/**"],
  });

  const packages: WorkspacePackage[] = [];

  for (const manifestPath of manifestPaths) {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as PackageManifest;
    if (typeof manifest.name !== "string" || manifest.name.length === 0) {
      continue;
    }
    if (typeof manifest.version !== "string" || manifest.version.length === 0) {
      continue;
    }

    packages.push({
      name: manifest.name,
      version: manifest.version,
      dir: path.dirname(manifestPath),
      manifestPath,
    });
  }

  return packages;
}

export function resolveRegisteredPackages(rootDir: string, packageNames: string[]): WorkspacePackage[] {
  const workspacePackages = listWorkspacePackages(rootDir);
  const byName = new Map(workspacePackages.map((pkg) => [pkg.name, pkg]));
  const resolved: WorkspacePackage[] = [];

  for (const packageName of packageNames) {
    const match = byName.get(packageName);
    if (!match) {
      die(`Registered package not found in the workspace: ${packageName}`);
    }
    resolved.push(match);
  }

  return resolved;
}
