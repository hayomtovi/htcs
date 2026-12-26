// Diagnóstico: tempos e travadas medidos neste aparelho. Fica só aqui; não vai para a nuvem
import {legacy} from './plays.js';
import {ALL} from './library.js';
import {S, state} from './state.js';
import {$, esc, msg, num} from './utils.js';

const KEY='htcs-diag',LIVE='htcs-diag-aberto';
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let D={abrir:[],est:[],trava:[],caiu:[],onde:[],...rd(KEY)};
const add=(k,v)=>{D[k]=[...D[k],v].slice(-20);wr(KEY,D)};
export const timed=(k,f)=>{const t=performance.now(),r=f();add(k,Math.round(performance.now()-t));return r};

// chamado quando o histórico está carregado e a 1ª tela desenhada
export function opened(){
  add('abrir',Math.round(performance.now()));
  // "aberto" é gravado enquanto o app está na frente e apagado ao sair. Se ainda está lá na abertura, ele parou sem avisar
  const was=rd(LIVE);if(was)add('caiu',was);
  const live=()=>document.hidden?localStorage.removeItem(LIVE):wr(LIVE,{em:Date.now(),n:ALL.length});
  try{live();document.addEventListener('visibilitychange',live);addEventListener('pagehide',()=>localStorage.removeItem(LIVE));addEventListener('pageshow',live)}catch(e){}
  navigator.storage?.estimate?.().then(e=>{const f=x=>num(Math.round(x/1048576))+' MB';room=`${f(e.usage||0)} de ${f(e.quota||0)}`}).catch(()=>{});
  // travada: a tela deveria redesenhar a cada 16 ms; intervalo acima de 200 ms é sentido no dedo
  let last=0;const tick=t=>{if(last&&t-last>200&&!document.hidden)add('trava',Math.round(t-last)),add('onde',[Math.round(t-last),state.song?'música':state.album?'álbum':state.artist?'artista':state.tab,Math.round(t/1000)]);last=t;requestAnimationFrame(tick)};
  document.addEventListener('visibilitychange',()=>{last=0});requestAnimationFrame(tick);
}
const s=ms=>ms>=1000?(ms/1000).toLocaleString('pt-BR',{maximumFractionDigits:1})+' s':num(ms)+' ms';
const sum=l=>l.length?`último ${s(l.at(-1))}, pior ${s(Math.max(...l))} (${l.length} ${l.length>1?'medidas':'medida'})`:'ainda sem medida';
// quanto o navegador deixa guardar
let room='—';
const fails=()=>{const l=rd('htcs-falhas')||[];return l.length?`${l.length}, a última em ${new Date(l.at(-1).em).toLocaleString('pt-BR')}: ${l.at(-1).t}`:'nenhuma'};
let kb='';
export const noteKb=x=>{kb=x};
function lines(){
  const m=performance.memory?.usedJSHeapSize,st=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  return [['Reproduções',num(ALL.length)+(Object.keys(S.lib).length?` e ${num(Object.keys(S.lib).length)} na biblioteca`:'')],['Abrir o histórico',sum(D.abrir)],['Calcular Estatísticas',sum(D.est)],['Travadas acima de 0,2 s',D.trava.length?`${D.trava.length>=20?'20 ou mais':D.trava.length}, pior ${s(Math.max(...D.trava))}. Onde (ms, tela, segundos após abrir): ${D.onde.slice(-8).map(x=>x.join(' ')).join('; ')}`:'nenhuma'],['Teclado',kb||'—'],
    ['Parou sem avisar',D.caiu.length?`${D.caiu.length}×, a última em ${new Date(D.caiu.at(-1).em).toLocaleString('pt-BR')}`:'nenhuma vez'],['Memória dos dados',m?num(Math.round(m/1048576))+' MB':'o Safari não informa'],
    ['Aberto como',st?'app na tela inicial':'página no navegador'],['Falhas ao salvar',fails()],['Espaço do navegador',room],['Banco dos plays',legacy?'formato antigo':'novo'],['Tela',`${innerWidth} × ${innerHeight}`]];
}
export const diagHTML=()=>`<div class="card">${lines().map(([a,b])=>`<div class="row"><span class="st">${a}<span class="mu">${esc(b)}</span></span></div>`).join('')}
  <p class="mu">Fica só neste aparelho. Para testar: zere, abra e feche o app 3 vezes e use as telas por 5 minutos.</p>
  <div class="two"><button type="button" data-dcopy>Copiar</button><button type="button" data-dzero>Zerar</button></div></div>`;
/* ---------- eventos ---------- */
export function initDiag(){document.addEventListener('click',async e=>{
  if(e.target.closest('[data-dcopy]')){const t='htcs diagnóstico\n'+lines().map(x=>x.join(': ')).join('\n')+'\n'+navigator.userAgent;try{await navigator.clipboard.writeText(t);msg('Copiado. É só colar na conversa.')}catch(x){msg('Não consegui copiar. Tire uma foto da tela.')}}
  if(e.target.closest('[data-dzero]')){D={abrir:[],est:[],trava:[],caiu:[],onde:[]};wr(KEY,D);try{localStorage.removeItem('htcs-falhas')}catch(x){}const c=$('[data-sec=odiag] .card');if(c)c.outerHTML=diagHTML();msg('Medidas zeradas.')}
})}
