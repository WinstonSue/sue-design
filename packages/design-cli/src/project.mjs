import { readFile, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

export const importSources = {
  react: '@w-sue/design-web-react',
  vue: '@w-sue/design-web-vue',
};

export class CliError extends Error {
  constructor(code, message, details) {
    super(message);
    this.code = code;
    this.details = details;
  }
}

export async function readProject(cwd) {
  const start = path.resolve(cwd);
  try {
    if (!(await stat(start)).isDirectory()) throw new Error('Not a directory');
  } catch {
    throw new CliError('INVALID_CWD', `Project directory does not exist: ${start}`);
  }
  let directory = start;
  while (true) {
    const packageJson = path.join(directory, 'package.json');
    let content;
    try {
      content = await readFile(packageJson, 'utf8');
    } catch (error) {
      if (error.code !== 'ENOENT') throw new CliError('PROJECT_READ_ERROR', `Cannot read ${packageJson}`);
    }
    if (content !== undefined) {
      let manifest;
      try {
        manifest = JSON.parse(content);
        if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) throw new Error('Invalid object');
      } catch {
        throw new CliError('INVALID_PACKAGE_JSON', `Invalid JSON object in ${packageJson}`);
      }
      const dependencies = {
        ...manifest.peerDependencies,
        ...manifest.devDependencies,
        ...manifest.optionalDependencies,
        ...manifest.dependencies,
      };
      return { directory, packageJson, dependencies };
    }
    const parent = path.dirname(directory);
    if (parent === directory) return { directory: start, packageJson: null, dependencies: {} };
    directory = parent;
  }
}

export function detectFramework(project, explicit) {
  if (explicit) return { framework: explicit, source: 'argument' };
  const declared = (name) => Object.hasOwn(project.dependencies, name);
  const sue = Object.keys(importSources).filter((framework) => declared(importSources[framework]));
  const candidates = sue.length ? sue : ['react', 'vue'].filter(declared);
  if (candidates.length === 1) return { framework: candidates[0], source: sue.length ? 'sue-dependency' : 'framework-dependency' };
  if (candidates.length > 1) {
    throw new CliError('AMBIGUOUS_FRAMEWORK', 'Both React and Vue are declared. Pass --framework react or --framework vue.', { candidates, packageJson: project.packageJson });
  }
  throw new CliError('FRAMEWORK_REQUIRED', 'Cannot detect a framework. Pass --framework react or --framework vue.', { packageJson: project.packageJson });
}

export async function inspectInstallation(project, framework, referenceVersion) {
  const packageName = importSources[framework];
  const checks = [];
  if (!project.packageJson) {
    checks.push({ code: 'PROJECT_MANIFEST', status: 'fail', message: 'No package.json found.' });
  } else {
    checks.push({ code: 'PROJECT_MANIFEST', status: 'pass', message: project.packageJson });
  }
  const declaredVersion = project.dependencies[packageName];
  checks.push({
    code: 'COMPONENT_DEPENDENCY', status: declaredVersion ? 'pass' : 'fail',
    message: declaredVersion ? `${packageName}: ${declaredVersion}` : `Declare ${packageName} in the host project.`,
  });
  const require = createRequire(path.join(project.directory, 'package.json'));
  try {
    // Resolve the public entry without loading the framework or executing package code.
    const entry = require.resolve(packageName);
    let directory = path.dirname(entry);
    let installedVersion;
    while (true) {
      try {
        const manifest = JSON.parse(await readFile(path.join(directory, 'package.json'), 'utf8'));
        if (manifest.name === packageName) {
          installedVersion = manifest.version;
          break;
        }
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
      const parent = path.dirname(directory);
      if (parent === directory) break;
      directory = parent;
    }
    checks.push({ code: 'COMPONENT_INSTALLED', status: 'pass', message: entry, installedVersion: installedVersion ?? null });
    checks.push({
      code: 'REFERENCE_VERSION', status: installedVersion === referenceVersion ? 'pass' : 'warn',
      message: installedVersion === referenceVersion
        ? `Installed package matches reference build version ${referenceVersion}.`
        : `References were built with ${referenceVersion}; installed version is ${installedVersion ?? 'unknown'}. Verify APIs against the installed package.`,
    });
    try {
      const style = require.resolve(`${packageName}/dist/sue.css`);
      await stat(style);
      checks.push({ code: 'COMPONENT_STYLES', status: 'pass', message: style });
    } catch {
      checks.push({ code: 'COMPONENT_STYLES', status: 'fail', message: `Cannot resolve ${packageName}/dist/sue.css.` });
    }
  } catch {
    checks.push({ code: 'COMPONENT_INSTALLED', status: 'fail', message: `Cannot resolve ${packageName} from ${project.directory}. Install/build the declared dependency.` });
  }
  return checks;
}
