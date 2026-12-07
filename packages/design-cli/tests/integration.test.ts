import { it, expect } from 'vitest';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateDesignDocument } from '../../design-spec/src/design-document.ts';
const root = path.resolve(import.meta.dirname, '..');
const bin = path.join(root, 'bin/sue-design.mjs');
const cliVersion = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).version;
function cli(args: string[], status = 0) { const r = spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8', maxBuffer: 8e6 }); expect(r.status, r.stderr + r.stdout).toBe(status); expect(r.stderr).toBe(''); return JSON.parse(r.stdout); }
function temporary(fn: (d: string) => void) { const d = mkdtempSync(path.join(os.tmpdir(), 'sue-v2-test-')); try {
    fn(d);
}
finally {
    rmSync(d, { recursive: true, force: true });
} }
it('discovers bilingual assets across targets and preserves framework/format provenance', () => { for (const q of ['按钮', 'Button', '表单']) {
    const r = cli(['search', q]);
    expect(r.schemaVersion).toBe(2);
    expect(r.data.total).toBeGreaterThan(0);
    expect(r.data.items[0].content).toBeUndefined();
} for (const f of ['react', 'vue']) {
    expect(cli(['component', 'show', 'Button', '--framework', f]).data.source).toContain('docs-' + f);
    expect(cli(['example', 'show', 'button', 'basic', '--framework', f]).data.format).toBe(f === 'react' ? 'react-tsx' : 'vue-sfc');
} expect(cli(['mapping', 'show', 'RadioButtonGroup', '--framework', 'react']).data.content.renderStrategy).toBe('component'); expect(cli(['mapping', 'show', 'Message', '--framework', 'react']).data.content.renderStrategy).toBe('service'); });

it('reads the original Vue Grid and Layout selection IDs from the official English docs', () => {
    for (const [component, guidance, exampleTitle] of [
        ['grid', 'responsive 24-column layout', 'Basic Grid'],
        ['layout', 'compose the page shell', 'Basic Structure'],
    ]) {
        const guideId = `web:vue:guide:components/${component}-selection:en-US`;
        const ruleId = `component.${component}.selection`;
        const source = `apps/docs-vue/src/pages/components/${component}/index.en-US.md`;
        const english = ['--framework', 'vue', '--locale', 'en-US'];
        const guide = cli(['guide', 'show', guideId, ...english]);
        expect(guide.warnings).toEqual([]);
        expect(guide.data).toMatchObject({ id: guideId, source, locale: 'en-US' });
        expect(guide.data.content).toContain(guidance);
        expect(guide.data.content).toContain(exampleTitle);

        const rule = cli(['rule', 'show', ruleId, ...english]);
        expect(rule.data).toMatchObject({ id: ruleId, source, content: guide.data.content });
        const fallback = cli(['rule', 'show', ruleId, '--framework', 'vue', '--locale', 'zh-CN']);
        expect(fallback.warnings).toContainEqual(expect.objectContaining({ code: 'LOCALE_FALLBACK' }));
        expect(fallback.data.locale).toBe('en-US');
        expect(cli(['example', 'show', component, 'basic', ...english]).data).toMatchObject({
            title: exampleTitle,
            format: 'vue-sfc',
        });
    }
});

it('validates all design templates and rejects structural and semantic errors', () => temporary(d => { const names = cli(['template', 'list']).data.items.map((v: any) => v.name); expect(names).toHaveLength(6); for (const name of names) {
    const out = path.join(d, name);
    cli(['generate', 'design', '--template', name, '--out', out]);
    const doc = JSON.parse(readFileSync(path.join(out, 'design.json'), 'utf8'));
    expect(validateDesignDocument(doc)).toEqual({ valid: true, errors: [] });
    doc.bindings = [{}];
    expect(validateDesignDocument(doc).valid).toBe(false);
    doc.bindings = [];
    doc.nodes.push({ ...doc.nodes[0] });
    expect(validateDesignDocument(doc).valid).toBe(false);
    expect(cli(['validate', 'design', path.join(out, 'design.json')]).data.valid).toBe(true);
} }));
it('generation dry-run and conflicts preserve user files', () => temporary(d => { const dest = path.join(d, 'app'); const args = ['init', dest, '--template', 'form-basic', '--framework', 'react']; cli([...args, '--dry-run']); expect(existsSync(dest)).toBe(false); cli(args); writeFileSync(path.join(dest, 'keep.txt'), 'keep'); const before = readFileSync(path.join(dest, 'Page.tsx'), 'utf8'); expect(cli(args, 1).error.code).toBe('OUTPUT_CONFLICT'); expect(readFileSync(path.join(dest, 'Page.tsx'), 'utf8')).toBe(before); cli([...args, '--force']); expect(readFileSync(path.join(dest, 'keep.txt'), 'utf8')).toBe('keep'); }));
it('installs six light skills, handles conflicts and pins CLI version', () => temporary(d => { const dest = path.join(d, 'skills'); const args = ['skills', 'install', '--target', 'all', '--path', dest]; cli([...args, '--dry-run']); expect(existsSync(dest)).toBe(false); const r = cli(args); expect(r.data.installations[0].skills).toHaveLength(6); expect(readFileSync(path.join(dest, 'sue-design-ui/SKILL.md'), 'utf8')).toContain('@w-sue/design-cli@' + cliVersion); expect(existsSync(path.join(dest, 'sue-design-ui/references'))).toBe(false); expect(cli(args, 1).error.code).toBe('OUTPUT_CONFLICT'); cli([...args, '--force']); expect(JSON.parse(readFileSync(path.join(dest, '.sue-design-skills.json'), 'utf8')).skills['sue-design-ui'].cliVersion).toBe(cliVersion); }));
it('reports malformed commands and missing resources as JSON errors', () => { expect(cli(['docs', 'Button'], 1).error.code).toBe('UNKNOWN_COMMAND'); expect(cli(['component', 'show', 'nonexistent', '--framework', 'react'], 1).error.code).toBe('RESOURCE_NOT_FOUND'); expect(cli(['schema', 'design']).data.properties.bindings.maxItems).toBe(0); });
it('lists only candidate metadata and resolves page rules with conditional component use', () => temporary(cwd => {
    const search = cli(['rule', 'list', '--layer', 'page', '--topic', 'visualization', '--cwd', cwd]);
    expect(search.data.total).toBe(3);
    expect(search.data.items.map(item => item.id)).toEqual([
        'page.visualization.analysis', 'page.visualization.detail', 'page.visualization.overview',
    ]);
    for (const item of search.data.items) {
        expect(item.when).toBeTruthy();
        expect(item.content).toBeUndefined();
    }
    const overview = cli(['rule', 'show', 'page.visualization.overview', '--cwd', cwd]).data;
    expect(overview.content).toContain('首屏先显示最重要的指标');
    expect(overview.content).not.toContain('### 分析');
    expect(overview.related).toContainEqual(expect.objectContaining({ id: 'component.statistic', use: expect.stringContaining('首屏') }));
    expect(overview.related).toContainEqual(expect.objectContaining({ id: 'component.date-picker', when: expect.any(String) }));
    const analysis = cli(['rule', 'show', 'page.visualization.analysis', '--locale', 'en-US', '--cwd', cwd]).data;
    expect(analysis.content).toContain('comparison or trend');
    expect(analysis.related).toContainEqual(expect.objectContaining({ id: 'pattern.drill-down', use: expect.any(String) }));
    const detail = cli(['rule', 'show', 'page.visualization.detail', '--cwd', cwd]).data;
    expect(detail.related).toContainEqual(expect.objectContaining({ id: 'component.table' }));
    expect(cli(['rule', 'show', 'page.detail', '--target', 'design', '--cwd', cwd]).data.related).toContainEqual(
        expect.objectContaining({ id: 'global.accessibility' }),
    );
    expect(cli(['rule', 'show', 'page.missing'], 1).error.code).toBe('RESOURCE_NOT_FOUND');
    expect(cli(['rule', 'list', '--layer', 'missing'], 1).error.code).toBe('INVALID_ARGUMENT');
}));

it('uses exact sections and isolates framework rule variants', () => temporary(cwd => {
    const shared = cli(['rule', 'show', 'component.tabs.panel-spacing', '--cwd', cwd]).data;
    expect(shared.framework).toBeNull();
    expect(shared.content).toContain('16px');
    expect(shared.related).toContainEqual({ id: 'component.tabs.implementation' });
    for (const [framework, property] of [['react', 'classNames'], ['vue', 'classes']]) {
        writeFileSync(path.join(cwd, 'package.json'), JSON.stringify({ dependencies: { ['@w-sue/design-web-' + framework]: '0.2.1' } }));
        const selected = cli(['rule', 'show', 'component.tabs.implementation', '--cwd', cwd]);
        expect(selected.framework).toBe(framework);
        expect(selected.data.content.props[property]).toContain(property + '.content');
        expect(selected.warnings[0].code).toBe('LOCALE_FALLBACK');
    }
    expect(cli(['rule', 'show', 'component.tabs.implementation', '--target', 'design', '--cwd', cwd], 1).error.code).toBe('RESOURCE_NOT_FOUND');
    expect(cli(['rule', 'show', 'component.button.guidance', '--section', '按钮顺序'], 1).error.code).toBe('AMBIGUOUS_SECTION');
    const section = cli(['rule', 'show', 'component.button.guidance', '--section', '按钮顺序 / 按钮顺序']).data;
    expect(section.content).toMatch(/^### 按钮顺序/);
    expect(section.hash).toMatch(/^[a-f0-9]{64}$/);
    expect(cli(['rule', 'show', 'page.visualization-page', '--section', 'overview']).data.content).toContain('首屏先显示');
    expect(cli(['rule', 'show', 'page.detail', '--section', 'missing'], 1).error.code).toBe('SECTION_NOT_FOUND');
}));

it('documents Drawer body spacing in the Semantic DOM section for both frameworks and languages', () => {
    for (const framework of ['react', 'vue']) {
        for (const locale of ['zh-CN', 'en-US']) {
            const args = ['--framework', framework, '--locale', locale];
            const response = cli(['rule', 'show', 'component.drawer', '--section', 'semantic-dom', ...args]);
            const rule = response.data;
            expect(response.framework).toBe(framework);
            expect(rule.locale).toBe(locale);
            expect(rule.content).toContain('`body`');
            expect(rule.content).toContain(locale === 'zh-CN' ? '默认零内边距' : 'zero padding by default');
            expect(rule.content).toContain(locale === 'zh-CN' ? '宿主项目的间距 token' : 'host project\'s spacing token');
            expect(rule.content).not.toMatch(/^## .*Design Token/m);
            expect(cli(['component', 'show', 'Drawer', ...args]).data.content).toContain(rule.content.trim());
        }
    }
});

it('finds Agent layouts and regional styles without loading full guides', () => {
    const list = (layer: string) => cli(['rule', 'list', '--layer', layer, '--topic', 'agent']).data.items;
    const pages = list('page');
    const patterns = list('pattern');
    expect(pages.map(item => item.id)).toEqual([
        'page.agent.artifact', 'page.agent.conversation', 'page.agent.run',
    ]);
    expect(patterns.map(item => item.id)).toEqual([
        'pattern.agent.canvas', 'pattern.agent.citations', 'pattern.agent.confirmation',
        'pattern.agent.embedded-assistant', 'pattern.agent.inline-suggestion', 'pattern.agent.queue',
        'pattern.agent.tool-record',
    ]);
    for (const item of [...pages, ...patterns]) {
        expect(item).toMatchObject({ level: 'default', scope: 'shared', when: expect.any(String) });
        expect(item.content).toBeUndefined();
    }
    for (const [locale, framework, title] of [
        ['zh-CN', 'react', 'Agent 运行详情'],
        ['en-US', 'vue', 'Agent run details'],
    ]) {
        const show = (id: string) => cli(['rule', 'show', id, '--locale', locale, '--framework', framework]).data;
        const run = show('page.agent.run');
        expect(run).toMatchObject({ title, locale, framework: null });
        expect(run.content).toMatch(/^## .* \{#run\}/);
        expect(run.content).not.toContain('{#artifact}');
        expect(run.related).toContainEqual(expect.objectContaining({
            id: 'pattern.agent.confirmation', when: expect.any(String),
        }));
        expect(show('pattern.agent.confirmation').content).toMatch(/^## .* \{#confirmation\}/);
        expect(show('page.detail').related).toContainEqual(expect.objectContaining({
            id: 'pattern.agent.inline-suggestion', when: expect.any(String),
        }));
    }
});

it('keeps shared style decisions and existing scenario links available in both languages', () => {
    const sections = ['login', 'settings', 'inbox', 'workspace', 'list', 'form-step', 'result'];
    for (const locale of ['zh-CN', 'en-US']) {
        const show = (id: string) => cli(['rule', 'show', id, '--locale', locale]).data;
        for (const section of sections) {
            const id = 'page.' + section;
            const rule = show(id);
            expect(rule).toMatchObject({ id, locale, level: 'default' });
            expect(rule.content.split('\n')[0]).toMatch(new RegExp(`^## .* \\{#${section}\\}$`));
        }
        const foundation = show('global.page-composition');
        expect(foundation.content).not.toContain('{#login}');
        expect(foundation.related).toContainEqual({ id: 'pattern.drill-down' });
        const isChinese = locale === 'zh-CN';
        for (const phrase of (isChinese
            ? ['默认适中密度', '同时监控、逐行比对', '局部紧凑', '返回时保留对象与阅读位置']
            : ['moderate density', 'simultaneous monitoring or row-by-row comparison', 'compact layout locally', 'reading position on return'])) {
            expect(foundation.content).toContain(phrase);
        }
        const conversation = show('page.agent.conversation');
        expect(conversation.content).toContain(isChinese ? '输入区也贴工作区底部' : 'composer to the workspace bottom');
        expect(conversation.related).toContainEqual(expect.objectContaining({ id: 'pattern.layout-flex', when: expect.any(String) }));
        expect(show('global.navigation.counts').content).toContain('Menu.items[].extra');
        expect(show('page.result').content).toContain('40 px');
        const list = show('page.list');
        const inbox = show('page.inbox');
        const candidates = cli(['rule', 'list', '--layer', 'page', '--locale', locale]).data.items;
        expect(candidates.find(item => item.id === 'page.list').when).toContain(isChinese ? '筛选、分页和处理记录' : 'filter, page through, and act');
        expect(candidates.find(item => item.id === 'page.inbox').when).toContain(isChinese ? '阅读消息标题' : 'read message titles');
        expect(list.content).toContain(isChinese ? '铺满可用工作区宽度' : 'across the available workspace width');
        expect(inbox.content).toContain(isChinese ? '水平居中限宽' : 'center a width-limited standalone inbox');
        expect(list.related).toContainEqual(expect.objectContaining({ id: 'pattern.list-filter' }));
        expect(list.related).toContainEqual(expect.objectContaining({
            id: 'page.inbox', when: expect.stringContaining(isChinese ? '阅读消息' : 'reading messages'),
        }));
        expect(inbox.related).toContainEqual(expect.objectContaining({
            id: 'page.list', when: expect.stringContaining(isChinese ? '分页和处理业务记录' : 'paging through, and acting on work records'),
        }));
        const overview = show('page.visualization.overview');
        expect(overview.content).toContain(isChinese ? '对齐上下边缘' : 'top and bottom edges align');
        expect(overview.content).toContain(isChinese ? '各卡按内容取高' : 'stacked cards size to their own content');
        expect(show('page.form-step').related).toContainEqual(expect.objectContaining({ id: 'page.result' }));
    }
});

it('covers every bilingual design guide and keeps framework guides and research distinguishable', () => {
    const spec = path.resolve(root, '../../apps/docs-react/src/pages/guide/spec');
    const catalog = JSON.parse(readFileSync(path.join(root, 'dist/catalog.json'), 'utf8'));
    const indexedSources = new Set(catalog.rules.map(rule => rule.resourceId));
    const guides = catalog.resources.filter(resource => resource.specGuide);
    const sourceFiles = new Set(readdirSync(spec).filter(name => /\.(?:zh-CN|en-US)\.md$/.test(name)));
    expect(new Set(guides.map(guide => path.basename(guide.source)))).toEqual(sourceFiles);
    expect(guides.every(guide => indexedSources.has(guide.id))).toBe(true);
    expect(cli(['rule', 'show', 'page.research-workbench']).data.level).toBe('reference');
    expect(cli(['rule', 'show', 'global.integration.getting-started', '--framework', 'vue']).data.source).toContain('docs-vue/src/pages/docs/vue');
    expect(cli(['rule', 'show', 'global.overlay']).data.content.baseToken).toBe('zIndexPopupBase');
    expect(cli(['rule', 'show', 'pattern.list-filter']).data.sourceFiles).toHaveLength(2);
});
it('generates twelve distinct framework projects', () => temporary(d => { for (const t of cli(['template', 'list']).data.items)
    for (const f of ['react', 'vue']) {
        const out = path.join(d, t.name + '-' + f);
        cli(['init', out, '--template', t.name, '--framework', f]);
        const source = readFileSync(path.join(out, 'Page.tsx'), 'utf8');
        expect(source).toContain('@w-sue/design-web-' + f);
        expect(source).not.toContain('@w-sue/design-web-' + (f === 'react' ? 'vue' : 'react'));
        expect(JSON.parse(readFileSync(path.join(out, 'package.json'), 'utf8')).scripts.build).toContain('vite build');
    } }));
it('returns pointers for invalid design trees, references and static data', () => {
    const valid: any = {meta:{schemaVersion:1,title:'test',specVersion:'0.2.0',theme:'light'},tokens:{},layout:{root:'root',width:100},nodes:[{id:'root',kind:'layout',children:['button']},{id:'button',kind:'component',componentType:'Button',specRef:'components.Button'}],bindings:[]};
    expect(validateDesignDocument(valid).valid).toBe(true);
    const cases: [string,(d:any)=>void][] = [
        ['/bindings',d=>d.bindings.push({})],['/nodes/1/specRef',d=>d.nodes[1].specRef='components.Input'],
        ['/nodes/1/props/imaginary',d=>d.nodes[1].props={imaginary:true}],['/nodes/1/variant',d=>d.nodes[1].variant='impossible'],
        ['/nodes/1/slots/imaginary',d=>d.nodes[1].slots={imaginary:'text'}],['/tokens/missing',d=>d.tokens.missing=0],
        ['/nodes',d=>d.nodes[1].children=['root']],['/nodes/0/children/0',d=>d.nodes[0].children=['absent']],
        ['/nodes',d=>d.nodes.push({id:'orphan',kind:'text',text:'orphan'})],
    ];
    for(const [pointer,mutate] of cases){const d=structuredClone(valid);mutate(d);const result=validateDesignDocument(d);expect(result.valid).toBe(false);expect(result.errors.some(e=>e.path.startsWith(pointer))).toBe(true)}
    const d=structuredClone(valid);d.nodes[1].props={onClick:()=>{}};expect(validateDesignDocument(d).valid).toBe(false);
    expect(validateDesignDocument(null).valid).toBe(false);
});

it('round-trips native design documents without a renderer sidecar', () => temporary(d => {
    const source = path.join(d, 'source');
    const output = path.join(d, 'output');
    cli(['generate', 'design', '--template', 'form-basic', '--out', source]);
    const file = path.join(source, 'design.json');
    expect(cli(['schema', 'design']).data.$id).toContain('sue');
    expect(cli(['validate', 'design', file]).data.valid).toBe(true);
    cli(['generate', 'design', '--input', file, '--out', output]);
    expect(JSON.parse(readFileSync(path.join(output, 'design.json'), 'utf8'))).toEqual(JSON.parse(readFileSync(file, 'utf8')));
    expect(readdirSync(output).sort()).toEqual(['README.md', 'design.json']);
}));

it('rejects nested Ylib design documents before writing output', () => temporary(d => {
    const input = {
        meta: { schemaVersion: 1, specVersion: '0.1.0' },
        tokens: {},
        layout: { card: { width: 'fill', height: 'hug' } },
        nodes: [{ id: 'card', kind: 'component', componentType: 'Card', specRef: 'components.Card' }],
        bindings: [],
    };
    const file = path.join(d, 'input.json');
    writeFileSync(file, JSON.stringify(input));
    const result = cli(['validate', 'design', file], 1).data;
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(expect.objectContaining({ path: '/layout/root' }));
    const output = path.join(d, 'output');
    expect(cli(['generate', 'design', '--input', file, '--out', output], 1).error.code).toBe('INVALID_DESIGN');
    expect(existsSync(output)).toBe(false);
}));
