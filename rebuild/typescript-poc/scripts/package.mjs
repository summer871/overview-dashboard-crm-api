import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve('build/frontend');
let html = readFileSync(resolve(root, 'index.html'), 'utf8');
let jsCount = 0, cssCount = 0;
html = html.replace(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g, (_, src) => {
  jsCount++;
  const code = readFileSync(resolve(root, src.replace(/^\.\//, '')), 'utf8').replace(/<\/script/gi, '<\\/script');
  return `<script type="module">${code}</script>`;
});
html = html.replace(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/g, (_, src) => {
  cssCount++;
  return `<style>${readFileSync(resolve(root, src.replace(/^\.\//, '')), 'utf8')}</style>`;
});
if (jsCount !== 1 || cssCount !== 1 || /<script\b[^>]*\bsrc=|<link\b[^>]*\brel="stylesheet"/.test(html)) throw new Error('Frontend bundle is not fully inlined');
mkdirSync('build/appscript', { recursive: true });
writeFileSync('build/appscript/Index.html', html);
copyFileSync('build/server/Code.js', 'build/appscript/Code.js');
writeFileSync('build/appscript/appsscript.json', JSON.stringify({ timeZone: 'America/Los_Angeles', runtimeVersion: 'V8', exceptionLogging: 'STACKDRIVER' }, null, 2) + '\n');
console.log('Generated standalone Apps Script files: Index.html, Code.js, appsscript.json');
