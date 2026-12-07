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

const skills=[{"name":"sue-design-ui","target":"design","cliVersion":"0.3.0","hash":"6a9558fc5c3bb7ba20d317b5bda838253bdf6d1fd5dae4161ef98b28ba631418","files":{"SKILL.md":"---\nname: sue-design-ui\ndescription: Sue Design 设计生成与交接。用于设计生成与交接相关任务，通过固定版本 CLI 按需查询、生成或校验。\n---\n\n# 设计生成与交接\n\n风格提案与设计实现共用 `rule show global.page-composition --target design`，先确定当前判断、同屏比较和按需资料，再选风格。按用户任务用 `rule list --layer page --target design` 比较范式，读取选中的范式与适用的组件规范。记录已采用的规则 ID。用 generate design 创建 design.json，再用 validate design 校验。\n\nCLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：\n\n```bash\nnpx --package @w-sue/design-cli@0.3.0 sue-design schema cli\nnpx --package @w-sue/design-cli@0.3.0 sue-design component list --target design\n```\n\nCLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装和宿主接入由调用方完成。\n\n```bash\nnpx --package @w-sue/design-cli@0.3.0 sue-design generate design --template form-basic --out ./design --dry-run\n```\n"}},{"name":"sue-design-ui-tokens","target":"design","cliVersion":"0.3.0","hash":"2c92bf493a4e112c19fdee53d94755f18ae4d34915cee3fcdea370ba9a77c75d","files":{"SKILL.md":"---\nname: sue-design-ui-tokens\ndescription: Sue Design 设计 token。用于设计 token相关任务，通过固定版本 CLI 按需查询、生成或校验。\n---\n\n# 设计 token\n\n查询 token list/show --target design。标准组件使用语义和组件 token，自定义 Frame 使用 foundation。暗色采用规范覆盖，不采用反色算法。\n\nCLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：\n\n```bash\nnpx --package @w-sue/design-cli@0.3.0 sue-design schema cli\nnpx --package @w-sue/design-cli@0.3.0 sue-design component list --target design\n```\n\nCLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装和宿主接入由调用方完成。\n\n```bash\nnpx --package @w-sue/design-cli@0.3.0 sue-design generate design --template form-basic --out ./design --dry-run\n```\n"}},{"name":"sue-design-ui-components","target":"design","cliVersion":"0.3.0","hash":"ba1c5063f11c08df070b498fa4ab6972b9243572d9bd97042ca3dbfdb98fb36a","files":{"SKILL.md":"---\nname: sue-design-ui-components\ndescription: Sue Design 语义组件规范。用于语义组件规范相关任务，通过固定版本 CLI 按需查询、生成或校验。\n---\n\n# 语义组件规范\n\n查询 component show --target design，按真实枚举使用变体、尺寸、状态及 slot。组件节点包含 componentType/specRef；布局与文本不伪造组件名。\n\nCLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：\n\n```bash\nnpx --package @w-sue/design-cli@0.3.0 sue-design schema cli\nnpx --package @w-sue/design-cli@0.3.0 sue-design component list --target design\n```\n\nCLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装和宿主接入由调用方完成。\n\n```bash\nnpx --package @w-sue/design-cli@0.3.0 sue-design generate design --template form-basic --out ./design --dry-run\n```\n"}}];
const selected=process.env.SKILL_NAME?skills.filter(s=>s.name===process.env.SKILL_NAME):skills;
try { console.log(JSON.stringify(await installSkills(selected.length?selected:skills,installOptions(process.argv.slice(2))))); } catch(e){ console.error(e.message);process.exitCode=1; }
