import { readdir, mkdir, cp, copyFile, rm, readFile, writeFile } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist',{recursive:true});
for(const name of await readdir('.')) {
 if(name.endsWith('.html')) {
  const html=await readFile(name,'utf8');
  const output=/<\/head>/i.test(html)&&/<\/body>/i.test(html)?html.replace(/<\/head>/i,'<script defer src="assets/escale-analytics.js"></script>\n</head>'):html;
  await writeFile('dist/'+name,output);
 } else if(name==='robots.txt'||name==='sitemap.xml') await copyFile(name,'dist/'+name);
}
await cp('assets','dist/assets',{recursive:true});
