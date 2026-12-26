// IndexedDB: abrir, ler e gravar neste aparelho
import {flushPlays} from './plays.js';
import {S, state} from './state.js';
import {msg} from './utils.js';

// geo: artista → [latitude, longitude, 2], ou '' se não foi encontrado (sem o 2, ou 0: busca antiga, é refeita)
export function openDB(){return new Promise(res=>{try{const r=indexedDB.open('diario-musical',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}})}

export const dbGet=k=>new Promise(res=>{if(!state.db)return res();const r=state.db.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>res()});

// Grava neste aparelho. Os plays vão para o banco em blocos (plays.js); o resto, no 'kv'.
// marks: o que a sincronização sabe de cada store, gravado na mesma transação que o próprio store. Devolve true se gravou tudo
export async function saveLocal(...keys){return saveWith(keys,null)}
export async function saveWith(keys,marks){
  let ok=true;if(keys.includes('plays'))ok=await flushPlays();
  const l=keys.filter(k=>k!=='plays');
  if(!l.length&&!marks)return ok;
  if(!state.db||!ok)return false; // sem os plays gravados, a marca da nuvem não pode avançar
  return new Promise(res=>{let t;try{t=state.db.transaction('kv','readwrite');const s=t.objectStore('kv');
      for(const k of l)s.put(S[k],k);if(marks)for(const k in marks)s.put(marks[k],k)}
    catch(e){console.error('gravar',e);msg('Não consegui salvar no navegador. Baixe um backup.');return res(false)}
    t.oncomplete=()=>res(true);t.onerror=t.onabort=()=>{msg('Não consegui salvar no navegador. Baixe um backup.');res(false)}})
}
