import { access, readFile, writeFile, mkdir, mkdtemp, rename, rm, lstat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import os from 'node:os';
const exists = async p => { try { await access(p); return true; } catch { return false; } };
export async function installSkills(skills, options = {}) {
    if (options.help) return { usage: 'skills install --target web|design|all [--agent codex|cursor|claude] [--all] [--global] [--path directory] [--dry-run] [--force]' };
    let base = options.cwd ?? process.cwd();
    if (options.global) base = os.homedir();
    else try { base = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: base, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch {}
    const agents = ['codex', 'cursor', 'claude'];
    for (const agent of options.agents ?? []) if (!agents.includes(agent)) throw Error('Unknown agent ' + agent);
    let roots = options.path ? [path.resolve(options.path)] : [];
    if (!roots.length) {
        const selected = options.all ? agents : options.agents?.length ? options.agents : await Promise.all(agents.map(async a => await exists(path.join(base, '.' + a)) ? a : null));
        roots = selected.filter(Boolean).map(a => path.join(base, '.' + a, 'skills'));
        if (!roots.length) roots = [path.join(base, '.agents/skills')];
    }
    roots = [...new Set(roots)];
    if (options.listTargets) return { roots };
    for (const root of roots) {
        if (await exists(root) && (await lstat(root)).isSymbolicLink()) throw Error('Symlink installation path: ' + root);
        for (const skill of skills) if (await exists(path.join(root, skill.name)) && !options.force) throw Error('OUTPUT_CONFLICT: ' + path.join(root, skill.name));
    }
    const plan = roots.map(root => ({ root, skills: skills.map(s => s.name) }));
    if (options.dryRun) return { dryRun: true, installations: plan };
    const transactions = [];
    try {
        // Prepare all targets before replacing any existing installation.
        for (const root of roots) {
            await mkdir(root, { recursive: true });
            const staging = await mkdtemp(path.join(root, '.sue-skills-'));
            const tx = { root, staging, moved: [], installed: [], prior: null, manifestWritten: false };
            transactions.push(tx);
            try { tx.prior = await readFile(path.join(root, '.sue-design-skills.json'), 'utf8'); } catch (e) { if (e.code !== 'ENOENT') throw e; }
            if (tx.prior) JSON.parse(tx.prior);
            for (const skill of skills) for (const [file, content] of Object.entries(skill.files)) {
                if (file.includes('..') || path.isAbsolute(file)) throw Error('Invalid skill file');
                const dest = path.join(staging, 'new', skill.name, file);
                await mkdir(path.dirname(dest), { recursive: true });
                await writeFile(dest, content);
            }
        }
        for (const tx of transactions) {
            for (const skill of skills) {
                const dest = path.join(tx.root, skill.name);
                if (await exists(dest)) { await rename(dest, path.join(tx.staging, skill.name)); tx.moved.push(skill.name); }
                await rename(path.join(tx.staging, 'new', skill.name), dest);
                tx.installed.push(skill.name);
            }
            const manifest = tx.prior ? JSON.parse(tx.prior) : { skills: {} };
            for (const skill of skills) manifest.skills[skill.name] = { cliVersion: skill.cliVersion, hash: skill.hash };
            tx.manifestWritten = true;
            await writeFile(path.join(tx.root, '.sue-design-skills.json'), JSON.stringify(manifest, null, 2) + '\n');
        }
    } catch (error) {
        for (const tx of [...transactions].reverse()) {
            for (const name of tx.installed.reverse()) await rm(path.join(tx.root, name), { recursive: true, force: true });
            for (const name of tx.moved.reverse()) await rename(path.join(tx.staging, name), path.join(tx.root, name));
            if (tx.manifestWritten) {
                if (tx.prior !== null) await writeFile(path.join(tx.root, '.sue-design-skills.json'), tx.prior);
                else await rm(path.join(tx.root, '.sue-design-skills.json'), { force: true });
            }
        }
        throw error;
    } finally { for (const tx of transactions) await rm(tx.staging, { recursive: true, force: true }); }
    return { dryRun: false, installations: plan };
}
export function installOptions(args) {
    const options = { agents: [] };
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (['--global', '--all', '--force', '--dry-run', '--list-targets', '--help'].includes(arg)) options[arg === '--dry-run' ? 'dryRun' : arg === '--list-targets' ? 'listTargets' : arg.slice(2)] = true;
        else if (arg === '--agent' || arg === '--path') {
            const value = args[++i];
            if (!value || value.startsWith('--')) throw Error(arg + ' requires a value');
            if (arg === '--agent') options.agents.push(value); else options.path = value;
        } else throw Error('Unknown option ' + arg);
    }
    return options;
}

const skills=[{"name":"design-web-skill","target":"web","cliVersion":"0.3.0","hash":"b79e6218dd1c7447f531c9b6372d9be80f3f605078c15601db02234238b09dea","files":{"SKILL.md":"---\nname: design-web-skill\ndescription: Sue Design Web 实现策略。用于Web 实现策略相关任务，通过固定版本 CLI 按需查询、生成或校验。\n---\n\n# Web 实现策略\n\n先读取宿主项目，确定框架、用户任务、主要对象与可用内容。用 `rule list --layer page` 按适用条件选页面构图，再用 `rule show <规则 ID>` 读取默认值。选风格和实现前都先读 `rule show global.page-composition`，据当前判断安排同屏与按需信息，再选整站风格、局部密度和容器边界。局部区域按需跟随 related，只查询实际用到的组件、模式和全局规则。例如，业务详情里的 AI 摘要可组合 page.detail 与 pattern.agent.inline-suggestion。样式任务基于宿主提供的状态与操作，用固定样本检查首屏主次、密度、窄屏与主题。记录采用的规则 ID。用 mapping show 确认组件、service 或 manual 策略，再查询组件与场景。Tabs 用于面板导航，Segmented 用于紧凑互斥选择。手动实现前记录组件能力缺口。服务 API 以调用方式使用。\n\n按主要任务区分同名页面。用于筛选、分页和处理业务记录的「消息中心」选 `page.list`，集合铺满可用工作区。用于阅读标题、摘要、时间和未读状态的收件箱选 `page.inbox`，面板居中限宽。\n\n实现后用宿主内容和状态在浏览器检查适用的布局。业务 Drawer 先查 `rule show component.drawer --section semantic-dom`，打开后核对正文内边距。分页列表核对集合两侧与宿主工作区网格对齐。概览在一张卡片出现提示或长内容时，检查桌面同排卡片上下边缘对齐，以及窄屏堆叠时各卡按内容取高。\n\nCLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：\n\n```bash\nnpx --package @w-sue/design-cli@0.3.0 sue-design schema cli\nnpx --package @w-sue/design-cli@0.3.0 sue-design template list --target web\n```\n\nCLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装、宿主接入与 Figma 实际执行由调用方完成。\n\n```bash\nnpx --package @w-sue/design-cli@0.3.0 sue-design generate page --template layout-flex --framework react --out ./pages/list --dry-run\n```\n","agents/openai.yaml":"interface:\n  display_name: \"Sue Web 实现策略\"\n  short_description: \"生成和评审 Vue3 TSX 或 React 页面\"\n  default_prompt: \"使用 $design-web-skill 将设计稿组件树映射为基于宿主框架的 Vue3 TSX 或 React 实现。\"\n"}},{"name":"design-web-components","target":"web","cliVersion":"0.3.0","hash":"f84b570ea3898b3851723add4325d4379a8abf4a1727b9b43cb1306a0c354e9a","files":{"SKILL.md":"---\nname: design-web-components\ndescription: Sue Design 组件 API 与示例。用于组件 API 与示例相关任务，通过固定版本 CLI 按需查询、生成或校验。\n---\n\n# 组件 API 与示例\n\n先 component show，再 example list/show。示例按 format 区分 SFC 与 TSX；禁止将 Vue API 混入 React。token 查询用于 ConfigProvider。文档来源版本不替代宿主类型检查。\n\nCLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：\n\n```bash\nnpx --package @w-sue/design-cli@0.3.0 sue-design schema cli\nnpx --package @w-sue/design-cli@0.3.0 sue-design template list --target web\n```\n\nCLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装、宿主接入与 Figma 实际执行由调用方完成。\n\n```bash\nnpx --package @w-sue/design-cli@0.3.0 sue-design generate page --template layout-flex --framework react --out ./pages/list --dry-run\n```\n","agents/openai.yaml":"interface:\n  display_name: \"Sue Web 组件参考\"\n  short_description: \"查询 Vue 或 React 组件 API 和示例\"\n  default_prompt: \"使用 $design-web-components 查询当前宿主框架的组件 API、示例、slots 或 children、事件、方法和 Token。\"\n"}}];
const selected=process.env.SKILL_NAME?skills.filter(s=>s.name===process.env.SKILL_NAME):skills;
try { console.log(JSON.stringify(await installSkills(selected.length?selected:skills,installOptions(process.argv.slice(2))))); } catch(e){ console.error(e.message);process.exitCode=1; }
