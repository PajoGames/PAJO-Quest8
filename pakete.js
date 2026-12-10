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
 key=await crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:750000,salt:bytes("YhnbDvXRDMo/d7z0wZXsbQ==")},base,{name:"AES-GCM",length:256},false,["decrypt"]);
 await openBlock(key,bytes("I96EIRxIa12N47s+BXemxJ+V6/9TDAR27V1Quy9NiLo6Gw=="),"access");
 }catch(e){msg.textContent="Das Passwort stimmt nicht. Versuch es noch einmal.";gate.querySelector('button').disabled=false;field.select();return;}
 field.value="";field.blur();document.body.append(full);full.className="imSpiel";gate.remove();document.body.classList.add("play");resizeGame();
const files={"index.pck": [["teil-bfedb25da7c2eb60747c.bin", 20971520], ["teil-3a604b6c903a31850f0a.bin", 20971520], ["teil-473dd00b7887e71ed0a6.bin", 20971520], ["teil-9ffbcc82577febc304f1.bin", 20971520], ["teil-963be5c131f619c4710f.bin", 20971520], ["teil-965cdd0af7559d7f8c4e.bin", 20971520], ["teil-a0c7e7cd06ea93f3545e.bin", 20971520], ["teil-06a2446f90253ab0c02e.bin", 20971520], ["teil-504fb87b5c9279e1e935.bin", 20971520], ["teil-9f221f0f764338360c10.bin", 20971520], ["teil-4363449036993c472d51.bin", 20971520], ["teil-546b5903f289e7dad380.bin", 20971520], ["teil-c0e0afa5927d7147df68.bin", 20971520], ["teil-c272f465ab6f0d8fe55f.bin", 12991912]], "index.wasm": [["teil-4cdde5af440b0c1456a2.bin", 20971520], ["teil-dae4113d16496f1612c2.bin", 18543234]]};
const load=window.fetch.bind(window);
window.fetch=async (source, options)=>{
 const url=new URL(source instanceof Request?source.url:source,location.href);
 const name=url.pathname.split('/').pop();
 if(url.origin!==location.origin || !Object.hasOwn(files,name))return load(source,options);
 const parts=files[name];
 let next=0;
 const stream=new ReadableStream({
  async pull(controller){
   if(next===parts.length){controller.close();return;}
   const [file,size]=parts[next++];
   const response=await load(new URL(file,url),options);
   if(!response.ok)throw Error('Laden fehlgeschlagen – '+file);
   const block=await openBlock(key,new Uint8Array(await response.arrayBuffer()),name+":"+(next-1));
   if(block.byteLength!==size)throw Error('Unvollständige Datei – '+file);
   controller.enqueue(block);
  }
 });
 return new Response(stream,{headers:{'Content-Type':name.endsWith('wasm')?'application/wasm':'application/octet-stream','Content-Length':String(parts.reduce((a,b)=>a+b[1],0))}});
};
startQuest();
};})();