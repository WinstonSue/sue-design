import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdirSync, symlinkSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import {createHash} from 'node:crypto';
import { npmRegistryConfig, readReleasePackages, validatePackedReleaseManifest } from '../release-packages.mjs';
const root = path.resolve(import.meta.dirname, '../..');
const temporary = process.env.SUE_ACCEPTANCE_WORKSPACE ?? mkdtempSync(path.join(os.tmpdir(), 'sue-v2-acceptance-'));
const artifacts = path.resolve(process.env.SUE_ACCEPTANCE_ARTIFACTS ?? path.join(root, 'artifacts/agent-cli'));
mkdirSync(temporary, { recursive: true });
mkdirSync(artifacts, { recursive: true });
writeFileSync(path.join(temporary, '.npmrc'), npmRegistryConfig);
const report = { projects: [], cliVersion: JSON.parse(readFileSync(path.join(root, 'packages/design-cli/package.json'), 'utf8')).version, passed: false };
const command = (exe, args, cwd = temporary) => execFileSync(exe, args, { cwd, encoding: 'utf8', maxBuffer: 12e6, env: { ...process.env, npm_config_update_notifier: 'false', npm_config_cache: path.join(temporary, 'npm-cache') } });

function addComponentFixture(directory, framework) {
    const react = framework === 'react';
    const iconsPackage = react ? 'lucide-react' : '@lucide/vue';
    const runtime = react
        ? "import React from 'react';\nimport {createRoot} from 'react-dom/client';\n"
        : "import {createApp} from 'vue';\n";
    const mount = react
        ? "createRoot(document.getElementById('root')!).render(<Fixtures />);"
        : "createApp(Fixtures).mount('#root');";
    const plugin = react ? '@vitejs/plugin-react' : '@vitejs/plugin-vue-jsx';
    writeFileSync(path.join(directory, 'vite.config.ts'), `import { defineConfig } from 'vite';
import plugin from '${plugin}';
export default defineConfig({
    plugins: [plugin()],
    build: { rolldownOptions: { input: ['index.html', 'visual-components.html'] } },
});
`);
    writeFileSync(path.join(directory, 'visual-components.html'),
        '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="root"></div><script type="module" src="/visual-components.tsx"></script></body></html>');
    writeFileSync(path.join(directory, 'visual-components.tsx'), runtime + `import { Badge, Menu, SueIcon } from '@w-sue/design-web-${framework}';
import { Bell, Check } from '${iconsPackage}';
import '@w-sue/design-web-${framework}/dist/sue.css';

const counts = [0, 1, 10, 100];

function Fixtures() {
    return <main>
        {[14, 20].map(fontSize => <div key={fontSize} data-font={fontSize} style={{ fontSize: fontSize + 'px' }}>
            <SueIcon icon={Check} />
            <SueIcon icon={Check} size={40} />
            <SueIcon icon={Check} size="2em" />
            <SueIcon icon={Check} size="24" />
        </div>)}
        <nav aria-label="待处理队列" style={{ width: '176px' }}>
            <Menu mode="inline" items={counts.map(count => ({
                key: String(count),
                label: '等待我处理的跨部门审批事项',
                icon: <SueIcon icon={Bell} />,
                extra: <span data-count={count}><Badge count={count} size="small" /></span>,
            }))} />
        </nav>
    </main>;
}

${mount}
`);
}

function addListFilterFixture(directory, framework, source, stylesheet) {
    const react = framework === 'react';
    writeFileSync(path.join(directory, 'ListFilter.tsx'), source);
    writeFileSync(path.join(directory, 'workspace.css'), stylesheet);
    writeFileSync(path.join(directory, 'list-filter.html'),
        '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="root"></div><script type="module" src="/list-filter.tsx"></script></body></html>');
    writeFileSync(path.join(directory, 'list-filter.tsx'), (react
        ? "import { createRoot } from 'react-dom/client';\n"
        : "import { createApp } from 'vue';\n") + `import { ListFilter } from './ListFilter';
import '@w-sue/design-web-${framework}/dist/sue.css';
const records = Array.from({ length: 48 }, (_, i) => ({ id: String(i + 1), name: '样例项目 ' + (i + 1), status: '进行中' }));
let errorAttempts = 0;
async function requestPage({ keyword, page, pageSize }: { keyword: string; page: number; pageSize: number }) {
    if (keyword === '模拟错误' && errorAttempts++ === 0) throw new Error('请求未完成');
    const matches = records.filter(row => row.name.includes(keyword));
    return { rows: matches.slice((page - 1) * pageSize, page * pageSize), total: matches.length };
}
const Fixture = () => <div style={{ height: '520px' }}><ListFilter requestPage={requestPage} /></div>;
${react ? "createRoot(document.getElementById('root')!).render(<Fixture />);" : "createApp(Fixture).mount('#root');"}
`);
    const configPath = path.join(directory, 'vite.config.ts');
    const config = readFileSync(configPath, 'utf8');
    const withFixture = config.replace(/defineConfig\(\{/, "defineConfig({ build: { rolldownOptions: { input: ['index.html', 'list-filter.html'] } },");
    assert.notEqual(withFixture, config, 'Expected generated Vite configuration');
    writeFileSync(configPath, withFixture);
}

async function verifyListFilterFixture(page) {
    await page.goto('http://127.0.0.1:14837/list-filter.html');
    const summary = page.getByRole('status').filter({ hasText: '48 matching records' });
    await summary.waitFor();
    const geometry = await summary.evaluate(el => {
        const footer = el.parentElement;
        const pagination = footer.querySelector('.sue-pagination');
        return {
            footerGap: footer.closest('main').getBoundingClientRect().bottom - footer.getBoundingClientRect().bottom,
            paginationGap: footer.getBoundingClientRect().right - pagination.getBoundingClientRect().right,
        };
    });
    assert.ok(Math.abs(geometry.footerGap) <= 1 && Math.abs(geometry.paginationGap) <= 1, JSON.stringify(geometry));
    await page.locator('.sue-pagination [title="2"]').click();
    await page.getByText('样例项目 21', { exact: true }).waitFor();
    const filter = page.getByRole('textbox', { name: 'Search records' });
    await filter.fill('样例项目 3');
    await filter.press('Enter');
    await page.getByText('样例项目 3', { exact: true }).waitFor();
    await filter.fill('无匹配');
    await filter.press('Enter');
    await page.getByText('No matching records', { exact: true }).waitFor();
    await filter.fill('模拟错误');
    await filter.press('Enter');
    await page.getByRole('button', { name: 'Retry', exact: true }).click();
    await page.getByText('No matching records', { exact: true }).waitFor();
    return geometry;
}

async function verifyResultGeometry(page) {
    const panel = page.locator('.result-panel');
    const glyph = await panel.locator('.result-mark svg').boundingBox();
    const mark = await panel.locator('.result-mark').boundingBox();
    assert.equal(mark?.width, 64);
    assert.equal(mark?.height, 64);
    assert.equal(glyph?.width, 40);
    assert.equal(glyph?.height, 40);
    assert.equal(await panel.locator('h2').evaluate(el => getComputedStyle(el).fontSize), '24px');
    assert.equal(await panel.locator('.sue-btn-primary').count(), 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

async function verifyComponentGeometry(page) {
    await page.goto('http://127.0.0.1:14837/visual-components.html');
    for (const fontSize of [14, 20]) {
        const icons = page.locator(`[data-font="${fontSize}"] svg`);
        await icons.last().waitFor();
        for (const [index, size] of [fontSize, 40, fontSize * 2, 24].entries()) {
            const rect = await icons.nth(index).boundingBox();
            assert.equal(rect?.width, size);
            assert.equal(rect?.height, size);
        }
    }

    assert.equal(await page.locator('[data-count="0"] .sue-badge-count').count(), 0);
    for (const [count, title] of [[1, '1'], [10, '10'], [100, '99+']]) {
        const badge = page.locator(`[data-count="${count}"] .sue-badge-count`);
        assert.equal(await badge.getAttribute('title'), String(count));
        if (count > 99)
            assert.equal(await badge.textContent(), title);
        const measurement = await badge.evaluate(el => {
            const item = el.closest('.sue-menu-item');
            const container = item?.querySelector('.sue-menu-title-content');
            const label = item?.querySelector('.sue-menu-item-label');
            const mark = el.getBoundingClientRect();
            const edge = container?.getBoundingClientRect();
            const shadow = Number.parseFloat(getComputedStyle(el).boxShadow.match(/ ([\d.]+)px$/)?.[1] ?? '0');
            return {
                overhang: edge ? mark.right + shadow - edge.right : Infinity,
                titleIsTruncated: Boolean(label && label.clientWidth < label.scrollWidth),
                digitsFit: el.scrollWidth <= el.clientWidth,
            };
        });
        assert.ok(measurement.titleIsTruncated, `long title is truncated before ${title}`);
        assert.ok(measurement.digitsFit, `badge ${title} has room for its digits`);
        assert.ok(measurement.overhang <= 0.5, `badge ${title} outline fits within its menu row (${measurement.overhang}px)`);
    }
}

try {
    const tarballs = {};
    for (const release of readReleasePackages()) {
        const { name, directory, filename } = release;
        command('pnpm', ['pack', '--pack-destination', artifacts], directory);
        tarballs[name] = path.join(artifacts, filename);
        const manifest = JSON.parse(command('tar', ['-xOf', tarballs[name], 'package/package.json']));
        validatePackedReleaseManifest(manifest, release);
        console.log('Packed ' + name);
    }
    for (const name of ['@w-sue/design-cli', '@w-sue/design-web-skill']) {
        const entries = command('tar', ['-tzf', tarballs[name]]).split('\n');
        assert.ok(entries.every(entry => !/(?:^|\/)(?:skill-references|references)\//.test(entry)), name);
    }

    const cliOnly = path.join(temporary, 'cli-only');
    mkdirSync(cliOnly, { recursive: true });
    command('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', tarballs['@w-sue/design-cli']], cliOnly);
    assert.deepEqual(readdirSync(path.join(cliOnly, 'node_modules/@w-sue')), ['design-cli']);
    const cliOnlyBin = path.join(cliOnly, 'node_modules/@w-sue/design-cli/bin/sue-design.mjs');
    const offlineQuery = JSON.parse(command(process.execPath, [cliOnlyBin, 'component', 'show', 'Button', '--framework', 'react', '--section', 'API'], cliOnly));
    assert.match(offlineQuery.data.content, /^## API\b/);

    const sourceBin = path.join(root, 'packages/design-cli/bin/sue-design.mjs');
    const local = args => JSON.parse(command(process.execPath, [sourceBin, ...args]));
    const first = path.join(temporary, 'seed');
    rmSync(first,{recursive:true,force:true});
    local(['init', first, '--template', 'form-basic', '--framework', 'react']);
    const seed = JSON.parse(readFileSync(path.join(first, 'package.json'), 'utf8'));
    const dependencies = { ...seed.dependencies, ...seed.devDependencies, vue: '3.5.38', 'vue-tsc': '3.3.4', '@vitejs/plugin-vue-jsx': '5.1.5', 'lucide-react': '1.47.0', '@lucide/vue': '1.47.0' };
    for (const [name, file] of Object.entries(tarballs))
        dependencies[name] = 'file:' + file;
    const overrides = Object.fromEntries(Object.entries(tarballs).map(([name, file]) => [name, 'file:' + file]));
    writeFileSync(path.join(temporary, 'package.json'), JSON.stringify({ name: 'sue-agent-acceptance', private: true, type: 'module', dependencies, overrides }));
    console.log('Installing isolated tarball consumer and pinned toolchains');
    rmSync(path.join(temporary,'node_modules/@w-sue'),{recursive:true,force:true});
    rmSync(path.join(temporary,'package-lock.json'),{force:true});
    command('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund']);
    const bin = path.join(temporary, 'node_modules/@w-sue/design-cli/bin/sue-design.mjs');
    const cli = args => JSON.parse(command(process.execPath, [bin, ...args]));
    const schema = cli(['schema', 'cli']);
    assert.equal(schema.schemaVersion, 2);
    assert.equal(schema.cliVersion, report.cliVersion);

    const mappingConsumer = path.join(temporary, 'mapping-consumer.ts');
    writeFileSync(mappingConsumer, `
import { reactMappingRules, webMappingRules } from '@w-sue/design-web-skill';
import type { WebMappingRules } from '@w-sue/design-web-skill';

const mappings: WebMappingRules[] = [reactMappingRules, webMappingRules];
if (mappings.map(mapping => mapping.target).join(',') !== 'react,vue3-tsx') {
    throw new Error('Unexpected framework mapping exports');
}
`);
    command(process.execPath, [path.join(temporary, 'node_modules/typescript/bin/tsc'), '--noEmit', '--target', 'es2022', '--module', 'nodenext', '--allowImportingTsExtensions', '--skipLibCheck', mappingConsumer]);
    command('pnpm', ['exec', 'tsx', mappingConsumer], root);

    const webPackage = path.join(temporary, 'node_modules/@w-sue/design-web-skill');
    const webInstall = path.join(temporary, 'web-skills');
    for (const name of ['design-web-skill', 'design-web-components']) {
        const skillPath = path.join(webInstall, name);
        const oldReference = path.join(skillPath, 'references', 'old.md');
        mkdirSync(path.dirname(oldReference), { recursive: true });
        writeFileSync(oldReference, 'Old reference');
        const installer = path.join(webPackage, 'bin', `install-${name}.mjs`);
        const installArgs = [installer, '--path', webInstall, '--force'];
        const preview = JSON.parse(command(process.execPath, [...installArgs, '--dry-run']));
        assert.deepEqual(preview.installations[0].skills, [name]);
        assert.ok(existsSync(oldReference));
        command(process.execPath, installArgs);
        assert.ok(!existsSync(path.dirname(oldReference)));
        const skill = readFileSync(path.join(skillPath, 'SKILL.md'), 'utf8');
        assert.match(skill, /@w-sue\/design-cli@/);
        assert.equal(skill, readFileSync(path.join(webPackage, 'dist', name, 'SKILL.md'), 'utf8'));
    }

    report.rules = [];
    report.listFilterRecipes = [];
    for (const [id, zh, en] of [
        ['global.page-composition', '默认适中密度', 'moderate density'],
        ['page.agent.conversation', '独立纵向滚动', 'scroll vertically on its own'],
        ['page.form-step', '水平居中', 'horizontally'],
    ]) {
        for (const [locale, expected] of [['zh-CN', zh], ['en-US', en]]) {
            const rule = cli(['rule', 'show', id, '--locale', locale]).data;
            assert.equal(rule.locale, locale);
            assert.ok(rule.content.includes(expected), id + ' ' + locale);
            assert.equal(rule.hash, createHash('sha256').update(rule.content).digest('hex'));
            assert.equal(rule.sourceHash, createHash('sha256').update(readFileSync(path.join(root, rule.source))).digest('hex'));
            report.rules.push({ id, locale, hash: rule.hash, sourceHash: rule.sourceHash });
        }
    }
    assert.ok(cli(['search', '按钮']).data.total > 0);
    const reportPatterns = cli(['rule', 'list', '--layer', 'page', '--topic', 'visualization']).data;
    assert.equal(reportPatterns.total, 3);
    assert.ok(reportPatterns.items.every(rule => rule.when && rule.content === undefined));
    const overview = cli(['rule', 'show', 'page.visualization.overview']).data;
    assert.ok(overview.related.some(link => link.id === 'component.statistic' && link.use));
    assert.equal(cli(['rule', 'show', 'component.statistic', '--framework', 'react']).data.framework, 'react');
    assert.ok(cli(['template', 'list', '--target', 'design']).data.total === 6);
    const names = cli(['template', 'list']).data.items.map(v => v.name);
    assert.equal(names.length, 6);
    const req = createRequire(path.join(root, 'packages/design-web-react/package.json'));
    const playwrightReq = createRequire(req.resolve('@playwright/test'));
    const { chromium } = playwrightReq('playwright');
    const browser = await chromium.launch({ headless: true });
    try {
        for (const name of names) {
            for (const framework of ['react', 'vue']) {
                const dest = path.join(temporary, name + '-' + framework);
                rmSync(dest,{recursive:true,force:true});
                cli(['init', dest, '--template', name, '--framework', framework]);
                symlinkSync(path.join(temporary, 'node_modules'), path.join(dest, 'node_modules'), 'dir');
                if (name === 'result' || name === 'form-step') {
                    const manifest = JSON.parse(readFileSync(path.join(dest, 'package.json'), 'utf8'));
                    assert.ok(manifest.dependencies['@w-sue/design-spec']);
                    assert.ok(manifest.dependencies[framework === 'react' ? 'lucide-react' : '@lucide/vue']);
                }
                if (name === 'result')
                    addComponentFixture(dest, framework);
                if (name === 'layout-flex') {
                    const recipe = cli(['scenario', 'show', `list-filter/list-filter.${framework}.tsx`, '--framework', framework]).data;
                    const stylesheet = cli(['scenario', 'show', 'list-filter/workspace.css']).data;
                    addListFilterFixture(dest, framework, recipe.content, stylesheet.content);
                }
                command(path.join(temporary, 'node_modules/.bin', framework === 'react' ? 'tsc' : 'vue-tsc'), ['--noEmit'], dest);
                command(process.execPath, [path.join(temporary, 'node_modules/vite/bin/vite.js'), 'build'], dest);
                const server = spawn(process.execPath, [path.join(temporary, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', '14837', '--strictPort'], { cwd: dest, stdio: 'ignore' });
                const page = await browser.newPage();
                page.setDefaultTimeout(8_000);
                try {
                    for (let i = 0; i < 80; i++) {
                        try {
                            const r = await fetch('http://127.0.0.1:14837');
                            if (r.ok)
                                break;
                        }
                        catch { }
                        await new Promise(r => setTimeout(r, 100));
                    }
                    const errors = [];
                    page.on('pageerror', e => errors.push(e.message));
                    await page.goto('http://127.0.0.1:14837');
                    await page.getByRole('heading', { level: 1 }).waitFor();
                    if (name === 'layout-flex') {
                        await page.locator('#query').fill('nothing-matches');
                        await page.getByRole('button', { name: '筛选 Filter', exact: true }).click();
                        await page.getByText('暂无数据 Empty').waitFor();
                        await page.locator('#query').fill('');
                        await page.getByRole('button', { name: '筛选 Filter', exact: true }).click();
                        await page.getByRole('button', { name: '下一页 Next', exact: true }).click();
                        await page.getByText('项目 Project 11', { exact: true }).waitFor();
                        report.listFilterRecipes.push({ framework, ...await verifyListFilterFixture(page) });
                    }
                    if (name === 'form-basic' || name === 'form-advanced') {
                        await page.getByRole('button', { name: '提交 Submit', exact: true }).click();
                        await page.getByRole('alert').waitFor();
                        await page.locator('#title').fill('test');
                        await page.getByRole('combobox').selectOption('partial');
                        await page.locator('#audience').fill('Alice');
                        if (name === 'form-advanced') {
                            await page.getByRole('button', { name: '添加成员 Add member', exact: true }).click();
                            await page.getByRole('textbox', { name: '成员名称 Member name' }).fill('Alice');
                            await page.getByRole('button', { name: '保存 Save', exact: true }).click();
                            await page.getByRole('button', { name: '编辑 Edit', exact: true }).click();
                            await page.getByRole('textbox', { name: '成员名称 Member name' }).fill('Bob');
                            await page.getByRole('button', { name: '保存 Save', exact: true }).click();
                        }
                        await page.getByRole('button', { name: '提交 Submit', exact: true }).click();
                        await page.getByText('提交成功 Submitted', { exact: true }).waitFor();
                    }
                    if (name === 'form-step') {
                        await page.locator('#title').fill('persist');
                        await page.getByRole('button', { name: '下一步 Next', exact: true }).click();
                        await page.getByRole('button', { name: '返回 Back', exact: true }).click();
                        assert.equal(await page.locator('#title').inputValue(), 'persist');
                        await page.getByRole('button', { name: '下一步 Next', exact: true }).click();
                        await page.getByRole('button', { name: '提交 Submit', exact: true }).click();
                        await page.getByRole('heading', { name: '流程完成 Done' }).waitFor();
                        await page.locator('.result-details').getByText('persist', { exact: true }).waitFor();
                        await page.getByRole('button', { name: '查看结果 View result' }).waitFor();
                        assert.equal(await page.locator('.wizard-steps li[data-step="complete"]').count(), 3);
                        assert.equal(await page.locator('.wizard-steps [aria-current]').count(), 0);
                        await verifyResultGeometry(page);
                        await page.setViewportSize({ width: 390, height: 760 });
                        await verifyResultGeometry(page);
                    }
                    if (name === 'step') {
                        await page.getByRole('checkbox').check();
                        await page.getByRole('button', { name: '开始 Start', exact: true }).click();
                        await page.getByText('执行失败 Failed', { exact: true }).waitFor();
                        await page.getByRole('checkbox').uncheck();
                        await page.getByRole('button', { name: '重试 Retry', exact: true }).click();
                        await page.getByText('执行完成 Done', { exact: true }).waitFor();
                    }
                    if (name === 'result') {
                        const headings = {
                            success: '操作已完成 Completed',
                            error: '操作失败 Action failed',
                            info: '等待后续处理 Pending',
                            403: '无访问权限 Access denied',
                            404: '找不到页面 Page not found',
                            500: '服务暂时不可用 Service unavailable',
                        };
                        for (const [status, heading] of Object.entries(headings)) {
                            await page.getByRole('combobox').selectOption(status);
                            await page.getByRole('heading', { level: 2, name: heading, exact: true }).waitFor();
                            await verifyResultGeometry(page);
                        }
                        const mark = page.locator('.result-mark');
                        await page.getByRole('combobox').selectOption('success');
                        const lightMark = await mark.evaluate(el => getComputedStyle(el).backgroundColor);
                        await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
                        await page.setViewportSize({ width: 390, height: 760 });
                        await page.reload();
                        await page.getByRole('heading', { name: headings.success }).waitFor();
                        await verifyResultGeometry(page);
                        assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
                        assert.notEqual(await mark.evaluate(el => getComputedStyle(el).backgroundColor), lightMark);
                        await verifyComponentGeometry(page);
                    }
                    assert.deepEqual(errors, []);
                    report.projects.push({ name, framework, typecheck: true, build: true, browser: true });
                    console.log('Passed ' + name + ' / ' + framework);
                }
                finally {
                    await page.close();
                    server.kill();
                    await new Promise(r => server.once('exit', r));
                }
            }
        }
    }
    finally {
        await browser.close();
    }
    const install = path.join(temporary, 'skills');
    assert.equal(cli(['skills', 'install', '--target', 'all', '--path', install]).data.installations[0].skills.length, 6);
    for (const name of names) {
        const out = path.join(temporary, 'design-' + name);
        cli(['generate', 'design', '--template', name, '--out', out]);
        assert.equal(cli(['validate', 'design', path.join(out, 'design.json')]).data.valid, true);
    }
    report.tarballs=Object.fromEntries(Object.entries(tarballs).map(([name,file])=>[name,{file,sha256:createHash('sha256').update(readFileSync(file)).digest('hex')}]));
    report.passed = true;
    console.log('Tarball acceptance passed: twelve projects, six design documents, six skills.');
}
finally {
    writeFileSync(path.join(artifacts, 'acceptance.json'), JSON.stringify(report, null, 2) + '\n');
    if (report.passed)
        rmSync(temporary, { recursive: true, force: true });
    else
        console.error('Acceptance workspace retained: ' + temporary);
}
