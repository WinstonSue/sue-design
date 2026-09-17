import { spawnSync } from "node:child_process";

import { loadConfig } from "./config";
import { die, log, logError } from "./log";
import { preparePublishNpmrc } from "./npmrc";
import { updatePackageVersion } from "./package-json";
import { selectPublishPlan } from "./prompt";
import { assertPositiveInteger, requireCommand, runWithTimeout } from "./process";
import { parseVersion } from "./version";
import { resolveRegisteredPackages, type WorkspacePackage } from "./workspace";

function restorePackageVersions(packages: WorkspacePackage[]): void {
  for (const pkg of packages) {
    updatePackageVersion(pkg.manifestPath, pkg.version);
  }
}

function assertVersionNotPublished(packageName: string, version: string, npmrcPath: string): void {
  log(`Checking registry for ${packageName}@${version}`);

  const result = spawnSync(
    "npm",
    ["view", `${packageName}@${version}`, "version", "--userconfig", npmrcPath],
    { encoding: "utf8" },
  );

  if (result.status === 0) {
    die(`${packageName}@${version} already exists in the npm registry.`);
  }

  const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;
  if (!/E404|404 Not Found|is not in this registry/.test(output)) {
    if (output.trim()) {
      console.error(output);
    }
    die(`Could not verify whether ${packageName}@${version} exists.`);
  }

  log(`Registry check passed for ${packageName}@${version}`);
}

export async function runPublish(cwd = process.cwd()): Promise<void> {
  requireCommand("node");
  requireCommand("npm");

  const timeoutSeconds = assertPositiveInteger(
    "PUBLISH_NPM_TIMEOUT_SECONDS",
    process.env.PUBLISH_NPM_TIMEOUT_SECONDS || "1200",
  );

  const { rootDir, packages } = loadConfig(cwd);
  const resolved = resolveRegisteredPackages(rootDir, packages);
  const sourcePackage = resolved[0];
  const sourceVersion = sourcePackage.version;

  parseVersion(sourceVersion);

  for (const pkg of resolved) {
    parseVersion(pkg.version);
    if (pkg.version !== sourceVersion) {
      die(
        `Registered packages must share the same version. ${pkg.name} is ${pkg.version} but ${sourcePackage.name} is ${sourceVersion}.`,
      );
    }
  }

  const npmrc = preparePublishNpmrc(rootDir);
  let publishStarted = false;
  let versionsWritten = false;
  let restoring = false;

  const restoreIfNeeded = () => {
    if (publishStarted || restoring || !versionsWritten) {
      return;
    }

    restoring = true;
    logError("Restoring package versions because publish did not start.");
    restorePackageVersions(resolved);
  };

  const onSignal = (signal: NodeJS.Signals) => {
    restoreIfNeeded();
    npmrc.cleanup();
    process.exit(signal === "SIGINT" ? 130 : 143);
  };

  process.once("SIGINT", onSignal);
  process.once("SIGTERM", onSignal);

  try {
    const plan = await selectPublishPlan(sourceVersion);

    log(`Source version: ${plan.sourceVersion}`);
    log(`Target version: ${plan.targetVersion}`);
    log(`Selected publish channel: ${plan.channel}`);
    if (plan.bump) {
      log(`Selected version bump: ${plan.bump}`);
    }
    log(`Selected npm dist-tag: ${plan.distTag}`);
    log(`npm publish timeout: ${timeoutSeconds}s per package.`);
    log("Publish does not run builds; run `ylib-npm-publish build` first if packages are not built.");

    if (plan.channel === "latest") {
      for (const pkg of resolved) {
        assertVersionNotPublished(pkg.name, plan.targetVersion, npmrc.path);
      }
    } else {
      log("Skipping existing version check for beta publish; the private registry is expected to allow overwrites.");
    }

    log(`Synchronizing package versions to ${plan.targetVersion}`);
    for (const pkg of resolved) {
      updatePackageVersion(pkg.manifestPath, plan.targetVersion);
    }
    versionsWritten = true;

    publishStarted = true;

    for (const pkg of resolved) {
      const args = ["publish", "--tag", plan.distTag, "--userconfig", npmrc.path, "--ignore-scripts"];
      if (plan.channel === "beta") {
        args.push("--force");
      }

      log(`Preparing to publish ${pkg.name} with tag '${plan.distTag}' from ${pkg.dir}`);
      await runWithTimeout({
        label: `Publishing ${pkg.name}`,
        command: "npm",
        args,
        cwd: pkg.dir,
        timeoutSeconds,
      });
    }

    log("Publish flow completed.");
  } catch (error) {
    restoreIfNeeded();
    throw error;
  } finally {
    process.removeListener("SIGINT", onSignal);
    process.removeListener("SIGTERM", onSignal);
    npmrc.cleanup();
  }
}
