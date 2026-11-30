const $=id=>document.getElementById(id);
let scenes=[], mode="auto", busy=false;
const demo=[
 ["शुरुआत","आज हम इस विषय की कहानी को शुरुआत से समझेंगे।",8,"history documentary opening"],
 ["पृष्ठभूमि","इस घटना को समझने के लिए हमें उस समय की परिस्थितियों को जानना होगा।",8,"historical background archive"],
 ["मुख्य घटनाएँ","अब उन घटनाओं पर नजर डालते हैं जिन्होंने कहानी की दिशा बदल दी।",8,"main historical event documentary"],
 ["प्रभाव","इसका असर लोगों और समाज पर लंबे समय तक पड़ा।",8,"historical impact people society"],
 ["निष्कर्ष","तथ्यों को समझना और अलग-अलग स्रोतों की जाँच करना जरूरी है।",8,"documentary conclusion landscape"]
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>{n=Math.max(0,Math.round(n));return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")};
function splitScript(t){
 return t.replace(/\r/g,"").split(/\n\s*\n+|\n+|(?<=[।!?])\s+/u).map(x=>x.trim()).filter(Boolean);
}
function render(){
 const list=$("sceneList");list.innerHTML="";
 scenes.forEach((s,i)=>{
  const d=document.createElement("div");d.className="scene";
  d.innerHTML=`<div class="sceneTop"><b>${i+1}. ${esc(s.title)}</b><div class="sceneBtns"><button data-up="${i}">↑</button><button data-down="${i}">↓</button><button data-del="${i}">✕</button></div></div>
  <label>Scene का नाम</label><input data-f="title" data-i="${i}" value="${esc(s.title)}">
  <label>Narration</label><textarea rows="3" data-f="narration" data-i="${i}">${esc(s.narration)}</textarea>
  <label>अवधि (सेकंड)</label><input type="number" min="3" max="3600" data-f="duration" data-i="${i}" value="${s.duration}">
  <label>तस्वीर खोजने के शब्द</label><input data-f="query" data-i="${i}" value="${esc(s.query||s.narration.slice(0,80))}">
  <div class="imageArea" id="images-${i}">${s.image?`<img src="${s.image}" alt="Scene image">`:'<p class="hint">अभी तस्वीर नहीं चुनी गई।</p>'}</div>
  <button class="secondary" data-search="${i}">इस Scene की तस्वीर खोजें</button>`;
  list.appendChild(d);
 });
 $("totalTime").textContent="कुल अवधि: "+fmt(scenes.reduce((a,s)=>a+(+s.duration||0),0));
 $("timeline").innerHTML=scenes.map((s,i)=>`<div class="clip">${i+1}. ${esc(s.title)}<small>${fmt(s.duration)}</small></div>`).join("");
}
function reset(){scenes=demo.map((a,i)=>({id:i+1,title:a[0],narration:a[1],duration:a[2],query:a[3],image:""}));render()}
$("resetScenes").onclick=reset;reset();
$("sampleScript").onclick=()=>{$("script").value="आज हम सिंधु घाटी सभ्यता की कहानी जानेंगे।\n\nइस सभ्यता का विकास प्राचीन दक्षिण एशिया में हुआ।\n\nहड़प्पा और मोहनजोदड़ो जैसे नगर इसकी पहचान बने।\n\nयहाँ की नगर योजना, जल निकासी और व्यापार व्यवस्था उल्लेखनीय थी।\n\nआज भी पुरातात्विक खोजें हमें इस सभ्यता के बारे में नई जानकारी देती हैं।"};
$("makeScenes").onclick=()=>{
 const t=$("script").value.trim();if(!t)return alert("पहले स्क्रिप्ट लिखें या Demo स्क्रिप्ट भरें।");
 const parts=splitScript(t);scenes=parts.map((x,i)=>({id:Date.now()+i,title:"Scene "+(i+1),narration:x,duration:Math.max(6,Math.min(45,Math.round(x.length/8))),query:x.slice(0,100),image:""}));
 render();$("editor").scrollIntoView({behavior:"smooth"});
};
$("autoMode").onclick=()=>{mode="auto";$("autoMode").classList.add("selected");$("manualMode").classList.remove("selected")};
$("manualMode").onclick=()=>{mode="manual";$("manualMode").classList.add("selected");$("autoMode").classList.remove("selected")};
$("addScene").onclick=()=>{scenes.push({id:Date.now(),title:"नया Scene",narration:"यहाँ narration लिखें।",duration:10,query:"documentary",image:""});render()};
$("sceneList").addEventListener("input",e=>{let i=Number(e.target.dataset.i),f=e.target.dataset.f;if(f&&scenes[i]){scenes[i][f]=f==="duration"?Math.max(3,Number(e.target.value)||3):e.target.value;if(f==="title"||f==="duration"){const c=$("timeline").children[i];if(c)c.innerHTML=`${i+1}. ${esc(scenes[i].title)}<small>${fmt(scenes[i].duration)}</small>`;$("totalTime").textContent="कुल अवधि: "+fmt(scenes.reduce((a,s)=>a+(+s.duration||0),0))}}});
$("sceneList").addEventListener("click",e=>{
 const t=e.target;
 if(t.dataset.up!==undefined){let i=+t.dataset.up;if(i>0)[scenes[i-1],scenes[i]]=[scenes[i],scenes[i-1]];render()}
 if(t.dataset.down!==undefined){let i=+t.dataset.down;if(i<scenes.length-1)[scenes[i+1],scenes[i]]=[scenes[i],scenes[i+1]];render()}
 if(t.dataset.del!==undefined){scenes.splice(+t.dataset.del,1);render()}
 if(t.dataset.search!==undefined)searchScene(+t.dataset.search);
});
async function searchScene(i){
 const s=scenes[i];if(!s)return;
 $("imageStatus").textContent=`Scene ${i+1} की तस्वीर खोजी जा रही है…`;
 try{
  const q=(s.query||s.narration).slice(0,100);
  const url="https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch="+encodeURIComponent(q)+"&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json&origin=*";
  const r=await fetch(url);if(!r.ok)throw new Error("Image search HTTP "+r.status);
  const data=await r.json();const pages=Object.values(data.query?.pages||{}).filter(p=>p.imageinfo?.[0]?.thumburl||p.imageinfo?.[0]?.url);
  if(!pages.length)throw new Error("इस शब्द पर तस्वीर नहीं मिली");
  s.choices=pages.map(p=>p.imageinfo[0].thumburl||p.imageinfo[0].url);s.image=s.choices[0];
  const area=$("images-"+i);area.innerHTML=`<img src="${s.image}" alt="चुनी गई तस्वीर"><div class="imageChoices">${s.choices.map((u,j)=>`<img src="${u}" data-choice="${j}" class="${j===0?'chosen':''}" alt="विकल्प ${j+1}">`).join("")}</div>`;
  area.querySelectorAll("[data-choice]").forEach(el=>el.onclick=()=>{s.image=s.choices[+el.dataset.choice];area.querySelector("img").src=s.image;area.querySelectorAll(".imageChoices img").forEach(x=>x.classList.remove("chosen"));el.classList.add("chosen")});
  $("imageStatus").textContent=`Scene ${i+1}: ${pages.length} तस्वीरें मिलीं।`;
 }catch(err){$("imageStatus").textContent=`Scene ${i+1}: ${err.message}. इंटरनेट/Commons उपलब्धता जाँचें।`}
}
$("findAll").onclick=async()=>{if(!scenes.length)return alert("पहले Scenes बनाएं।");$("findAll").disabled=true;for(let i=0;i<scenes.length;i++){await searchScene(i)}$("findAll").disabled=false;$("imageStatus").textContent="तस्वीर खोज पूरी हुई। हर Scene की तस्वीर जाँच लें।"};
$("speakPreview").onclick=()=>{if(!("speechSynthesis"in window))return alert("इस ब्राउज़र में Text-to-Speech उपलब्ध नहीं है।");const text=scenes.map(s=>s.narration).join(" ");if(!text)return; speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="hi-IN";u.rate=.92;speechSynthesis.speak(u)};
const mimeList=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"];
const mime=window.MediaRecorder?mimeList.find(x=>MediaRecorder.isTypeSupported(x)):"";
$("formatInfo").textContent=mime?"आपके ब्राउज़र का आउटपुट: "+mime.split(";")[0]:"इस ब्राउज़र में MediaRecorder नहीं है। Chrome अपडेट करें।";
function wrap(ctx,txt,max){let lines=[],line="";for(const word of String(txt).split(/\s+/)){const test=line?line+" "+word:word;if(ctx.measureText(test).width>max&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line);return lines}
function draw(ctx,w,h,s,i,progress,total,img,now){
 const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,["#102e4c","#342047","#17414a","#473021"][i%4]);g.addColorStop(1,"#070e1a");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 if(img&&img.complete&&img.naturalWidth){const scale=Math.max(w/img.width,h/img.height),iw=img.width*scale,ih=img.height*scale;const zoom=1+Math.min(.06,now*.000015);ctx.save();ctx.globalAlpha=.58;ctx.drawImage(img,(w-iw*zoom)/2,(h-ih*zoom)/2,iw*zoom,ih*zoom);ctx.restore()}
 const shade=ctx.createLinearGradient(0,h*.25,0,h);shade.addColorStop(0,"rgba(0,0,0,.15)");shade.addColorStop(1,"rgba(0,0,0,.85)");ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
 ctx.fillStyle="#75eee4";ctx.font=`bold ${Math.round(w*.02)}px sans-serif`;ctx.fillText("AI DOCUMENTARY STUDIO",w*.06,h*.11);
 ctx.fillStyle="#fff";ctx.font=`bold ${Math.round(w*.047)}px sans-serif`;wrap(ctx,s.title,w*.86).slice(0,2).forEach((l,j)=>ctx.fillText(l,w*.06,h*.55+j*h*.065));
 ctx.fillStyle="#f0f4fa";ctx.font=`${Math.round(w*.024)}px sans-serif`;wrap(ctx,s.narration,w*.86).slice(0,4).forEach((l,j)=>ctx.fillText(l,w*.06,h*.72+j*h*.04));
 ctx.fillStyle="rgba(255,255,255,.3)";ctx.fillRect(w*.06,h*.92,w*.88,5);ctx.fillStyle="#4ce0d2";ctx.fillRect(w*.06,h*.92,w*.88*Math.min(1,progress/total),5);
}
function loadImage(url){return new Promise(resolve=>{if(!url)return resolve(null);const im=new Image();im.crossOrigin="anonymous";im.onload=()=>resolve(im);im.onerror=()=>resolve(null);im.src=url})}
$("renderBtn").onclick=async()=>{
 if(busy)return;if(!scenes.length)return alert("पहले Scenes बनाएं।");if(!mime)return alert("Chrome के नए वर्जन में खोलें।");
 if(scenes.some(s=>!s.image)) {if(!confirm("कुछ Scenes में तस्वीर नहीं है। बिना तस्वीर वाले Scene टेक्स्ट बैकग्राउंड के साथ बनेंगे। जारी रखें?"))return}
 let [w,h]=$("resolution").value.split("x").map(Number),fps=+$("fps").value,canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext("2d"),stream=canvas.captureStream(fps);let ac=null,els=[],urls=[],rec=null,renderStream=stream;
 try{
  const voice=$("voiceFile").files[0],music=$("musicFile").files[0];
  if(voice||($("musicOn").checked&&music)){ac=new(window.AudioContext||window.webkitAudioContext)();const dest=ac.createMediaStreamDestination();async function add(file,gainVal){if(!file)return;const u=URL.createObjectURL(file);urls.push(u);const el=new Audio(u);el.loop=!!music&&file===music;const src=ac.createMediaElementSource(el),gain=ac.createGain();gain.gain.value=gainVal;src.connect(gain).connect(dest);els.push(el)}await add(voice,1);if($("musicOn").checked)await add(music,.15);dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));await ac.resume()}
  rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:w===1280?3000000:1500000});const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  const test=$("testMode").value==="test",durations=scenes.map(s=>test?5:Math.max(3,+s.duration||3)),total=durations.reduce((a,b)=>a+b,0);let done=0;
  busy=true;$("renderBtn").disabled=true;$("downloadLink").classList.add("hidden");$("progressBar").style.width="0%";$("status").textContent="Render शुरू… पेज खुला रखें।";rec.start(1000);els.forEach(e=>e.play().catch(()=>{}));
  for(let i=0;i<scenes.length;i++){
   const s=scenes[i],seconds=durations[i],ms=seconds*1000,start=performance.now(),img=await loadImage(s.image);
   while(performance.now()-start<ms){const elapsed=(performance.now()-start)/1000;draw(ctx,w,h,s,i,done+elapsed,total,img,elapsed*1000);const pct=Math.min(99,Math.round((done+elapsed)/total*100));$("progressBar").style.width=pct+"%";$("status").textContent=`Render ${pct}% • Scene ${i+1}/${scenes.length}`;await new Promise(r=>setTimeout(r,Math.max(12,1000/fps)))}
   done+=seconds;
  }
  const stopped=new Promise((resolve,reject)=>{rec.addEventListener("stop",resolve,{once:true});rec.addEventListener("error",e=>reject(e.error||new Error("MediaRecorder error")),{once:true})});rec.stop();await stopped;els.forEach(e=>e.pause());renderStream.getTracks().forEach(t=>t.stop());if(ac)await ac.close();urls.forEach(URL.revokeObjectURL);
  const ext=mime.includes("mp4")?"mp4":"webm",blob=new Blob(chunks,{type:mime.split(";")[0]}),url=URL.createObjectURL(blob);
  $("downloadLink").href=url;$("downloadLink").download=($("projectTitle").value||"documentary").replace(/[^\w\u0900-\u097F-]+/g,"-")+"."+ext;$("downloadLink").textContent="⬇ वीडियो डाउनलोड करें ("+ext.toUpperCase()+")";$("downloadLink").classList.remove("hidden");$("progressBar").style.width="100%";$("status").textContent="वीडियो तैयार है।";busy=false;$("renderBtn").disabled=false;
 }catch(err){console.error(err);try{if(rec&&rec.state!=="inactive")rec.stop()}catch(_){}els.forEach(e=>{try{e.pause()}catch(_){}});try{renderStream.getTracks().forEach(t=>t.stop())}catch(_){}try{if(ac)await ac.close()}catch(_){}urls.forEach(u=>URL.revokeObjectURL(u));busy=false;$("renderBtn").disabled=false;$("status").textContent="Render में समस्या: "+err.message;alert("Render असफल हुआ। 480p टेस्ट मोड से दोबारा कोशिश करें।")}
};
