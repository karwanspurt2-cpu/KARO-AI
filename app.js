const translations = {
  ku: { hello:"سڵاو بەڕێز", ask:"چۆن یارمەتیت بدەم؟", talk:"قسه بکە", placeholder:"پەیامەکەت بنووسە..." },
  ar: { hello:"مرحباً", ask:"كيف يمكنني مساعدتك؟", talk:"تحدث", placeholder:"اكتب رسالتك..." },
  en: { hello:"Hello!", ask:"How can I help you?", talk:"Speak", placeholder:"Type your message..." }
};
document.querySelectorAll(".lang").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".lang").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const t = translations[btn.dataset.lang];
  document.querySelector(".speech p").textContent = t.hello;
  document.querySelector(".speech strong").textContent = t.ask;
  document.querySelector("#talk").innerHTML = "🎙 &nbsp; " + t.talk;
  document.querySelector("#prompt").placeholder = t.placeholder;
  document.documentElement.dir = btn.dataset.lang === "en" ? "ltr" : "rtl";
}));
function sendMessage(){
  const input=document.querySelector("#prompt"), reply=document.querySelector("#reply");
  const value=input.value.trim(); if(!value)return;
  reply.textContent="پەیامەکەت تۆمار کرا لە نموونەی KARO AI. بۆ وەڵامی زیرەکی ڕاستەقینە، پێویستە سێرڤەری AI زیاد بکرێت.";
  input.value="";
}
document.querySelector("#send").addEventListener("click",sendMessage);
document.querySelector("#prompt").addEventListener("keydown",e=>{if(e.key==="Enter")sendMessage()});
function voice(){
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SpeechRecognition){document.querySelector("#reply").textContent="ئەم وێبگەڕە پشتگیری ناسینەوەی دەنگ ناکات. تکایە Safari نوێ بکەرەوە یان نووسین بەکاربهێنە.";return;}
  const rec=new SpeechRecognition(); rec.lang="ku"; rec.interimResults=false;
  rec.onresult=e=>{document.querySelector("#prompt").value=e.results[0][0].transcript};
  rec.onerror=()=>{document.querySelector("#reply").textContent="نەتوانرا دەنگ تۆمار بکرێت. مۆڵەتی مایکرۆفۆن بپشکنە."};
  rec.start();
}
document.querySelector("#mic").addEventListener("click",voice);
document.querySelector("#talk").addEventListener("click",voice);
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
