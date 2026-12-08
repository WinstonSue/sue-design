import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'
import { npmRegistryConfig, packageManager, readReleasePackages } from '../release-packages.mjs'

// Test the original tarballs before release and install from npm when no archive directory is supplied.
const archiveIndex = process.argv.indexOf('--archives')
if (archiveIndex >= 0 && !process.argv[archiveIndex + 1]) throw new Error('--archives needs a directory')
const archiveDir = archiveIndex >= 0 ? path.resolve(process.argv[archiveIndex + 1]) : null
const releases = readReleasePackages()
const versions = Object.fromEntries(releases.map(({ name, version }) => [name, version]))
const archives = archiveDir ? Object.fromEntries(releases.map(({ name, filename }) => {
  const archive = path.join(archiveDir, filename)
  if (!fs.existsSync(archive)) throw new Error(`Missing release candidate ${archive}`)
  return [name, `file:${archive}`]
})) : {}
const overrides = Object.fromEntries(releases.flatMap(({ name, runtimeDependencies }) =>
  runtimeDependencies.filter((dep) => Object.hasOwn(archives, dep)).map((dep) => [`${name}>${dep}`, archives[dep]]),
))
const dependencies = { ...versions, ...archives, react: '19.3.0', 'react-dom': '19.3.0', vue: '3.5.43' }
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'w-sue-registry-'))
fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({
  name: 'sue-registry-consumer', private: true, type: 'module', packageManager, dependencies, pnpm: { overrides },
  devDependencies: { typescript: '5.6.3', '@types/react': '^19.0.0', '@types/react-dom': '^19.0.0', vite: '7.3.1' },
}, null, 2))
fs.writeFileSync(path.join(dir, 'pnpm-workspace.yaml'), 'packages: []\n')
fs.writeFileSync(path.join(dir, '.npmrc'), npmRegistryConfig)
const env = { ...process.env, npm_config_cache: path.join(os.tmpdir(), 'schema-release-npm-cache'), npm_config_store_dir: path.join(os.tmpdir(), 'sue-registry-store') }
const installArgs = ['install', '--ignore-workspace', '--ignore-scripts']
if (archiveDir) {
  execFileSync('pnpm', installArgs, { cwd: dir, env, stdio: 'inherit' })
} else {
  const maxAttempts = 12
  for (let attempt = 1; ; attempt++) {
    const install = spawnSync('pnpm', installArgs, { cwd: dir, env, encoding: 'utf8' })
    if (install.error) throw install.error
    const { stdout = '', stderr = '' } = install
    process.stdout.write(stdout)
    process.stderr.write(stderr)
    if (install.status === 0) break

    const missingRelease = `${stdout}\n${stderr}`.split('\n').some((line) =>
      releases.some(({ name, version }) =>
        (line.includes('ERR_PNPM_NO_MATCHING_VERSION') && line.includes(`${name}@${version}`)) ||
        (line.includes('ERR_PNPM_FETCH_404') && line.includes(`/${name}/-/${name.split('/')[1]}-${version}.tgz`)),
      ),
    )
    if (!missingRelease || attempt === maxAttempts) {
      throw new Error(`Registry consumer installation failed with ${install.signal ?? `exit code ${install.status}`}`)
    }
    console.log(`Waiting for npm registry propagation (attempt ${attempt}/${maxAttempts})`)
    await delay(30_000)
  }
}
fs.writeFileSync(path.join(dir, 'probe.mjs'), `
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { renderToString as renderVue } from 'vue/server-renderer';
import { createSSRApp, h } from 'vue';
import { foundation, tokens } from '@w-sue/design-spec';
import * as react from '@w-sue/design-web-react';
import * as vue from '@w-sue/design-web-vue';
import DatePicker from '@w-sue/design-web-react/date-picker';
import TimePicker from '@w-sue/design-web-react/time-picker';
import '@w-sue/design-web-vue/date-picker/generate/dayjs';
if (react.version !== ${JSON.stringify(versions['@w-sue/design-web-react'])} || vue.version !== ${JSON.stringify(versions['@w-sue/design-web-vue'])}) throw new Error('Wrong runtime version');
if (!foundation || !DatePicker || !TimePicker) throw new Error('Missing exports');
if (react.theme.getDesignToken().borderRadius !== tokens.seedTokens.borderRadius || vue.theme.getDesignToken().borderRadius !== tokens.seedTokens.borderRadius) throw new Error('Theme seed mismatch');
if (!renderToString(createElement(react.Button, null, 'React registry consumer')).includes('React registry consumer')) throw new Error('React SSR failed');
if (!(await renderVue(createSSRApp(() => h(vue.Button, null, () => 'Vue registry consumer')))).includes('Vue registry consumer')) throw new Error('Vue SSR failed');
console.log('Registry ESM / React 19 + Vue SSR / theme values passed');
`)
execFileSync(process.execPath, ['probe.mjs'], { cwd: dir, env, stdio: 'inherit' })
fs.writeFileSync(path.join(dir, 'types.ts'), `import '@w-sue/design-spec';\nimport '@w-sue/cssinjs';\nimport '@w-sue/design-web-react';\nimport '@w-sue/design-web-vue';\nimport '@w-sue/design-web-react/date-picker';\nimport '@w-sue/design-web-vue/date-picker/generate/dayjs';\n`)
fs.writeFileSync(path.join(dir, 'tsconfig.json'), JSON.stringify({ compilerOptions: { module: 'NodeNext', moduleResolution: 'NodeNext', strict: true, skipLibCheck: false, noEmit: true, jsx: 'react-jsx' }, files: ['types.ts'] }))
execFileSync(process.execPath, [path.join(dir, 'node_modules/typescript/bin/tsc'), '-p', 'tsconfig.json', '--pretty', 'false'], { cwd: dir, env, stdio: 'inherit' })
for (const framework of ['react', 'vue']) {
  fs.writeFileSync(path.join(dir, `${framework}.mjs`), `export { Button, DatePicker, TimePicker, ColorPicker, Segmented, theme } from '@w-sue/design-web-${framework}';\nimport '@w-sue/design-spec/reset.css';\n`)
}
fs.writeFileSync(path.join(dir, 'vite-probe.mjs'), `import { build } from 'vite';\nfor (const framework of ['react', 'vue']) await build({ root: process.cwd(), configFile: false, logLevel: 'error', build: { write: false, lib: { entry: framework + '.mjs', formats: ['es'], fileName: framework }, rollupOptions: { external: ['react', 'react-dom', 'vue'] } } });\nconsole.log('Registry strict types and both Vite builds passed');\n`)
execFileSync(process.execPath, ['vite-probe.mjs'], { cwd: dir, env, stdio: 'inherit' })
console.log(`${archiveDir ? 'Archive' : 'Registry'} consumer passed: ${dir}`)
