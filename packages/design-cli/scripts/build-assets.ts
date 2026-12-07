import {tokenMetadata} from './token-metadata.ts';
import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { components, overlayPolicy, tokens } from '../../design-spec/spec-assets/index.ts';
import { reactMappingRules, webMappingRules } from '../../design-web-skill/assets/mapping/index.ts';
import { designWebScenarioComponents } from '../../design-web-scenarios/src/index.ts';
import { templates, pageFiles } from '../../design-web-scenarios/templates/catalog.ts';
import { buildRuleIndex } from './build-rules.ts';
import { markdownSections, readRuleSection, type RuleResource } from '../src/rules.ts';
const root = path.resolve(import.meta.dirname, '../../..');
const own = JSON.parse(await readFile(path.join(root, 'packages/design-cli/package.json'), 'utf8'));
const resources: any[] = [];
const versions: Record<string, string> = {};
for (const name of ['design-spec', 'design-ui-skill', 'design-web-skill', 'design-web-react', 'design-web-vue', 'design-web-scenarios'])
    versions['@w-sue/' + name] = JSON.parse(await readFile(path.join(root, 'packages', name, 'package.json'), 'utf8')).version;
function add(type: string, name: string, target: string, framework: string | null, locale: string, content: unknown, source: string, extra = {}) { const text = typeof content === 'string' ? content : JSON.stringify(content); resources.push({ id: [target, framework ?? 'neutral', type, name, locale].join(':'), type, name, target, framework, locale, source, verifiedComponentVersion: framework ? versions['@w-sue/design-web-' + framework] : null, sourceVersion: versions['@w-sue/' + (target === 'design' ? 'design-spec' : 'design-web-' + framework)] ?? versions['@w-sue/design-web-scenarios'], hash: createHash('sha256').update(text).digest('hex'), content, ...extra }); }

const locales = ['zh-CN', 'en-US'] as const;
async function addGuides(base: string, framework: string | null) {
    const files = (await readdir(path.join(root, base))).sort();
    const topics = new Map<string, Set<string>>();
    for (const file of files) {
        const match = /^(.+)\.(zh-CN|en-US)\.md$/.exec(file);
        if (!match) continue;
        const [, name, locale] = match;
        const source = base + '/' + file;
        const content = await readFile(path.join(root, source), 'utf8');
        const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(content)?.[1] ?? '';
        const title = /^title:[ \t]*(.+)$/m.exec(frontmatter)?.[1].trim() ?? name;
        const variants = topics.get(name) ?? new Set<string>();
        variants.add(locale);
        topics.set(name, variants);
        add('guide', name, 'web', framework, locale, content, source, {
            title,
            specGuide: !framework,
            ...(!framework && { sourceVersion: versions['@w-sue/design-spec'] }),
        });
    }
    if (!topics.size) throw Error('No guides found in ' + base);
    if (!framework) {
        for (const [name, variants] of topics) {
            const missing = locales.filter(locale => !variants.has(locale));
            if (missing.length) throw Error('Missing design guide translation for ' + name + ': ' + missing.join(', '));
        }
    }
}

await addGuides('apps/docs-react/src/pages/guide/spec', null);
for (const [rule, slug] of [
    ['component.tabs.panel-spacing', 'tab-panel-spacing'],
    ['global.accessibility', 'accessibility'],
    ['pattern.drill-down', 'drill-down'],
]) {
    for (const locale of locales) {
        const source = `packages/design-web-skill/assets/rules/${slug}.${locale}.md`;
        const content = await readFile(path.join(root, source), 'utf8');
        add('guide', slug, 'web', null, locale, content, source, {
            title: markdownSections(content)[0]?.title ?? slug, specSection: rule,
        });
    }
}
for (const framework of ['react', 'vue']) {
    const base = `apps/docs-${framework}/src/pages/components`;
    for (const entry of (await readdir(path.join(root, base), { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
        if (!entry.isDirectory() || ['overview', 'changelog'].includes(entry.name))
            continue;
        for (const locale of locales) {
            const source = `${base}/${entry.name}/index.${locale}.md`;
            let content;
            try {
                content = await readFile(path.join(root, source), 'utf8');
            }
            catch (error: any) {
                if (error.code === 'ENOENT') continue;
                throw error;
            }
            const title = content.match(/^title:\s*(.+)$/m)?.[1]?.replace(/^['"]|['"]$/g, '') ?? entry.name;
            const description = content.match(/^description:\s*(.+)$/m)?.[1] ?? '';
            const demos = [];
            for (const demo of content.matchAll(/<demo(?=\s|>)([^>]*)>([\s\S]*?)<\/demo>/g)) {
                if (/\bdebug\b/.test(demo[1]))
                    continue;
                const src = demo[1].match(/\bsrc=["']([^"']+)["']/)?.[1];
                if (!src)
                    continue;
                const absolute = path.resolve(path.dirname(path.join(root, source)), src);
                if (!absolute.startsWith(path.join(root, base) + path.sep))
                    throw Error('Demo outside component tree ' + src);
                const code = await readFile(absolute, 'utf8');
                const name = path.basename(src, path.extname(src));
                demos.push({ name, title: demo[2].replace(/<[^>]+>/g, '').trim() });
                add('example', `${entry.name}/${name}`, 'web', framework, locale, code, path.relative(root, absolute), { component: entry.name, title: demo[2].trim(), format: src.endsWith('.vue') ? 'vue-sfc' : framework === 'react' ? 'react-tsx' : 'vue-tsx' });
            }
            const cleaned = content.replace(/<demo(?=\s|>)[^>]*>[\s\S]*?<\/demo>/g, '').replace(/\n?import\s+[^\n]+/g, '');
            const selectionHeading = markdownSections(cleaned).find(section =>
                /^(?:when to use|何时使用|什么时候使用)$/i.test(section.title));
            if (selectionHeading) {
                const selection = readRuleSection(cleaned, selectionHeading.path).replace(/^.*\n/, '').trim();
                if (selection) add('guide', 'components/' + entry.name + '-selection', 'web', framework, locale, selection, source,
                    { component: entry.name, title: locale === 'zh-CN' ? title + '选型' : title + ' selection guidance' });
            }
            add('component', entry.name, 'web', framework, locale, cleaned, source, { title, description, examples: demos, sections: [...cleaned.matchAll(/^(#{2,4})\s+(.+)$/gm)].map(m => ({ level: m[1].length, title: m[2] })) });
        }
    }
    await addGuides(framework === 'react' ? 'apps/docs-react/src/pages/guide/react' : 'apps/docs-vue/src/pages/docs/vue', framework);
    for (const r of [framework === 'react' ? reactMappingRules : webMappingRules])
        for (const rule of r.rules)
            add('mapping', rule.componentType, 'web', framework, 'en-US', rule, `packages/design-web-skill/assets/mapping/web-mapping-rules${framework === 'react' ? '.react' : ''}.ts`, { aliases: 'aliases' in rule ? rule.aliases : [] });
    for (const info of tokenMetadata(root,framework,resources.filter(r=>r.type==='component'&&r.framework===framework).map(r=>r.name))) {
        for (const locale of ['zh-CN','en-US']) {
            const content = '# '+info.name+' tokens\n\n'+info.entries.map(item=>'## '+item.name+'\n\nType: `'+item.type+'`\n\n'+(item.tags.find(tag=>tag.name===(locale==='zh-CN'?'desc':'descEN'))?.text??item.description)+'\n\nSource: '+item.source).join('\n\n');
            add('token',info.name,'web',framework,locale,content,info.source,{entries:info.entries});
        }
    }
}
for (const [name, spec] of Object.entries(components))
    add('component', name, 'design', null, 'en-US', spec, 'packages/design-spec/spec-assets/components.ts');
add('guide', 'overlay-policy', 'design', null, 'en-US', overlayPolicy, 'packages/design-spec/spec-assets/overlay.ts', {
    title: 'Overlay layer policy', specSection: 'global.overlay',
});
for (const group of ['foundation', 'seedTokens', 'aliasTokens', 'darkAliasTokens', 'componentTokens'] as const)
    for (const [key, value] of Object.entries(tokens[group]))
        add('token', group + '.' + key, 'design', null, 'en-US', value, 'packages/design-spec/spec-assets/tokens.ts');
for (const scenario of designWebScenarioComponents) {
    const source = 'packages/design-web-scenarios/skill/' + scenario.skillReference;
    const patternSource = source.replace('SCENARIO.md', 'PATTERNS.md');
    const codeResources = [];
    for (const ref of ('codeReferences' in scenario ? scenario.codeReferences : [])) {
        const file = 'packages/design-web-scenarios/skill/' + ref;
        const fw = ref.endsWith('.css') ? null : ref.includes('.react.') ? 'react' : 'vue';
        add('scenario', scenario.name + '/' + path.basename(ref), 'web', fw, 'zh-CN', await readFile(path.join(root, file), 'utf8'), file, { format: ref.endsWith('.css') ? 'css' : ref.endsWith('.tsx') ? (fw === 'react' ? 'react-tsx' : 'vue-tsx') : 'typescript' });
        codeResources.push('web:' + (fw ?? 'neutral') + ':scenario:' + scenario.name + '/' + path.basename(ref) + ':zh-CN');
    }
    for (const locale of scenario.name === 'list-filter' ? locales : ['zh-CN']) {
        const localized = (file: string) => locale === 'en-US' ? file.replace(/\.md$/, '.en-US.md') : file;
        const guide = await readFile(path.join(root, localized(source)), 'utf8');
        const patterns = await readFile(path.join(root, localized(patternSource)), 'utf8');
        const content = guide.replace(/`PATTERNS.md`/g, 'Patterns section below') + '\n\n## Patterns\n' + patterns
            + codeResources.map(id => '\nCode resource: ' + id + '\n').join('');
        add('scenario', scenario.name, 'web', null, locale, content, localized(source), {
            ...(locale === 'en-US' && { title: 'Filtered lists' }),
            description: locale === 'en-US' ? 'Filter and page through records in a bounded workspace.' : scenario.description,
            patterns: scenario.patterns, additionalSources: [localized(patternSource)],
        });
    }
}
for (const t of templates)
    for (const target of ['web', 'design'])
        add('template', t.name, target, null, 'zh-CN', t, 'packages/design-web-scenarios/templates/catalog.ts', { title: t.title, description: t.description, frameworks: ['react', 'vue'] });
const sourceCache = new Map<string,string>();
for (const resource of resources) {
    let original = sourceCache.get(resource.source);
    if (original === undefined) { original = await readFile(path.join(root, resource.source), 'utf8'); sourceCache.set(resource.source, original); }
    resource.sourceHash = createHash('sha256').update(original).digest('hex');
    if (resource.additionalSources) {
        resource.sourceFiles = [{ path: resource.source, hash: resource.sourceHash }];
        for (const source of resource.additionalSources) {
            const text = await readFile(path.join(root, source), 'utf8');
            resource.sourceFiles.push({ path: source, hash: createHash('sha256').update(text).digest('hex') });
        }
        delete resource.additionalSources;
    }
    const owner = resource.source.match(/^packages\/([^/]+)\//)?.[1];
    if (owner) { resource.sourcePackage = '@w-sue/' + owner; resource.sourceVersion = versions[resource.sourcePackage]; }
    if (resource.type === 'component' || resource.type === 'guide') {
        for (const link of (typeof resource.content==='string'?resource.content:'').matchAll(/\]\(([^)]+)\)/g)) {
            const value=link[1].split('#')[0];
            if(value.endsWith('.md') && !value.startsWith('/') && !/^https?:/.test(value)) await readFile(path.resolve(path.dirname(path.join(root,resource.source)),value),'utf8');
        }
    }
    if (resource.type === 'example') resource.requiresDocsRuntime = /from ['"]@\//.test(resource.content);
}
await rm(path.join(root, 'packages/design-cli/dist/registry.json'), { force: true });
await rm(path.join(root, 'packages/design-cli/dist/references'), { recursive: true, force: true });
const output = path.join(root, 'packages/design-web-skill/assets');
await mkdir(output, { recursive: true });
const rules = buildRuleIndex(resources as RuleResource[]);
const data = { schemaVersion: 1, cliVersion: own.version, sources: versions, resources, rules, templates: Object.fromEntries(templates.map(t => [t.name, { react: pageFiles(t.name, 'react'), vue: pageFiles(t.name, 'vue') }])) };
await writeFile(path.join(output, 'catalog.json'), JSON.stringify(data, null, 2) + '\n');
await mkdir(path.join(root, 'packages/design-cli/dist'), { recursive: true });
await writeFile(path.join(root, 'packages/design-cli/dist/catalog.json'), JSON.stringify(data) + '\n');
console.log(`Built ${resources.length} versioned resources, ${rules.length} rule variants and ${templates.length * 2} page templates`);
