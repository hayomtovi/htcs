// Service Worker do htcs. VERSAO e ARQUIVOS são preenchidos por publicar.mjs; não edite à mão no site.
// Regra única: uma página usa só arquivos da mesma versão. Cada versão tem o próprio cache, que só passa a valer completo e conferido.
const VERSAO="v-00374bb8cc",ARQUIVOS={
 "v-00374bb8cc/js/add.js": "9f32b257927d8848cc58cedd33aa593963ab1e792b186bb9420ef5db02c687b9",
 "v-00374bb8cc/js/app.js": "0391e11001d3543cf50c938f72ecf0f0b9e72ac8d02314f814a5e7c6a19bd00f",
 "v-00374bb8cc/js/auth.js": "bb293132c777702b787edf2e10288c8a4d8c6c8dadf55bf3a0f0fe24be634b5c",
 "v-00374bb8cc/js/backup-worker.js": "6a5712c1eb17edce2b7e04c5a5476f04191f12e6cb9e1684c4557b57e7a842bf",
 "v-00374bb8cc/js/backup.js": "cec384b4fefb91fcf3a70efea8b813c04757df8f95a526f49fa42af47f23187e",
 "v-00374bb8cc/js/catalog.js": "9fc4911fb09cce170c7a7bb122585a9d4573333e33dda39d772f9bac6550f004",
 "v-00374bb8cc/js/charts.js": "9fcc3094f590eab5ae4bd2884dffbe9002ab2bb9876968b40c7ba2c271450c8e",
 "v-00374bb8cc/js/checksum.js": "a87455dad48933452c3e172f1d3c1bacb4cd6a431ecf7f2887bffb7b76d1076a",
 "v-00374bb8cc/js/config.js": "f6cba7e5d3d37c83254bcd1764d84d1192ba01e529a3c185d4b879104fd310b8",
 "v-00374bb8cc/js/cover-editor.js": "1cc9f8f4aa7f2ce636c1f89b2e094d21a8600c4adf412e087b597fb25354538d",
 "v-00374bb8cc/js/covers.js": "ed36ba6e9a8c970f3f16c1f4c970d3012b88878df938bad5d916148e7aed5189",
 "v-00374bb8cc/js/data/countries.js": "9d08d325ca3744bdfd8e08f3c22ad7fcac6ab66ec4fd85eb6b617743bf0518d5",
 "v-00374bb8cc/js/data/genres.js": "8ead9162a1cf7a78bb6f06d052580b020d41b461a056a049f14163be05ad4b3e",
 "v-00374bb8cc/js/data/globe-map.js": "611b62c1c5e1beecbb12a17dbb4dafe12bd43e274520e473c7d729b1d8ce8c3a",
 "v-00374bb8cc/js/data/library-seal.js": "a562023a9a5942cc9e7ab5bafd51f24808e07cdb8037dd538a60fe508a17a691",
 "v-00374bb8cc/js/database.js": "2db264db98b29209f186b4e3f92bda65e1ec845b715a2b5f92a640c140b71c15",
 "v-00374bb8cc/js/diag.js": "5deb6ea5c4a7c5a0cf849d9ebd4d13338a255301293ab43500c4bbc40b32fbe1",
 "v-00374bb8cc/js/durations.js": "55d0970bf06d1776b759bb7e62ea676511892a550de68490416ed58d3498a2f2",
 "v-00374bb8cc/js/genres.js": "2ae622f7b3750ae612fcf68c45ed4c21d4a8bdd8495e1d6df6e56c2f3d312102",
 "v-00374bb8cc/js/gestures.js": "1a164f2f1bc716f7439143e25697dede9a632719233980690deaaa4a4aa3dc6e",
 "v-00374bb8cc/js/globe-data.js": "0e89466f57af4009adfe45334e3524d15a3e7a93697be9954d68005590f72c2a",
 "v-00374bb8cc/js/globe.js": "6185060a2aeeb7f0420b5fd0ae3b2b368af4d6ee9420a0f12e989ce51b54e9b0",
 "v-00374bb8cc/js/import.js": "3b1883998a070f00f1208aa88887eb06693a240f174c7383045e520f64f0c7e4",
 "v-00374bb8cc/js/layout.js": "a5f773f38350ecf7b9631d5da87333e858c11a90aace277a508c778e0e87e7ba",
 "v-00374bb8cc/js/library.js": "cea8bfa7d8ada7ae143cec501935d1974148d2348d8758211ec90218a180c759",
 "v-00374bb8cc/js/lists.js": "2ed5232717660d6a842f79d10aaf93a7ad889b85ed686791d0875511053ac777",
 "v-00374bb8cc/js/menu.js": "36e12fff2a4bb87d1cc328fd1bdabe9e79f70b27d2b4f0331ec1ad4da9273c16",
 "v-00374bb8cc/js/navigation.js": "3629b2e384d900627d745184bed73da1fc320310172a7a27f6029ee0b075176b",
 "v-00374bb8cc/js/places.js": "d95099c3577e32ada1581ee8cd926c2e6b5315cc51195e1ade2cd36f385a9559",
 "v-00374bb8cc/js/plays.js": "eb7cb37822602b75cfc2b7d1be3786ecf3576a546a8d1a7129cc76017e4a0404",
 "v-00374bb8cc/js/screens.js": "86f13274941c347a3aad84e3a95eccb6656df6c16063d227d1e1492c5fe91b04",
 "v-00374bb8cc/js/search.js": "7a17713abef299421ceb8e7bffef2f503b19cb3d8c23818e2cf9a309fa4ef132",
 "v-00374bb8cc/js/state.js": "7e2a3af5142f9ce2745b63f5a56aa70ac504d81e681fe7de1012385677144ec8",
 "v-00374bb8cc/js/stats.js": "8b11c87be922662f548b8ef3da7af9b1ee8cbbfc5858742e8644a8dbdbda3b9f",
 "v-00374bb8cc/js/sync.js": "6d3fbc17b5759275a8adc500c0bb3fe44559aeb0eef05daf4da08b0d10e51dda",
 "v-00374bb8cc/js/ui.js": "9254279f0ae275cf45baa5a86fbaf7108afc249539e28da373d0a57cd25446c7",
 "v-00374bb8cc/js/utils.js": "8de0ac99d9a056408cad352bcc3de523a35999db6e3b791d48fbacbb1e546818",
 "v-00374bb8cc/js/virtual.js": "f3194371733094d0a9cb0b330549fa59f6614f7e8be0beff6468e47ae2458e1c",
 "v-00374bb8cc/style.css": "7fdad44a2a5b137f1b42dd2858aa5ba2201644babcac2e87646dac65d4aeda4e",
 "index.html": "5810a1ef3d008cde94869e89868a038f28f256a07971645333e750621b07976d"
},CACHE='htcs-'+VERSAO,EXTRAS=['manifest.webmanifest','icon-180.png?v=3','icon-192.png?v=3'];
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
