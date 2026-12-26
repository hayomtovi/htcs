// Monta a pasta que vai para o site:  node publicar.mjs fonte .
// js/ e style.css vão para uma pasta com o nome da versão (v-xxxxxxxx). index.html e sw.js apontam só para ela,
// então uma página nunca carrega metade de uma versão e metade de outra, nem sem Service Worker.
import fs from 'fs';import path from 'path';import {createHash} from 'crypto';
const [src='fonte',out='site']=process.argv.slice(2),sha=b=>createHash('sha256').update(b).digest('hex');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const files=['style.css',...walk(path.join(src,'js')).map(f=>path.relative(src,f).split(path.sep).join('/'))].sort();
const html0=fs.readFileSync(path.join(src,'index.html'),'utf8'),sw0=fs.readFileSync(path.join(src,'sw.js'),'utf8');
const ver='v-'+sha(html0+sw0+files.map(f=>f+sha(fs.readFileSync(path.join(src,f)))).join()).slice(0,10),list={};
for(const f of files){const b=fs.readFileSync(path.join(src,f)),to=path.join(out,ver,f);fs.mkdirSync(path.dirname(to),{recursive:true});fs.writeFileSync(to,b);list[ver+'/'+f]=sha(b)}
const html=html0.replace(/(href|src)="(js\/|style\.css)/g,`$1="${ver}/$2`);fs.writeFileSync(path.join(out,'index.html'),html);list['index.html']=sha(html);
fs.writeFileSync(path.join(out,'sw.js'),sw0.replace("'__VERSAO__'",JSON.stringify(ver)).replace("{/*__ARQUIVOS__*/}",JSON.stringify(list,null,1)));
console.log('versão',ver,Object.keys(list).length,'arquivos em',out);
