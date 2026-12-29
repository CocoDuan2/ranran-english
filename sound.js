const audioGuide = (() => {
  const synth = window.speechSynthesis;
  let generation = 0, timer, waiting, current, context;
  const message = text => {
    const node = document.getElementById("voice-note");
    if (node) node.textContent = text;
  };
  function choose() {
    const score = v => (/^en[-_]US$/i.test(v.lang) ? 100 : 0)
      + (/premium|增强|优质|enhanced/i.test(v.name) ? 20 : 0)
      + (/samantha/i.test(v.name) ? 40 : /ava|allison|jenny|joanna/i.test(v.name) ? 10 : 0);
    return (synth?.getVoices?.() || [])
      .filter(v => v.localService && /^en([-_]|$)/i.test(v.lang)
        && !/^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Fred|Good News|Jester|Junior|Organ|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox)($|\s)/i.test(v.name))
      .sort((a,b) => score(b) - score(a))[0];
  }
  function pace(style) {
    if(style==="phonics") return .68;
    if(style==="starter") return .88;
    return .96;
  }
  function unlock() {
    if (!settings.sound) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (Audio && !context) context = new Audio();
      if (context?.state === "suspended") context.resume().catch(()=>{});
    } catch {  }
  }
  function star(finish=false) {
    if (!settings.sound || context?.state !== "running") return;
    for (const [i,hz] of (finish ? [660,830,988] : [880]).entries()) {
      const osc = context.createOscillator(), level = context.createGain();
      const now = context.currentTime + i * .115;
      osc.frequency.value = hz;
      level.gain.setValueAtTime(0,now);
      level.gain.linearRampToValueAtTime(finish ? .045 : .025,now+.012);
      level.gain.exponentialRampToValueAtTime(.00001,now+.32);
      osc.connect(level).connect(context.destination);
      osc.start(now);
      osc.stop(now+.34);
    }
  }
  function stop() {
    generation++;
    clearTimeout(timer);
    waiting = current = null;
    synth?.cancel();
    message("");
  }
  function say(text,style="line") {
    stop();
    if (!settings.sound) {
      message("已静音，家长可读出英文，邀请孩子跟读。");
      return;
    }
    const token = generation;
    const fallback = () => {
      if (generation !== token) return;
      stop();
      message("点题旁的小喇叭重听，或请家长领读、孩子跟读。");
    };
    const start = () => {
      if (token !== generation) return;
      const voice=choose();
      if (!voice) {
        if (!synth || !window.SpeechSynthesisUtterance) return fallback();
        waiting=start;
        message("正在找本机英语语音…");
        clearTimeout(timer);
        timer=setTimeout(fallback,3200);
        return;
      }
      waiting=null;
      clearTimeout(timer);
      try {
        const line = new SpeechSynthesisUtterance(text);
        current=line;
        line.voice=voice;
        line.lang=voice.lang;
        line.rate=pace(style);
        line.pitch=1;
        line.onstart=()=>{
          if (generation!==token) return;
          clearTimeout(timer);
          message("");
        };
        line.onend=()=>{
          if(generation===token) { clearTimeout(timer); current=null; message(""); }
        };
        line.onerror=fallback;
        timer=setTimeout(fallback,3800);
        if (synth.paused) synth.resume();
        synth.speak(line);
      } catch { fallback(); }
    };
    start();
  }
  synth?.addEventListener?.("voiceschanged",()=>waiting?.());
  choose();
  window.addEventListener("pagehide",stop);
  document.addEventListener("visibilitychange",()=>{if(document.hidden) stop()});
  return {unlock,star,stop,say,choose};
})();
