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
 key=await crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:750000,salt:bytes("HksnpgKj8vwmFIf89EywEw==")},base,{name:"AES-GCM",length:256},false,["decrypt"]);
 await openBlock(key,bytes("yOnHkcgriDYBE+TQEzy8gnN1ZVvooSLmTejNF+IN4s3WMg=="),"access");
 }catch(e){msg.textContent="Das Passwort stimmt nicht. Versuch es noch einmal.";gate.querySelector('button').disabled=false;field.select();return;}
 if(!window.DecompressionStream){msg.textContent="Bitte aktualisiere deinen Browser, um das Spiel zu öffnen.";return}
 trip.hidden=false;field.value="";field.blur();document.body.append(full);full.className="imSpiel";gate.remove();document.body.classList.add("play");resizeGame();
const files={"index.pck": [["teil-e87d3abdefd6ba95cdca.bin", 12582912, 11635314, true], ["teil-96a4e33c87a9c1ad095d.bin", 12582912, 8469768, true], ["teil-142ac941344cbaa94174.bin", 12582912, 10607070, true], ["teil-d2addf47b965ccc3caaa.bin", 12582912, 7663894, true], ["teil-63185a1cd1041040e05a.bin", 12582912, 12582940, false], ["teil-50bbf417b53d1d1ba38a.bin", 12582912, 12582940, false], ["teil-283a904cea345d55decf.bin", 12582912, 8915960, true], ["teil-f6f084d63d898570d906.bin", 12582912, 10240720, true], ["teil-c73fa339998feb5f7c25.bin", 12582912, 11902648, true], ["teil-97287cde30e94b106d90.bin", 12582912, 12582940, false], ["teil-14824edc315e414a0371.bin", 12582912, 12582940, false], ["teil-8e8028b14e3b22041d9b.bin", 12582912, 12582940, false], ["teil-595155a4262204e89fd4.bin", 12582912, 12582940, false], ["teil-5198421401acb0ed66c5.bin", 12582912, 12582940, false], ["teil-7f9309459046af3696e5.bin", 12582912, 12582940, false], ["teil-715fc52d03a4677d9346.bin", 12582912, 12582940, false], ["teil-7e43a55c9208f44c29d0.bin", 12582912, 12582940, false], ["teil-c2cbe1835ec8c9da103c.bin", 12582912, 12582940, false], ["teil-e1d3071845b2cde66c0e.bin", 12582912, 12582940, false], ["teil-0fb66e73f8436eb17af0.bin", 12582912, 12582940, false], ["teil-9c5d4dd6df70618979b2.bin", 12582912, 12582940, false], ["teil-a45aa91b9dddf131f5bb.bin", 12582912, 12582940, false], ["teil-fea0d2e08574b10b69e6.bin", 9244928, 8360376, true]], "index.wasm": [["teil-71dec62909cd9ac92a0f.bin", 12582912, 3557980, true], ["teil-91a8ab94294cdb91dc41.bin", 12582912, 2597041, true], ["teil-86dfecde6acc44260d30.bin", 12582912, 3195255, true], ["teil-553dd39d19c599538b04.bin", 1766018, 730744, true]]};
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