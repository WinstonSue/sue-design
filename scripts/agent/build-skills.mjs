import { readFile, writeFile, mkdir, readdir, rm, cp } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const definitions = [
    ['design-web-skill', 'design-web-skill', 'Web 实现策略',
        '先读取宿主项目，确定框架、用户任务、主要对象与可用内容。用 `rule list --layer page` 按适用条件选页面构图，再用 `rule show <规则 ID>` 读取默认值。选风格和实现前都先读 `rule show global.page-composition`，据当前判断安排同屏与按需信息，再选整站风格、局部密度和容器边界。局部区域按需跟随 related，只查询实际用到的组件、模式和全局规则。例如，业务详情里的 AI 摘要可组合 page.detail 与 pattern.agent.inline-suggestion。样式任务基于宿主提供的状态与操作，用固定样本检查首屏主次、密度、窄屏与主题。记录采用的规则 ID。用 mapping show 确认组件、service 或 manual 策略，再查询组件与场景。Tabs 用于面板导航，Segmented 用于紧凑互斥选择。手动实现前记录组件能力缺口。服务 API 以调用方式使用。\n\n'
        + '按主要任务区分同名页面。用于筛选、分页和处理业务记录的「消息中心」选 `page.list`，集合铺满可用工作区。用于阅读标题、摘要、时间和未读状态的收件箱选 `page.inbox`，面板居中限宽。\n\n'
        + '实现后用宿主内容和状态在浏览器检查适用的布局。业务 Drawer 先查 `rule show component.drawer --section semantic-dom`，打开后核对正文内边距。分页列表核对集合两侧与宿主工作区网格对齐。概览在一张卡片出现提示或长内容时，检查桌面同排卡片上下边缘对齐，以及窄屏堆叠时各卡按内容取高。'],
    ['design-web-skill', 'design-web-components', '组件 API 与示例', '先 component show，再 example list/show。示例按 format 区分 SFC 与 TSX；禁止将 Vue API 混入 React。token 查询用于 ConfigProvider。文档来源版本不替代宿主类型检查。'],
    ['design-web-scenarios', 'design-web-scenarios', '企业页面场景', '先读 `rule show global.page-composition`，按主要对象和需要同时比较的内容选构图与密度。用 `rule list --layer page` 比较默认页面；topic visualization 覆盖概览、分析与明细，topic agent 覆盖会话、运行详情与产物。用 `rule show <规则 ID>` 读正文，从 related 选用局部模式；`rule list --layer pattern --topic agent` 可查工具记录、待确认、任务队列等跨页模式。样式任务使用宿主内容和状态的静态样本，操作与状态由宿主给出。需要现成示例时用 scenario list/show 和 template list/show。按宿主 React 或 Vue 选择 generate page，仅向指定目录生成。Step 和 Result 使用宿主内的组合布局。'],
    ['design-ui-skill', 'sue-design-ui', '设计生成与交接', '风格提案与设计实现共用 `rule show global.page-composition --target design`，先确定当前判断、同屏比较和按需资料，再选风格。按用户任务用 `rule list --layer page --target design` 比较范式，读取选中的范式与适用的组件规范。记录已采用的规则 ID。用 generate design 创建 design.json，再用 validate design 校验。'],
    ['design-ui-skill', 'sue-design-ui-tokens', '设计 token', '查询 token list/show --target design。标准组件使用语义和组件 token，自定义 Frame 使用 foundation。暗色采用规范覆盖，不采用反色算法。'],
    ['design-ui-skill', 'sue-design-ui-components', '语义组件规范', '查询 component show --target design，按真实枚举使用变体、尺寸、状态及 slot。组件节点包含 componentType/specRef；布局与文本不伪造组件名。'],
];
export async function collectSkills() { const version = JSON.parse(await readFile(path.join(root, 'packages/design-cli/package.json'), 'utf8')).version; return Promise.all(definitions.map(async ([pkg, name]) => { const files = { 'SKILL.md': await readFile(path.join(root, 'packages', pkg, 'skills', name, 'SKILL.md'), 'utf8') }; try { files['agents/openai.yaml'] = await readFile(path.join(root,'packages',pkg,'skills',name,'agents/openai.yaml'),'utf8'); } catch(error) { if(error.code!=='ENOENT') throw error; }
        if (!files['SKILL.md'].includes('@w-sue/design-cli@' + version))
    throw Error('Skill version mismatch ' + name); return { name, target: pkg === 'design-ui-skill' ? 'design' : 'web', cliVersion: version, hash: createHash('sha256').update(JSON.stringify(files)).digest('hex'), files }; })); }
export async function buildSkills() {
    const version = JSON.parse(await readFile(path.join(root, 'packages/design-cli/package.json'), 'utf8')).version;
    if (process.argv.includes("--refresh"))
        for (const [pkg, name, title, workflow] of definitions) {
            const dir = path.join(root, 'packages', pkg, 'skills', name);
            await mkdir(dir, { recursive: true });
            const text = `---\nname: ${name}\ndescription: Sue Design ${title}。用于${title}相关任务，通过固定版本 CLI 按需查询、生成或校验。\n---\n\n# ${title}\n\n${workflow}\n\nCLI 版本：${version}；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：\n\n\`\`\`bash\nnpx --package @w-sue/design-cli@${version} sue-design schema cli\nnpx --package @w-sue/design-cli@${version} sue-design component list --target ${pkg === 'design-ui-skill' ? 'design' : 'web'}\n\`\`\`\n\nCLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装和宿主接入由调用方完成。\n`;
            await writeFile(path.join(dir, 'SKILL.md'), text);
        }
    const skills = await collectSkills();
    const core = await readFile(path.join(root, 'scripts/agent/install-core.mjs'), 'utf8');
    for (const pkg of [...new Set(definitions.map(d => d[0]))].filter(p => !process.argv.includes('--package') || p === process.argv[process.argv.indexOf('--package') + 1])) {
        const base = path.join(root, 'packages', pkg);
        await rm(path.join(base, 'dist'), { recursive: true, force: true });
        await mkdir(path.join(base, 'dist'), { recursive: true });
        const names = definitions.filter(d => d[0] === pkg).map(d => d[1]);
        for (const name of names) {
            await rm(path.join(base, 'dist', name), { recursive: true, force: true });
            await cp(path.join(base, 'skills', name), path.join(base, 'dist', name), { recursive: true });
        }
        await writeFile(path.join(base, 'bin/install-core.mjs'), core + `\nconst skills=${JSON.stringify(skills.filter(s => names.includes(s.name)))};\nconst selected=process.env.SKILL_NAME?skills.filter(s=>s.name===process.env.SKILL_NAME):skills;\ntry { console.log(JSON.stringify(await installSkills(selected.length?selected:skills,installOptions(process.argv.slice(2))))); } catch(e){ console.error(e.message);process.exitCode=1; }\n`);
    }
    return skills;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
    await buildSkills();
