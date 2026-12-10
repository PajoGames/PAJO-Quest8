(() => {
const msg=document.querySelector('#meldung'),field=document.querySelector('#code');
const bytes=s=>Uint8Array.from(atob(s),v=>v.charCodeAt(0)), utf=s=>new TextEncoder().encode(s);
const openBlock=async (key,b,label)=>new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.subarray(0,12),additionalData:utf(label)},key,b.subarray(12)));
gate.onsubmit=async event=>{
 event.preventDefault();
 if(!window.crypto?.subtle){msg.textContent="Öffne das Spiel über den HTTPS-Link von GitHub Pages.";return;}
 if(gate.querySelector('button').disabled)return;
 gate.querySelector('button').disabled=true;msg.textContent="Zugang wird geprüft …";
 let key;
 try{
 const base=await crypto.subtle.importKey("raw",utf(field.value.trim()),"PBKDF2",false,["deriveKey"]);
 key=await crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:750000,salt:bytes("CuWRFT7jMOh6H7sVNlu9Rg==")},base,{name:"AES-GCM",length:256},false,["decrypt"]);
 await openBlock(key,bytes("jpmZxsCGsWtzrx7WEp/xKbqLoshCGB0K4XCfo1hWC+jgzQ=="),"access");
 }catch(e){msg.textContent="Das Passwort stimmt nicht. Versuch es noch einmal.";gate.querySelector('button').disabled=false;field.select();return;}
 if(!window.DecompressionStream){msg.textContent="Bitte aktualisiere deinen Browser, um das Spiel zu öffnen.";return}
 trip.hidden=false;field.value="";field.blur();document.body.append(full);full.className="imSpiel";gate.remove();document.body.classList.add("play");resizeGame();
const files={"index.pck": [["teil-b9b691f20e3f53c20437.bin", 12582912, 11635487, true], ["teil-b139c00852e93b59dac5.bin", 12582912, 8469600, true], ["teil-1a1c0af7cabf3334e233.bin", 12582912, 10607307, true], ["teil-2fc6930870ae82b790a9.bin", 12582912, 7663973, true], ["teil-22159185ac8c19ce16f7.bin", 12582912, 12582940, false], ["teil-1eea4dcc67510629ba72.bin", 12582912, 12582940, false], ["teil-47253875261b321db8d1.bin", 12582912, 8916022, true], ["teil-b5b2cd2e0d56e22ae8cd.bin", 12582912, 10240816, true], ["teil-9945d4b89b483c90bbec.bin", 12582912, 11902490, true], ["teil-47b7f35d6e04594b8d00.bin", 12582912, 12582940, false], ["teil-68808c1c09381be34ac0.bin", 12582912, 12582940, false], ["teil-3fa6905607b5a3f56131.bin", 12582912, 12582940, false], ["teil-fa7c7b3892489d4ad9b8.bin", 12582912, 12582940, false], ["teil-7e50d3f22c32d5601913.bin", 12582912, 12582940, false], ["teil-81ecce9b790217ce492e.bin", 12582912, 12582940, false], ["teil-ffb887f9ca85a3b79bdf.bin", 12582912, 12582940, false], ["teil-2cab96e9f24cf1741493.bin", 12582912, 12582940, false], ["teil-5e8ec67ffeeab6098129.bin", 12582912, 12582940, false], ["teil-ba54686a23cef1313714.bin", 12582912, 12582940, false], ["teil-59300c6ce57d8b88583f.bin", 12582912, 12582940, false], ["teil-7ef50fa1e0ebd1e5d2d3.bin", 12582912, 12582940, false], ["teil-f80648b34887d1b3b1b5.bin", 12582912, 12582940, false], ["teil-ce3ad59535f81d737ee3.bin", 9238960, 8358092, true]], "index.wasm": [["teil-0f63fcc99233f3e36f74.bin", 12582912, 3557980, true], ["teil-08f58f57e40ce523509e.bin", 12582912, 2597041, true], ["teil-8e7211990e1f98faa681.bin", 12582912, 3195255, true], ["teil-310d51d11364b42d04f3.bin", 1766018, 730744, true]]};
const load=window.fetch.bind(window);
const fileset=Object.values(files).flat(), total=fileset.reduce((v,p)=>v+p[2],0);
let done=0;
const cache=window.caches?await caches.open("pajo-q8-encrypted").catch(()=>null):null;
if(cache)cache.keys().then(keys=>keys.forEach(k=>{if(!fileset.some(([f])=>k.url===new URL(f,location.href).href))cache.delete(k)})).catch(()=>{});
async function readPart(name,i){
 const [file,size,packed,gz]=files[name][i],address=new URL(file,location.href);
 for(let n=0;n<2;n++){
  try{
   const saved=!n&&cache&&await cache.match(address).catch(()=>null);
   const res=saved||await load(address,{cache:n?"reload":"default"});
   if(!res.ok)throw Error(file);
   const cipher=new Uint8Array(await res.arrayBuffer());
   const plain=await openBlock(key,cipher,name+":"+i);
   if(!saved&&cache)cache.put(address,new Response(cipher)).catch(()=>{});
   let data=plain;
   if(gz)data=new Uint8Array(await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
   if(data.length!==size)throw Error(file);
   done+=packed;
   const ratio=Math.min(1,done/total);
   meter.value=ratio;progressLabel.textContent=ratio<1?"Spieldaten · "+Math.round(done/1e6)+" von "+Math.ceil(total/1e6)+" MB":"Die Akademie wird vorbereitet …";
   return data
  }catch(e){if(n)throw e}
 }
}
window.fetch=async(source,options)=>{
 const url=new URL(source instanceof Request?source.url:source,location.href);
 const name=url.pathname.split('/').pop();
 if(url.origin!==location.origin||!Object.hasOwn(files,name))return load(source,options);
 let i=0;const parts=files[name],pending=[];
 function fill(){while(i<parts.length&&pending.length<2)pending.push(readPart(name,i++).catch(e=>({error:e})))}
 const stream=new ReadableStream({async pull(c){
  fill();if(!pending.length){c.close();return}
  const item=await pending.shift();
  if(item.error){progressLabel.textContent="Laden unterbrochen. Bitte neu laden.";retry.hidden=false;throw item.error}
  c.enqueue(item);fill()
 }});
 return new Response(stream,{headers:{"Content-Type":name.endsWith("wasm")?"application/wasm":"application/octet-stream","Content-Length":String(parts.reduce((a,b)=>a+b[1],0))}});
};
startQuest();
};})();