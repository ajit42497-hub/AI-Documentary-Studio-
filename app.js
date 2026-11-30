const $ = (id) => document.getElementById(id);
let scenes = [];
let mode = "automatic";
let voiceUrl = null, musicUrl = null;

const demoScenes = [
  ["ओपनिंग हुक", 30, "Cinematic aerial establishing shot, dramatic atmosphere, 16:9"],
  ["ऐतिहासिक पृष्ठभूमि", 240, "Historical reconstruction, detailed environment, cinematic camera, 16:9"],
  ["मुख्य सबूत", 300, "Close-up of maps, artifacts and archival documents, documentary lighting, 16:9"],
  ["गहरी पड़ताल", 360, "3D explanatory visualization of the central mystery, smooth camera, 16:9"],
  ["आज का प्रभाव", 240, "Present-day location, realistic documentary visuals, 16:9"],
  ["निष्कर्ष", 180, "Wide cinematic closing shot, atmospheric lighting, 16:9"]
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[c]);
}
function formatTime(seconds) {
  seconds = Math.max(0, Math.floor(Number(seconds) || 0));
  return String(Math.floor(seconds / 60)).padStart(2,"0") + ":" + String(seconds % 60).padStart(2,"0");
}
function totalSeconds() {
  return scenes.reduce((sum, scene) => sum + (Number(scene.duration) || 0), 0);
}
function updateTimeline() {
  const total = totalSeconds();
  $("totalTime").textContent = formatTime(total);
  $("timeline").innerHTML = scenes.map((s,i) =>
    `<div class="clip" style="flex:${Math.max(1, Number(s.duration)||1)}">${i+1}. ${escapeHtml(s.title)}<br>${formatTime(s.duration)}</div>`
  ).join("");
}
function renderScenes() {
  $("sceneList").innerHTML = scenes.map((s,i) => `
    <article class="scene">
      <div class="sceneTop"><b>SCENE ${i+1}</b><div class="sceneActions">
        <button type="button" data-up="${i}" aria-label="ऊपर">↑</button>
        <button type="button" data-down="${i}" aria-label="नीचे">↓</button>
        <button type="button" data-delete="${i}" aria-label="हटाएँ">✕</button>
      </div></div>
      <label>सीन का नाम</label><input data-title="${i}" value="${escapeHtml(s.title)}">
      <label>अवधि (सेकंड)</label><input type="number" min="5" max="1800" data-duration="${i}" value="${Number(s.duration)||60}">
      <label>विजुअल / 3D प्रॉम्प्ट</label><textarea rows="2" data-prompt="${i}">${escapeHtml(s.prompt || "")}</textarea>
    </article>`).join("");

  $("sceneList").querySelectorAll("[data-title]").forEach(el => el.addEventListener("input", () => {
    scenes[+el.dataset.title].title = el.value; updateTimeline();
  }));
  $("sceneList").querySelectorAll("[data-duration]").forEach(el => el.addEventListener("change", () => {
    scenes[+el.dataset.duration].duration = Math.max(5, Math.min(1800, Number(el.value)||5)); renderScenes();
  }));
  $("sceneList").querySelectorAll("[data-prompt]").forEach(el => el.addEventListener("input", () => {
    scenes[+el.dataset.prompt].prompt = el.value;
  }));
  $("sceneList").querySelectorAll("[data-delete]").forEach(el => el.addEventListener("click", () => {
    scenes.splice(+el.dataset.delete,1); renderScenes();
  }));
  $("sceneList").querySelectorAll("[data-up]").forEach(el => el.addEventListener("click", () => moveScene(+el.dataset.up,-1)));
  $("sceneList").querySelectorAll("[data-down]").forEach(el => el.addEventListener("click", () => moveScene(+el.dataset.down,1)));
  updateTimeline();
}
function moveScene(index, delta) {
  const target = index + delta;
  if (target < 0 || target >= scenes.length) return;
  [scenes[index], scenes[target]] = [scenes[target], scenes[index]];
  renderScenes();
}
function loadDemoScenes() {
  scenes = demoScenes.map(([title,duration,prompt]) => ({title,duration,prompt}));
  renderScenes();
}
function showSection(id) {
  const section = $(id);
  if (section) section.scrollIntoView({behavior:"smooth", block:"start"});
}
document.querySelectorAll(".tabs a").forEach(link => {
  link.addEventListener("click", event => {
    const id = link.getAttribute("href").slice(1);
    if ($(id)) {
      event.preventDefault();
      history.replaceState(null, "", "#" + id);
      showSection(id);
    }
  });
});

$("sampleScript").addEventListener("click", () => {
  $("script").value = "भारत का इतिहास अनेक रहस्यों और अद्भुत घटनाओं से भरा है।\\nइस डॉक्यूमेंट्री में हम इस विषय की पृष्ठभूमि, महत्वपूर्ण घटनाओं और उपलब्ध प्रमाणों को समझेंगे।\\nविशेषज्ञों के विचार और आज के समय में इसके प्रभाव की पड़ताल करेंगे।\\nअंत में तथ्यों के आधार पर निष्कर्ष प्रस्तुत करेंगे।";
});
$("makeScenes").addEventListener("click", () => {
  const script = $("script").value.trim();
  if (!script) { alert("पहले अपनी स्क्रिप्ट पेस्ट करें या Demo स्क्रिप्ट दबाएँ।"); return; }
  const chunks = script.split(/\n+|(?<=[।.!?])\s+/).map(x=>x.trim()).filter(Boolean);
  scenes = chunks.map((text,i) => ({
    title: text.length > 42 ? text.slice(0,42) + "…" : text,
    narration: text,
    duration: Math.max(15, Math.min(180, text.split(/\s+/).length * 3)),
    prompt: "Cinematic documentary visual for: " + text
  }));
  renderScenes(); showSection("editor");
});
$("autoMode").addEventListener("click", () => {
  mode="automatic"; $("autoMode").classList.add("selected"); $("manualMode").classList.remove("selected");
});
$("manualMode").addEventListener("click", () => {
  mode="manual"; $("manualMode").classList.add("selected"); $("autoMode").classList.remove("selected");
});
$("addScene").addEventListener("click", () => {
  scenes.push({title:"नया सीन",duration:60,prompt:"Cinematic documentary scene, 16:9"}); renderScenes();
});
$("resetScenes").addEventListener("click", loadDemoScenes);
$("exportPlan").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({project:$("projectTitle").value,mode,scenes},null,2)],{type:"application/json"});
  const url = URL.createObjectURL(blob); const a=document.createElement("a");
  a.href=url; a.download="documentary-edit-plan.json"; a.click(); URL.revokeObjectURL(url);
});
$("voiceFile").addEventListener("change", e => {
  if (voiceUrl) URL.revokeObjectURL(voiceUrl);
  voiceUrl = e.target.files[0] ? URL.createObjectURL(e.target.files[0]) : null;
});
$("musicFile").addEventListener("change", e => {
  if (musicUrl) URL.revokeObjectURL(musicUrl);
  musicUrl = e.target.files[0] ? URL.createObjectURL(e.target.files[0]) : null;
});
$("speakPreview").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) { alert("इस ब्राउज़र में Voice Preview उपलब्ध नहीं है।"); return; }
  const text = $("script").value.trim();
  if (!text) { alert("पहले स्क्रिप्ट लिखें।"); return; }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text); utterance.lang="hi-IN"; speechSynthesis.speak(utterance);
});

async function renderVideo() {
  if (!scenes.length) { alert("पहले Demo Scenes या स्क्रिप्ट से Scenes बनाएँ।"); return; }
  if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) {
    alert("आपके ब्राउज़र में वीडियो रिकॉर्डिंग सपोर्ट नहीं है। Chrome के नए वर्जन में खोलें।"); return;
  }
  const btn=$("renderBtn"), status=$("status"), bar=$("progressBar");
  btn.disabled=true; status.textContent="वीडियो तैयार हो रहा है…"; bar.style.width="0%";
  let audioContext=null, stream=null, recorder=null, chunks=[];
  try {
    const [w,h]=$("resolution").value.split("x").map(Number);
    const fps=Number($("fps").value)||24;
    const test=$("testMode").value==="test";
    const canvas=document.createElement("canvas"); canvas.width=w; canvas.height=h;
    const ctx=canvas.getContext("2d");
    stream=canvas.captureStream(fps);
    const audioTracks=[];
    if (voiceUrl || (musicUrl && $("musicOn").checked)) {
      audioContext=new (window.AudioContext||window.webkitAudioContext)();
      const destination=audioContext.createMediaStreamDestination();
      async function addAudio(url, volume) {
        const audio=new Audio(url); audio.loop=true; audio.volume=volume;
        await audio.play();
        const source=audioContext.createMediaElementSource(audio); source.connect(destination);
        return audio;
      }
      if (voiceUrl) await addAudio(voiceUrl,1);
      if (musicUrl && $("musicOn").checked) await addAudio(musicUrl,0.22);
      destination.stream.getAudioTracks().forEach(t=>audioTracks.push(t));
    }
    audioTracks.forEach(t=>stream.addTrack(t));
    const mime=["video/mp4;codecs=h264,aac","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find(t=>MediaRecorder.isTypeSupported(t));
    recorder=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
    recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    const finished=new Promise(resolve=>recorder.onstop=resolve);
    recorder.start(1000);
    const durations=scenes.map(s=>test?5:Math.max(5,Number(s.duration)||30));
    const total=durations.reduce((a,b)=>a+b,0);
    let elapsed=0;
    for (let i=0;i<scenes.length;i++) {
      const scene=scenes[i], duration=durations[i], start=performance.now();
      while (performance.now()-start < duration*1000) {
        const gradient=ctx.createLinearGradient(0,0,w,h);
        gradient.addColorStop(0,"#10233d"); gradient.addColorStop(1,"#07101d");
        ctx.fillStyle=gradient; ctx.fillRect(0,0,w,h);
        ctx.fillStyle="#69e1d2"; ctx.font=`bold ${Math.round(w*.025)}px sans-serif`;
        ctx.fillText(`SCENE ${i+1} / ${scenes.length}`,w*.07,h*.18);
        ctx.fillStyle="#ffffff"; ctx.font=`bold ${Math.round(w*.045)}px sans-serif`;
        wrapText(ctx,scene.title,w*.07,h*.38,w*.84,Math.round(w*.06));
        ctx.fillStyle="#b8c8dc"; ctx.font=`${Math.round(w*.021)}px sans-serif`;
        wrapText(ctx,scene.prompt||"",w*.07,h*.68,w*.84,Math.round(w*.032));
        await new Promise(r=>setTimeout(r,1000/fps));
        const progress=Math.min(100,((elapsed+(performance.now()-start)/1000)/total)*100);
        bar.style.width=progress+"%"; status.textContent=`Scene ${i+1}/${scenes.length} — ${Math.round(progress)}%`;
      }
      elapsed+=duration;
    }
    recorder.stop(); await finished;
    const type=recorder.mimeType||"video/webm";
    const blob=new Blob(chunks,{type});
    const url=URL.createObjectURL(blob);
    const a=$("downloadLink"); a.href=url; a.download=type.includes("mp4")?"documentary.mp4":"documentary.webm";
    a.classList.remove("hidden"); a.textContent="वीडियो डाउनलोड करें";
    status.textContent="वीडियो तैयार है। नीचे डाउनलोड लिंक दबाएँ।"; bar.style.width="100%";
  } catch(err) {
    console.error(err); status.textContent="Render नहीं हो पाया: "+(err.message||"Browser error");
    alert("Render में समस्या आई। Chrome में पेज खुला रखें और छोटी Test Render से शुरू करें।");
  } finally {
    if (stream) stream.getTracks().forEach(t=>t.stop());
    if (audioContext) await audioContext.close().catch(()=>{});
    btn.disabled=false;
  }
}
function wrapText(ctx,text,x,y,maxWidth,lineHeight) {
  const words=String(text).split(/\s+/); let line="";
  for (const word of words) {
    const test=line?line+" "+word:word;
    if (ctx.measureText(test).width>maxWidth && line) {ctx.fillText(line,x,y);line=word;y+=lineHeight;}
    else line=test;
  }
  if(line) ctx.fillText(line,x,y);
}
$("renderBtn").addEventListener("click",renderVideo);
loadDemoScenes();
