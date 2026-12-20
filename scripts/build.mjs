import fs from 'node:fs/promises';
await fs.mkdir('site',{recursive:true});
for(const f of ['index.html','style.css','sw.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','apple-touch-icon.png','src','data'])await fs.cp(f,`site/${f}`,{recursive:true});
await fs.writeFile('site/.nojekyll','');
console.log('Static site prepared in site/');
