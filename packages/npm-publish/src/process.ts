import { spawn, spawnSync } from "node:child_process";

import { die, log, logError } from "./log";

export function commandExists(name: string): boolean {
  const checker = process.platform === "win32" ? "where" : "which";
  const result = spawnSync(checker, [name], { stdio: "ignore" });
  return result.status === 0;
}

export function requireCommand(name: string): void {
  if (!commandExists(name)) {
    die(`Required command not found: ${name}`);
  }
}

export function formatCommand(command: string, args: string[]): string {
  return [command, ...args].map((arg) => (/[\s"]/.test(arg) ? JSON.stringify(arg) : arg)).join(" ");
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function processIsAlive(pid: number | undefined): boolean {
  if (pid == null) {
    return false;
  }

  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function listChildPids(pid: number): number[] {
  const result = spawnSync("pgrep", ["-P", String(pid)], { encoding: "utf8" });
  if (result.status !== 0 || !result.stdout) {
    return [];
  }

  return result.stdout
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map(Number)
    .filter((childPid) => Number.isInteger(childPid) && childPid > 0);
}

function walkProcessTree(pid: number, signal: NodeJS.Signals): void {
  for (const child of listChildPids(pid)) {
    walkProcessTree(child, signal);
  }

  try {
    process.kill(pid, signal);
  } catch {
    // The process may have already exited.
  }
}

export function terminateProcessTree(pid: number): void {
  walkProcessTree(pid, "SIGTERM");
}

export function killProcessTree(pid: number): void {
  walkProcessTree(pid, "SIGKILL");
}

function printProcessSnapshot(pid: number): void {
  logError(`Relevant process snapshot for PID ${pid}:`);

  const result = spawnSync("ps", ["-o", "pid,ppid,stat,etime,command", "-ax"], { encoding: "utf8" });
  if (result.status !== 0 || !result.stdout) {
    logError("ps command is not available; skipping process snapshot.");
    return;
  }

  const lines = result.stdout.split("\n");
  const header = lines[0];
  if (header) {
    console.error(header);
  }

  const pattern = /build\.sh|publish\.sh|ylib-npm-publish|pnpm|npm|node|vite|tsdown|tsx|run-[sp]|npm-run-all/;
  for (const line of lines.slice(1)) {
    if (pattern.test(line)) {
      console.error(line);
    }
  }
}

export async function runWithTimeout(options: {
  label: string;
  command: string;
  args: string[];
  cwd: string;
  timeoutSeconds: number;
  heartbeatSeconds?: number;
  env?: NodeJS.ProcessEnv;
}): Promise<void> {
  const { label, command, args, cwd, timeoutSeconds, heartbeatSeconds, env } = options;
  const commandText = formatCommand(command, args);
  const startedAt = Date.now();

  const child = spawn(command, args, {
    cwd,
    env: env ?? process.env,
    stdio: "inherit",
  });

  let elapsed = 0;
  let lastHeartbeat = 0;
  let exitCode: number | null = null;
  let spawnError: Error | undefined;

  const exitPromise = new Promise<void>((resolve) => {
    child.on("exit", (code, signal) => {
      exitCode = code ?? (signal ? 1 : 0);
      resolve();
    });
    child.on("error", (error) => {
      spawnError = error;
      exitCode = 1;
      resolve();
    });
  });

  log(`Starting: ${label}`);
  log(`Command: ${commandText}`);
  log(`PID: ${child.pid ?? "unknown"}, timeout: ${timeoutSeconds}s`);

  while (exitCode === null && processIsAlive(child.pid)) {
    if (elapsed >= timeoutSeconds) {
      const duration = Math.round((Date.now() - startedAt) / 1000);
      logError(`Timed out after ${duration}s: ${label}`);
      logError(`Timed out command: ${commandText}`);
      if (child.pid != null) {
        printProcessSnapshot(child.pid);
        terminateProcessTree(child.pid);
        await sleep(5000);

        if (processIsAlive(child.pid)) {
          logError("Process tree still alive after SIGTERM; sending SIGKILL.");
          killProcessTree(child.pid);
        }
      }

      await exitPromise;
      logError(`Failed: ${label} (exit code 124, duration: ${duration}s)`);
      const error = new Error(`Timed out: ${label}`) as Error & { exitCode: number };
      error.exitCode = 124;
      throw error;
    }

    if (
      heartbeatSeconds &&
      elapsed >= heartbeatSeconds &&
      elapsed - lastHeartbeat >= heartbeatSeconds
    ) {
      log(
        `Still running: ${label} (elapsed: ${elapsed}s, PID: ${child.pid ?? "unknown"}). Child output may be silent (tsdown --logLevel warn).`,
      );
      lastHeartbeat = elapsed;
    }

    await Promise.race([exitPromise, sleep(1000)]);
    elapsed += 1;
  }

  await exitPromise;
  const duration = Math.round((Date.now() - startedAt) / 1000);

  if (spawnError) {
    logError(`Failed: ${label} (${spawnError.message}, duration: ${duration}s)`);
    logError(`Failed command: ${commandText}`);
    throw spawnError;
  }

  const status = child.exitCode ?? 1;

  if (status === 0) {
    log(`Completed: ${label} (duration: ${duration}s)`);
    return;
  }

  logError(`Failed: ${label} (exit code ${status}, duration: ${duration}s)`);
  logError(`Failed command: ${commandText}`);
  const error = new Error(`Failed: ${label}`) as Error & { exitCode: number };
  error.exitCode = status;
  throw error;
}

export function assertPositiveInteger(name: string, value: string): number {
  if (!/^[0-9]+$/.test(value) || Number(value) <= 0) {
    die(`${name} must be a positive integer.`);
  }

  return Number(value);
}
