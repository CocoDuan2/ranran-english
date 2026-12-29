const book = {
  id:"super-safari-1", series:"Super Safari", volume:1, units:6,
  progressKey:"ss1-island-v1", cover:["gina","polly","leo","mike"]
};
const topics = new Map([
  [0,"全部"], ["cast","Hello!"], [1,"学习用品"], [2,"颜色"], [3,"家人"],
  [4,"玩具"], [5,"数字"], [6,"宠物"]
]);
const lessonTitles = new Map([
  ["cast","认识角色"], [1,"My class"], [2,"My colors"], [3,"My family"],
  [4,"My toys"], [5,"My numbers"], [6,"My pets"]
]);
const modes = {
  word:"看图说整句", ask:"看图回答", move:"动物本领",
  count:"我有什么", big:"找一找", letter:"字母拼读"
};
const numbers = ["one", "two", "three", "four"];
const moves = {bird:"fly", rabbit:"hop", fish:"swim", cat:"jump"};
const animals = Object.keys(moves);

const cards = [];
function addCards(unit, first, words, prompt, starter, sentence) {
  words.forEach((word,i)=>{
    const key=word.toLowerCase();
    cards.push({id:"word-"+key, mode:"word", unit, key, word, prompt, starter,
      answer:sentence(word), image:key, source:first+i});
  });
}
addCards("cast",1,["Gina","Polly","Leo","Mike"],"Who's this?","This is…",name=>`This is ${name}.`);
addCards(1,5,["bag","pencil","chair"],"What's this?","This is my…",item=>`This is my ${item}.`);
cards.push({id:"word-book", mode:"word", unit:1, key:"book", word:"book", image:"count-book1",
  prompt:"What's this?", starter:"This is my…", answer:"This is my book.", source:40, supplement:true});
addCards(2,8,["red","green","blue","yellow"],"What color is it?","It's…",color=>`It's ${color}.`);
addCards(3,12,["dad","mom","brother","sister"],"Who's this?","This is…",person=>`This is my ${person}.`);
addCards(4,16,["ball","car","puzzle","doll"],"What do you have?","I have…",toy=>`I have a ${toy}.`);
addCards(5,20,numbers,"What number is it?","It's number…",n=>`It's number ${n}.`);
addCards(6,24,animals,"What is it?","It's a…",animal=>`It's a ${animal}.`);

const intro = {id:"hello-name", mode:"ask", unit:"cast", image:"bear", supplement:true,
  prompt:"Hello! What's your name?", starter:"Hello! I'm…", answer:"Hello! I'm Ranran."};
const questions = ["bag","chair","ball","car","doll","puzzle", ...animals].map((key,i) => ({
  id:"ask-"+key, mode:"ask", key, word:key, unit:cards.find(q=>q.key===key).unit,
  image:"ask-"+key, source:28+i, paired:key==="chair",
  prompt:moves[key]?"What is it?":"What's this?", starter:"It's a…", answer:`It's a ${key}.`
}));
const actions = animals.map((key,i)=>({
  id:"move-"+key, mode:"move", key, unit:6, image:"ask-"+key, source:34+i,
  prompt:`What can the ${key} do?`, starter:`The ${key} can…`,
  answer:`The ${key} can ${moves[key]}.`, extra:true
}));
const actionCards=actions.map(q=>q.key==="bird" ?
  {...q, prompt:q.starter, complete:true, extra:false} : q);
const counting = ["car","bag","book","doll"].map((key,i)=>({
  id:"count-"+key, mode:"count", key, unit:5, source:38+i, paired:true,
  prompt:"What do you have?", starter:"I have…", phrase:`${numbers[i]} ${key}${i?"s":""}`,
  answer:`I have ${numbers[i]} ${key}${i?"s":""}.`,
  pictures:Array.from({length:i+1},(_,n)=>"count-"+key+(n+1))
}));
const choosing = ["ball","car"].map((key,i)=>({
  id:"big-"+key, mode:"big", key, unit:4, source:[42+i*2,43+i*2], paired:true,
  prompt:`Which ${key} is big?`, starter:`This ${key} is…`, answer:`This ${key} is big.`,
  pictures:["big-"+key,"small-"+key]
}));

const letters = [
  [1,"p","pencil","pig",47,"letter-p","双唇合拢，再轻轻送气，别加元音。"],
  [2,"b","bag","ball",5,"bag","双唇轻合，带声松开，别加元音。"],
  [3,"d","dad","dog",48,"letter-d-again","舌尖抵上齿龈，带声轻放，收住尾音。"],
  [4,"c","car","cat",50,"letter-c","舌后部抬起，再短促送气，听硬 c 的声音。"],
  [5,"t","two","top",49,"letter-t","舌尖抵上齿龈，短促送气，别加元音。"],
  [6,"e","eggs","end",51,"letter-e","嘴微张，舌头靠前，听两个词开头的短元音。"]
].map(([unit,key,word,pair,source,image,hint])=>({
  id:"letter-"+key, mode:"letter", unit,key,word,pair,source,image,hint, supplement:key==="b",
  prompt:"What letter is it?", starter:"It's the letter…", answer:`It's the letter ${key.toUpperCase()}.`,
  example:`${key.toUpperCase()} is for ${word}.`
}));
const bank = [...cards, intro, ...questions, ...actionCards, ...counting, ...choosing, ...letters];

function mergeLetterProgress({plays,marks}){
  const old="letter-d-again", id="letter-d";
  if(plays[old]) plays[id]=(plays[id]||0)+plays[old];
  if(marks[old] && (!marks[id] || marks[old]==="review")) marks[id]=marks[old];
  delete plays[old];
  delete marks[old];
}
