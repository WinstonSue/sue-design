function readNodeEnv(): string | undefined {
  const runtime = globalThis as { process?: { env?: { NODE_ENV?: string } } }
  return runtime.process?.env?.NODE_ENV
}

export function isProduction(): boolean {
  return readNodeEnv() === 'production'
}
