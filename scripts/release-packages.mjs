import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
export const npmRegistry = 'https://registry.npmjs.org/'
export const npmRegistryConfig = `registry=${npmRegistry}\n@w-sue:registry=${npmRegistry}\n`
export const { packageManager } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))
const releaseRepositoryUrl = 'git+https://github.com/WinstonSue/sue-design.git'

export function readReleasePackages() {
  const { groups } = JSON.parse(readFileSync(path.join(root, 'code-task.json'), 'utf8'))
  const group = groups.find(({ name }) => name === 'sue-design')

  return group.packages.map((name) => {
    const repositoryDirectory = `packages/${name.split('/')[1]}`
    const directory = path.join(root, repositoryDirectory)
    const manifest = JSON.parse(readFileSync(path.join(directory, 'package.json'), 'utf8'))
    if (manifest.name !== name || manifest.private || !name.startsWith('@w-sue/')) {
      throw new Error(`Invalid release package: ${name}`)
    }
    const { version } = manifest
    const filename = `${name.slice(1).replace('/', '-')}-${version}.tgz`
    const runtimeDependencies = Object.keys({ ...manifest.dependencies, ...manifest.optionalDependencies })
    return { name, version, directory, filename, repositoryDirectory, runtimeDependencies }
  })
}

export function validatePackedReleaseManifest(manifest, { name, version, filename, repositoryDirectory }) {
  if (manifest.name !== name || manifest.version !== version || manifest.private ||
      manifest.publishConfig?.registry !== npmRegistry || manifest.publishConfig?.access !== 'public') {
    throw new Error(`Unexpected package identity or publish configuration in ${filename}`)
  }
  if (manifest.repository?.type !== 'git' || manifest.repository?.url !== releaseRepositoryUrl ||
      manifest.repository?.directory !== repositoryDirectory) {
    throw new Error(`Unexpected repository metadata in ${filename}`)
  }
  for (const section of ['dependencies', 'optionalDependencies', 'peerDependencies', 'devDependencies']) {
    for (const [dependency, specifier] of Object.entries(manifest[section] ?? {})) {
      if (dependency.startsWith('@sue/') || /^(workspace:|catalog:|file:|link:|npm:@sue\/)/.test(specifier)) {
        throw new Error(`Invalid ${section}.${dependency} in ${name}: ${specifier}`)
      }
    }
  }
}
