"use strict";
const $ = selector => document.querySelector(selector);
const main=$("#main"), panel=$("#panel");
const siteTitle=document.title;
const settingsKey="ranran-english-settings-v1";

const library=[{
  title:book.series,
  entries:[{...book, title:`${book.series} ${book.volume}`, range:`Hello! · 第 1–${book.units} 单元`,
    questions:bank, open:home, guide:help}]
}];
const entries=library.flatMap(group=>group.entries);
function storageWarning(){
  $("#save-note").textContent="浏览器未开启本地保存，本次练习可以照常玩。";
}
function read(key){
  try { return JSON.parse(localStorage.getItem(key)); }
  catch { storageWarning(); return null; }
}
function write(key,data){
  try { localStorage.setItem(key,JSON.stringify(data)); }
  catch { storageWarning(); }
}
const shared=read(settingsKey);
const settings={sound:shared?.sound??true};
for(const entry of entries){
  const old=read(entry.progressKey);
  entry.progress={unit:0,length:5,marks:{},plays:{},stars:0};
  if(!old?.marks || !old.plays || !Number.isInteger(old.stars)) continue;
  const {sound,voice,pace,...practice}=old;
  Object.assign(entry.progress,practice);
  if(entry.id===book.id) mergeLetterProgress(entry.progress);
  if(!topics.has(entry.progress.unit)) entry.progress.unit=0;
  if(shared?.sound==null && entry.id===book.id){
    settings.sound=sound??true;
    write(settingsKey,settings);
  }
}
let current=null,progress=null,round=null;
function save(){
  write(current.progressKey,progress);
}
const filtered = () => bank.filter(q=>progress.unit===0 || q.unit===progress.unit);
const again = () => filtered().filter(q=>progress.marks[q.id]==="review");
const scopeName = n => n===0 ? "全部" : n==="cast" ? "Hello! · 认识角色" : `第 ${n} 单元 · ${topics.get(n)}`;
const label = q => {
  const group=q.unit==="cast" ? "Hello!" : `第 ${q.unit} 单元`;
  return group+(q.paired?" · 配练":q.supplement?" · 教材补充":"");
};
const sharedImages = {
  "ask-ball": "ball",
  "ask-bird": "bird",
  "ask-car": "car",
  "ask-cat": "cat",
  "ask-doll": "doll",
  "ask-fish": "fish",
  "ask-puzzle": "puzzle",
  "ask-rabbit": "rabbit",
  "small-ball": "big-ball"
};
const imageFile = name => sharedImages[name] || name;
const picture = name => `<img src="${name==="bear"?"bear.svg":'pictures/'+imageFile(name)+'.webp'}" draggable="false" alt="">`;
const bear = '<img class="bear" src="bear.svg" alt="" draggable="false">';
const countSeen = list => list.filter(q=>progress.plays[q.id]).length;
const hasFull = document.fullscreenEnabled || document.webkitFullscreenEnabled;
const isFull = () => document.fullscreenElement || document.webkitFullscreenElement;
function tool(act,img,title,visible=false){
  return `<button class="tool" data-act="${act}" title="${title}" aria-label="${title}">${icon(img)}${visible?`<span>${title}</span>`:""}</button>`;
}
function header(){
  const parent=`<button class="tool parent" data-act="parents" aria-haspopup="dialog">${icon(settings.sound?"grid":"mute")}家长</button>`;
  const bar=$("#bar");
  if(round?.q){
    bar.innerHTML=`<button class="tool go-back" data-act="home" aria-label="返回教材">${icon("next")}</button>
      <div class="meta"><div class="stars" aria-label="本轮星星">${stars()}</div>
      <strong>${round.index+1} / ${round.list.length}</strong></div>${parent}`;
    return;
  }
  const total=current ? progress.stars : entries.reduce((sum,entry)=>sum+entry.progress.stars,0);
  const nav=current ?
    `<button class="tool site-return" data-act="library">${icon("home")}<span>然然首页</span></button>` :
    `<div class="brand"><span>${bear}</span>我的书架</div>`;
  bar.innerHTML=nav + `<div class="tools"><span class="total" aria-label="${current?"本册":"累计"} ${total} 颗星">${icon("star")}<b>${total}</b></span>
    ${parent}</div>`;
}
function entryCard(entry){
  const played=entry.questions.filter(q=>entry.progress.plays[q.id]).length;
  return `<button class="book-card" data-act="open" data-value="${entry.id}">
    <span class="cover" aria-hidden="true">${entry.cover.map(picture).join("")}</span>
    <span class="book-info">
      <b lang="en">${entry.title}</b>
      <span>${entry.range}</span>
      ${played?`<small>已玩 ${played} / ${entry.questions.length} 题</small>`:""}
    </span>
    <span class="primary">进入练习 ${icon("next")}</span>
  </button>`;
}
function shelf(){
  header();
  main.innerHTML=`<section class="hero library-hero">
    <div class="scenery"></div>${bear}
    <div class="welcome"><h1><span>然然的</span>英语学习<i></i></h1></div>
  </section>
  ${library.map(group=>`<section class="collection">
    <h2>${icon("help")}<span lang="en">${group.title}</span></h2>
    ${group.entries.map(entryCard).join("")}
  </section>`).join("")}`;
  enter();
}
function siteHelp(){
  dialog("家长指南",`<div class="guide">
    <p>选一本书，点「开始玩」。想指定范围就点「换单元」。左上角返回上一页。</p>
    <p>点右上角「家长」可以开关声音、选玩法和调题量。做题时也可以在这里标记「再练练」或「已掌握」。</p>
    <p>默认使用本机英语语音，优先美音。学习记录只保存在当前浏览器。无录音、无打分。</p>
  </div>`);
}
function route(){
  audioGuide.stop();
  panel.close();
  panel.replaceChildren();
  round=null;
  current=entries.find(entry=>location.hash==="#"+entry.id) || null;
  progress=current?.progress || null;
  document.title=current ? `${current.title} · ${siteTitle}` : siteTitle;
  if(current) current.open();
  else shelf();
}
function navigate(id=""){
  const target=new URL(location.href);
  target.hash=id;
  history.pushState(null,"",target);
  route();
}
window.addEventListener("popstate",route);
function enter(){
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function home(focusUnit=false){
  round=null;
  audioGuide.stop();
  header();
  const list=filtered();
  const scope=progress.unit;
  const preview=scope ? list.filter(q=>q.mode==="word").map(q=>q.image) : ["pencil","car","rabbit","ball"];
  const title=scope===0 ? "全部单元" : scope==="cast" ? "Hello! · 认识角色" : scopeName(scope);
  const detail=scope>0 ? lessonTitles.get(scope)+" · " : "";
  main.innerHTML=`<section class="hero book-hero">
    <div class="scenery"></div>${bear}
    <div class="welcome"><h1 lang="en">${current.title}<i></i></h1>
    <p class="range">${current.range}</p></div>
  </section>
  <section class="lesson" aria-label="开始练习">
    <div class="lesson-head">
      <div><h2>${title}</h2><p class="selected-scope" aria-live="polite">${detail}已玩 ${countSeen(list)} / ${list.length} 题</p></div>
      <button class="swap" data-act="units" aria-haspopup="dialog">${icon("repeat")}换单元</button>
    </div>
    <div class="samples" aria-hidden="true">${preview.map(picture).join("")}</div>
    <div class="quick"><button class="primary" data-act="start" data-value="mix">${icon("play")}开始玩 <b>${Math.min(progress.length,list.length)} 题</b></button></div>
  </section>`;
  if(focusUnit) $('.swap').focus({preventScroll:true});
  else enter();
}
function showUnits(){
  const thumbnails = new Map([[0,"bear"],["cast","gina"],[1,"bag"],[2,"red"],[3,"dad"],[4,"car"],[5,"three"],[6,"rabbit"]]);
  const selection=[...topics].map(([id,name])=>
    `<button data-act="unit" data-value="${id}" aria-label="${scopeName(id)}" aria-pressed="${progress.unit===id}">
      ${picture(thumbnails.get(id))}<span>${id>0?`<b>${id}</b> `:""}${name}</span>
    </button>`
  ).join("");
  dialog("换单元",`<div class="units" role="group" aria-label="选择开篇或单元">${selection}</div>`);
}
function practiceOptions(){
  const list=filtered();
  return `<div class="mode-head">
    <h3>${scopeName(progress.unit)} · 共 ${list.length} 题</h3>
    <label class="round-size">每轮最多 <strong>${progress.length}</strong> 题 ${icon("down")}
      <select aria-label="每轮题数">${[5,6,7,8,9,10].map(n=>`<option ${n===progress.length?"selected":""} value="${n}">${n} 题</option>`).join("")}</select>
    </label>
  </div>
  <div class="games">${Object.entries(modes).map(([kind,name])=>{
    const subset=list.filter(q=>q.mode===kind);
    if(!subset.length) return "";
    const seen=countSeen(subset);
    return `<button data-act="start" data-value="${kind}" class="game ${kind}">
      ${sticker(kind)}<span class="caption"><b>${name}</b><small>${seen?`已玩 ${seen} / ${subset.length} 题`:`${subset.length} 道题`}</small></span>
    </button>`;
  }).join("")}</div>
  <button class="review-link" data-act="review">${icon("heart")}再练练 <b>${again().length}</b>${icon("next")}</button>`;
}
function parents(){
  let content="";
  if(round?.q){
    const q=round.q, details=addons(q);
    content=`<h3 class="question-label">${label(q)} · ${modes[activeQuestion().mode]}</h3>
      <div class="marks">${markings(q)}</div>
      ${details?`<div class="extra">${details}</div>`:""}`;
  }else if(current && !round) content=practiceOptions();
  dialog("家长",`<div class="parent-menu">${content}
    <div class="settings">
      ${tool("sound",settings.sound?"sound":"mute",settings.sound?"静音":"打开声音",true)}
      ${hasFull?tool("full",isFull()?"exit":"full",isFull()?"退出全屏":"全屏",true):""}
      ${tool("help","help","家长指南",true)}
      ${round?.q?tool("library","home","然然首页",true):""}
    </div>
  </div>`);
}
function dialog(title,content){
  audioGuide.stop();
  panel.innerHTML=`<div class="dialog-head"><h2 id="panel-title">${title}</h2>${tool("close","close","关闭")}</div>${content}`;
  panel.scrollTop=0;
  if(!panel.open) panel.showModal();
}
function lessonSummary(){
  const notes={
    cast:"加练问好和自我介绍。",
    1:"练介绍自己的物品。书包、椅子另有认物问答。",
    2:"练说颜色。拼读回用书包图。",
    3:"练认人和介绍家人。",
    4:"练说自己有的玩具。另有四道认物题和两道比大小。",
    5:"用四组数量图练单复数。",
    6:"问答和动作各四题，保留小鸟补句。"
  };
  return [...lessonTitles].map(([id,name])=>{
    const list=bank.filter(q=>q.unit===id);
    const words=list.filter(q=>q.mode==="word").map(q=>q.word).join("、");
    const letter=list.find(q=>q.mode==="letter");
    return `<p><b>${id==="cast"?"Hello!":id+" "+name} · ${list.length} 题</b><br>${words}。${notes[id]}${letter?`拼读 ${letter.key} / ${letter.word}。`:""}</p>`;
  }).join("");
}
function help(){
  const voice=audioGuide.choose();
  dialog("家长指南",`<div class="guide">
  <p>点「开始玩」随机练习当前单元，点「换单元」选范围。想单独练一种玩法、调整题量或查看「再练练」，在教材页点「家长」。</p>
  <h3>孩子只说了 Rabbit？</h3>
  <p>点「提示」，小熊说 “It's a…” 就停下，等她接上 rabbit。点图片可以听 “It's a rabbit.”。点「我来说」藏起答案，再听问题，鼓励她说整句。能自己说出来就直接点「下一题」。</p>
  <p>数数题逐个点图，数完点「听整句」。比大小时点大图。做题时打开「家长」可以听单词、追问动作、重新数或听拼读示范，选项随题目变化。</p>
  <p>在「家长」里点「已掌握」或「再练练」做标记，再点一次可取消。每题最多一颗星。左上角返回教材，选「全部」可查看全册再练记录。</p>
  <h3>听与说</h3>
  <p id="voice-name"></p>
  <p>若没有出声，请确认设备音量，打开声音后点问题旁的小喇叭，也可以由家长慢读屏幕上的英文，停一停，请孩子跟读。不会录音或自动评分。</p>
  <p>字母题先用 “It's the letter D.” 回答，还可以点读字母名、首音、单词和例句。「听首音」会慢读两个同首音的词，请示范开头的短音。系统难以稳定合成单独音素，游戏不朗读音标。</p>
  <h3>老师的练习单和教材</h3>
  <p>按剑桥美式学生书 9781107481770 的目录和样章搭配。老师所用版次待确认。只练开篇及第 1–6 单元的核心词句、拼读和练习单，未收录歌曲、故事等完整课程。</p>
  <details class="coverage"><summary>逐单元查漏 · ${bank.length} 题</summary>
    <p>练习单的 51 幅图中，50 幅用于出题，第一张字母图在下方单独对照。原单里的认词、问句和小鸟补句都能练。复习单没单列的内容，不能据此判断老师有没有教。</p>
    ${lessonSummary()}
  </details>
  <p>四张角色卡没有单元号，放入 Hello!。练习单有 27 张词卡，底部序号从 6 跳至 8，未单列 book。按教材补入第 1 单元，用数书图中的一本书。mum / mom 均可，默认读美式 mom。</p>
  <p>标有「配练」的图没有单元号。绿椅子和第 1 单元的 chair 一起练，球和车比大小搭配第 4 单元玩具。数车、书包、书和娃娃练的是 1 到 4，搭配第 5 单元数字。</p>
  <p>词卡问法、完整答句和追问为陪练补充。原文只给出 “The bird can…” 提示，fly、hop、swim、jump 都是示例，孩子也可以说其他合适动作。</p>
  <p>各单元点「字母拼读」练 p / pencil、b / bag、d / dad、c / car、t / two、e / eggs。第 2 单元的 b 用书包另配，原图疑点见下方。</p>
  <details><summary>核对文末第一张字母图</summary>
    <p>第一和第三张底图都画了 d。第一张叠加上下翻转和 180° 旋转，左右镜像后看起来像 b。系统预览只转了 180°。原题意待确认，这里只用第三张练 d。</p>
    <div class="source-pics">
      <span>第一张底图${picture("letter-d")}</span>
      <span class="mirror">按文档变换${picture("letter-d")}</span>
      <span class="turned">系统预览${picture("letter-d")}</span>
      <span>第三张底图${picture("letter-d-again")}</span>
    </div>
  </details>
  <h3>操作与来源</h3>
  <p>Tab 选按钮，回车或空格确认。做题时按 R 重听问题，H 听开头，A 听整句，S 自己说，→ 下一题，Esc 返回。星星和标记只存于当前浏览器、当前入口，清除网站数据会丢失。</p>
  <p>已玩 ${countSeen(bank)} / ${bank.length} 题，已掌握 ${bank.filter(q=>progress.marks[q.id]==="master").length} 题。仅供家庭私用。</p>
  <p>题图来自老师提供的 Super Safari 1 第 1–6 单元复习单。词卡原标注为 Super Safari Level 1 © Cambridge University Press 2015。其余图片权利归原权利人所有。</p>
  </div>`);
  $("#voice-name").textContent=voice?`自动使用本机合成语音 ${voice.name}（${voice.lang}）。在「家长」里可以静音或打开声音。`:"暂未找到本机英语语音，请由家长领读，也可以在系统中启用美式英语语音后重试。";
}
function review(){
  const list=again();
  const note=progress.unit===0 ? "这里收着本册的全部再练标记。" : `当前范围为「${scopeName(progress.unit)}」。选「全部」可查看本册所有再练标记。`;
  dialog(`再练练 · ${list.length} 题`,list.length ?
    `<p>${note}</p>
    <button class="primary" data-act="start" data-value="review">${icon("play")}开始再练练</button>
    <div class="review-list">${list.map(q=>`<div>${picture(q.image||q.pictures[0])}<div><small>${label(q)} · ${modes[q.mode]}</small><b lang="en">${q.prompt}</b></div><button data-act="remove" data-value="${q.id}">移除</button></div>`).join("")}</div>` :
    `<div class="empty">${bear}<p>这个范围还没有再练标记。<br>练习时在「家长」里点「再练练」就能加入。</p>${progress.unit?`<p>${note}</p>`:""}<button class="primary" data-act="close">知道了</button></div>`);
}
function shuffle(list){
  const copy=list.slice();
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}
function pick(list){
  const result=[];
  const times=q=>progress.plays[q.id] || 0;
  const levels=[...new Set(list.map(times))].sort((a,b)=>a-b);
  for(const n of levels){
    const groups=Object.keys(modes).map(mode=>shuffle(list.filter(q=>times(q)===n && q.mode===mode)));
    while(groups.some(g=>g.length)){
      for(const group of shuffle(groups)) if(group.length) result.push(group.pop());
    }
    if(result.length>=progress.length) break;
  }
  return result.slice(0,progress.length);
}
function start(kind){
  const list = kind==="review" ? again() : filtered().filter(q=>kind==="mix" || q.mode===kind);
  if(!list.length) return;
  panel.close();
  round={kind,name:modes[kind] || (kind==="mix"?"随机挑战":"再练练"), list:pick(list), index:0, stars:0};
  showQuestion();
}

function stars(){
  return round.list.map((_,i)=>`<span class="${i<round.stars?"earned":""}">${icon("star")}</span>`).join("");
}
function activeQuestion(){
  return round.follow ? actions.find(a=>a.key===round.q.key) : round.q;
}
function stage(q){
  if(q.mode==="count"){
    return `<div class="items items-${q.pictures.length}">${q.pictures.map((p,i)=>
      `<button class="item" data-act="item" aria-label="点数，图 ${i+1}" aria-pressed="false">${picture(p)}<b></b></button>`
    ).join("")}</div>`;
  }
  if(q.mode==="big"){
    return `<div class="items pair">${round.choices.map((p,i)=>
      `<button class="choice ${p.split("-")[0]}" data-act="choose" aria-label="${i?"右":"左"}边的图">${picture(p)}</button>`
    ).join("")}</div>`;
  }
  const letter=q.id==="letter-b"?'<span class="bag-letter" lang="en">b</span>':"";
  return `<button class="photo" data-act="answer" aria-label="点图片听整句">${letter}${picture(q.image)}</button>`;
}
function addons(q){
  if(round.follow) return '<button data-act="back-prompt">回到原题</button>';
  if(q.mode==="count") return `<button data-act="reset">${icon("repeat")}重新数</button><button data-act="phrase">听词组</button>`;
  if(q.mode==="letter") return `<button data-act="name">字母名</button><button data-act="initial">听首音</button>
    <button data-act="word">听单词</button><button data-act="example">听例句</button>`;
  if(q.word){
    const follow=moves[q.key] ? '<button data-act="follow">追问动作</button>' : "";
    return `<button data-act="word">听单词</button>${follow}`;
  }
  return "";
}
function markings(q){
  const status=progress.marks[q.id];
  return `<span>家长标记</span>
    <button data-act="master" aria-pressed="${status==="master"}">${icon("check")}已掌握</button>
    <button data-act="review-mark" aria-pressed="${status==="review"}">${icon("heart")}再练练</button>`;
}
function showQuestion(){
  round.q=round.list[round.index];
  round.follow=round.earned=false;
  round.choices=round.q.mode==="big" ? shuffle(round.q.pictures) : null;
  drawQuestion();
}
function drawQuestion(){
  const q=round.q;
  round.count=0;
  round.revealed=false;
  const {prompt}=activeQuestion();
  header();
  const tip = q.mode==="count" ? "点一点，数一数" : q.mode==="big" ? "选出大的那一个" : "点图片听整句";
  main.innerHTML=`<section class="practice ${q.mode}-mode">
    <div class="board">
      <h1 lang="en"><button data-act="replay" title="再听一次" aria-label="再听一次">${icon("sound")}</button><span>${prompt}</span></h1>
      <div class="visual">${stage(q)}</div>
      <div class="reply" aria-live="polite">${tip}</div>
      <div id="voice-note" role="status"></div>
    </div>
    <div class="controls" role="group" aria-label="整句练习">
      <button class="cue" data-act="starter">${icon("cue")}提示</button>
      <button class="primary" data-act="next">${round.index+1===round.list.length?"完成":"下一题"}${icon("next")}</button>
    </div>
  </section>`;
  enter();
  speakPrompt();
}
function promptButton(action){
  const steps={
    starter:["cue","cue","提示"],
    answer:["listen","answer","听整句"],
    solo:["solo","repeat","我来说"]
  };
  const button=$(".controls button"), [style,img,text]=steps[action];
  button.dataset.act=action;
  button.className=style;
  button.innerHTML=icon(img)+text;
}
function speakPrompt(){
  const q=activeQuestion();
  if(q.complete) return audioGuide.say(q.prompt.slice(0,-1),"starter");
  audioGuide.say(q.prompt);
}
function earn(){
  if(round.earned) return;
  round.earned=true;
  round.stars++;
  progress.stars++;
  const id=round.q.id;
  progress.plays[id]=(progress.plays[id]||0)+1;
  save();
  $(".stars").innerHTML=stars();
  if(round.index<round.list.length-1 || round.revealed) audioGuide.star();
}
function clearClues(){
  round.revealed=false;
  const pic=$(".photo img");
  if(pic) pic.className="";
  $(".choice.right")?.classList.remove("right");
  $(".choice .check")?.remove();
  $(".choice.retry")?.classList.remove("retry");
  round.count=0;
  for(const item of document.querySelectorAll(".item[aria-pressed=true]")){
    item.setAttribute("aria-pressed","false");
    item.querySelector("b").textContent="";
  }
}
function showLine(text, note="", style="line") {
  $(".reply").innerHTML=`<strong lang="en">${text}</strong>${note ? `<small>${note}</small>` : ""}`;
  audioGuide.say(text.replace(/…$/,""),style);
}
function starter(){
  clearClues();
  promptButton("answer");
  showLine(activeQuestion().starter,"","starter");
}
function solo(){
  clearClues();
  promptButton("starter");
  $(".reply").textContent="轮到你啦，自己说一遍";
  speakPrompt();
}
function answer(){
  const q=activeQuestion();
  if(q.mode==="big"){
    $(".choice.big").classList.add("right");
    if(!$(".choice .check")) $(".choice.big").insertAdjacentHTML("beforeend",icon("check"));
    $(".choice.small").classList.remove("retry");
  }
  if(q.mode==="move"){
    const pic=$(".photo img");
    pic.className="";
    void pic.offsetWidth;
    pic.className=moves[q.key];
  }
  round.revealed=true;
  earn();
  promptButton("solo");
  showLine(q.answer);
}
function extraReading(part){
  promptButton("solo");
  const q=activeQuestion();
  if(part==="name") return showLine(q.key.toUpperCase(),"字母名");
  if(part==="initial") return showLine(`${q.word}, ${q.pair}`,q.hint,"phonics");
  if(part==="example") return showLine(q.example);
  showLine(q.word);
}
function countItem(button){
  if(round.revealed || button.getAttribute("aria-pressed")==="true") return;
  button.setAttribute("aria-pressed","true");
  const word=numbers[round.count++];
  button.querySelector("b").textContent=round.count;
  showLine(word,round.count===round.q.pictures.length ? "试着说整句" : "");
  if(round.count===round.q.pictures.length){ earn(); promptButton("answer"); }
}
function chooseItem(button){
  if (button.classList.contains("big")) { answer(); return; }
  if (round.revealed) return;
  showLine("Let's try again!","看看另一边");
  button.classList.add("retry");
  setTimeout(()=>button.classList.remove("retry"),350);
}
function next(){
  audioGuide.stop();
  earn();
  if(++round.index<round.list.length) return showQuestion();
  const more=round.kind!=="review" || again().length;
  round.q=null;
  header();
  main.innerHTML=`<section class="finish">
    <div class="award">${bear}${icon("star")}</div>
    <h1 lang="en">Great job!</h1>
    <div class="stars">${stars()}</div>
    <p>收集了 <b>${round.stars}</b> 颗星星！</p>
    <div class="quick"><button data-act="home" class="secondary">${icon("home")}返回教材</button>
      ${more?`<button class="primary" data-act="start" data-value="${round.kind}">${icon("repeat")}再玩一轮</button>`:
      '<button class="primary" data-act="start" data-value="mix">随机挑战</button>'}</div>
  </section>`;
  enter();
  audioGuide.star(true);
}
async function toggleFull(){
  try {
    if(isFull()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else {
      const el=document.documentElement;
      await (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
    }
  } catch { dialog("全屏暂不可用","<p>可以在浏览器菜单中打开全屏，或转为横屏继续玩。</p>"); }
}
for(const name of ["fullscreenchange","webkitfullscreenchange"]) document.addEventListener(name,header);

let lastAction="",lastTime=0;
function handle(action,value,button){
  const now=performance.now();
  if(action==="next" && lastAction==="next" && now-lastTime<450) return;
  lastAction=action;
  lastTime=now;
  audioGuide.unlock();
  if(panel.open && !["help","review","remove","master","review-mark"].includes(action)) panel.close();
  switch(action){
    case "parents": return parents();
    case "units": return showUnits();
    case "library": return navigate();
    case "open": return navigate(value);
    case "home": return home();
    case "close": audioGuide.stop(); return panel.close();
    case "help": return current ? current.guide() : siteHelp();
    case "review": return review();
    case "remove":
      delete progress.marks[value]; save();
      return review();
    case "unit":
      progress.unit=topics.has(value) ? value : Number(value);
      save(); return home(true);
    case "full": return toggleFull();
    case "sound":
      settings.sound=!settings.sound;
      write(settingsKey,settings); header(); audioGuide.stop();
      if(round?.q) {
        audioGuide.unlock();
        speakPrompt();
      }
      return;
    case "start": return start(value);
    case "next": return next();
    case "follow": case "back-prompt":
      round.follow=action==="follow";
      return drawQuestion();
    case "replay": return speakPrompt();
    case "starter": return starter();
    case "solo": return solo();
    case "answer": return answer();
    case "phrase": promptButton("solo"); return showLine(round.q.phrase);
    case "name": case "word": case "initial": case "example": return extraReading(action);
    case "item": return countItem(button);
    case "choose": return chooseItem(button);
    case "reset": return drawQuestion();
    case "master": case "review-mark": {
      const mark=action==="master"?"master":"review";
      const id=round.q.id;
      if(progress.marks[id]===mark) delete progress.marks[id];
      else {
        progress.marks[id]=mark;
        if(mark==="master") earn();
      }
      save();
      $(".marks").innerHTML=markings(round.q);
      $('.marks [data-act="'+action+'"]').focus({preventScroll:true});
      return;
    }
  }
}
document.addEventListener("click",event=>{
  const button=event.target.closest("button[data-act]");
  if(!button || button.disabled) return;
  handle(button.dataset.act,button.dataset.value,button);
});
panel.addEventListener("close",()=>{if(!panel.open) panel.replaceChildren()});
panel.addEventListener("cancel",()=>audioGuide.stop());
document.addEventListener("change",e=>{
  if(!e.target.matches(".round-size select")) return;
  progress.length=Number(e.target.value);
  $(".round-size strong").textContent=progress.length;
  $('.quick [data-value="mix"] b').textContent=`${Math.min(progress.length,filtered().length)} 题`;
  save();
});
document.addEventListener("keydown",e=>{
  if(panel.open || !current || e.metaKey || e.altKey || e.ctrlKey) return;
  if(e.key==="Escape") return round ? home() : navigate();
  if(!round?.q) return;
  const action={r:"replay",h:"starter",a:"answer",s:"solo",arrowright:"next"}[e.key.toLowerCase()];
  if(action) {
    e.preventDefault();
    if(!e.repeat) handle(action);
  }
});
route();
