import { runBuild } from "./build";
import { CliError, die } from "./log";
import { runPublish } from "./publish";

function parseCommand(argv: string[]): "build" | "publish" {
  const args = argv.slice(2).filter((arg) => !arg.endsWith("cli.ts") && !arg.endsWith("cli.js"));
  const command = args[0];

  if (command !== "build" && command !== "publish") {
    die("Usage: ylib-npm-publish <build|publish>");
  }

  if (args.length > 1) {
    die(`ylib-npm-publish ${command} does not accept extra arguments.`);
  }

  return command;
}

async function main(): Promise<void> {
  const command = parseCommand(process.argv);

  if (command === "build") {
    await runBuild();
    return;
  }

  await runPublish();
}

void main().catch((error: unknown) => {
  if (error instanceof CliError) {
    console.error(`Error: ${error.message}`);
    process.exit(error.exitCode);
  }

  const exitCode =
    typeof error === "object" && error && "exitCode" in error ? Number(error.exitCode) : 1;

  if (
    error instanceof Error &&
    error.message &&
    !error.message.startsWith("Failed:") &&
    !error.message.startsWith("Timed out:")
  ) {
    console.error(`Error: ${error.message}`);
  }

  process.exit(Number.isInteger(exitCode) && exitCode > 0 ? exitCode : 1);
});
