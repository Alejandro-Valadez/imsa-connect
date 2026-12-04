import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const dir = import.meta.dirname, r = f => readFileSync(resolve(dir, 'src', f), 'utf8');
const html = r('index.html').replace('/* THEMES */', () => r('themes.css')).replace('/* APP */', () => r('app.css')).replace('/* SCRIPT */', () => r('app.js'));
writeFileSync(resolve(dir, 'IMSA-Connect-v2.html'), html);
console.log(`Built IMSA-Connect-v2.html (${Math.round(Buffer.byteLength(html) / 1024)} KB)`);
