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
 key=await crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:750000,salt:bytes("hl21Timsj2zvdPrC+pNaCg==")},base,{name:"AES-GCM",length:256},false,["decrypt"]);
 await openBlock(key,bytes("DHwo1hANQmezMKkyw9kFsxY/5HmK8Vr5kdIq5+jjjRoECQ=="),"access");
 }catch(e){msg.textContent="Das Passwort stimmt nicht. Versuch es noch einmal.";gate.querySelector('button').disabled=false;field.select();return;}
 if(!window.DecompressionStream){msg.textContent="Bitte aktualisiere deinen Browser, um das Spiel zu öffnen.";return}
 trip.hidden=false;field.value="";field.blur();gate.remove();document.body.classList.add("play");resizeGame();
const files={"index.pck": [["teil-558f84fc69a01859c4f7.bin", 12582912, 11635313, true], ["teil-cbc8a0cae7f5c0327243.bin", 12582912, 8469768, true], ["teil-0e2b87fef536ba1c1f88.bin", 12582912, 10607075, true], ["teil-9898349dd7479560259f.bin", 12582912, 7663894, true], ["teil-70683956a84ee96388d4.bin", 12582912, 12582940, false], ["teil-e9d2cdcea3db7e338eb8.bin", 12582912, 12582940, false], ["teil-0435edae73706054e441.bin", 12582912, 8915960, true], ["teil-30484b6ab319d28fa7e2.bin", 12582912, 10240720, true], ["teil-ffad228735a70d895644.bin", 12582912, 11900984, true], ["teil-eeaaabf3eb8844f59c91.bin", 12582912, 12582940, false], ["teil-26d16eff6e6f890debb2.bin", 12582912, 12582940, false], ["teil-c6fae7cab2335d646b17.bin", 12582912, 12582940, false], ["teil-6b09ea559ec72646a3f5.bin", 12582912, 12582940, false], ["teil-35b301e6bc8a2216609c.bin", 12582912, 12582940, false], ["teil-664d97a10f020a46b4b3.bin", 12582912, 12582940, false], ["teil-fa7fe2785cc64deabd8e.bin", 12582912, 12582940, false], ["teil-7520ffeb80cfebc62c93.bin", 12582912, 12582940, false], ["teil-ad7b093893046d51a0c0.bin", 12582912, 12582940, false], ["teil-8d2d2d80240d542a4157.bin", 12582912, 12582940, false], ["teil-1b6ffad739b50fa51de7.bin", 12582912, 12582940, false], ["teil-5d78c796172b5cc41270.bin", 12582912, 12582940, false], ["teil-1b08bbaddfb04141cbd5.bin", 12582912, 12582940, false], ["teil-77bfb6c37d228f30e2d2.bin", 9259648, 8366806, true]], "index.wasm": [["teil-517d1e6e9b0ac543fcef.bin", 12582912, 3557980, true], ["teil-201ddb972d98a4bcd58b.bin", 12582912, 2597041, true], ["teil-0103baf6fc59cf2c7f3c.bin", 12582912, 3195255, true], ["teil-8a5ae98c8ffb52f90438.bin", 1766018, 730744, true]]};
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