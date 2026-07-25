#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const { globSync } = require('glob');

const WORKSPACE_ROOT = process.cwd();
const COMMON_UI_ROOT_LABEL = 'packages/common/components/ui';
const COMMON_UI_ALIAS_PREFIX = '@ylib/common-components/ui';
const COMMON_UI_ROOTS = [
  {
    id: COMMON_UI_ROOT_LABEL,
    root: path.join(WORKSPACE_ROOT, COMMON_UI_ROOT_LABEL),
    aliasPrefix: COMMON_UI_ALIAS_PREFIX,
  },
];

const DEFAULT_SCOPE = ['apps', 'packages'];
const DEFAULT_OUTPUT = 'reports/component-usage';
const PROP_EVENT_DISPLAY_THRESHOLD = 5;
const SOURCE_EXTENSIONS = ['vue', 'ts', 'tsx'];
const FILE_IGNORE = [
  '**/node_modules/**',
  '**/dist/**',
  '**/coverage/**',
  '**/.cache/**',
  '**/storybook-static/**',
  '**/*.d.ts',
];
const CATALOG_IGNORE = [
  '/stories/',
  '/__tests__/',
  '/tests/',
  '/demo.',
  '.stories.',
  '.test.',
  '.spec.',
  'Test.',
];
const VUE_TEMPLATE_SKIP_ATTRS = new Set([
  'v-if',
  'v-else',
  'v-else-if',
  'v-for',
  'v-show',
  'v-pre',
  'v-once',
  'v-cloak',
  'v-slot',
  'slot',
  '#',
]);
const ANTD_API_NAMES = new Set([
  'message',
  'notification',
  'modal',
  'Modal',
  'configProvider',
]);
const ANTD_API_METHODS = new Set([
  'success',
  'error',
  'info',
  'warning',
  'warn',
  'loading',
  'open',
  'destroy',
  'config',
  'confirm',
  'useMessage',
  'useNotification',
  'useModal',
]);
const H_CALLEE_NAMES = new Set(['h', 'createVNode']);

function parseArgs(argv) {
  const options = {
    format: 'all',
    output: DEFAULT_OUTPUT,
    includeApi: true,
    scope: DEFAULT_SCOPE.slice(),
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--format') {
      options.format = argv[++i] || options.format;
    } else if (arg.startsWith('--format=')) {
      options.format = arg.split('=')[1];
    } else if (arg === '--output') {
      options.output = argv[++i] || options.output;
    } else if (arg.startsWith('--output=')) {
      options.output = arg.slice('--output='.length);
    } else if (arg === '--scope') {
      options.scope = splitCsv(argv[++i] || '');
    } else if (arg.startsWith('--scope=')) {
      options.scope = splitCsv(arg.slice('--scope='.length));
    } else if (arg === '--include-api') {
      options.includeApi = true;
    } else if (arg === '--no-include-api') {
      options.includeApi = false;
    } else if (arg === '--help' || arg === '-h') {
      printHelp();
      process.exit(0);
    }
  }

  if (!['json', 'md', 'all'].includes(options.format)) {
    throw new Error(`Invalid --format "${options.format}". Expected json, md, or all.`);
  }
  if (!options.scope.length) {
    options.scope = DEFAULT_SCOPE.slice();
  }

  return options;
}

function splitCsv(value) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function printHelp() {
  console.log(`Usage: node analyze-component-usage.js [options]

Options:
  --format json|md|all       Output format. Default: all
  --output <dir>             Report directory. Default: reports/component-usage
  --scope apps,packages      Comma separated scan roots. Default: apps,packages
  --include-api              Include ant-design-vue API/import usage. Default: enabled
  --no-include-api           Disable ant-design-vue API/import usage
`);
}

function toPosix(filePath) {
  return filePath.split(path.sep).join('/');
}

function relativePath(filePath) {
  return toPosix(path.relative(WORKSPACE_ROOT, filePath));
}

function isInside(child, parent) {
  const rel = path.relative(parent, child);
  return rel === '' || (!!rel && !rel.startsWith('..') && !path.isAbsolute(rel));
}

function pascalCase(value) {
  if (!value) return value;
  return value
    .replace(/^a-/, '')
    .split(/[-_.]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function camelCase(value) {
  if (!value) return value;
  return value.replace(/-([a-zA-Z0-9])/g, (_, char) => char.toUpperCase());
}

function lowerFirst(value) {
  return value ? value.charAt(0).toLowerCase() + value.slice(1) : value;
}

function eventToPropName(value) {
  if (!value) return value;
  const normalized = value
    .replace(/\[[^\]]+\]/g, 'dynamic')
    .split(':')
    .map((part, index) => {
      const camel = camelCase(part);
      return index === 0 ? camel : camel.charAt(0).toUpperCase() + camel.slice(1);
    })
    .join('');
  return `on${normalized.charAt(0).toUpperCase()}${normalized.slice(1)}`;
}

function normalizeAntdComponentName(rawName) {
  if (!rawName) return rawName;
  if (rawName.startsWith('a-')) {
    return pascalCase(rawName);
  }
  return rawName.replace(/\./g, '');
}

function normalizeVueTagToLocalName(rawName) {
  if (!rawName) return rawName;
  if (rawName.includes('-')) return pascalCase(rawName);
  return rawName;
}

function normalizeTemplatePropName(rawName) {
  if (!rawName) return null;

  let name = rawName.trim();
  if (!name) return null;
  if (name === 'v-bind' || name === ':') return '__spread';
  if (name.startsWith('v-bind.')) return '__spread';
  if (name.startsWith('v-bind:')) {
    name = name.slice('v-bind:'.length).split('.')[0];
    return name.includes('[') ? '__dynamic' : camelCase(name);
  }
  if (name.startsWith(':')) {
    name = name.slice(1).split('.')[0];
    return name.includes('[') ? '__dynamic' : camelCase(name);
  }
  if (name.startsWith('v-model')) {
    const modelTarget = name.includes(':') ? name.split(':')[1].split('.')[0] : 'modelValue';
    return modelTarget.includes('[') ? '__dynamic' : camelCase(modelTarget);
  }
  if (name.startsWith('v-on:')) {
    name = name.slice('v-on:'.length).split('.')[0];
    return name.includes('[') ? '__dynamic' : eventToPropName(name);
  }
  if (name.startsWith('@')) {
    name = name.slice(1).split('.')[0];
    return name.includes('[') ? '__dynamic' : eventToPropName(name);
  }
  if (name.startsWith('#') || name.startsWith('v-slot')) return null;
  if (VUE_TEMPLATE_SKIP_ATTRS.has(name.split('.')[0])) return null;
  if (name.startsWith('v-')) return null;

  return camelCase(name);
}

function normalizeJsxPropName(rawName) {
  if (!rawName) return null;
  let name = rawName.trim();
  if (!name) return null;
  if (name.startsWith('{') || name.startsWith('...')) return '__spread';
  if (name.includes(':') || name.startsWith('@') || name.startsWith('v-')) {
    return normalizeTemplatePropName(name);
  }
  return camelCase(name);
}

function getLineFromIndex(content, index) {
  let line = 1;
  for (let i = 0; i < index; i += 1) {
    if (content.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

function getTsLine(sourceFile, position, baseLine) {
  const info = sourceFile.getLineAndCharacterOfPosition(position);
  return baseLine + info.line;
}

function getPropertyNameText(nameNode) {
  if (!nameNode) return null;
  if (ts.isIdentifier(nameNode) || ts.isStringLiteral(nameNode) || ts.isNumericLiteral(nameNode)) {
    return nameNode.text;
  }
  return nameNode.getText().replace(/^['"]|['"]$/g, '');
}

function getObjectLiteralProps(node) {
  if (!node || node.kind === ts.SyntaxKind.NullKeyword || node.kind === ts.SyntaxKind.UndefinedKeyword) {
    return [];
  }
  if (!ts.isObjectLiteralExpression(node)) {
    return ['__spread'];
  }

  const props = [];
  node.properties.forEach((property) => {
    if (ts.isSpreadAssignment(property)) {
      props.push('__spread');
      return;
    }
    if (ts.isShorthandPropertyAssignment(property)) {
      props.push(camelCase(property.name.text));
      return;
    }
    const name = getPropertyNameText(property.name);
    if (name) props.push(camelCase(name));
  });
  return props;
}

function extractVueBlocks(content, tagName) {
  const blocks = [];
  const blockRegex = new RegExp(`<${tagName}\\b([^>]*)>([\\s\\S]*?)<\\/${tagName}>`, 'gi');
  let match;
  while ((match = blockRegex.exec(content))) {
    const full = match[0];
    const openEndOffset = full.indexOf('>') + 1;
    const startIndex = match.index + openEndOffset;
    blocks.push({
      attrs: match[1] || '',
      content: match[2] || '',
      startLine: getLineFromIndex(content, startIndex),
    });
  }
  return blocks;
}

function getScriptKind(filePath, attrs = '') {
  if (/lang=["']tsx["']/i.test(attrs) || filePath.endsWith('.tsx')) return ts.ScriptKind.TSX;
  if (/lang=["']jsx["']/i.test(attrs)) return ts.ScriptKind.JSX;
  return ts.ScriptKind.TS;
}

function getScanFiles(scopeRoots) {
  const patterns = [];
  scopeRoots.forEach((scopeRoot) => {
    SOURCE_EXTENSIONS.forEach((extension) => {
      patterns.push(`${scopeRoot.replace(/\/$/, '')}/**/*.${extension}`);
    });
  });

  const files = new Set();
  patterns.forEach((pattern) => {
    globSync(pattern, {
      cwd: WORKSPACE_ROOT,
      absolute: true,
      nodir: true,
      ignore: FILE_IGNORE,
    }).forEach((file) => files.add(path.normalize(file)));
  });
  return Array.from(files).sort();
}

function getCommonCatalog() {
  const catalog = [];
  COMMON_UI_ROOTS.forEach((rootInfo) => {
    if (!fs.existsSync(rootInfo.root)) return;
    globSync('**/*.{vue,tsx}', {
      cwd: rootInfo.root,
      absolute: true,
      nodir: true,
      ignore: FILE_IGNORE,
    }).forEach((filePath) => {
      const rel = toPosix(path.relative(rootInfo.root, filePath));
      if (CATALOG_IGNORE.some((item) => rel.includes(item))) return;
      const basename = path.basename(filePath, path.extname(filePath));
      const name = basename === 'index' ? path.basename(path.dirname(filePath)) : basename;
      catalog.push({
        name,
        sourceRoot: rootInfo.id,
        sourcePath: relativePath(filePath),
        sourceDir: relativePath(path.dirname(filePath)),
      });
    });
  });
  return catalog.sort((a, b) => a.sourcePath.localeCompare(b.sourcePath));
}

class UsageCollection {
  constructor() {
    this.map = new Map();
  }

  add(key, meta, occurrence) {
    if (!this.map.has(key)) {
      this.map.set(key, {
        key,
        name: meta.name,
        source: meta.source,
        importedName: meta.importedName,
        sourceRoot: meta.sourceRoot,
        resolvedPath: meta.resolvedPath,
        usageCount: 0,
        props: new Map(),
        files: new Map(),
        occurrences: [],
      });
    }

    const item = this.map.get(key);
    item.usageCount += 1;
    item.files.set(occurrence.file, (item.files.get(occurrence.file) || 0) + 1);
    (occurrence.props || []).forEach((propName) => {
      if (!propName) return;
      item.props.set(propName, (item.props.get(propName) || 0) + 1);
    });
    item.occurrences.push(occurrence);
  }

  values() {
    return Array.from(this.map.values())
      .map((item) => ({
        key: item.key,
        name: item.name,
        source: item.source,
        importedName: item.importedName,
        sourceRoot: item.sourceRoot,
        resolvedPath: item.resolvedPath,
        usageCount: item.usageCount,
        props: sortRecord(item.props),
        files: Array.from(item.files.entries())
          .map(([file, count]) => ({ file, count }))
          .sort((a, b) => b.count - a.count || a.file.localeCompare(b.file)),
        occurrences: item.occurrences.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line),
      }))
      .sort((a, b) => b.usageCount - a.usageCount || a.name.localeCompare(b.name));
  }
}

function sortRecord(map) {
  return Object.fromEntries(
    Array.from(map.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
  );
}

function getTopProps(props, minCountExclusive = PROP_EVENT_DISPLAY_THRESHOLD) {
  const frequentProps = Object.entries(props || {})
    .filter(([, count]) => count > minCountExclusive)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => `${name}(${count})`)
    .join(', ');
  return frequentProps || '-';
}

function fileExists(filePath) {
  try {
    return fs.statSync(filePath).isFile();
  } catch (error) {
    return false;
  }
}

function resolveWithCandidates(basePath) {
  const candidates = [
    basePath,
    `${basePath}.vue`,
    `${basePath}.tsx`,
    `${basePath}.ts`,
    path.join(basePath, 'index.tsx'),
    path.join(basePath, 'index.ts'),
    path.join(basePath, 'index.vue'),
  ];
  return candidates.find((candidate) => fileExists(candidate)) || basePath;
}

function stripSourceExtension(sourcePath) {
  return sourcePath.replace(/\.(vue|tsx?|jsx?)$/i, '');
}

function normalizeIndexSource(sourcePath) {
  return sourcePath.replace(/\/index$/i, '');
}

function getCommonImportSource(rootInfo, resolvedPath) {
  const rel = toPosix(path.relative(rootInfo.root, resolvedPath));
  const source = normalizeIndexSource(stripSourceExtension(rel));
  return source ? `${rootInfo.aliasPrefix}/${source}` : rootInfo.aliasPrefix;
}

function getCommonEntryNameFromPath(resolvedPath) {
  if (!resolvedPath) return null;
  const basename = path.basename(resolvedPath, path.extname(resolvedPath));
  return basename === 'index' ? path.basename(path.dirname(resolvedPath)) : basename;
}

function resolveCommonImport(moduleName, importerPath) {
  let rawPath = null;
  let sourceRoot = null;
  let rootInfoForImport = null;
  let source = moduleName;

  for (const rootInfo of COMMON_UI_ROOTS) {
    if (moduleName === rootInfo.aliasPrefix || moduleName.startsWith(`${rootInfo.aliasPrefix}/`)) {
      const suffix = moduleName.slice(rootInfo.aliasPrefix.length).replace(/^\//, '');
      rawPath = path.join(rootInfo.root, suffix);
      sourceRoot = rootInfo.id;
      rootInfoForImport = rootInfo;
      break;
    }
  }

  if (!rawPath && moduleName.startsWith('.')) {
    const resolved = path.resolve(path.dirname(importerPath), moduleName);
    const rootInfo = COMMON_UI_ROOTS.find((item) => isInside(resolved, item.root));
    if (rootInfo) {
      rawPath = resolved;
      sourceRoot = rootInfo.id;
      rootInfoForImport = rootInfo;
    }
  }

  if (!rawPath) return null;

  const resolvedPath = resolveWithCandidates(rawPath);
  if (/\.(css|scss|sass|less|styl|svg|png|jpe?g|gif|webp)$/i.test(resolvedPath)) {
    return null;
  }

  if (rootInfoForImport) {
    source = getCommonImportSource(rootInfoForImport, resolvedPath);
  }

  return {
    source,
    sourceRoot,
    resolvedPath: relativePath(resolvedPath),
    absoluteResolvedPath: resolvedPath,
  };
}

function resolveAntdImport(moduleName) {
  if (moduleName === 'ant-design-vue') {
    return { source: moduleName, deepName: null };
  }
  const match = moduleName.match(/^ant-design-vue\/(?:es|lib)\/(.+)$/);
  if (!match) return null;
  const deepName = match[1];
  if (
    deepName.startsWith('_util') ||
    deepName.startsWith('vc-') ||
    deepName.includes('/interface') ||
    deepName.includes('/locale') ||
    deepName.includes('/style') ||
    deepName === 'dist' ||
    deepName.endsWith('.less') ||
    deepName.endsWith('.css')
  ) {
    return { source: moduleName, deepName, typeOnlyLike: true };
  }
  return { source: moduleName, deepName };
}

function componentNameFromAntdDeepImport(deepName, localName) {
  if (!deepName) return localName;
  const firstPart = deepName.split('/')[0];
  if (firstPart === 'message' || firstPart === 'notification') return localName;
  return pascalCase(firstPart);
}

function createAnalysisContext(filePath) {
  return {
    filePath,
    file: relativePath(filePath),
    antdLocals: new Map(),
    commonLocals: new Map(),
    antdImports: [],
    commonImports: [],
  };
}

function collectImports(sourceFile, context, antdApis, includeApi, baseLine) {
  sourceFile.statements.forEach((statement) => {
    if (ts.isImportDeclaration(statement) && statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier)) {
      const moduleName = statement.moduleSpecifier.text;
      const importClause = statement.importClause;
      const isTypeOnlyDeclaration = !!(importClause && importClause.isTypeOnly);
      const antdInfo = resolveAntdImport(moduleName);
      const commonInfo = resolveCommonImport(moduleName, context.filePath);

      if (antdInfo && includeApi && !moduleName.endsWith('.less') && !moduleName.endsWith('.css')) {
        collectAntdImportSpecifiers(statement, importClause, antdInfo, context, antdApis, baseLine, isTypeOnlyDeclaration);
      }
      if (commonInfo && !isTypeOnlyDeclaration) {
        collectCommonImportSpecifiers(statement, importClause, commonInfo, context, baseLine);
      }
    }

    if (ts.isExportDeclaration(statement) && statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier)) {
      const commonInfo = resolveCommonImport(statement.moduleSpecifier.text, context.filePath);
      if (commonInfo) {
        const name = statement.exportClause && ts.isNamedExports(statement.exportClause)
          ? statement.exportClause.elements.map((item) => item.name.text).join(',')
          : '*';
        context.commonLocals.set(`__re_export_${statement.pos}_${name}`, {
          local: name,
          imported: name,
          source: commonInfo.source,
          sourceRoot: commonInfo.sourceRoot,
          resolvedPath: commonInfo.resolvedPath,
          isReExport: true,
        });
      }
    }
  });
}

function collectAntdImportSpecifiers(statement, importClause, antdInfo, context, antdApis, baseLine, isTypeOnlyDeclaration) {
  if (!importClause) {
    return;
  }

  const line = getTsLine(statement.getSourceFile(), statement.getStart(), baseLine);

  if (importClause.name && !isTypeOnlyDeclaration) {
    const local = importClause.name.text;
    const imported = antdInfo.deepName ? componentNameFromAntdDeepImport(antdInfo.deepName, local) : 'default';
    const localInfo = {
      local,
      imported,
      source: antdInfo.source,
      isDefault: true,
      isApi: ANTD_API_NAMES.has(local) || lowerFirst(imported) === imported || imported === 'default',
    };
    context.antdLocals.set(local, localInfo);
    if (localInfo.isApi || antdInfo.typeOnlyLike) {
      antdApis.add(`antd:api-import:${local}`, {
        name: local,
        source: antdInfo.source,
        importedName: imported,
      }, {
        file: context.file,
        line,
        kind: 'import',
        rawName: local,
        props: [],
      });
    }
  }

  if (importClause.namedBindings && ts.isNamespaceImport(importClause.namedBindings) && !isTypeOnlyDeclaration) {
    const local = importClause.namedBindings.name.text;
    context.antdLocals.set(local, {
      local,
      imported: '*',
      source: antdInfo.source,
      isNamespace: true,
      isApi: true,
    });
    antdApis.add(`antd:api-import:${local}`, {
      name: local,
      source: antdInfo.source,
      importedName: '*',
    }, {
      file: context.file,
      line,
      kind: 'import',
      rawName: local,
      props: [],
    });
  }

  if (importClause.namedBindings && ts.isNamedImports(importClause.namedBindings)) {
    importClause.namedBindings.elements.forEach((specifier) => {
      if (isTypeOnlyDeclaration || specifier.isTypeOnly) return;
      const imported = specifier.propertyName ? specifier.propertyName.text : specifier.name.text;
      const local = specifier.name.text;
      const isApi = ANTD_API_NAMES.has(imported) || lowerFirst(imported) === imported;
      context.antdLocals.set(local, {
        local,
        imported,
        source: antdInfo.source,
        isApi,
      });
      if (isApi || antdInfo.typeOnlyLike) {
        antdApis.add(`antd:api-import:${imported}`, {
          name: imported,
          source: antdInfo.source,
          importedName: imported,
        }, {
          file: context.file,
          line,
          kind: 'import',
          rawName: local,
          props: [],
        });
      }
    });
  }
}

function collectCommonImportSpecifiers(statement, importClause, commonInfo, context, baseLine) {
  const sourceFile = statement.getSourceFile();
  const line = getTsLine(sourceFile, statement.getStart(), baseLine);

  if (!importClause) {
    context.commonImports.push({
      local: '__side_effect__',
      imported: '*',
      source: commonInfo.source,
      sourceRoot: commonInfo.sourceRoot,
      resolvedPath: commonInfo.resolvedPath,
      line,
    });
    return;
  }

  if (importClause.name) {
    const local = importClause.name.text;
    context.commonLocals.set(local, {
      local,
      imported: 'default',
      source: commonInfo.source,
      sourceRoot: commonInfo.sourceRoot,
      resolvedPath: commonInfo.resolvedPath,
    });
  }

  if (importClause.namedBindings && ts.isNamespaceImport(importClause.namedBindings)) {
    const local = importClause.namedBindings.name.text;
    context.commonLocals.set(local, {
      local,
      imported: '*',
      source: commonInfo.source,
      sourceRoot: commonInfo.sourceRoot,
      resolvedPath: commonInfo.resolvedPath,
    });
  }

  if (importClause.namedBindings && ts.isNamedImports(importClause.namedBindings)) {
    importClause.namedBindings.elements.forEach((specifier) => {
      if (specifier.isTypeOnly) return;
      const imported = specifier.propertyName ? specifier.propertyName.text : specifier.name.text;
      const local = specifier.name.text;
      context.commonLocals.set(local, {
        local,
        imported,
        source: commonInfo.source,
        sourceRoot: commonInfo.sourceRoot,
        resolvedPath: commonInfo.resolvedPath,
      });
    });
  }
}

function makeCommonMeta(localInfo) {
  const entryName = localInfo.imported === 'default' || localInfo.imported === '*'
    ? getCommonEntryNameFromPath(localInfo.resolvedPath)
    : localInfo.imported;
  return {
    name: entryName || localInfo.local,
    source: localInfo.source,
    importedName: localInfo.imported,
    sourceRoot: localInfo.sourceRoot,
    resolvedPath: localInfo.resolvedPath,
  };
}

function makeCommonKey(localInfo) {
  return `common:${localInfo.sourceRoot}:${localInfo.resolvedPath || localInfo.source}:${localInfo.imported}`;
}

function makeAntdComponentMeta(name, source = 'ant-design-vue') {
  return {
    name,
    source,
    importedName: name,
    sourceRoot: 'ant-design-vue',
    resolvedPath: null,
  };
}

function makeAntdApiMeta(name, source = 'ant-design-vue', importedName = name) {
  return {
    name,
    source,
    importedName,
    sourceRoot: 'ant-design-vue',
    resolvedPath: null,
  };
}

function addCommonUsage(commonComponents, localInfo, occurrence) {
  commonComponents.add(makeCommonKey(localInfo), makeCommonMeta(localInfo), occurrence);
}

function addAntdComponentUsage(antdComponents, name, occurrence, source = 'ant-design-vue') {
  const normalizedName = normalizeAntdComponentName(name);
  antdComponents.add(`antd:component:${normalizedName}`, makeAntdComponentMeta(normalizedName, source), occurrence);
}

function addAntdApiUsage(antdApis, name, occurrence, source = 'ant-design-vue', importedName = name) {
  antdApis.add(`antd:api:${name}`, makeAntdApiMeta(name, source, importedName), occurrence);
}

function parseTemplateAttributes(attrText) {
  const props = [];
  const attrRegex = /([:@#]?(?:[\w-]+|\[[^\]]+\])(?::(?:[\w-]+|\[[^\]]+\]))?(?:\.[\w-]+)*|v-[\w-]+(?::(?:[\w-]+|\[[^\]]+\]))?(?:\.[\w-]+)*)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g;
  let match;
  while ((match = attrRegex.exec(attrText))) {
    const propName = normalizeTemplatePropName(match[1]);
    if (propName) props.push(propName);
  }
  return props;
}

function scanTemplateTags(templateContent) {
  const tags = [];
  let index = 0;

  while (index < templateContent.length) {
    const tagStart = templateContent.indexOf('<', index);
    if (tagStart === -1) break;

    if (templateContent.startsWith('<!--', tagStart)) {
      const commentEnd = templateContent.indexOf('-->', tagStart + 4);
      index = commentEnd === -1 ? templateContent.length : commentEnd + 3;
      continue;
    }

    const nextChar = templateContent[tagStart + 1];
    if (!nextChar || nextChar === '/' || nextChar === '!' || nextChar === '?') {
      index = tagStart + 1;
      continue;
    }

    const nameMatch = templateContent.slice(tagStart + 1).match(/^\s*([A-Za-z][\w.-]*)/);
    if (!nameMatch) {
      index = tagStart + 1;
      continue;
    }

    const rawTag = nameMatch[1];
    let cursor = tagStart + 1 + nameMatch[0].length;
    let quote = null;

    while (cursor < templateContent.length) {
      const char = templateContent[cursor];
      if (quote) {
        if (char === quote) quote = null;
      } else if (char === '"' || char === "'") {
        quote = char;
      } else if (char === '>') {
        break;
      }
      cursor += 1;
    }

    if (cursor >= templateContent.length) break;

    tags.push({
      rawTag,
      attrText: templateContent.slice(tagStart + 1 + nameMatch[0].length, cursor),
      index: tagStart,
    });
    index = cursor + 1;
  }

  return tags;
}

function collectTemplateUsages(templateContent, startLine, context, antdComponents, commonComponents) {
  scanTemplateTags(templateContent).forEach((tag) => {
    const rawTag = tag.rawTag;
    if (!rawTag || rawTag === 'template' || rawTag === 'slot' || rawTag === 'component') return;
    const line = startLine + getLineFromIndex(templateContent, tag.index) - 1;
    const props = parseTemplateAttributes(tag.attrText || '');

    if (rawTag.startsWith('a-')) {
      addAntdComponentUsage(antdComponents, rawTag, {
        file: context.file,
        line,
        kind: 'vue-template',
        rawName: rawTag,
        props,
      });
      return;
    }

    const localName = normalizeVueTagToLocalName(rawTag);
    const commonInfo = context.commonLocals.get(localName);
    if (commonInfo) {
      addCommonUsage(commonComponents, commonInfo, {
        file: context.file,
        line,
        kind: 'vue-template',
        rawName: rawTag,
        props,
      });
      return;
    }

    const antdInfo = context.antdLocals.get(localName);
    if (antdInfo && !antdInfo.isApi) {
      addAntdComponentUsage(antdComponents, antdInfo.imported, {
        file: context.file,
        line,
        kind: 'vue-template',
        rawName: rawTag,
        props,
      }, antdInfo.source);
    }
  });
}

function getJsxTagText(tagName) {
  if (ts.isIdentifier(tagName)) return tagName.text;
  if (ts.isPropertyAccessExpression(tagName)) return `${getJsxTagText(tagName.expression)}.${tagName.name.text}`;
  return tagName.getText();
}

function resolveJsxTag(tagName, context) {
  if (ts.isIdentifier(tagName)) {
    const local = tagName.text;
    if (context.commonLocals.has(local)) {
      return { type: 'common', localInfo: context.commonLocals.get(local), rawName: local };
    }
    if (context.antdLocals.has(local)) {
      const antdInfo = context.antdLocals.get(local);
      if (!antdInfo.isApi || /^[A-Z]/.test(antdInfo.imported)) {
        return { type: 'antd', name: antdInfo.imported, source: antdInfo.source, rawName: local };
      }
    }
    return null;
  }

  if (ts.isPropertyAccessExpression(tagName) && ts.isIdentifier(tagName.expression)) {
    const base = tagName.expression.text;
    const member = tagName.name.text;
    if (context.antdLocals.has(base)) {
      const baseInfo = context.antdLocals.get(base);
      return {
        type: 'antd',
        name: normalizeAntdComponentName(`${baseInfo.imported === 'default' ? base : baseInfo.imported}${member}`),
        source: baseInfo.source,
        rawName: `${base}.${member}`,
      };
    }
  }

  return null;
}

function getJsxProps(attributes) {
  const props = [];
  attributes.properties.forEach((property) => {
    if (ts.isJsxSpreadAttribute(property)) {
      props.push('__spread');
      return;
    }
    const rawName = property.name.getText();
    const propName = normalizeJsxPropName(rawName);
    if (propName) props.push(propName);
  });
  return props;
}

function getHComponentTarget(firstArg, context) {
  if (!firstArg) return null;

  if (ts.isIdentifier(firstArg)) {
    const local = firstArg.text;
    if (context.commonLocals.has(local)) {
      return { type: 'common', localInfo: context.commonLocals.get(local), rawName: local };
    }
    if (context.antdLocals.has(local)) {
      const antdInfo = context.antdLocals.get(local);
      if (!antdInfo.isApi || /^[A-Z]/.test(antdInfo.imported)) {
        return { type: 'antd', name: antdInfo.imported, source: antdInfo.source, rawName: local };
      }
    }
  }

  if (ts.isPropertyAccessExpression(firstArg) && ts.isIdentifier(firstArg.expression)) {
    const base = firstArg.expression.text;
    if (context.antdLocals.has(base)) {
      const baseInfo = context.antdLocals.get(base);
      return {
        type: 'antd',
        name: normalizeAntdComponentName(`${baseInfo.imported === 'default' ? base : baseInfo.imported}${firstArg.name.text}`),
        source: baseInfo.source,
        rawName: `${base}.${firstArg.name.text}`,
      };
    }
  }

  if (ts.isStringLiteral(firstArg) && firstArg.text.startsWith('a-')) {
    return { type: 'antd', name: normalizeAntdComponentName(firstArg.text), source: 'ant-design-vue', rawName: firstArg.text };
  }

  return null;
}

function collectTsUsages(sourceFile, context, baseLine, antdComponents, antdApis, commonComponents, includeApi) {
  const countedNodes = new WeakSet();

  function visit(node) {
    if (isImportOrExportNode(node)) return;

    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const target = resolveJsxTag(node.tagName, context);
      if (target) {
        const occurrence = {
          file: context.file,
          line: getTsLine(sourceFile, node.getStart(), baseLine),
          kind: 'tsx',
          rawName: getJsxTagText(node.tagName),
          props: getJsxProps(node.attributes),
        };
        if (target.type === 'antd') {
          addAntdComponentUsage(antdComponents, target.name, occurrence, target.source);
        } else {
          addCommonUsage(commonComponents, target.localInfo, occurrence);
        }
        countedNodes.add(node.tagName);
      }
    }

    if (ts.isCallExpression(node)) {
      collectHCall(node);
      if (includeApi) collectAntdApiCall(node);
      collectCommonCall(node);
    }

    if (ts.isPropertyAccessExpression(node)) {
      if (includeApi) collectAntdApiMember(node);
      collectCommonMember(node);
    }

    if (ts.isIdentifier(node)) {
      collectCommonIdentifier(node);
    }

    ts.forEachChild(node, visit);
  }

  function collectHCall(node) {
    if (!ts.isIdentifier(node.expression) || !H_CALLEE_NAMES.has(node.expression.text)) return;
    const target = getHComponentTarget(node.arguments[0], context);
    if (!target) return;

    const occurrence = {
      file: context.file,
      line: getTsLine(sourceFile, node.getStart(), baseLine),
      kind: node.expression.text,
      rawName: target.rawName,
      props: getObjectLiteralProps(node.arguments[1]),
    };

    if (target.type === 'antd') {
      addAntdComponentUsage(antdComponents, target.name, occurrence, target.source);
    } else {
      addCommonUsage(commonComponents, target.localInfo, occurrence);
    }
    if (node.arguments[0]) countedNodes.add(node.arguments[0]);
  }

  function collectAntdApiCall(node) {
    if (ts.isIdentifier(node.expression) && context.antdLocals.has(node.expression.text)) {
      const localInfo = context.antdLocals.get(node.expression.text);
      if (localInfo.isApi) {
        addAntdApiUsage(antdApis, localInfo.imported === 'default' ? localInfo.local : localInfo.imported, {
          file: context.file,
          line: getTsLine(sourceFile, node.getStart(), baseLine),
          kind: 'call',
          rawName: node.expression.text,
          props: [],
        }, localInfo.source, localInfo.imported);
      }
      return;
    }

    if (
      ts.isPropertyAccessExpression(node.expression) &&
      ts.isIdentifier(node.expression.expression) &&
      context.antdLocals.has(node.expression.expression.text)
    ) {
      const baseInfo = context.antdLocals.get(node.expression.expression.text);
      const method = node.expression.name.text;
      if (baseInfo.isApi || ANTD_API_METHODS.has(method)) {
        const apiName = `${baseInfo.imported === 'default' ? baseInfo.local : baseInfo.imported}.${method}`;
        addAntdApiUsage(antdApis, apiName, {
          file: context.file,
          line: getTsLine(sourceFile, node.getStart(), baseLine),
          kind: 'call',
          rawName: node.expression.getText(sourceFile),
          props: [],
        }, baseInfo.source, baseInfo.imported);
      }
    }
  }

  function collectCommonCall(node) {
    if (ts.isIdentifier(node.expression) && context.commonLocals.has(node.expression.text)) {
      const localInfo = context.commonLocals.get(node.expression.text);
      addCommonUsage(commonComponents, localInfo, {
        file: context.file,
        line: getTsLine(sourceFile, node.getStart(), baseLine),
        kind: 'call',
        rawName: node.expression.text,
        props: [],
      });
      countedNodes.add(node.expression);
      return;
    }

    if (
      ts.isPropertyAccessExpression(node.expression) &&
      ts.isIdentifier(node.expression.expression) &&
      context.commonLocals.has(node.expression.expression.text)
    ) {
      const localInfo = context.commonLocals.get(node.expression.expression.text);
      addCommonUsage(commonComponents, localInfo, {
        file: context.file,
        line: getTsLine(sourceFile, node.getStart(), baseLine),
        kind: 'call',
        rawName: node.expression.getText(sourceFile),
        props: [],
      });
      countedNodes.add(node.expression);
    }
  }

  function collectAntdApiMember(node) {
    if (ts.isCallExpression(node.parent) && node.parent.expression === node) return;
    if (!ts.isIdentifier(node.expression) || !context.antdLocals.has(node.expression.text)) return;

    const localInfo = context.antdLocals.get(node.expression.text);
    const method = node.name.text;
    if (!localInfo.isApi && !ANTD_API_METHODS.has(method)) return;

    const apiName = `${localInfo.imported === 'default' ? localInfo.local : localInfo.imported}.${method}`;
    addAntdApiUsage(antdApis, apiName, {
      file: context.file,
      line: getTsLine(sourceFile, node.getStart(), baseLine),
      kind: 'member',
      rawName: node.getText(sourceFile),
      props: [],
    }, localInfo.source, localInfo.imported);
  }

  function collectCommonMember(node) {
    if (ts.isCallExpression(node.parent) && node.parent.expression === node) return;
    if (!ts.isIdentifier(node.expression) || !context.commonLocals.has(node.expression.text)) return;
    const localInfo = context.commonLocals.get(node.expression.text);
    addCommonUsage(commonComponents, localInfo, {
      file: context.file,
      line: getTsLine(sourceFile, node.getStart(), baseLine),
      kind: 'member',
      rawName: node.getText(sourceFile),
      props: [],
    });
    countedNodes.add(node);
  }

  function collectCommonIdentifier(node) {
    if (!context.commonLocals.has(node.text)) return;
    if (countedNodes.has(node)) return;
    if (isIdentifierIgnored(node)) return;
    if (isInsideComponentsOption(node)) return;
    if (isInsideTypeNode(node)) return;

    const localInfo = context.commonLocals.get(node.text);
    addCommonUsage(commonComponents, localInfo, {
      file: context.file,
      line: getTsLine(sourceFile, node.getStart(), baseLine),
      kind: 'identifier',
      rawName: node.text,
      props: [],
    });
  }

  visit(sourceFile);
}

function isImportOrExportNode(node) {
  return (
    ts.isImportDeclaration(node) ||
    ts.isImportClause(node) ||
    ts.isImportSpecifier(node) ||
    ts.isNamedImports(node) ||
    ts.isNamespaceImport(node) ||
    ts.isExportDeclaration(node) ||
    ts.isExportSpecifier(node) ||
    ts.isNamedExports(node)
  );
}

function isIdentifierIgnored(node) {
  const parent = node.parent;
  if (!parent) return false;

  if (ts.isPropertyAccessExpression(parent)) return true;
  if (ts.isCallExpression(parent) && parent.expression === node) return true;
  if (ts.isJsxOpeningElement(parent) || ts.isJsxSelfClosingElement(parent) || ts.isJsxClosingElement(parent)) return true;
  if (ts.isPropertyAssignment(parent) && parent.name === node) return true;
  if (ts.isBindingElement(parent) || ts.isVariableDeclaration(parent) && parent.name === node) return true;
  if (ts.isFunctionDeclaration(parent) && parent.name === node) return true;
  if (ts.isParameter(parent) && parent.name === node) return true;
  if (ts.isPropertyDeclaration(parent) && parent.name === node) return true;
  if (ts.isMethodDeclaration(parent) && parent.name === node) return true;
  if (ts.isClassDeclaration(parent) && parent.name === node) return true;
  if (ts.isInterfaceDeclaration(parent) || ts.isTypeAliasDeclaration(parent)) return true;

  return false;
}

function isInsideTypeNode(node) {
  let current = node.parent;
  while (current) {
    if (typeof ts.isTypeNode === 'function' && ts.isTypeNode(current)) return true;
    if (
      ts.isExpressionStatement(current) ||
      ts.isCallExpression(current) ||
      ts.isJsxExpression(current) ||
      ts.isReturnStatement(current) ||
      ts.isObjectLiteralExpression(current) ||
      ts.isArrayLiteralExpression(current)
    ) {
      return false;
    }
    current = current.parent;
  }
  return false;
}

function isInsideComponentsOption(node) {
  let current = node.parent;
  while (current) {
    if (ts.isPropertyAssignment(current)) {
      const name = getPropertyNameText(current.name);
      if (name === 'components') return true;
    }
    if (ts.isCallExpression(current) || ts.isFunctionLike(current)) return false;
    current = current.parent;
  }
  return false;
}

function analyzeVueFile(filePath, antdComponents, antdApis, commonComponents, includeApi) {
  const content = fs.readFileSync(filePath, 'utf8');
  const context = createAnalysisContext(filePath);
  const scripts = extractVueBlocks(content, 'script');
  const templates = extractVueBlocks(content, 'template');

  scripts.forEach((scriptBlock, index) => {
    const sourceFile = ts.createSourceFile(
      `${filePath}.${index}.ts`,
      scriptBlock.content,
      ts.ScriptTarget.Latest,
      true,
      getScriptKind(filePath, scriptBlock.attrs),
    );
    collectImports(sourceFile, context, antdApis, includeApi, scriptBlock.startLine);
  });

  templates.forEach((templateBlock) => {
    collectTemplateUsages(templateBlock.content, templateBlock.startLine, context, antdComponents, commonComponents);
  });

  scripts.forEach((scriptBlock, index) => {
    const sourceFile = ts.createSourceFile(
      `${filePath}.${index}.ts`,
      scriptBlock.content,
      ts.ScriptTarget.Latest,
      true,
      getScriptKind(filePath, scriptBlock.attrs),
    );
    collectTsUsages(sourceFile, context, scriptBlock.startLine, antdComponents, antdApis, commonComponents, includeApi);
  });
}

function analyzeTsFile(filePath, antdComponents, antdApis, commonComponents, includeApi) {
  const content = fs.readFileSync(filePath, 'utf8');
  const context = createAnalysisContext(filePath);
  const sourceFile = ts.createSourceFile(
    filePath,
    content,
    ts.ScriptTarget.Latest,
    true,
    getScriptKind(filePath),
  );
  collectImports(sourceFile, context, antdApis, includeApi, 1);
  collectTsUsages(sourceFile, context, 1, antdComponents, antdApis, commonComponents, includeApi);
}

function markUnusedCatalog(catalog, commonItems) {
  const usedResolvedPaths = new Set();
  const usedDirsFromIndex = new Set();

  commonItems.forEach((item) => {
    if (!item.resolvedPath) return;
    usedResolvedPaths.add(item.resolvedPath);
    const basename = path.basename(item.resolvedPath);
    if (basename.startsWith('index.')) {
      usedDirsFromIndex.add(toPosix(path.dirname(item.resolvedPath)));
    }
  });

  return catalog.filter((catalogItem) => {
    if (usedResolvedPaths.has(catalogItem.sourcePath)) return false;
    if (usedDirsFromIndex.has(catalogItem.sourceDir)) return false;
    return true;
  });
}

function buildSummary(files, antdComponentItems, antdApiItems, commonItems, unusedCommonItems) {
  const byExtension = files.reduce((acc, file) => {
    const ext = path.extname(file).slice(1);
    acc[ext] = (acc[ext] || 0) + 1;
    return acc;
  }, {});

  return {
    filesScanned: files.length,
    byExtension,
    antd: {
      componentKinds: antdComponentItems.length,
      componentUsageTotal: sumUsage(antdComponentItems),
      apiKinds: antdApiItems.length,
      apiUsageTotal: sumUsage(antdApiItems),
    },
    commonComponents: {
      entries: commonItems.length,
      usageTotal: sumUsage(commonItems),
      unusedCatalogEntries: unusedCommonItems.length,
    },
  };
}

function sumUsage(items) {
  return items.reduce((total, item) => total + item.usageCount, 0);
}

function createReport(options, files, antdComponents, antdApis, commonComponents, commonCatalog) {
  const antdComponentItems = antdComponents.values();
  const antdApiItems = antdApis.values();
  const commonItems = commonComponents.values();
  const unusedCommonItems = markUnusedCatalog(commonCatalog, commonItems);

  return {
    generatedAt: new Date().toISOString(),
    workspaceRoot: WORKSPACE_ROOT,
    options: {
      format: options.format,
      output: options.output,
      includeApi: options.includeApi,
      scope: options.scope,
    },
    summary: buildSummary(files, antdComponentItems, antdApiItems, commonItems, unusedCommonItems),
    antd: {
      components: antdComponentItems,
      apis: antdApiItems,
    },
    commonComponents: {
      entries: commonItems,
      unusedCatalogEntries: unusedCommonItems,
    },
  };
}

function markdownTable(headers, rows) {
  if (!rows.length) return '_No data._\n';
  const escapeCell = (value) => String(value ?? '').replace(/\|/g, '\\|').replace(/\n/g, '<br>');
  return [
    `| ${headers.map(escapeCell).join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.map(escapeCell).join(' | ')} |`),
  ].join('\n') + '\n';
}

function firstFiles(files, limit = 3) {
  return files
    .slice(0, limit)
    .map((item) => `${item.file}(${item.count})`)
    .join('<br>');
}

function generateMarkdown(report) {
  const topAntdComponents = report.antd.components.slice(0, 50).map((item, index) => [
    index + 1,
    item.name,
    item.usageCount,
    getTopProps(item.props),
    firstFiles(item.files),
  ]);
  const topAntdApis = report.antd.apis.slice(0, 50).map((item, index) => [
    index + 1,
    item.name,
    item.usageCount,
    item.source,
    firstFiles(item.files),
  ]);
  const topCommon = report.commonComponents.entries.slice(0, 80).map((item, index) => [
    index + 1,
    item.name,
    item.source,
    item.usageCount,
    getTopProps(item.props),
    firstFiles(item.files),
  ]);
  const lowFrequencyCommon = report.commonComponents.entries
    .filter((item) => item.usageCount <= 2)
    .slice(0, 80)
    .map((item) => [
      item.name,
      item.source,
      item.usageCount,
      firstFiles(item.files, 2),
    ]);
  const unused = report.commonComponents.unusedCatalogEntries.slice(0, 120).map((item) => [
    item.name,
    item.sourceRoot,
    item.sourcePath,
  ]);

  return `# Component Usage Report

Generated at: ${report.generatedAt}

## Summary

${markdownTable(['Metric', 'Value'], [
    ['Files scanned', report.summary.filesScanned],
    ['Vue files', report.summary.byExtension.vue || 0],
    ['TS files', report.summary.byExtension.ts || 0],
    ['TSX files', report.summary.byExtension.tsx || 0],
    ['ant-design-vue component usage', report.summary.antd.componentUsageTotal],
    ['ant-design-vue API/import usage', report.summary.antd.apiUsageTotal],
    ['packages/common/components/ui usage', report.summary.commonComponents.usageTotal],
    ['Unused packages/common/components/ui catalog entries', report.summary.commonComponents.unusedCatalogEntries],
  ])}

## Top Ant Design Vue Components

${markdownTable(['#', 'Component', 'Count', 'Top props/events', 'Top files'], topAntdComponents)}

## Ant Design Vue API And Import Usage

${markdownTable(['#', 'API/import', 'Count', 'Source', 'Top files'], topAntdApis)}

## Top packages/common/components/ui Entries

${markdownTable(['#', 'Name', 'Source', 'Count', 'Top props/events', 'Top files'], topCommon)}

## Low Frequency packages/common/components/ui Entries

${markdownTable(['Name', 'Source', 'Count', 'Files'], lowFrequencyCommon)}

## Unused packages/common/components/ui Catalog Entries

The catalog is built from Vue/TSX files under \`packages/common/components/ui\`, excluding stories, demos, and test files.

${markdownTable(['Name', 'Root', 'Source path'], unused)}
`;
}

function writeReports(report, options) {
  const outputDir = path.resolve(WORKSPACE_ROOT, options.output);
  fs.mkdirSync(outputDir, { recursive: true });

  const written = [];
  if (options.format === 'json' || options.format === 'all') {
    const jsonPath = path.join(outputDir, 'component-usage.json');
    fs.writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
    written.push(jsonPath);
  }
  if (options.format === 'md' || options.format === 'all') {
    const mdPath = path.join(outputDir, 'component-usage.md');
    fs.writeFileSync(mdPath, generateMarkdown(report));
    written.push(mdPath);
  }

  return written;
}

function run() {
  const options = parseArgs(process.argv.slice(2));
  const files = getScanFiles(options.scope);
  const commonCatalog = getCommonCatalog();
  const antdComponents = new UsageCollection();
  const antdApis = new UsageCollection();
  const commonComponents = new UsageCollection();

  files.forEach((filePath) => {
    try {
      if (filePath.endsWith('.vue')) {
        analyzeVueFile(filePath, antdComponents, antdApis, commonComponents, options.includeApi);
      } else {
        analyzeTsFile(filePath, antdComponents, antdApis, commonComponents, options.includeApi);
      }
    } catch (error) {
      console.warn(`[component-usage] Failed to analyze ${relativePath(filePath)}: ${error.message}`);
    }
  });

  const report = createReport(options, files.map(relativePath), antdComponents, antdApis, commonComponents, commonCatalog);
  const written = writeReports(report, options);

  console.log('[component-usage] Analysis complete.');
  console.log(`[component-usage] Files scanned: ${report.summary.filesScanned}`);
  console.log(`[component-usage] ant-design-vue component usage: ${report.summary.antd.componentUsageTotal}`);
  console.log(`[component-usage] ant-design-vue API/import usage: ${report.summary.antd.apiUsageTotal}`);
  console.log(`[component-usage] packages/common/components/ui usage: ${report.summary.commonComponents.usageTotal}`);
  written.forEach((filePath) => console.log(`[component-usage] Wrote ${relativePath(filePath)}`));
}

run();
