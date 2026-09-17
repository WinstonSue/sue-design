export class CliError extends Error {
  readonly exitCode: number;

  constructor(message: string, exitCode = 1) {
    super(message);
    this.name = "CliError";
    this.exitCode = exitCode;
  }
}

export function timestamp(): string {
  const date = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

export function log(message: string): void {
  console.log(`==> [${timestamp()}] ${message}`);
}

export function logError(message: string): void {
  console.error(`==> [${timestamp()}] ${message}`);
}

export function die(message: string): never {
  throw new CliError(message);
}
