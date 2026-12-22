import { readdir, mkdir, cp, copyFile, rm } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist',{recursive:true});
for(const name of await readdir('.')) if(name.endsWith('.html')||name==='robots.txt'||name==='sitemap.xml') await copyFile(name,'dist/'+name);
await cp('assets','dist/assets',{recursive:true});
