import { loadConfig } from "./config";
import { log } from "./log";
import { assertPositiveInteger, commandExists, requireCommand, runWithTimeout } from "./process";
import { resolveRegisteredPackages } from "./workspace";

function resolveBuildCommand(packageName: string): { command: string; args: string[]; fromRoot: boolean } {
  if (commandExists("pnpm")) {
    return { command: "pnpm", args: ["--filter", packageName, "run", "build"], fromRoot: true };
  }

  requireCommand("npm");
  return { command: "npm", args: ["run", "build"], fromRoot: false };
}

export async function runBuild(cwd = process.cwd()): Promise<void> {
  const usingLegacyBuildTimeout = !process.env.BUILD_TIMEOUT_SECONDS && Boolean(process.env.PUBLISH_BUILD_TIMEOUT_SECONDS);
  const timeoutSeconds = assertPositiveInteger(
    "BUILD_TIMEOUT_SECONDS",
    process.env.BUILD_TIMEOUT_SECONDS || process.env.PUBLISH_BUILD_TIMEOUT_SECONDS || "900",
  );

  const { rootDir, packages } = loadConfig(cwd);
  const resolved = resolveRegisteredPackages(rootDir, packages);

  if (usingLegacyBuildTimeout) {
    log("PUBLISH_BUILD_TIMEOUT_SECONDS is deprecated; use BUILD_TIMEOUT_SECONDS instead.");
  }

  log(`Build timeout: ${timeoutSeconds}s per package.`);
  log("Building registered packages (run this before ylib-npm-publish publish).");

  for (const pkg of resolved) {
    const { command, args, fromRoot } = resolveBuildCommand(pkg.name);
    await runWithTimeout({
      label: `Building ${pkg.name}`,
      command,
      args,
      cwd: fromRoot ? rootDir : pkg.dir,
      timeoutSeconds,
      heartbeatSeconds: 60,
    });
  }

  log("Build flow completed.");
}
