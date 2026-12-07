import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const outputPath = process.argv[2];
if (!outputPath) throw new Error('Usage: node build-standalone.mjs <output.html>');
const result = await build({
  configFile: fileURLToPath(new URL('./vite.config.ts', import.meta.url)),
  base: './',
  build: { write: false, cssCodeSplit: false, assetsInlineLimit: () => true },
});
const entries = result.output;
const html = entries.find(file => file.fileName === 'index.html');
const js = entries.find(file => file.type === 'chunk' && file.isEntry);
const css = entries.find(file => file.fileName.endsWith('.css'));
assert.ok(html && js && css && entries.length === 3, 'Expected one HTML entry, one script and one stylesheet');
const content = html.source
  .replace(/<script\b[^>]*\bsrc="[^"]+"[^>]*><\/script>/, () =>
    '<script type="module">' + js.code.replace(/<\/script/gi, '<\\/script') + '</script>')
  .replace(/<link\b[^>]*\brel="stylesheet"[^>]*>/, () =>
    '<style>' + css.source.replace(/<\/style/gi, '<\\/style') + '</style>');
await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, content);
console.log(outputPath);
