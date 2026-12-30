import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve,join } from 'node:path';
import { readFileSync, mkdirSync, copyFileSync } from 'node:fs';
export default defineConfig({base:process.env.GITHUB_PAGES_BASE || '/',plugins:[react(),{name:'article-pages',closeBundle(){const entries=JSON.parse(readFileSync('public/content.json','utf8'));for(const entry of entries){if(entry.kind!=='life'||entry.published===0||!entry.id)continue;const id=encodeURIComponent(String(entry.id));if(id==='.'||id==='..')continue;const dir=join('dist','blog','entry',id);mkdirSync(dir,{recursive:true});copyFileSync('dist/index.html',join(dir,'index.html'));}}}],build:{rollupOptions:{input:{home:resolve('index.html'),life:resolve('life/index.html'),lab:resolve('lab/index.html'),post:resolve('blog/transformer/index.html'),admin:resolve('admin/index.html')}}}});
