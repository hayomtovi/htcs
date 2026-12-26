// Backup: criar, conferir e restaurar
import {Sum, pieces, sumOf} from './checksum.js';
import {rebuild} from './library.js';
import {putOldC} from './places.js';
import {delPlay, oldCopy, putPlay} from './plays.js';
import {render} from './screens.js';
import {S, state} from './state.js';
import {loadPrefs, save} from './sync.js';
import {$, msg, num, saveFile} from './utils.js';

async function build(data){
  const parts=['{'],sum=new Sum(),n={};
  for(const st of Object.keys(data)){
    n[st]=Object.keys(data[st]).length;parts.push(JSON.stringify(st),':{');let first=true;
    for await(const t of pieces(data[st])){parts.push(first?'':',',t);first=false;await sum.add(st,t)}
    parts.push('},');
  }
  parts.push('"_backup":',JSON.stringify({v:2,em:new Date().toISOString(),n,sha:await sum.end()}),'}');
  return {blob:new Blob(parts,{type:'application/json'}),n};
}
// abre o arquivo pronto e refaz a conta: só é entregue se der para ler tudo de volta
function check(blob){
  return new Promise(res=>{
    const here=async()=>{try{const j=JSON.parse(await blob.text()),r=await sumOf(j);res(r.sha===j._backup.sha)}catch(e){res(false)}};
    let w;try{w=new Worker(new URL('./backup-worker.js',import.meta.url),{type:'module'})}catch(e){return here()}
    w.onmessage=e=>{w.terminate();if(e.data.err)here();else res(e.data.ok)};w.onerror=()=>{w.terminate();here()};w.postMessage(blob);
  });
}
let busy=false;
async function give(name,data){
  if(busy)return;busy=true;msg('Preparando o backup…');
  try{
    const {blob,n}=await build(data);
    if(!await check(blob))throw new Error('o arquivo criado não passou na conferência');
    const said=`Backup conferido: ${num(n.plays)} ${n.plays===1?'reprodução':'reproduções'}.`;msg(said);
    // o iPhone só abre o menu de salvar logo depois de um toque; se demorou, pede outro
    if(!await saveFile(name,blob)){msg(said);$('#msg').insertAdjacentHTML('beforeend','<button type="button" data-savebk>Salvar arquivo</button>');$('[data-savebk]').onclick=()=>saveFile(name,blob)}
  }catch(e){console.error(e);msg('Não consegui criar o backup: '+e.message)}finally{busy=false}
}
export const exportBackup=()=>give('backup-diario-musical.json',{...S,countries:state.OLDC});
// o histórico como estava antes da mudança do banco, num arquivo que o app sabe restaurar
export async function exportOld(){const o=await oldCopy();if(!o)return msg('Não há cópia anterior neste aparelho.');return give('historico-antes-da-mudanca.json',{plays:o})}

const okPlay=p=>Array.isArray(p)&&p.length>=6&&Number.isFinite(p[0])&&typeof p[1]==='string'&&typeof p[2]==='string'&&typeof p[3]==='string'&&Number.isFinite(p[4]);
const isObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
// Confere o arquivo inteiro antes de mexer em qualquer coisa
export async function importBackup(file){
  try{
    msg('Conferindo o backup…');let j;
    try{j=JSON.parse(await file.text())}catch(e){throw new Error('o arquivo está incompleto ou não é um backup. Nada foi alterado.')}
    if(!isObj(j)||!isObj(j.plays))throw new Error('não é um backup deste app');
    if(j._backup){const r=await sumOf(j);if(r.sha!==j._backup.sha)throw new Error('o arquivo foi danificado ou editado. Nada foi alterado.')}
    let bad=0,n=0;
    for(const k in j.plays)if(!okPlay(j.plays[k])){delete j.plays[k];bad++}else n++;
    for(const k in j.plays){const p=S.plays[k];if(!p||JSON.stringify(p)!==JSON.stringify(j.plays[k]))putPlay(k,j.plays[k])}
    for(const k of Object.keys(S))if(k!=='plays'&&isObj(j[k]))for(const x of Object.keys(j[k]))if(x!=='__proto__')S[k][x]=j[k][x];
    if(isObj(j.countries)){Object.assign(state.OLDC,j.countries);putOldC();state.geoRev++}
    // o que está no backup volta, mesmo que tenha sido excluído depois dele
    for(const st of ['plays','lib'])for(const k in j[st]||{})if(!(j.deleted&&k in j.deleted))delete S.deleted[k];
    for(const k in S.deleted){delPlay(k);delete S.lib[k]}
    let miss=0;for(const k in j.plays)if(!(k in S.plays)&&!(k in S.deleted))miss++;
    rebuild();loadPrefs();const ok=await save(...Object.keys(S));render();
    if(!ok||miss)throw new Error(ok?`${num(miss)} reproduções não voltaram`:'o navegador não gravou os dados. Libere espaço e tente de novo.');
    msg(`Backup restaurado: ${num(n)} ${n===1?'reprodução conferida':'reproduções conferidas'}.${bad?` ${num(bad)} com defeito ficaram de fora.`:''}`);
  }catch(e){console.error(e);msg('Erro ao restaurar: '+e.message)}
}
