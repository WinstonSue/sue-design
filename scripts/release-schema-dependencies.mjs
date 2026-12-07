import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import crypto from 'node:crypto'
import { spawnSync, execFileSync } from 'node:child_process'
import { npmRegistry, readReleasePackages } from './release-packages.mjs'

const [archiveDir, flag, ...extra] = process.argv.slice(2)
const dryRun = flag === '--dry-run'
const publishValidated = flag === '--publish-validated'
if (!archiveDir || archiveDir.startsWith('-') || (flag && !dryRun && !publishValidated) || extra.length) {
  throw new Error('Usage: node scripts/release-schema-dependencies.mjs <tarball-directory> [--dry-run | --publish-validated]')
}
const artifacts = path.resolve(archiveDir)
const env = { ...process.env, npm_config_cache: process.env.npm_config_cache || path.join(os.tmpdir(), 'schema-release-npm-cache') }
const candidates = readReleasePackages().map(({ name, version, filename }) => {
  const file = path.join(artifacts, filename)
  const packed = JSON.parse(execFileSync('tar', ['-xOf', file, 'package/package.json'], { encoding: 'utf8' }))
  if (packed.name !== name || packed.version !== version || packed.private ||
      packed.publishConfig?.registry !== npmRegistry || packed.publishConfig?.access !== 'public') {
    throw new Error(`Unexpected package identity or publish configuration in ${file}`)
  }
  for (const section of ['dependencies', 'optionalDependencies', 'peerDependencies', 'devDependencies']) {
    for (const [dependency, specifier] of Object.entries(packed[section] ?? {})) {
      if (dependency.startsWith('@sue/') || /^(workspace:|catalog:|file:|link:|npm:@sue\/)/.test(specifier)) {
        throw new Error(`Invalid ${section}.${dependency} in ${name}: ${specifier}`)
      }
    }
  }
  return { name, version, file }
})

// CI has already installed and tested these exact archives in a job without the npm credential.
if (!publishValidated) {
  execFileSync(process.execPath, [path.join(import.meta.dirname, 'acceptance/consume-registry.mjs'), '--archives', artifacts], { env, stdio: 'inherit' })
}
const pending = []
for (const { name, version, file } of candidates) {
  const result = spawnSync('npm', ['view', `${name}@${version}`, 'dist', '--json', `--registry=${npmRegistry}`], { env, encoding: 'utf8' })
  if (result.status === 0 && result.stdout.trim()) {
    const dist = JSON.parse(result.stdout)
    const bytes = fs.readFileSync(file)
    const sha1 = crypto.createHash('sha1').update(bytes).digest('hex')
    const integrity = `sha512-${crypto.createHash('sha512').update(bytes).digest('base64')}`
    if (dist.integrity ? dist.integrity !== integrity : dist.shasum !== sha1) throw new Error(`${name}@${version} already exists with different contents; it will not be overwritten`)
    console.log(`Already published and identical: ${name}@${version}`)
    if (!dryRun) continue
  } else if (result.status !== 0 && !/\bE404\b/.test(result.stderr + result.stdout)) {
    throw new Error(`Registry preflight failed for ${name}: ${result.error ?? result.stderr}`)
  }
  pending.push({ name, version, file })
}

for (const { name, version, file } of pending) {
  const args = ['publish', file, '--ignore-scripts', '--access=public', '--tag=latest', `--registry=${npmRegistry}`]
  if (dryRun) args.push('--dry-run')
  execFileSync('npm', args, { env, stdio: 'inherit' })
  console.log(`${dryRun ? 'Validated' : 'Published'} ${name}@${version}`)
}
