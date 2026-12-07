import { lstat, mkdir, writeFile, rename, rm, mkdtemp } from 'node:fs/promises';
import path from 'node:path';
export async function writeOutputs(directory: string, files: Record<string, string>, dryRun = false, force = false) {
    const root = path.resolve(directory);
    const planned = Object.keys(files).sort();
    if (!planned.length)
        throw Error('No output files');
    for (const relative of planned) {
        const file = path.resolve(root, relative);
        if (!file.startsWith(root + path.sep))
            throw Error('Output escapes directory');
        let current = file;
        while (true) {
            try {
                const s = await lstat(current);
                if (s.isSymbolicLink())
                    throw Error('Symlink output is not allowed: ' + current);
                if (current === file && !force)
                    throw Error('OUTPUT_CONFLICT: ' + file);
                if (current === file && !s.isFile())
                    throw Error('Output is not a file: ' + file);
            }
            catch (e: any) {
                if (e.code !== 'ENOENT')
                    throw e;
            }
            if (current === root)
                break;
            const parent = path.dirname(current);
            if (parent === current)
                break;
            current = parent;
        }
    }
    if (dryRun)
        return { directory: root, files: planned, dryRun: true };
    await mkdir(root, { recursive: true });
    const staging = await mkdtemp(path.join(root, '.sue-stage-'));
    const committed: string[] = [];
    const backed: string[] = [];
    try {
        for (const relative of planned) {
            await mkdir(path.dirname(path.join(staging, 'new', relative)), { recursive: true });
            await writeFile(path.join(staging, 'new', relative), files[relative]);
        }
        for (const relative of planned) {
            const dest = path.join(root, relative);
            await mkdir(path.dirname(dest), { recursive: true });
            try {
                await lstat(dest);
                await mkdir(path.dirname(path.join(staging, 'old', relative)), { recursive: true });
                await rename(dest, path.join(staging, 'old', relative));
                backed.push(relative);
            }
            catch (e: any) {
                if (e.code !== 'ENOENT')
                    throw e;
            }
            await rename(path.join(staging, 'new', relative), dest);
            committed.push(relative);
        }
    }
    catch (e) {
        for (const relative of committed.reverse())
            await rm(path.join(root, relative), { force: true });
        for (const relative of backed.reverse())
            await rename(path.join(staging, 'old', relative), path.join(root, relative));
        throw e;
    }
    finally {
        await rm(staging, { recursive: true, force: true });
    }
    return { directory: root, files: planned, dryRun: false };
}
