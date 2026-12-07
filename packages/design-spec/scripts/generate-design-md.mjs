#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { tokens } from '../spec-assets/index.ts';

const target = fileURLToPath(new URL('../../../apps/docs-react/public/design.md', import.meta.url));
const cell = value => String(value).replace(/\n/g, ' ').replace(/\|/g, '\\|');
const table = (entries) => ['| Token | Value |', '| --- | --- |', ...entries.map(([key, value]) => `| ${key} | ${cell(value)} |`)].join('\n');
const f = tokens.foundation;
const sections = [
  '<!-- @generated from @w-sue/design-spec; run generate:design-md -->',
  '# Sue Design 0.2 视觉语言 / Visual language',
  '中性色组织内容；Sue 蓝 #1677ff 用于行动、选中与聚焦。组件使用 alias/component token；自定义 Frame 使用 foundation。正文 14/22；运行时控件高度 28/32/36。中文不使用负字距。',
  'Neutrals organize content. Sue blue marks actions, selection and focus. Keep body text 14/22 and runtime controls 28/32/36. Do not use negative tracking for Chinese.',
  '## Seed', table(Object.entries(tokens.seedTokens)),
];
for (const mode of ['light', 'dark']) {
  sections.push(`## ${mode} semantic tokens`, table(Object.entries({ ...tokens.aliasTokens, ...(mode === 'dark' ? tokens.darkAliasTokens : {}) })));
  sections.push(`## ${mode} gray`, table(Object.entries(f.gray[mode])));
  sections.push(`## ${mode} elevation`, table(Object.entries(f.elevation).map(([key, layer]) => [key, `${layer.role}: ${layer.offset}; alpha ${layer[mode]}`])));
}
sections.push('## Foundation radius (px)', table(Object.entries(f.radiusScale)), '## Alpha', table(Object.entries(f.alpha.steps)), '## Motion', table(Object.entries(f.motion)),
  '进入/退出/移动使用 enter/exit/move；foundation 150/300ms，运行时 0.1/0.2/0.3s。应用层遵循 prefers-reduced-motion 并设置 motion: false。');
for (const [name, values] of Object.entries(tokens.componentTokens)) {
  if (Object.keys(values).length) sections.push(`## ${name} defaults`, table(Object.entries(values)));
}
sections.push('## Component patterns and constraints',
  '- 默认按钮与输入 hover 使用中性灰，主按钮、聚焦和选中仍使用品牌色。Default hover is neutral; primary actions, focus and selection retain Sue blue.',
  '- 下拉容器圆角 10、内边距 4、菜单项 6，保持同心。Use concentric corners: 10px shell, 4px inset, 6px item.',
  '- 发丝线加柔和投影；暗色使用黑色投影和白色发丝线。Use hairlines and soft shadows, with black projections in dark mode.',
  '- CSS foundation 的 data-theme="dark" 必须与 ConfigProvider darkAlgorithm 配套；切回 light 时同步 defaultAlgorithm。Pair data-theme and the runtime algorithm.',
  '- 业务组件不要硬编码灰阶、叠加按钮阴影、用蓝色替代所有 hover，或把透明填充当作固定背景。Do not hardcode component grays, add button shadows, make every hover blue, or treat alpha fills as fixed surfaces.');
const output = `${sections.join('\n\n')}\n`;
if (process.argv.includes('--check')) {
  const current = await readFile(target, 'utf8').catch(() => '');
  if (current !== output) { console.error('design.md drift: run pnpm --filter @w-sue/design-spec generate:design-md'); process.exitCode = 1; }
} else {
  await writeFile(target, output);
  console.log('Generated apps/docs-react/public/design.md');
}
