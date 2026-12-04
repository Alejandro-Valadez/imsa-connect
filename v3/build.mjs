import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const dir = import.meta.dirname, r = f => readFileSync(resolve(dir, f), 'utf8');
const font = readFileSync(resolve(dir, 'assets/bricolage-latin.woff2')).toString('base64');
const face = `@font-face{font-family:"Bricolage Grotesque";font-style:normal;font-weight:400 800;font-stretch:100%;font-display:swap;src:url(data:font/woff2;base64,${font}) format("woff2")}`;
const html = r('src/index.html').replace('/* FONT */', () => face).replace('/* APP */', () => r('src/app.css')).replace('/* SCRIPT */', () => r('src/app.js'));
writeFileSync(resolve(dir, 'IMSA-Connect-v3.html'), html);
console.log(`Built IMSA-Connect-v3.html (${Math.round(Buffer.byteLength(html) / 1024)} KB), works offline`);
