import fs from 'node:fs'
import path from 'node:path'

const packageRoot = path.resolve(import.meta.dirname, '..')
const distRoot = path.join(packageRoot, 'dist')
const pickerRoot = path.join(packageRoot, 'node_modules/@rc-component/picker')
const imageRoot = path.join(packageRoot, 'node_modules/@rc-component/image')
const treeRoot = path.join(packageRoot, 'node_modules/@rc-component/tree')
const uploadRoot = path.join(packageRoot, 'node_modules/@rc-component/upload')
const pickerTypes = path.join(distRoot, 'vendor/rc-picker-types')
const imageTypes = path.join(distRoot, 'vendor/rc-image-types')
const treeTypes = path.join(distRoot, 'vendor/rc-tree-types')
const uploadTypes = path.join(distRoot, 'vendor/rc-upload-types')
const vendoredTypeRoots = new Set([pickerTypes, imageTypes, treeTypes, uploadTypes])

function copyDeclarations(sourceDir, destDir) {
  fs.rmSync(destDir, { recursive: true, force: true })
  fs.mkdirSync(destDir, { recursive: true })
  const walk = (source, dest) => {
    for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
      const from = path.join(source, entry.name)
      const to = path.join(dest, entry.name)
      if (entry.isDirectory()) {
        fs.mkdirSync(to, { recursive: true })
        walk(from, to)
      } else if (entry.name.endsWith('.d.ts')) {
        fs.copyFileSync(from, to)
      }
    }
  }
  walk(sourceDir, destDir)
}

function declarationFile(root, subpath) {
  if (!subpath) return path.join(root, 'index.d.ts')
  const asFile = path.join(root, `${subpath}.d.ts`)
  if (fs.existsSync(asFile)) return asFile
  const asIndex = path.join(root, subpath, 'index.d.ts')
  if (fs.existsSync(asIndex)) return asIndex
  return null
}

function toPosixRelative(fromFile, toFile) {
  let rel = path.relative(path.dirname(fromFile), toFile).split(path.sep).join('/')
  if (!rel.startsWith('.')) rel = `./${rel}`
  return rel.replace(/\.d\.ts$/, '.js')
}

function vendorSpecifier(file, spec) {
  const packages = [
    { name: '@rc-component/picker', root: path.join(pickerTypes, 'es') },
    { name: '@rc-component/image', root: path.join(imageTypes, 'lib'), strip: 'lib/' },
  ]
  for (const item of packages) {
    if (spec !== item.name && !spec.startsWith(`${item.name}/`)) continue
    let sub = spec === item.name ? '' : spec.slice(item.name.length + 1).replace(/\.js$/, '')
    if (item.strip && sub.startsWith(item.strip)) sub = sub.slice(item.strip.length)
    const declaration = declarationFile(item.root, sub)
    if (!declaration) throw new Error(`No vendored declaration for ${spec}`)
    return toPosixRelative(file, declaration)
  }
  return null
}

function withExtension(spec) {
  if (spec.startsWith('.') || spec.startsWith('#')) return spec
  if (/\.(js|mjs|cjs|json|css|node|d\.ts)$/.test(spec)) return spec
  const parts = spec.split('/')
  const bare = spec.startsWith('@') ? parts.length <= 2 : parts.length <= 1
  if (bare) return spec
  return `${spec}.js`
}

function rewriteSource(file, source) {
  return source.replace(
    /(from\s+|import\s*\(\s*|import\s+)(['"])([^'"]+)\2/g,
    (match, prefix, quote, spec) => {
      const vendored = vendorSpecifier(file, spec)
      const next = vendored ?? withExtension(spec)
      return next === spec ? match : `${prefix}${quote}${next}${quote}`
    },
  )
}

function patchPicker() {
  const file = path.join(pickerTypes, 'es/PickerPanel/index.d.ts')
  const source = fs.readFileSync(file, 'utf8')
  const from = 'export interface SinglePickerPanelProps<DateType extends object = any> extends BasePickerPanelProps<DateType> {'
  const to = 'export interface SinglePickerPanelProps<DateType extends object = any> extends Omit<BasePickerPanelProps<DateType>, \'defaultValue\'> {'
  if (!source.includes(from)) throw new Error('Picker panel declaration did not match the expected extends clause')
  fs.writeFileSync(file, source.replace(from, to))
}

function patchImage() {
  const file = path.join(imageTypes, 'lib/PreviewGroup.d.ts')
  const source = fs.readFileSync(file, 'utf8')
  const from = `    imageRender?: (originalNode: React.ReactElement, info: {
        transform: TransformType;
        current: number;
        image: ImgInfo;
    }) => React.ReactNode;`
  const to = from.replace('current: number;', 'current?: number;')
  if (!source.includes(from)) throw new Error('Image preview declaration did not match the expected imageRender type')
  fs.writeFileSync(file, source.replace(from, to))
}

function walkDeclarations(dir, visit) {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (vendoredTypeRoots.has(full)) continue
      walkDeclarations(full, visit)
    } else if (entry.name.endsWith('.d.ts')) {
      visit(full)
    }
  }
}

function addRelativeJsExtensions(source) {
  return source.replace(
    /(from\s+|import\s*\(\s*)(['"])(\.[^'"]+)\2/g,
    (match, prefix, quote, spec) => {
      if (/\.(js|mjs|cjs|json|css|node)$/.test(spec)) return match
      return `${prefix}${quote}${spec}.js${quote}`
    },
  )
}

function writeEsmTypePackage(sourceRoot, destRoot) {
  const manifest = JSON.parse(fs.readFileSync(path.join(sourceRoot, 'package.json'), 'utf8'))
  copyDeclarations(path.join(sourceRoot, 'lib'), path.join(destRoot, 'lib'))
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (entry.name.endsWith('.d.ts')) {
        const source = fs.readFileSync(full, 'utf8')
        const next = addRelativeJsExtensions(source)
        if (next !== source) fs.writeFileSync(full, next)
      }
    }
  }
  walk(path.join(destRoot, 'lib'))
  fs.writeFileSync(path.join(destRoot, 'package.json'), `${JSON.stringify({
    name: manifest.name,
    version: manifest.version,
    type: 'module',
    types: './lib/index.d.ts',
  }, null, 2)}\n`)
}

function vendorDefault(file, vendorFile) {
  return `typeof import(${JSON.stringify(toPosixRelative(file, vendorFile))}).default`
}

function fixComponentInstances(file, source) {
  const treeDefault = vendorDefault(file, path.join(treeTypes, 'lib/Tree.d.ts'))
  const uploadDefault = vendorDefault(file, path.join(uploadTypes, 'lib/Upload.d.ts'))
  const treeInstance = `InstanceType<${treeDefault}>`
  const uploadInstance = `InstanceType<${uploadDefault}>`
  let next = source.replace(/InstanceType<typeof _rc_component_tree\w*\.default>/g, treeInstance)
  next = next.replace(/InstanceType<typeof _rc_component_upload\w*\.default>/g, uploadInstance)
  next = next.replace(/typeof import\((['"])@rc-component\/tree(?:\/lib\/Tree)?(?:\.js)?\1\)\.default/g, treeDefault)
  next = next.replace(/typeof import\((['"])@rc-component\/upload(?:\/lib\/Upload)?(?:\.js)?\1\)\.default/g, uploadDefault)
  if (!next.includes('import RcTree,')) return next
  return next
    .replace(
      /import RcTree, (\{[^}]+\}) from ("@rc-component\/tree");/,
      'import $1 from $2;',
    )
    .replaceAll('RcTree<BasicDataNode | DataNode>', treeInstance)
}

if (!fs.existsSync(path.join(pickerRoot, 'es'))) throw new Error(`Missing picker sources at ${pickerRoot}`)
if (!fs.existsSync(path.join(imageRoot, 'lib'))) throw new Error(`Missing image sources at ${imageRoot}`)

copyDeclarations(path.join(pickerRoot, 'es'), path.join(pickerTypes, 'es'))
copyDeclarations(path.join(imageRoot, 'lib'), path.join(imageTypes, 'lib'))
fs.writeFileSync(path.join(pickerTypes, 'package.json'), `${JSON.stringify({
  name: '@rc-component/picker',
  version: '1.11.0',
  types: './es/index.d.ts',
}, null, 2)}\n`)
fs.writeFileSync(path.join(imageTypes, 'package.json'), `${JSON.stringify({
  name: '@rc-component/image',
  version: '1.9.0',
  types: './lib/index.d.ts',
}, null, 2)}\n`)
patchPicker()
patchImage()
writeEsmTypePackage(treeRoot, treeTypes)
writeEsmTypePackage(uploadRoot, uploadTypes)

walkDeclarations(distRoot, (file) => {
  const source = fs.readFileSync(file, 'utf8')
  const next = fixComponentInstances(file, rewriteSource(file, source))
  if (next !== source) fs.writeFileSync(file, next)
})

const leftovers = []
walkDeclarations(distRoot, (file) => {
  const source = fs.readFileSync(file, 'utf8')
  if (source.includes('@rc-component/picker') || source.includes('@rc-component/image')) leftovers.push(file)
  for (const match of source.matchAll(/(?:from\s+|import\s*\(\s*|import\s+)(['"])([^'"]+)\1/g)) {
    const spec = match[2]
    if (spec.startsWith('.') || spec.startsWith('#')) continue
    const parts = spec.split('/')
    const bare = spec.startsWith('@') ? parts.length <= 2 : parts.length <= 1
    if (!bare && !/\.(js|mjs|cjs|json|css|node|d\.ts)$/.test(spec)) leftovers.push(`${file} -> ${spec}`)
  }
})
if (leftovers.length) throw new Error(`Published declarations still have unresolved specifiers:\n${leftovers.join('\n')}`)
console.log('patched vendored picker, image, tree, and upload declarations')

const jsxCompat = path.join(distRoot, 'react-jsx-compat.d.ts')
fs.copyFileSync(path.join(packageRoot, 'scripts/types/react-jsx-compat.d.ts'), jsxCompat)
const rootDeclaration = path.join(distRoot, 'index.d.ts')
const jsxImport = "import './react-jsx-compat.js';\n"
const declarationSource = fs.readFileSync(rootDeclaration, 'utf8')
if (!declarationSource.includes(jsxImport.trim())) fs.writeFileSync(rootDeclaration, jsxImport + declarationSource)
