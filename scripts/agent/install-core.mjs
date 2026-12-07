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
