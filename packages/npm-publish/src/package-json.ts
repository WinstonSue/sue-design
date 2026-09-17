import fs from "node:fs";

import { die } from "./log";

export function readPackageField(manifestPath: string, field: "name" | "version"): string {
  const pkg = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as Record<string, unknown>;
  const value = pkg[field];

  if (typeof value !== "string" || value.length === 0) {
    die(`Missing string ${field} field in ${manifestPath}`);
  }

  return value;
}

export function updatePackageVersion(manifestPath: string, version: string): void {
  const text = fs.readFileSync(manifestPath, "utf8");
  const pkg = JSON.parse(text) as { version?: unknown };

  if (pkg.version === version) {
    return;
  }

  if (typeof pkg.version !== "string") {
    die(`Missing string version field in ${manifestPath}`);
  }

  const next = text.replace(
    /^(\s*"version"\s*:\s*)"[^"]*"(,?)$/m,
    (_match, prefix: string, suffix: string) => `${prefix}${JSON.stringify(version)}${suffix}`,
  );

  if (next === text) {
    die(`Could not update version field in ${manifestPath}`);
  }

  fs.writeFileSync(manifestPath, next);
}
