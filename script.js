(function(){
"use strict";
var PROJECTS = [[1,"Inventory Management","Intermediate"],[2,"HTTP Server","Advanced"],[3,"PDF Merger","Beginner"],[4,"Documentation","Beginner"],[5,"Social Automation Simulator","Intermediate"],[6,"Top Movies","Beginner"],[7,"Real Estate","Intermediate"],[8,"Product Showcase","Beginner"],[9,"Text Adventure","Beginner"],[10,"Password Strength Checker","Beginner"],[11,"Travel Website","Intermediate"],[12,"Handwashing Analysis","Intermediate"],[13,"Number Guessing","Beginner"],[14,"Music Player","Intermediate"],[15,"Debugging Lab","Intermediate"],[16,"NATO Alphabet","Beginner"],[17,"Virtual Bookshelf","Beginner"],[18,"Music Time Machine","Intermediate"],[19,"Android App Store Analysis","Intermediate"],[20,"Habit Tracker","Intermediate"],[21,"Cookie Clicker Bot Simulator","Intermediate"],[22,"Landing Page","Beginner"],[23,"Admin Dashboard","Intermediate"],[24,"Dinosaur Game Bot Simulator","Intermediate"],[25,"Weather App","Intermediate"],[26,"Amazon Price Tracker Demo","Intermediate"],[27,"Distributed Systems Lab","Advanced"],[28,"File Organizer","Intermediate"],[29,"Data Visualization","Intermediate"],[30,"Snake","Intermediate"],[31,"Contact Form","Beginner"],[32,"Real Time Data Engine","Intermediate"],[33,"Hangman","Beginner"],[34,"Coffee Machine","Beginner"],[35,"Music Recommendation","Intermediate"],[36,"Programming Language Analysis","Intermediate"],[37,"Flask WTForms Demo","Intermediate"],[38,"Content Aggregator","Intermediate"],[39,"Email Automation","Intermediate"],[40,"Custom API","Intermediate"],[41,"Space Race Data","Intermediate"],[42,"Game Engine Lab","Advanced"],[43,"Facial Recognition Demo","Intermediate"],[44,"To Do Agenda","Intermediate"],[45,"Web Scraper","Intermediate"],[46,"AI Code Assistant","Intermediate"],[47,"Turtle Race","Beginner"],[48,"Image Compressor","Intermediate"],[49,"Rock Paper Scissors","Beginner"],[50,"Selenium Demo","Intermediate"],[51,"Weather Reporter","Intermediate"],[52,"Breakout","Intermediate"],[53,"Simple Alarm Clock","Beginner"],[54,"Weather API","Intermediate"],[55,"Learning Homepage","Beginner"],[56,"Basic Expense Tracker","Beginner"],[57,"Flight Club","Intermediate"],[58,"Password Generator","Beginner"],[59,"Percentage Calculator","Beginner"],[60,"Pomodoro Timer","Beginner"],[61,"News Website","Intermediate"],[62,"Education Platform","Intermediate"],[63,"GUI Quiz","Beginner"],[64,"Netflix Style UI","Intermediate"],[65,"NumPy Lab","Intermediate"],[66,"Registration Form","Beginner"],[67,"Secret Auction","Beginner"],[68,"NLP Lab","Intermediate"],[69,"House Prices Analysis","Intermediate"],[70,"Coffee WiFi Finder","Beginner"],[71,"Workout Tracker","Intermediate"],[72,"Image Color Extractor","Intermediate"],[73,"Web Automation Lab","Intermediate"],[74,"Robotics Simulator","Intermediate"],[75,"Birthday Wisher Simulator","Intermediate"],[76,"Business Website","Beginner"],[77,"Tic Tac Toe AI","Intermediate"],[78,"Seaborn Regression Plot","Beginner"],[79,"Tip Calculator","Beginner"],[80,"Roadmap","Intermediate"],[81,"Multi Thread Web Crawler","Advanced"],[82,"Financial Paper Trader","Advanced"],[83,"Flask Authentication","Intermediate"],[84,"Functional Contact Form","Intermediate"],[85,"ML Model Deployment","Advanced"],[86,"Ecommerce Product Page","Intermediate"],[87,"Snake Mail Merge","Intermediate"],[88,"Python Decorator Lab","Intermediate"],[89,"Blog Capstone","Intermediate"],[90,"Password Manager","Beginner"],[91,"Calculator","Beginner"],[92,"AI Resume Screener","Intermediate"],[93,"Blockchain Demo","Advanced"],[94,"Portfolio","Intermediate"],[95,"Smart File Organizer","Beginner"],[96,"Rain Notifier","Intermediate"],[97,"Escape the Maze","Beginner"],[98,"Sentiment Analyzer","Intermediate"],[99,"Computer Vision Lab","Intermediate"],[100,"Stock News Alert","Intermediate"],[101,"Google Trends Analysis","Intermediate"],[102,"Quiz","Beginner"],[103,"Restaurant","Intermediate"],[104,"Health Dashboard","Intermediate"],[105,"ISS Overhead Notifier","Intermediate"],[106,"Text to Morse Converter","Beginner"],[107,"Caesar Cipher","Beginner"],[108,"Type Flow","Intermediate"],[109,"Image Classification Lab","Intermediate"],[110,"Login UI","Beginner"],[111,"Resume Page","Beginner"],[112,"Text to Speech","Intermediate"],[113,"Pricing Table","Beginner"],[114,"Virtual Assistant","Intermediate"],[115,"Turtle Crossing","Intermediate"],[116,"Hello World","Beginner"],[117,"Conference Page","Intermediate"],[118,"REST API","Intermediate"],[119,"Reinforcement Learning Lab","Advanced"],[120,"Temperature Converter","Beginner"],[121,"URL Shortener","Intermediate"],[122,"Coffee Machine OOP","Beginner"],[123,"Cybersecurity Defense Simulator","Intermediate"],[124,"Name Card Website","Beginner"],[125,"Flight Deal Finder","Intermediate"],[126,"Counter","Beginner"],[127,"Major Salary Analysis","Intermediate"],[128,"Flash Cards","Beginner"],[129,"Police Data Analysis","Intermediate"],[130,"Online Shop","Intermediate"],[131,"Password Manager Pro","Intermediate"],[132,"Video Player","Intermediate"],[133,"Data Entry Bot Simulator","Intermediate"],[134,"Streaming UI","Intermediate"],[135,"Cloud File Storage Demo","Intermediate"],[136,"Survey Form","Beginner"],[137,"Mile to KM Converter","Beginner"],[138,"Video Downloader Demo","Intermediate"],[139,"Higher Lower","Beginner"],[140,"Basic To Do","Beginner"],[141,"Social Media Scheduler Simulator","Intermediate"],[142,"Canada Web Scraper","Intermediate"],[143,"Image Watermarker","Intermediate"],[144,"Treasure Island","Beginner"],[145,"Vocabulary Trainer","Beginner"],[146,"Pong","Intermediate"],[147,"Hirst Painting","Beginner"],[148,"Speed Tester","Intermediate"],[149,"Brand Name Generator","Beginner"],[150,"US State Game","Beginner"],[151,"Blackjack","Beginner"],[152,"Flagship AI Ecosystem","Advanced"],[153,"Real-Time Chat App","Advanced"],[154,"Kanban Project Manager","Advanced"],[155,"Full E-Commerce Store","Advanced"],[156,"Blog CMS with Editor","Advanced"],[157,"Expense Splitter Pro","Advanced"],[158,"Booking System","Advanced"],[159,"Learning Management System","Advanced"],[160,"Hospital Management System","Advanced"],[161,"School Management System","Advanced"],[162,"CRM Dashboard","Advanced"],[163,"Task Automation Workflow Builder","Advanced"],[164,"Markdown Notes App Pro","Advanced"],[165,"Code Snippet Manager","Advanced"],[166,"API Testing Client","Advanced"],[167,"SQL Database Playground","Advanced"],[168,"Regex Playground Pro","Advanced"],[169,"JSON Formatter Pro","Advanced"],[170,"Color Palette Studio","Advanced"],[171,"Image Editor Pro","Advanced"],[172,"Audio Editor","Advanced"],[173,"Video Player Pro","Advanced"],[174,"Music Streaming App","Advanced"],[175,"Podcast Player","Advanced"],[176,"News Aggregator Pro","Advanced"],[177,"Weather Dashboard Pro","Advanced"],[178,"Stock Market Dashboard","Advanced"],[179,"Crypto Portfolio Tracker","Advanced"],[180,"Fitness Coach App","Advanced"],[181,"Diet Planner Pro","Advanced"],[182,"Travel Planner Pro","Advanced"],[183,"Recipe Manager Pro","Advanced"],[184,"Event Ticket Booking","Advanced"],[185,"Movie Booking System","Advanced"],[186,"Hotel Booking System","Advanced"],[187,"Cab Booking Simulator","Advanced"],[188,"Food Delivery App","Advanced"],[189,"Grocery Delivery App","Advanced"],[190,"Real Estate Portal Pro","Advanced"],[191,"Job Portal","Advanced"],[192,"Freelancer Marketplace","Advanced"],[193,"Social Media App","Advanced"],[194,"Forum Discussion Board","Advanced"],[195,"Quiz Platform Pro","Advanced"],[196,"Survey Builder Pro","Advanced"],[197,"Form Builder Drag-Drop","Advanced"],[198,"Whiteboard Drawing App","Advanced"],[199,"Chess Game with AI","Advanced"],[200,"TOUSI Command Center","Advanced"]];
var AGENTS = [
["Prestige","LinkedIn","registry"],["Privé","WhatsApp","registry"],["Signature","Email","registry"],
["Gallery","Instagram","planned"],["Foundry","Factory","planned"],["Cinema","YouTube","planned"],
["Society","Facebook","planned"],["Capital","Finance","planned"],["Estate","Home","planned"],
["Herald","X / Twitter","planned"],["Boutique","Shopping","planned"],["Odyssey","Travel","planned"],
["Architect","Coding","planned"],["Sentinel","Security","planned"],["Chronicle","News","planned"],
["Vitality","Health","planned"],["Symphony","Music","planned"],["Academy","Study","planned"],
["Portrait","Photo","planned"],["Gourmet","Recipe","planned"],["Archive","Document","planned"],
["Atelier","Design","planned"],["Atmosphere","Weather","planned"],["Rosetta","Translation","planned"],
["Maestro","Task","planned"]
];
function $(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
function storeGet(k){try{return window.localStorage.getItem(k);}catch(e){return null;}}
function storeSet(k,v){try{window.localStorage.setItem(k,v);}catch(e){}}
function storeDel(k){try{window.localStorage.removeItem(k);}catch(e){}}

/* Theme */
var themeBtn=$("themeBtn");
function applyTheme(t){
  if(t==="light"){document.body.classList.add("light");themeBtn.textContent="Dark theme";}
  else{document.body.classList.remove("light");themeBtn.textContent="Light theme";}
}
applyTheme(storeGet("tousi200-theme")||"dark");
themeBtn.addEventListener("click",function(){
  var next=document.body.classList.contains("light")?"dark":"light";
  applyTheme(next);storeSet("tousi200-theme",next);
});

/* Clock */
function tickClock(){
  var d=new Date();
  function p(n){return (n<10?"0":"")+n;}
  $("clock").textContent=p(d.getHours())+":"+p(d.getMinutes())+":"+p(d.getSeconds());
  $("dateline").textContent=d.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
}
tickClock();setInterval(tickClock,1000);

/* Explorer */
var state={level:"All",query:"",sort:"numAsc"};
function filtered(){
  var q=state.query.trim().toLowerCase();
  var list=PROJECTS.filter(function(p){
    if(state.level!=="All"&&p[2]!==state.level)return false;
    if(!q)return true;
    return p[1].toLowerCase().indexOf(q)>-1||String(p[0])===q||("#"+p[0])===q;
  });
  list=list.slice();
  if(state.sort==="numAsc")list.sort(function(a,b){return a[0]-b[0];});
  else if(state.sort==="numDesc")list.sort(function(a,b){return b[0]-a[0];});
  else if(state.sort==="nameAsc")list.sort(function(a,b){return a[1].localeCompare(b[1])||a[0]-b[0];});
  else if(state.sort==="nameDesc")list.sort(function(a,b){return b[1].localeCompare(a[1])||a[0]-b[0];});
  return list;
}
function renderProjects(){
  var list=filtered();
  var html=list.map(function(p){
    var mile="";
    if(p[0]===152)mile='<span class="mile">MILESTONE - ORIGINAL 152 COMPLETE</span>';
    if(p[0]===200)mile='<span class="mile">CAPSTONE - YOU ARE HERE</span>';
    if(p[0]===153)mile='<span class="mile">ADVANCED 48 STARTS HERE</span>';
    return '<article class="pcard'+(mile?" milestone":"")+'" data-num="'+p[0]+'" data-level="'+esc(p[2])+'">'
      +'<span class="num">PROJECT #'+p[0]+'</span>'
      +'<span class="name">'+esc(p[1])+'</span>'+mile
      +'<span class="badge '+esc(p[2])+'">'+esc(p[2])+'</span></article>';
  }).join("");
  $("projectGrid").innerHTML=html;
  $("noResults").hidden=list.length!==0;
  $("resultCount").textContent="Showing "+list.length+" of 200";
}
$("search").addEventListener("input",function(e){state.query=e.target.value;renderProjects();});
Array.prototype.forEach.call(document.querySelectorAll(".chip"),function(chip){
  chip.addEventListener("click",function(){
    Array.prototype.forEach.call(document.querySelectorAll(".chip"),function(c){c.classList.remove("active");});
    chip.classList.add("active");
    state.level=chip.getAttribute("data-level");
    renderProjects();
  });
});
$("sortSel").addEventListener("change",function(e){state.sort=e.target.value;renderProjects();});
$("resetBtn").addEventListener("click",function(){
  state={level:"All",query:"",sort:"numAsc"};
  $("search").value="";$("sortSel").value="numAsc";
  Array.prototype.forEach.call(document.querySelectorAll(".chip"),function(c){
    c.classList.toggle("active",c.getAttribute("data-level")==="All");
  });
  renderProjects();
});
renderProjects();

/* Agents - status simulated */
$("agentGrid").innerHTML=AGENTS.map(function(a){
  var label=a[2]==="registry"?"In registry - status simulated":"Planned - status simulated";
  return '<div class="acard"><strong>'+esc(a[0])+'</strong><span class="role">'+esc(a[1])+' agent</span>'
    +'<span class="astatus '+esc(a[2])+'">'+esc(label)+'</span></div>';
}).join("");
$("agentSimCount").textContent=String(AGENTS.length);

/* Simulated system stats */
var cpuHist=[];
function rand(min,max){return min+Math.random()*(max-min);}
function drawSpark(){
  var c=$("spark");if(!c||!c.getContext)return;
  var ctx;try{ctx=c.getContext("2d");}catch(e){return;}
  if(!ctx)return;
  var w=c.width,h=c.height;
  ctx.clearRect(0,0,w,h);
  ctx.strokeStyle="rgba(120,170,210,.25)";ctx.lineWidth=1;
  for(var i=1;i<4;i++){ctx.beginPath();ctx.moveTo(0,h*i/4);ctx.lineTo(w,h*i/4);ctx.stroke();}
  if(cpuHist.length<2)return;
  ctx.strokeStyle="#38d6e8";ctx.lineWidth=2.5;ctx.beginPath();
  cpuHist.forEach(function(v,idx){
    var x=idx/(39)*w;var y=h-(v/100)*(h-10)-5;
    if(idx===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  });
  ctx.stroke();
}
var startedAt=Date.now();
function tickStats(){
  var cpu=Math.round(rand(18,72));
  var ram=Math.round(rand(38,78));
  var disk=64;
  var net=Math.round(rand(12,88));
  cpuHist.push(cpu);if(cpuHist.length>40)cpuHist.shift();
  $("cpuVal").textContent=cpu+"% (simulated)";$("cpuBar").style.width=cpu+"%";
  $("ramVal").textContent=ram+"% (simulated)";$("ramBar").style.width=ram+"%";
  $("diskVal").textContent=disk+"% (simulated)";$("diskBar").style.width=disk+"%";
  $("netVal").textContent=net+" Mbps (simulated)";$("netBar").style.width=Math.min(100,net)+"%";
  var secs=Math.floor((Date.now()-startedAt)/1000);
  var mm=Math.floor(secs/60),ss=secs%60;
  $("uptime").textContent=(mm<10?"0":"")+mm+":"+(ss<10?"0":"")+ss;
  drawSpark();
}
tickStats();setInterval(tickStats,1600);

/* Rule-based assistant - TOUSI, female, Hinglish */
function counts(){
  var c={Beginner:0,Intermediate:0,Advanced:0};
  PROJECTS.forEach(function(p){c[p[2]]++;});
  return c;
}
function findProject(num){
  for(var i=0;i<PROJECTS.length;i++)if(PROJECTS[i][0]===num)return PROJECTS[i];
  return null;
}
function answer(raw){
  var q=" "+String(raw).toLowerCase().replace(/[^a-z0-9# ]/g," ")+" ";
  var c=counts();
  function has(){for(var i=0;i<arguments.length;i++)if(q.indexOf(arguments[i])>-1)return true;return false;}
  var numMatch=q.match(/#?\s*(\d{1,3})\b/);
  if(has("tum kaun","kaun ho","who are you","tousi kaun","your name","tumhara naam")){
    return "Main TOUSI hu, Boss ki assistant. Main rule-based hu aur isi page ke andar offline chalti hu - koi cloud LLM nahi hu. Projects, counts, agents aur roadmap ke baare me jo puchoge, main bataungi.";
  }
  if(has("hello"," hi ","hey","salam","assalam","namaste")){
    return "Hello Boss, main TOUSI hu. Main aapko 200 projects, 25 agents aur 280 roadmap ki jaankari dungi. Kuch puchiye, main bataungi.";
  }
  if(has("roadmap","280","250","cyber","security project","aage kya","next kya","plan kya")){
    return "Roadmap seedha hai Boss: 152 original complete, phir 48 Advanced milakar 200 - ye page hi #200 capstone hai. Uske baad 50 Cybersecurity (#201 to #250) aur 30 AI (#251 to #280). Total 280. Abhi progress 200/280, matlab 71%.";
  }
  if(has("agent","roster","prestige","sentinel","maestro")){
    return "TOUSI ke 25 agents hai Boss: "+AGENTS.map(function(a){return a[0]+" ("+a[1]+")";}).join(", ")+". Upar roster panel me sab dikh rahe hai, lekin unka status simulated hai - main live status ka jhootha daava nahi karungi.";
  }
  if(has("beginner")){
    return "Beginner projects "+c.Beginner+" hai Boss. Explorer me Beginner filter dabao, main wahi 54 dikhaungi - jaise #3 PDF Merger aur #10 Password Strength Checker.";
  }
  if(has("intermediate")){
    return "Intermediate projects "+c.Intermediate+" hai Boss - sabse bada group yahi hai. Explorer me Intermediate filter se saare 89 dekh sakte ho.";
  }
  if(has("advanced")){
    return "Advanced projects kul "+c.Advanced+" hai Boss: original 152 me 9, aur naye Advanced 48 (#153 to #200) milakar 57. Ye #200 TOUSI Command Center usi series ka capstone hai.";
  }
  if(has("kitne","count","total","kul","how many")){
    return "Kul 200 projects hai Boss: Beginner "+c.Beginner+", Intermediate "+c.Intermediate+", Advanced "+c.Advanced+" (9 original + 48 naye). 152 original ke baad Advanced 48 ne 200 pura kiya.";
  }
  if(has("152")){
    return "#152 Flagship AI Ecosystem hai Boss - original 152 ka aakhri project, Advanced level. Wahi se Advanced 48 shuru hua aur #200 par aakar 200 pura hua.";
  }
  if(has("200","capstone","command center","ye page","is page")){
    return "#200 TOUSI Command Center hai Boss - Advanced 48 ka final capstone aur aap abhi wahi dekh rahe ho. Isme saare 200 projects, 25 agents ka roster (status simulated), simulated system stats aur main - rule-based TOUSI - sab ek jagah hai.";
  }
  if(has("boss","builder","kisne banaya","credit","toufiq","founder")){
    return "Ye sab Boss ne banaya hai - Built by MITHAIGHAR TOUFIQ. Main TOUSI hu, Boss ki assistant, aur main unke 280 project plan ka hissa hu.";
  }
  if(has("cpu","ram","stats","system","uptime")){
    return "Upar system stats panel hai Boss, lekin woh simulated hai - main asal CPU ya RAM nahi padh sakti, aur jhootha live daava nahi karungi. Sirf session uptime asal hai, jo is page ke khulne se gin raha hai.";
  }
  if(has("search","dhundo","find","kahan hai")){
    return "Explorer ke search box me project ka naam ya number likho Boss, main turant filter kar dungi. Level ke chips se Beginner, Intermediate ya Advanced bhi chaan sakte ho.";
  }
  if(has("help","madad","kya kar sakti","kya puchu")){
    return "Main ye bataungi Boss: kul kitne projects hai, Beginner/Intermediate/Advanced counts, 25 agents kaun hai, 280 roadmap, ya koi specific project number - jaise pucho Project 42 kya hai. Main rule-based hu, isliye seedha sawaal puchoge toh sahi jawab dungi.";
  }
  if(numMatch){
    var n=parseInt(numMatch[1],10);
    var p=findProject(n);
    if(p)return "Project #"+p[0]+" hai: "+p[1]+" ("+p[2]+"). Explorer me "+n+" search karoge toh main wahi card dikhaungi.";
    if(n>200&&n<=250)return "Project #"+n+" abhi roadmap me hai Boss - Cybersecurity 50 series (#201 to #250) me aayega. Abhi 200 tak complete hai.";
    if(n>250&&n<=280)return "Project #"+n+" AI 30 series (#251 to #280) me aayega Boss. Abhi 200 tak complete hai.";
  }
  var nameHit=null;
  PROJECTS.forEach(function(p){if(!nameHit&&q.indexOf(p[1].toLowerCase())>-1)nameHit=p;});
  if(nameHit)return nameHit[1]+" project #"+nameHit[0]+" hai Boss, "+nameHit[2]+" level. Explorer me naam search karoge toh card mil jayega.";
  return "Samajh nahi aaya Boss, main rule-based hu isliye har baat nahi samajhti. Projects ke count, level, agents, roadmap 280, ya koi project number pucho - main sahi jawab dungi. Help likhoge toh main options bataungi.";
}
var history=[];
try{
  var saved=JSON.parse(storeGet("tousi200-chat")||"[]");
  if(Array.isArray(saved))history=saved.filter(function(m){return m&&typeof m.text==="string"&&(m.who==="user"||m.who==="tousi");}).slice(-40);
}catch(e){history=[];}
function renderChat(){
  $("chatBox").innerHTML=history.map(function(m){
    return '<div class="msg '+m.who+'"><span class="who">'+(m.who==="tousi"?"TOUSI":"BOSS")+'</span>'+esc(m.text)+'</div>';
  }).join("");
  $("chatBox").scrollTop=$("chatBox").scrollHeight;
}
function saveChat(){storeSet("tousi200-chat",JSON.stringify(history.slice(-40)));}
function ask(text){
  var t=String(text||"").trim();
  if(!t)return;
  history.push({who:"user",text:t});
  history.push({who:"tousi",text:answer(t)});
  if(history.length>60)history=history.slice(-60);
  saveChat();renderChat();
}
if(history.length===0){
  history.push({who:"tousi",text:"Assalamu Alaikum Boss, main TOUSI hu, Boss ki assistant. 200 projects complete ho gaye hai aur ye mera Command Center hai. Kuch puchiye, main bataungi."});
  saveChat();
}
renderChat();
$("chatForm").addEventListener("submit",function(e){
  e.preventDefault();
  ask($("chatInput").value);
  $("chatInput").value="";
});
Array.prototype.forEach.call(document.querySelectorAll(".quick"),function(b){
  b.addEventListener("click",function(){ask(b.getAttribute("data-q"));});
});
$("clearChat").addEventListener("click",function(){
  history=[{who:"tousi",text:"Chat saaf kar di hai Boss. Main TOUSI hu - kuch puchiye, main bataungi."}];
  storeDel("tousi200-chat");saveChat();renderChat();
});
window.__TOUSI200__={projects:PROJECTS,agents:AGENTS,answer:answer,counts:counts};
})();
