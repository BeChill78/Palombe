import { readdir, mkdir, cp, copyFile, rm, readFile, writeFile } from 'node:fs/promises';
const officialDomain = 'https://escalepaisible.fr';
const previousDomain = 'https://project-1w1s9.vercel.app';
const withOfficialDomain = text => text.replaceAll(previousDomain,officialDomain);
await rm('dist',{recursive:true,force:true}); await mkdir('dist',{recursive:true});
for(const name of await readdir('.')) {
 if(name.endsWith('.html')) {
  const html=withOfficialDomain(await readFile(name,'utf8'));
  const output=/<\/head>/i.test(html)&&/<\/body>/i.test(html)?html.replace(/<\/head>/i,'<script defer src="assets/escale-analytics.js"></script>\n</head>'):html;
  await writeFile('dist/'+name,output);
 } else if(name==='robots.txt'||name==='sitemap.xml') await writeFile('dist/'+name,withOfficialDomain(await readFile(name,'utf8')));
}
await cp('assets','dist/assets',{recursive:true});
