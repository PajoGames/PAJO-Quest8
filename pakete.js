(() => {
const form=document.querySelector('#gate'),msg=document.querySelector('#meldung'),field=document.querySelector('#code');
const bytes=s=>Uint8Array.from(atob(s),v=>v.charCodeAt(0)), utf=s=>new TextEncoder().encode(s);
const openBlock=async (key,b,label)=>new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.subarray(0,12),additionalData:utf(label)},key,b.subarray(12)));
form.onsubmit=async event=>{
 event.preventDefault();
 if(!window.crypto?.subtle){msg.textContent="Öffne das Spiel über den HTTPS-Link von GitHub Pages.";return;}
 if(form.querySelector('button').disabled)return;
 form.querySelector('button').disabled=true;msg.textContent="Zugang wird geprüft …";
 let key;
 try{
 const base=await crypto.subtle.importKey("raw",utf(field.value.trim()),"PBKDF2",false,["deriveKey"]);
 key=await crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:750000,salt:bytes("ropmgkP6YSc6L7QXcQy/mQ==")},base,{name:"AES-GCM",length:256},false,["decrypt"]);
 await openBlock(key,bytes("n7EewU+ImeWDJQyefjUfwYk+oGADeArrdyQhy3GP34Raiw=="),"access");
 }catch(e){msg.textContent="Das Passwort stimmt nicht. Versuch es noch einmal.";form.querySelector('button').disabled=false;field.select();return;}
 field.value="";form.remove();
const files={"index.pck": [["teil-c4b91027a8b9949d2da0.bin", 20971520], ["teil-943ab3a98bfb4be343a5.bin", 20971520], ["teil-672e405f200d2b46de83.bin", 20971520], ["teil-2538cf003a9ecbbe98f2.bin", 20971520], ["teil-ae6b12e7417e65633e63.bin", 20971520], ["teil-bd280b3312a16de58c3f.bin", 20971520], ["teil-927ed7856c1d58aa7423.bin", 20971520], ["teil-d9e92674af04d962c290.bin", 20971520], ["teil-924ab37e1bd904a30617.bin", 20971520], ["teil-daab89f090fa526a87dd.bin", 20971520], ["teil-4e2412f6903beb7be3ed.bin", 20971520], ["teil-c5c99ab963f84e4d8114.bin", 20971520], ["teil-181a674f684b8da30fa7.bin", 20971520], ["teil-c310267b751b7306d30b.bin", 12960684]], "index.wasm": [["teil-379a76983c00694bde15.bin", 20971520], ["teil-7cbe356f795973adc6c8.bin", 18543234]]};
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