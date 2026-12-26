// Service Worker do htcs. VERSAO, ARQUIVOS e EXTRAS são preenchidos por publicar.mjs; não edite à mão no site.
// Regra única: uma página usa só arquivos da mesma versão. Cada versão tem o próprio cache, que só passa a valer completo e conferido.
const VERSAO="v-0f952af94a",ARQUIVOS={
 "v-0f952af94a/js/add.js": "9f32b257927d8848cc58cedd33aa593963ab1e792b186bb9420ef5db02c687b9",
 "v-0f952af94a/js/app.js": "7fa4f0b7b4782daa3150007bd0e8469ded13758b2daf026736ec63d00862c04d",
 "v-0f952af94a/js/auth.js": "9a1b620dcdc43149f449b0f8d25e9cbdd655f457f9e874a5860985c0de64e897",
 "v-0f952af94a/js/backup-worker.js": "6a5712c1eb17edce2b7e04c5a5476f04191f12e6cb9e1684c4557b57e7a842bf",
 "v-0f952af94a/js/backup.js": "622f11d492c3f3bb3704308f4f6e5733f8201ca204d2e4680b0ef6c5f279ebab",
 "v-0f952af94a/js/catalog.js": "9fc4911fb09cce170c7a7bb122585a9d4573333e33dda39d772f9bac6550f004",
 "v-0f952af94a/js/charts.js": "9fcc3094f590eab5ae4bd2884dffbe9002ab2bb9876968b40c7ba2c271450c8e",
 "v-0f952af94a/js/checksum.js": "a87455dad48933452c3e172f1d3c1bacb4cd6a431ecf7f2887bffb7b76d1076a",
 "v-0f952af94a/js/config.js": "f6cba7e5d3d37c83254bcd1764d84d1192ba01e529a3c185d4b879104fd310b8",
 "v-0f952af94a/js/cover-editor.js": "1cc9f8f4aa7f2ce636c1f89b2e094d21a8600c4adf412e087b597fb25354538d",
 "v-0f952af94a/js/covers.js": "ed36ba6e9a8c970f3f16c1f4c970d3012b88878df938bad5d916148e7aed5189",
 "v-0f952af94a/js/data/countries.js": "9d08d325ca3744bdfd8e08f3c22ad7fcac6ab66ec4fd85eb6b617743bf0518d5",
 "v-0f952af94a/js/data/genres.js": "8ead9162a1cf7a78bb6f06d052580b020d41b461a056a049f14163be05ad4b3e",
 "v-0f952af94a/js/data/globe-map.js": "611b62c1c5e1beecbb12a17dbb4dafe12bd43e274520e473c7d729b1d8ce8c3a",
 "v-0f952af94a/js/data/library-seal.js": "a562023a9a5942cc9e7ab5bafd51f24808e07cdb8037dd538a60fe508a17a691",
 "v-0f952af94a/js/database.js": "8af09a2f0bf0c4ba2f61c4399311ca885cda466d34a0fcb6d30ef9126d1f06a7",
 "v-0f952af94a/js/diag.js": "3bd4ab09bc4e8710fd58872c92fd97220d2498aeae82c74e95102f84ef137cb7",
 "v-0f952af94a/js/durations.js": "55d0970bf06d1776b759bb7e62ea676511892a550de68490416ed58d3498a2f2",
 "v-0f952af94a/js/genres.js": "2ae622f7b3750ae612fcf68c45ed4c21d4a8bdd8495e1d6df6e56c2f3d312102",
 "v-0f952af94a/js/gestures.js": "1a164f2f1bc716f7439143e25697dede9a632719233980690deaaa4a4aa3dc6e",
 "v-0f952af94a/js/globe-data.js": "6a8c1658a0d428c07a600defd9a48dfc9802cf81b367383f165dfa8f58fa667a",
 "v-0f952af94a/js/globe.js": "4934d4a74a935c1157292bacc982c1590aacfbfc68e6617cfc7155e1a6f049b0",
 "v-0f952af94a/js/import.js": "3b1883998a070f00f1208aa88887eb06693a240f174c7383045e520f64f0c7e4",
 "v-0f952af94a/js/layout.js": "a5f773f38350ecf7b9631d5da87333e858c11a90aace277a508c778e0e87e7ba",
 "v-0f952af94a/js/library.js": "cea8bfa7d8ada7ae143cec501935d1974148d2348d8758211ec90218a180c759",
 "v-0f952af94a/js/lists.js": "2ed5232717660d6a842f79d10aaf93a7ad889b85ed686791d0875511053ac777",
 "v-0f952af94a/js/menu.js": "36e12fff2a4bb87d1cc328fd1bdabe9e79f70b27d2b4f0331ec1ad4da9273c16",
 "v-0f952af94a/js/navigation.js": "7a366ead484ebcb91ddaab6ba63039cbeedec990a9b5543dc32a2f31e37b6605",
 "v-0f952af94a/js/places.js": "4d591f2a13f6f4cece2a346c28434ca4b29370e1732b9789cfc4cd292adc1e0c",
 "v-0f952af94a/js/plays.js": "f2b2740fcd4bdb2ce45916c3c414db0217397e93ce666a4908a81186a353e221",
 "v-0f952af94a/js/screens.js": "f85c0f6ba42379ecb7b81b5a86ef8466453124583bfc1399b7a21bb57034ec82",
 "v-0f952af94a/js/search.js": "877db2c5babb2964b199979ed5518fbf4a19b2dbc54f579ba6fb5ec33d66c191",
 "v-0f952af94a/js/state.js": "7e2a3af5142f9ce2745b63f5a56aa70ac504d81e681fe7de1012385677144ec8",
 "v-0f952af94a/js/stats.js": "8b11c87be922662f548b8ef3da7af9b1ee8cbbfc5858742e8644a8dbdbda3b9f",
 "v-0f952af94a/js/sync.js": "78551ea89db529aa24b3f24b1b7faa12320b163fbfb8f34887fc65d5edb35c8a",
 "v-0f952af94a/js/ui.js": "9254279f0ae275cf45baa5a86fbaf7108afc249539e28da373d0a57cd25446c7",
 "v-0f952af94a/js/utils.js": "8de0ac99d9a056408cad352bcc3de523a35999db6e3b791d48fbacbb1e546818",
 "v-0f952af94a/js/virtual.js": "f3194371733094d0a9cb0b330549fa59f6614f7e8be0beff6468e47ae2458e1c",
 "v-0f952af94a/style.css": "7fdad44a2a5b137f1b42dd2858aa5ba2201644babcac2e87646dac65d4aeda4e",
 "index.html": "ae0c0eb6b7e209061a5ba9dc91c7d3b80a5b34a9318626bc7aaa14be11f8b82f"
},CACHE='htcs-'+VERSAO,EXTRAS=["manifest.webmanifest","icon-180.png?v=3","icon-192.png?v=3","icon-192.png","icon-512.png"];
const url=p=>new URL(p,registration.scope).href;
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');

// Baixa tudo e confere o SHA-256 de cada arquivo. Um só que falte ou não bata (site publicado pela metade) cancela a instalação e a versão atual continua
self.addEventListener('install',e=>e.waitUntil((async()=>{
  try{
    const got=await Promise.all(Object.entries(ARQUIVOS).map(async([p,sum])=>{
      const r=await fetch(url(p),{cache:'no-store'});if(!r.ok)throw new Error(p+' '+r.status);
      const b=await r.arrayBuffer();if(hex(await crypto.subtle.digest('SHA-256',b))!==sum)throw new Error(p+' é de outra versão');
      return [p,new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||'text/plain'}})]}));
    const c=await caches.open(CACHE);await Promise.all(got.map(([p,r])=>c.put(url(p),r)));
    await Promise.all(EXTRAS.map(p=>c.add(url(p)).catch(()=>{}))); // ícones: se faltarem, o app abre igual
  }catch(x){await caches.delete(CACHE);throw x}
})()));
// apaga só as versões antigas deste app (musicboxd-v3 é o cache de antes dos módulos)
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if((k.startsWith('htcs-v-')&&k!==CACHE)||k==='musicboxd-v3')await caches.delete(k);await clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='assumir')skipWaiting()});
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!q.url.startsWith(registration.scope))return; // nuvem, capas e buscas vão direto à rede
  const home=q.mode==='navigate'&&[url(''),url('index.html')].includes(u.origin+u.pathname);
  e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(home?url('index.html'):q)||fetch(q)})());
});
