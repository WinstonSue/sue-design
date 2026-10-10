import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const repoRoot = path.resolve(import.meta.dirname, '../..')
const packages = [
  'packages/design-spec',
  'packages/cssinjs',
  'packages/design-web-vue',
  'packages/design-web-react',
]
const artifactDir = path.join(repoRoot, 'artifacts/tarballs')
fs.rmSync(artifactDir, { recursive: true, force: true })
fs.mkdirSync(artifactDir, { recursive: true })

const tarballs = []
for (const pkg of packages) {
  const output = execFileSync('pnpm', ['pack', '--pack-destination', artifactDir], {
    cwd: path.join(repoRoot, pkg),
    encoding: 'utf8',
  })
  const filename = output.trim().split('\n').at(-1)
  tarballs.push(path.resolve(artifactDir, filename))
}

function rewriteSueDependencies(tarball) {
  const extractDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sue-pack-'))
  execFileSync('tar', ['-xzf', tarball, '-C', extractDir])
  const manifestPath = path.join(extractDir, 'package', 'package.json')
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  for (const field of ['dependencies', 'peerDependencies', 'optionalDependencies']) {
    const deps = manifest[field]
    if (!deps) continue
    for (const name of Object.keys(deps)) {
      const local = tarballs.find((file) => file.includes(name.replace('@sue/', '')))
      if (name.startsWith('@sue/') && local && local !== tarball) {
        deps[name] = `file:${local}`
      }
    }
  }
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2))
  fs.rmSync(tarball)
  execFileSync('tar', ['-czf', tarball, '-C', extractDir, 'package'])
  fs.rmSync(extractDir, { recursive: true, force: true })
}

for (const tarball of tarballs) rewriteSueDependencies(tarball)

const consumer = fs.mkdtempSync(path.join(os.tmpdir(), 'sue-consume-'))
const specTarball = tarballs.find((file) => file.includes('design-spec'))
const cssinjsTarball = tarballs.find((file) => file.includes('cssinjs'))
const vueTarball = tarballs.find((file) => file.includes('design-web-vue'))
const reactTarball = tarballs.find((file) => file.includes('design-web-react'))
const consumerPkg = {
  name: 'sue-tarball-consumer',
  private: true,
  type: 'module',
  dependencies: {
    '@sue/design-spec': `file:${specTarball}`,
    '@sue/cssinjs': `file:${cssinjsTarball}`,
    '@sue/design-web-vue': `file:${vueTarball}`,
    '@sue/design-web-react': `file:${reactTarball}`,
    react: '18.3.1',
    'react-dom': '18.3.1',
    vue: '3.5.38',
  },
  pnpm: {
    overrides: {
      '@sue/design-spec': `file:${specTarball}`,
      '@sue/cssinjs': `file:${cssinjsTarball}`,
      '@sue/design-web-vue': `file:${vueTarball}`,
      '@sue/design-web-react': `file:${reactTarball}`,
    },
  },
}
fs.writeFileSync(path.join(consumer, 'package.json'), JSON.stringify(consumerPkg, null, 2))
fs.writeFileSync(path.join(consumer, 'pnpm-workspace.yaml'), 'packages: []\n')
execFileSync('pnpm', ['install', '--ignore-workspace', '--ignore-scripts'], { cwd: consumer, stdio: 'inherit' })

const probe = `
import * as spec from '@sue/design-spec'
import * as css from '@sue/cssinjs'
import * as vue from '@sue/design-web-vue'
import * as react from '@sue/design-web-react'
if (!spec || !css || !vue || !react) throw new Error('missing root entry')
if ('Grid' in react) throw new Error('Grid is still a root export')
console.log('root entries ok', Object.keys(spec).length, Object.keys(vue).length, Object.keys(react).length)
`
fs.writeFileSync(path.join(consumer, 'probe.mjs'), probe)
execFileSync(process.execPath, ['probe.mjs'], { cwd: consumer, stdio: 'inherit' })

fs.writeFileSync(path.join(consumer, 'tsconfig.json'), JSON.stringify({
  compilerOptions: {
    module: 'NodeNext',
    moduleResolution: 'NodeNext',
    strict: true,
    skipLibCheck: false,
    noEmit: true,
    jsx: 'react-jsx',
  },
  files: ['types.ts'],
}, null, 2))
fs.writeFileSync(path.join(consumer, 'types.ts'), `import '@sue/design-spec'\nimport '@sue/design-web-vue'\nimport '@sue/design-web-react'\n`)
execFileSync('pnpm', ['exec', 'tsc', '-p', 'tsconfig.json', '--pretty', 'false'], {
  cwd: consumer,
  stdio: 'inherit',
})
console.log(`consumer ok: ${consumer}`)
console.log(`tarballs: ${artifactDir}`)
