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
 key=await crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:750000,salt:bytes("Ymy6k4nZ+VO9n4UZvA7qYg==")},base,{name:"AES-GCM",length:256},false,["decrypt"]);
 await openBlock(key,bytes("93giivsXsMVCk0/1ZGx0E7U6BP4hcXo7LKjAsUAXrGSbOQ=="),"access");
 }catch(e){msg.textContent="Das Passwort stimmt nicht. Versuch es noch einmal.";gate.querySelector('button').disabled=false;field.select();return;}
 if(!window.DecompressionStream){msg.textContent="Bitte aktualisiere deinen Browser, um das Spiel zu öffnen.";return}
 trip.hidden=false;field.value="";field.blur();gate.remove();document.body.classList.add("play");resizeGame();
const files={"index.pck": [["teil-41b9a9c49d05e9983011.bin", 12582912, 11635314, true], ["teil-09594d9a551d5a68c170.bin", 12582912, 8469768, true], ["teil-a36a81ea5fc74255c6a5.bin", 12582912, 10607070, true], ["teil-98d93646e3e715a84944.bin", 12582912, 7663894, true], ["teil-d312e10b73eba000cd12.bin", 12582912, 12582940, false], ["teil-59b39722fd65be765089.bin", 12582912, 12582940, false], ["teil-658d0a1cfcc5be747581.bin", 12582912, 8915960, true], ["teil-4be16cee38617b0bbbc4.bin", 12582912, 10240720, true], ["teil-3c94dd9c96410fb8c2c4.bin", 12582912, 11901007, true], ["teil-9bf0500e1a1afe53ac40.bin", 12582912, 12582940, false], ["teil-ec90c95a57344d089d24.bin", 12582912, 12582940, false], ["teil-b2be9cc1953bcc788ebe.bin", 12582912, 12582940, false], ["teil-bb61fb415b8aa064e739.bin", 12582912, 12582940, false], ["teil-cf7254963b5aeb90dea0.bin", 12582912, 12582940, false], ["teil-2ce43cf1de1d5b66edfa.bin", 12582912, 12582940, false], ["teil-dd06e876f32275ae038d.bin", 12582912, 12582940, false], ["teil-944f46d4e7f21798b61e.bin", 12582912, 12582940, false], ["teil-0e19a4932e3ea2aa3acb.bin", 12582912, 12582940, false], ["teil-b0e692cdade563dc6b6a.bin", 12582912, 12582940, false], ["teil-60feaba89af8c5bdf2a6.bin", 12582912, 12582940, false], ["teil-74aa85e573e8c952b532.bin", 12582912, 12582940, false], ["teil-1a906882e8a320c3fe68.bin", 12582912, 12582940, false], ["teil-7115ddf79da7b8f24729.bin", 9252256, 8364936, true]], "index.wasm": [["teil-a197dcfb5feb6f282aaa.bin", 12582912, 3557980, true], ["teil-2e5f15df3f668861a2e2.bin", 12582912, 2597041, true], ["teil-7c8ea4a9dbb87958aa45.bin", 12582912, 3195255, true], ["teil-5de20cad8c2114b7ef02.bin", 1766018, 730744, true]]};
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