import { readFile, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { createHash } from 'node:crypto';
import { components } from '../../design-spec/spec-assets/components.ts';
import { designDocumentSchema, resolveDesignToken, validateDesignDocument, type DesignDocument } from '../../design-spec/src/design-document.ts';
import { installSkills } from '../../../scripts/agent/install-core.mjs';
import { readProject, detectFramework, inspectInstallation } from './project.mjs';
import { writeOutputs } from './output.ts';
import { queryRules, ruleLayers } from './rules.ts';
const dist = path.dirname(fileURLToPath(import.meta.url));
const version = JSON.parse(await readFile(path.join(dist, '../package.json'), 'utf8')).version;
const commandList = ['search', 'component list', 'component show', 'example list', 'example show', 'token list', 'token show', 'mapping show', 'scenario list', 'scenario show', 'template list', 'template show', 'guide list', 'guide show', 'rule list', 'rule show', 'init', 'generate page', 'generate design', 'schema cli', 'schema design', 'validate design', 'skills install', 'doctor'];
const normalize = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function designOutputs(document: unknown) {
    return {
        'design.json': JSON.stringify(document, null, 2),
        'README.md': 'Use schema design and validate design to inspect this design document.\n',
    };
}

export async function run(argv: string[]) {
    let command = '';
    let format = 'json';
    const warnings: any[] = [];
    let target = 'web';
    let framework: string | null = null;
    let sources: any = {};
    const output = (data: unknown, error?: any) => { const result = { schemaVersion: 2, cliVersion: version, command, target, framework, sources, warnings, ...(error ? { error } : { data }) }; process.stdout.write((format === 'json' ? JSON.stringify(result) : error ? `# ${error.code}\n\n${error.message}` : typeof (data as any)?.content === 'string' ? (data as any).content : '# ' + command + '\n\n```json\n' + JSON.stringify(data, null, 2) + '\n```') + '\n'); };
    try {
        const parsed = parseArgs({ args: argv, allowPositionals: true, options: { target: { type: 'string' }, framework: { type: 'string' }, cwd: { type: 'string' }, format: { type: 'string' }, locale: { type: 'string' }, limit: { type: 'string' }, section: { type: 'string' }, layer: { type: 'string' }, topic: { type: 'string' }, template: { type: 'string' }, out: { type: 'string' }, input: { type: 'string' }, agent: { type: 'string', multiple: true }, path: { type: 'string' }, global: { type: 'boolean' }, all: { type: 'boolean' }, force: { type: 'boolean' }, 'dry-run': { type: 'boolean' }, help: { type: 'boolean', short: 'h' }, version: { type: 'boolean', short: 'v' } } });
        const o = parsed.values;
        const args = parsed.positionals;
        format = o.format ?? 'json';
        if (!['json', 'markdown'].includes(format))
            throw Object.assign(Error('format must be json or markdown'), { code: 'INVALID_ARGUMENT' });
        if (o.version) {
            output({ version });
            return 0;
        }
        if (o.help || !args.length) {
            command = 'help';
            output({ commands: commandList, options: ['--target web|design|all', '--framework react|vue', '--locale zh-CN|en-US', '--format json|markdown', '--cwd', '--limit', '--section', '--layer global|page|pattern|component', '--topic', '--template', '--out', '--input', '--dry-run', '--force'] });
            return 0;
        }
        command = args.shift()!;
        if (!['search', 'init', 'doctor'].includes(command))
            command += ' ' + (args.shift() ?? '');
        if (!commandList.includes(command))
            throw Object.assign(Error('Unknown command: ' + command), { code: 'UNKNOWN_COMMAND' });
        target = o.target ?? (command === 'search' ? 'all' : command.endsWith('design') ? 'design' : 'web');
        if (!['web', 'design', 'all'].includes(target))
            throw Error('Invalid target');
        if (o.framework && !['react', 'vue'].includes(o.framework))
            throw Error('Invalid framework');
        const locale = o.locale ?? 'zh-CN';
        if (!['zh-CN', 'en-US'].includes(locale))
            throw Error('Invalid locale');
        const limit = Number(o.limit ?? 50);
        if (!Number.isInteger(limit) || limit < 1 || limit > 1000)
            throw Error('limit must be 1..1000');
        const min: Record<string, number> = { 'search': 1, 'component show': 1, 'example list': 1, 'example show': 1, 'mapping show': 1, 'guide show': 1, 'rule show': 1, 'scenario show': 1, 'template show': 1, 'init': 1, 'validate design': 1 };
        const max: Record<string, number> = { 'search': 1, 'component show': 1, 'example list': 1, 'example show': 2, 'token show': 1, 'mapping show': 1, 'guide show': 1, 'rule show': 1, 'scenario show': 1, 'template show': 1, 'init': 1, 'validate design': 1 };
        if (args.length < (min[command] ?? 0) || args.length > (max[command] ?? 0))
            throw Error('Unexpected/missing arguments for ' + command);
        if (command === 'schema cli') {
            output({ commands: commandList, examples: ['sue-design rule list --layer page --topic visualization', 'sue-design rule show page.visualization.overview', 'sue-design component show Button --framework react', 'sue-design example show button basic --framework vue', 'sue-design init ./app --template form-basic --framework react --dry-run', 'sue-design generate page --template layout-flex --framework vue --out ./pages/list --dry-run', 'sue-design generate design --template form-step --out ./design --dry-run', 'sue-design generate design --input ./design.json --out ./handoff --dry-run', 'sue-design skills install --target all --agent codex --dry-run'], options: { layer: ruleLayers, topic: 'exact topic key for rule list', template: 'one of template list names', out: 'output directory; required for generate', input: 'DesignDocument JSON; exclusive with template', framework: 'react|vue; required for init, detected for existing projects', target: 'web|design|all', format: 'json|markdown', locale: 'zh-CN|en-US', force: 'replace listed output files only', dryRun: 'return planned files without writing' }, protocol: { schemaVersion: 2, cliVersion: version, data: 'command-specific result', error: '{code,message,details?}', sources: 'source package versions', warnings: 'diagnostic array' }, defaults: { format: 'json', locale: 'zh-CN' }, writePolicy: 'dry-run; conflict fails; force replaces listed files only' });
            return 0;
        }
        if (command === 'schema design') {
            output(designDocumentSchema);
            return 0;
        }
        if (command === 'validate design') {
            const document = JSON.parse(await readFile(path.resolve(args[0]), 'utf8'));
            const result = validateDesignDocument(document);
            output(result);
            return result.valid ? 0 : 1;
        }
        const catalog = JSON.parse(await readFile(path.join(dist, 'catalog.json'), 'utf8'));
        sources = catalog.sources;
        if (catalog.cliVersion !== version)
            throw Object.assign(Error('CLI and catalog versions differ'), { code: 'VERSION_MISMATCH' });
        if (command === 'rule list' || command === 'rule show') {
            const result = await queryRules(catalog, args[0], { ...o, target, locale, limit });
            framework = result.framework ?? null;
            if (result.warning) warnings.push(result.warning);
            output(result.data);
            return 0;
        }
        if (command === 'skills install') {
            const skills = JSON.parse(await readFile(path.join(dist, 'skills.json'), 'utf8'));
            output(await installSkills(skills.filter((s: any) => target === 'all' || s.target === target), { cwd: o.cwd, agents: o.agent, path: o.path, all: o.all, global: o.global, dryRun: o['dry-run'], force: o.force }));
            return 0;
        }
        const resourceIdentity = args[0]?.match(/^(web|design):(react|vue|neutral):[a-z]+:/);
        if(resourceIdentity) {
            if(o.target && o.target!=='all' && o.target!==resourceIdentity[1]) throw Error('Resource target conflicts with --target');
            target=resourceIdentity[1];
            if(resourceIdentity[2]!=='neutral') {
                if(o.framework && o.framework!==resourceIdentity[2])throw Error('Resource framework conflicts with --framework');
                framework=resourceIdentity[2];
            }
        }
        const project = await readProject(o.cwd ?? process.cwd());
        if (o.framework)
            framework = o.framework;
        const discovery = ['search', 'scenario list', 'scenario show', 'template list', 'template show'];
        if (command !== 'doctor' && target !== 'design' && !discovery.includes(command) && !command.startsWith('generate design')) {
            if (command === 'init' && !framework)
                throw Object.assign(Error('init requires --framework react|vue'), { code: 'FRAMEWORK_REQUIRED' });
            if (!framework)
                framework = detectFramework(project, undefined).framework;
        }
        if (command === 'doctor') {
            const checks: any[] = [];
            if (target !== 'design') {
                try {
                    const frameworks = target === 'all' && !framework ? ['react','vue'].filter(f => project.dependencies['@w-sue/design-web-'+f]) : [framework ?? detectFramework(project,undefined).framework];
                    if(!frameworks.length) throw Error('No declared Sue framework');
                    for(const f of frameworks) checks.push(...await inspectInstallation(project,f,sources['@w-sue/design-web-'+f]));
                } catch(e:any) { checks.push({code:'FRAMEWORK',status:'fail',message:e.message}); }
            }
            const bad = catalog.resources.filter((r: any) => createHash('sha256').update(typeof r.content === 'string' ? r.content : JSON.stringify(r.content)).digest('hex') !== r.hash);
            checks.push({ code: 'ASSET_INTEGRITY', status: bad.length ? 'fail' : 'pass', message: `${catalog.resources.length} resources checked` });
            for (const agent of ['agents','codex','cursor','claude']) try {
                const installed = JSON.parse(await readFile(path.join(project.directory, '.'+agent+'/skills/.sue-design-skills.json'), 'utf8'));
                for (const [name, s] of Object.entries(installed.skills) as any)
                    if (s.cliVersion !== version)
                        checks.push({ code: 'SKILL_VERSION', status: 'warn', message: name + ' expects ' + s.cliVersion });
            }
            catch { }
            output({ ok: checks.every((c: any) => c.status !== 'fail'), checks });
            return checks.some((c: any) => c.status === 'fail') ? 1 : 0;
        }
        if (command === 'init' || command === 'generate page') {
            const name = o.template;
            if (!name || !catalog.templates[name])
                throw Object.assign(Error('Select an available --template'), { code: 'TEMPLATE_NOT_FOUND' });
            const files = { ...catalog.templates[name][framework!] };
            const react = framework === 'react';
            const usesResultVisuals = name === 'form-step' || name === 'result';
            const iconsPackage = react ? 'lucide-react' : '@lucide/vue';
            const visualDependencies = usesResultVisuals
                ? `\nAdd ${iconsPackage} (1.47.0) and @w-sue/design-spec (${sources['@w-sue/design-spec']}) as direct dependencies. Import @w-sue/design-spec/tokens.css once. Match your Sue ConfigProvider theme to the root data-theme value.\n`
                : '';
            files['README.md'] = `# ${name}\n\nGenerated by @w-sue/design-cli@${version}. Framework: ${framework}.\n\nUse Page with typed actions from model.ts. Connect host requests, routing and permissions. Import @w-sue/design-web-${framework}/dist/sue.css once.\n${visualDependencies}\n首次公开发布后，可通过 npm 官方 registry 安装依赖。Install the dependencies from the public npm registry after the first release.\n`;
            if (command === 'init') {
                const deps: any = { [`@w-sue/design-web-${framework}`]: sources[`@w-sue/design-web-${framework}`] };
                if (usesResultVisuals) {
                    deps[iconsPackage] = '1.47.0';
                    deps['@w-sue/design-spec'] = sources['@w-sue/design-spec'];
                }
                if (react) {
                    deps.react = '18.3.1';
                    deps['react-dom'] = '18.3.1';
                }
                else
                    deps.vue = '3.5.38';
                const dev: any = { typescript: '5.9.3', vite: '8.0.16' };
                if (react) {
                    dev['@vitejs/plugin-react'] = '6.1.2';
                    dev['@types/react'] = '18.3.31';
                    dev['@types/react-dom'] = '18.3.7';
                }
                else {
                    dev['@vitejs/plugin-vue-jsx'] = '5.1.5';
                    dev['vue-tsc'] = '3.3.4';
                }
                files['package.json'] = JSON.stringify({ name: 'sue-' + name, private: true, type: 'module', engines: { node: '>=22.12.0' }, scripts: { dev: 'vite --host 127.0.0.1', typecheck: react ? 'tsc --noEmit' : 'vue-tsc --noEmit', build: (react ? 'tsc --noEmit' : 'vue-tsc --noEmit') + ' && vite build', preview: 'vite preview --host 127.0.0.1' }, dependencies: deps, devDependencies: dev }, null, 2);
                files['index.html'] = '<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>';
                files['tsconfig.json'] = JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'Bundler', strict: true, jsx: react ? 'react-jsx' : 'preserve', ...(react ? {} : { jsxImportSource: 'vue' }), lib: ['ES2022', 'DOM'], skipLibCheck: true, noEmit: true, allowSyntheticDefaultImports: true }, include: ['*.ts', '*.tsx'] }, null, 2);
                files['vite.config.ts'] = `import {defineConfig} from 'vite';import plugin from '@vitejs/plugin-${react ? 'react' : 'vue-jsx'}';export default defineConfig({plugins:[plugin()]});`;
                files['main.tsx'] = (react ? `import React from 'react';import {createRoot} from 'react-dom/client';` : `import {createApp} from 'vue';`) + `import Page from './Page';import '@w-sue/design-web-${framework}/dist/sue.css';` + (react ? `createRoot(document.getElementById('root')!).render(<Page onSubmit={async()=>{await new Promise(r=>setTimeout(r,300))}}/>);` : `createApp(Page,{onSubmit:async()=>{await new Promise(r=>setTimeout(r,300))}}).mount('#root');`);
                if (usesResultVisuals) {
                    const boot = react
                        ? "import React from 'react';\nimport {createRoot} from 'react-dom/client';\n"
                        : "import {createApp} from 'vue';\n";
                    const content = '<ConfigProvider theme={{ algorithm }}><Page onSubmit={submit} /></ConfigProvider>';
                    const mount = react
                        ? `createRoot(document.getElementById('root')!).render(${content});`
                        : `createApp(() => ${content}).mount('#root');`;
                    files['main.tsx'] = boot + `import {ConfigProvider, theme} from '@w-sue/design-web-${framework}';
import '@w-sue/design-web-${framework}/dist/sue.css';
import '@w-sue/design-spec/tokens.css';
import Page from './Page';

const dark = matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.dataset.theme = dark ? 'dark' : 'light';
document.body.style.backgroundColor = 'var(--sue-color-bg-layout)';
document.body.style.margin = '0';
const algorithm = dark ? theme.darkAlgorithm : theme.defaultAlgorithm;
const submit = async () => { await new Promise(resolve => setTimeout(resolve, 300)); };
${mount}
`;
                }
            }
            const directory = command === 'init' ? args[0] : o.out;
            if (!directory)
                throw Error('--out is required');
            output(await writeOutputs(directory, files, o['dry-run'], o.force));
            return 0;
        }
        if (command === 'generate design') {
            if (!o.out || !!o.template === !!o.input)
                throw Error('Provide --out and exactly one of --template/--input');
            let doc: DesignDocument;
            if (o.input) {
                const input: unknown = JSON.parse(await readFile(path.resolve(o.input), 'utf8'));
                const checked = validateDesignDocument(input);
                if (!checked.valid)
                    throw Object.assign(Error('Design validation failed'), { code: 'INVALID_DESIGN', details: checked.errors });
                output(await writeOutputs(o.out, designOutputs(input), o['dry-run'], o.force));
                return 0;
            }
            else {
                if (!catalog.templates[o.template!])
                    throw Error('Unknown template');
                const titles: Record<string, string[]> = { 'layout-flex': ['筛选', '数据列表', '分页'], 'form-basic': ['基本信息', '提交'], 'form-step': ['填写', '确认', '完成'], 'form-advanced': ['基本信息', '成员明细', '错误摘要'], 'step': ['准备', '执行', '完成'], 'result': ['结果', '恢复操作'] };
                doc = { meta: { schemaVersion: 1, title: o.template!, specVersion: sources['@w-sue/design-spec'], theme: 'light' }, tokens: { colorPrimary: resolveDesignToken('colorPrimary') as string }, layout: { root: 'root', width: 1440 }, nodes: [{ id: 'root', kind: 'layout', layout: {direction:'vertical',gap:16,padding:24}, children: titles[o.template!].map((_, i) => 'section-' + i) }, ...titles[o.template!].map((text, i) => ({ id: 'section-' + i, kind: 'layout' as const, layout: {direction:'vertical' as const,gap:12,padding:16}, children: ['text-' + i] })), ...titles[o.template!].map((text, i) => ({ id: 'text-' + i, kind: 'text' as const, text }))], bindings: [] };
            }
            if (!o.input) {
                for (const n of doc.nodes.filter(n => n.kind === 'layout' && n.id !== 'root')) {
                    n.kind = 'component';
                    n.componentType = 'Card';
                    n.specRef = 'components.Card';
                }
                doc.nodes.push({ id: 'action', kind: 'component', componentType: 'Button', specRef: 'components.Button', tokens: ['colorPrimary'], children: ['action-text'] }, { id: 'action-text', kind: 'text', text: '继续 Continue' });
                doc.nodes[0].children!.push('action');
            }
            if (!o.input) {
                const controls: Record<string,string[]> = {'layout-flex':['Input','Select','Table','Pagination','Empty'],'form-basic':['Form','Input','Select'],'form-step':['Form','Input'],'form-advanced':['Form','Input','Table'],'step':['Progress'],'result':['Alert']};
                const host=doc.nodes.find(n=>n.id==='section-0')!;
                for(const [index,componentType] of controls[o.template!].entries()) {
                    const spec=components[componentType as keyof typeof components];
                    const id='control-'+index;
                    const props:Record<string,any>={};
                    if(spec.props.includes('placeholder')) props.placeholder='请输入 Enter value';
                    if(spec.props.includes('percent')) props.percent=60;
                    if(spec.props.includes('message')) props.message='操作成功 Success';
                    if(spec.props.includes('dataSource')) props.dataSource=[{key:'1',name:'示例 Example'}];
                    doc.nodes.push({id,kind:'component',componentType,specRef:'components.'+componentType,variant:spec.variants[0],props});
                    host.children!.push(id);
                }
            }
            for (const n of doc.nodes ?? [])
                for (const ref of n.tokens ?? []) {
                    const value = resolveDesignToken(ref, doc.meta?.theme === 'dark');
                    if (value !== undefined)
                        doc.tokens[ref] = value as any;
                }
            const result = validateDesignDocument(doc);
            if (!result.valid)
                throw Object.assign(Error('Design validation failed'), { code: 'INVALID_DESIGN', details: result.errors });
            output(await writeOutputs(o.out, designOutputs(doc), o['dry-run'], o.force));
            return 0;
        }
        const type = command.split(' ')[0];
        const kind = command.split(' ')[1];
        let pool = catalog.resources.filter((r: any) => (target === 'all' || r.target === target) && (!framework || !r.framework || r.framework === framework));
        function localized(items: any[]) { const map = new Map<string, any[]>(); for (const r of items) {
            const key = [r.target, r.framework, r.type, r.name].join(':');
            map.set(key, [...(map.get(key) ?? []), r]);
        } return [...map.values()].map(items => { const r = items.find(r => r.locale === locale) ?? items.find(r => r.locale === 'en-US') ?? items[0]; return r; }); }
        const summary = (r: any) => { const { content, ...rest } = r; if (r.locale !== locale)
            warnings.push({ code: 'LOCALE_FALLBACK', resourceId: r.id, requested: locale, actual: r.locale }); return { ...rest, summary: typeof content === 'string' ? content.replace(/\s+/g, ' ').slice(0, 180) : JSON.stringify(content).slice(0, 180) }; };
        if (command === 'search') {
            const q = args[0].trim().toLowerCase();
            if (!q)
                throw Error('Empty query');
            const found = localized(pool).filter(r => [r.name, r.title, r.description, JSON.stringify(r.aliases), typeof r.content === 'string' ? r.content : JSON.stringify(r.content)].join(' ').toLowerCase().includes(q));
            found.sort((a, b) => Number(!normalize(a.name).includes(normalize(q))) - Number(!normalize(b.name).includes(normalize(q))) || a.id.localeCompare(b.id));
            output({ total: found.length, items: found.slice(0, limit).map(summary) });
            return 0;
        }
        pool = pool.filter((r: any) => r.type === type);
        if (type === 'example' && !resourceIdentity)
            pool = pool.filter((r: any) => normalize(r.component) === normalize(args[0]));
        if (kind === 'list') {
            const found = localized(pool);
            output({ total: found.length, items: found.slice(0, limit).map(summary) });
            return 0;
        }
        const key = type === 'example' && !resourceIdentity ? args[0] + '/' + args[1] : args[0] ?? 'global';
        const exact = pool.filter((r: any) => r.id === key || r.name.toLowerCase() === key.toLowerCase());
        const found = localized(exact.length ? exact : pool.filter((r: any) => normalize(r.name) === normalize(key) || (r.aliases ?? []).some((a: string) => normalize(a) === normalize(key))));
        if (!found.length)
            throw Object.assign(Error('Resource not found: ' + key), { code: 'RESOURCE_NOT_FOUND' });
        if (found.length > 1 && !framework && target !== 'design')
            throw Object.assign(Error('Select --framework to read this resource'), { code: 'AMBIGUOUS_FRAMEWORK' });
        const resource = found[0];
        if (o.section && typeof resource.content === 'string') {
            const lines = resource.content.split('\n');
            const start = lines.findIndex((l: string) => /^#{2,4}\s/.test(l) && normalize(l.replace(/^#+/, '').replace(/\s*\{#[^}]+\}/g,'')) === normalize(o.section!));
            if (start < 0)
                throw Object.assign(Error('Section not found'), { code: 'SECTION_NOT_FOUND' });
            const level = lines[start].match(/^#+/)![0].length;
            let end = start + 1;
            while (end < lines.length && (!/^#+\s/.test(lines[end]) || lines[end].match(/^#+/)![0].length > level))
                end++;
            resource.content = lines.slice(start, end).join('\n');
        }
        if (resource.locale !== locale)
            warnings.push({ code: 'LOCALE_FALLBACK', resourceId: resource.id, requested: locale, actual: resource.locale });
        output(resource);
        return 0;
    }
    catch (e: any) {
        output(null, { code: e.code ?? (e.message?.startsWith('OUTPUT_CONFLICT') ? 'OUTPUT_CONFLICT' : 'INVALID_ARGUMENT'), message: e.message, ...(e.details ? { details: e.details } : {}) });
        return 1;
    }
}
