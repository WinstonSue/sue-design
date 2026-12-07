import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
export const npmRegistry = 'https://registry.npmjs.org/'
export const npmRegistryConfig = `registry=${npmRegistry}\n@w-sue:registry=${npmRegistry}\n`
export const { packageManager } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))

export function readReleasePackages() {
  const { groups } = JSON.parse(readFileSync(path.join(root, 'code-task.json'), 'utf8'))
  const group = groups.find(({ name }) => name === 'sue-design')

  return group.packages.map((name) => {
    const directory = path.join(root, 'packages', name.split('/')[1])
    const manifest = JSON.parse(readFileSync(path.join(directory, 'package.json'), 'utf8'))
    if (manifest.name !== name || manifest.private || !name.startsWith('@w-sue/')) {
      throw new Error(`Invalid release package: ${name}`)
    }
    const { version } = manifest
    const filename = `${name.slice(1).replace('/', '-')}-${version}.tgz`
    const runtimeDependencies = Object.keys({ ...manifest.dependencies, ...manifest.optionalDependencies })
    return { name, version, directory, filename, runtimeDependencies }
  })
}
