/* بچوں کے تحفے: بڑی سرگرمیاں (تقریباً دو منٹ) — فٹبال، خانے، جوڑی، پینسلیں، مسجد رنگ، گنتی، چھانٹی، لکیر */
const KG={i:0,fails:{},done:false,
fail(k){const n=this.fails[k]=(this.fails[k]||0)+1;return n>=3?`<p class="kids-pace">🤲 کوئی بات نہیں! استاد یا امی ابو کے ساتھ دوبارہ سنیں، پھر پڑھیں۔</p>`:""},
mix(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1])},
r(a){return a[Math.floor(Math.random()*a.length)]},
css:`<style>
.kg-wrap{position:relative;overflow:hidden;border-radius:20px;padding:14px;background:linear-gradient(180deg,#bfe9ff,#eafff2);color:#173b3f}
.kg-prog{height:14px;background:#fff;border-radius:99px;overflow:hidden;margin:8px 0}.kg-prog i{display:block;height:100%;background:linear-gradient(90deg,#f6c453,#39b36b);transition:width .5s}
.kg-big{font-size:1.25rem;font-weight:800;margin:6px 0}.kg-btn{font-size:1.7rem;min-width:74px;min-height:66px;margin:5px;border:3px solid #fff;border-radius:18px;background:#fff;box-shadow:0 4px 0 #c9d8d3;cursor:pointer}
.kg-btn:active{transform:translateY(3px);box-shadow:none}.kg-btn.sel{outline:4px solid #f6c453}.kg-btn.ok{background:#b9f2c8}.kg-btn:disabled{opacity:.55}
.kg-field{position:relative;height:340px;border-radius:18px;background:repeating-linear-gradient(180deg,#57b368 0 42px,#4da75e 42px 84px);overflow:hidden}
.kg-gate{position:absolute;top:12px;transform:translateX(-50%);width:84px;height:84px;border:5px solid #fff;border-bottom:none;border-radius:14px 14px 0 0;background:rgba(255,255,255,.25);font-size:2.6rem;display:flex;align-items:center;justify-content:center;color:#fff;text-shadow:0 2px 3px #0008}
.kg-ball{position:absolute;bottom:14px;transform:translateX(-50%);font-size:3.4rem;transition:left .45s,bottom .8s;filter:drop-shadow(0 6px 4px #0005)}
.kg-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.kg-slot{min-height:74px;border:3px dashed #8bb8ad;border-radius:16px;background:#fff9;font-size:2.2rem;display:flex;align-items:center;justify-content:center;color:#b9c9c4;cursor:pointer}
.kg-slot.full{border-style:solid;color:#fff}
.kg-cols{display:flex;justify-content:space-between;gap:12px}.kg-col{display:flex;flex-direction:column;gap:8px;flex:1}
.kg-sky{position:relative;height:210px;border-radius:18px;background:repeating-linear-gradient(180deg,#19b6c9 0 30px,#0e8fb5 30px 60px);overflow:hidden}
.kg-pencil{position:absolute;top:8px;left:50%;transform:translateX(-50%);font-size:4.6rem;transition:top .8s}
.kg-cups{display:flex;justify-content:space-around;margin-top:10px}.kg-cup{width:72px;min-height:96px;border-radius:8px 8px 18px 18px;border:4px solid #fff;color:#fff;font-size:1.8rem;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:4px}
.kg-cup small{font-size:.95rem;letter-spacing:2px;min-height:20px}
.kg-pal{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:10px 0}.kg-swatch{width:52px;height:52px;border-radius:50%;border:4px solid #fff;box-shadow:0 3px 6px #0003;cursor:pointer}.kg-swatch.sel{outline:4px solid #173b3f}
.kg-part{cursor:pointer;stroke:#173b3f;stroke-width:3}
@keyframes kgshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}.kg-shake{animation:kgshake .3s 2}
</style>`,
head(title,n,total){return `${this.css}<div class="kg-wrap"><p class="kg-big">${title}</p><div class="kg-prog"><i style="width:${Math.round(n/total*100)}%"></i></div><p><span class="num">${n}</span> / <span class="num">${total}</span> ⭐</p>`},
win(){if(this.done)return;this.done=true;S.kidsGift=S.kidsGift||{};if((S.kidsGift[this.i]||0)<5){S.kidsGift[this.i]=5;addPoints(3);save()}this.say("🌟 ماشاء اللہ! سرگرمی مکمل ہو گئی، تحفہ مل گیا!")},
say(t){const e=document.getElementById("kgMsg");if(e)e.textContent=t},
letters(){return QAIDA[0].items.map(x=>x.g)},
start(i){const box=this.box=document.getElementById("kgame");if(!box)return;this.i=i;this.done=false;
 const k=i%8;
 if(k===0)this.football();else if(k===1)this.boxes();else if(k===2)this.match();
 else if(k===3)this.pencils();else if(k===4)this.mosque();else if(k===5)this.count();
 else if(k===6)this.sort();else this.trace()},

/* 1) فٹبال: اوپر لائن میں آپشن، نیچے بٹن، گیند اوپر جائے */
football(){const all=this.letters();let round=0,score=0;const total=10;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head("⚽ فٹبال مکمل!",total,total)+`<p class="kg-big">گول: <span class="num">${score}</span> / <span class="num">${total}</span></p></div>`;this.win();return}
  const target=all[(this.i+round)%all.length];
  const opts=this.mix([target,...this.mix(all.filter(x=>x!==target)).slice(0,2)]);
  const lanes=[18,50,82];
  this.box.innerHTML=this.head(`⚽ گیند کو «${target}» والے دروازے میں بھیجو`,round,total)+
  `<div class="kg-field">${opts.map((o,n)=>`<div class="kg-gate" style="left:${lanes[n]}%">${o}</div>`).join("")}<div class="kg-ball" id="kgBall" style="left:50%">⚽</div></div>
   <div>${opts.map((o,n)=>`<button type="button" class="kg-btn" data-n="${n}">${o}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{const n=+b.dataset.n,ball=document.getElementById("kgBall");
   this.box.querySelectorAll(".kg-btn").forEach(x=>x.disabled=true);
   ball.style.left=lanes[n]+"%";setTimeout(()=>{ball.style.bottom="235px"},470);
   const good=opts[n]===target;if(good)score++;
   setTimeout(()=>{this.say(good?"⚽ گول! شاباش!":"اچھی کوشش! اگلی گیند آ رہی ہے");round++;draw()},1450)})};
 draw()},

/* 2) خانے بھرنا: نیچے ٹکڑے، اوپر خانے */
boxes(){const all=this.letters().slice(0,10);const cols=["#ef5d5d","#f59e0b","#39b36b","#0ea5b7","#7c5cd6","#ec4899","#22a06b","#f97316","#3b82f6","#a16207"];
 let filled=0,sel=null;
 this.box.innerHTML=this.head("🧩 ہر حرف کو اس کے خانے میں رکھو",0,10)+
 `<div class="kg-grid">${all.map((g,n)=>`<div class="kg-slot" data-n="${n}">${g}</div>`).join("")}</div>
  <p class="kg-big">نیچے سے حرف چنو، پھر اوپر اس کا خانہ دباؤ</p>
  <div>${this.mix(all.map((g,n)=>[g,n])).map(([g,n])=>`<button type="button" class="kg-btn" data-n="${n}" style="background:${cols[n]};color:#fff">${g}</button>`).join("")}</div></div>`;
 const upd=()=>{const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(filled*10)+"%"};
 this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{this.box.querySelectorAll(".kg-btn").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");sel=b});
 this.box.querySelectorAll(".kg-slot").forEach(s=>s.onclick=()=>{if(!sel||s.classList.contains("full"))return;
  if(sel.dataset.n===s.dataset.n){s.classList.add("full");s.style.background=cols[+s.dataset.n];sel.disabled=true;sel.classList.remove("sel");sel=null;filled++;upd();this.say("⭐ شاباش! خانہ بھر گیا");if(filled===10)this.win()}
  else{s.classList.add("kg-shake");setTimeout(()=>s.classList.remove("kg-shake"),650);this.say("یہ خانہ دوسرے حرف کا ہے، دوبارہ دیکھو")}})}, 

/* 3) جوڑی ملاؤ: ستارے گن کر نمبر سے ملاؤ */
match(){const nums=[1,2,3,4,5,6,7,8];let left=null,done=0;
 const cols=["#ef5d5d","#f59e0b","#39b36b","#0ea5b7","#7c5cd6","#ec4899","#f97316","#3b82f6"];
 this.box.innerHTML=this.head("🧠 ستارے گنو اور صحیح نمبر سے ملاؤ",0,8)+
 `<div class="kg-cols"><div class="kg-col">${this.mix(nums).map(n=>`<button type="button" class="kg-btn" data-side="l" data-n="${n}" style="font-size:1.15rem">${"⭐".repeat(n)}</button>`).join("")}</div>
  <div class="kg-col">${this.mix(nums).map(n=>`<button type="button" class="kg-btn" data-side="r" data-n="${n}"><span class="num">${n}</span></button>`).join("")}</div></div></div>`;
 this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(b.disabled)return;
  if(b.dataset.side==="l"){this.box.querySelectorAll('[data-side="l"]').forEach(x=>x.classList.remove("sel"));b.classList.add("sel");left=b;return}
  if(!left){this.say("پہلے ستارے والا خانہ چنو");return}
  if(left.dataset.n===b.dataset.n){const c=cols[+b.dataset.n-1];left.style.background=b.style.background=c;left.style.color=b.style.color="#fff";left.disabled=b.disabled=true;left=null;done++;
   const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(done/8*100)+"%";this.say("⭐ جوڑی مل گئی!");if(done===8)this.win()}
  else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say("گن کر دوبارہ دیکھو")}})}, 

/* 4) پینسلیں: اوپر سے گرتی پینسل صحیح ڈبے میں */
pencils(){const cups=[["#ef4444","لال"],["#f97316","نارنجی"],["#22c55e","ہرا"],["#3b82f6","نیلا"]];
 let round=0;const total=12,counts=[0,0,0,0];
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head("✏️ ساری پینسلیں ڈبوں میں!",total,total)+`<div class="kg-cups">${cups.map((c,n)=>`<div class="kg-cup" style="background:${c[0]}"><small>${"✏️".repeat(counts[n])}</small><span class="num">${counts[n]}</span></div>`).join("")}</div></div>`;this.win();return}
  const cur=Math.floor(Math.random()*4);
  this.box.innerHTML=this.head(`✏️ ${cups[cur][1]} پینسل اسی رنگ کے ڈبے میں گراؤ`,round,total)+
  `<div class="kg-sky"><div class="kg-pencil" id="kgPen" style="color:${cups[cur][0]};text-shadow:0 0 0 ${cups[cur][0]}">✏️</div></div>
   <div class="kg-cups">${cups.map((c,n)=>`<button type="button" class="kg-cup" data-n="${n}" style="background:${c[0]}"><small>${"✏️".repeat(counts[n])}</small><span class="num">${counts[n]}</span></button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-cup").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
   if(n!==cur){b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say("یہ ڈبہ دوسرے رنگ کا ہے");return}
   this.box.querySelectorAll(".kg-cup").forEach(x=>x.disabled=true);
   const pen=document.getElementById("kgPen");pen.style.left=(14+n*24)+"%";pen.style.top="130px";
   counts[n]++;round++;setTimeout(()=>{this.say("⭐ پینسل ڈبے میں گر گئی!");draw()},900)})};
 draw()},

/* 5) مسجد میں رنگ بھرو */
mosque(){const palette=["#ef4444","#f97316","#f6c453","#39b36b","#0ea5b7","#3b82f6","#7c5cd6","#ec4899"];
 let colour=palette[3];const painted=new Set();
 const part=(id,shape)=>shape.replace("/>",` class="kg-part" data-p="${id}" fill="#ffffff"/>`);
 this.box.innerHTML=this.head("🕌 مسجد میں خوبصورت رنگ بھرو",0,12)+
 `<div class="kg-pal">${palette.map(c=>`<button type="button" class="kg-swatch${c===colour?" sel":""}" data-c="${c}" style="background:${c}" aria-label="رنگ"></button>`).join("")}</div>
  <svg viewBox="0 0 340 300" style="width:100%;max-width:380px;background:linear-gradient(#bfe9ff,#eafff2);border-radius:18px">
   ${part("sun",'<circle cx="292" cy="42" r="24"/>')}
   ${part("cloud1",'<ellipse cx="58" cy="42" rx="38" ry="17"/>')}
   ${part("cloud2",'<ellipse cx="238" cy="34" rx="32" ry="14"/>')}
   ${part("crescent",'<path d="M186 18a20 20 0 1 0 14 34 24 24 0 1 1-14-34z"/>')}
   ${part("dome",'<path d="M170 58c34 22 48 44 50 72H120c2-28 16-50 50-72z"/>')}
   ${part("minaretL",'<rect x="52" y="92" width="30" height="128" rx="8"/>')}
   ${part("minaretR",'<rect x="258" y="92" width="30" height="128" rx="8"/>')}
   ${part("topL",'<path d="M67 58l24 36H43z"/>')}
   ${part("topR",'<path d="M273 58l24 36h-48z"/>')}
   ${part("walls",'<rect x="102" y="130" width="136" height="92" rx="8"/>')}
   ${part("door",'<path d="M170 158c16 12 22 24 22 64h-44c0-40 6-52 22-64z"/>')}
   ${part("ground",'<rect x="24" y="222" width="292" height="46" rx="16"/>')}
  </svg>
  <p class="kg-big">پہلے رنگ چنو، پھر مسجد کے حصے کو دباؤ</p></div>`;
 this.box.querySelectorAll(".kg-swatch").forEach(b=>b.onclick=()=>{colour=b.dataset.c;this.box.querySelectorAll(".kg-swatch").forEach(x=>x.classList.toggle("sel",x===b))});
 this.box.querySelectorAll(".kg-part").forEach(p=>p.onclick=()=>{p.setAttribute("fill",colour);painted.add(p.dataset.p);
  const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(painted.size/12*100)+"%";
  this.say(painted.size>=12?"🕌 ماشاء اللہ! مسجد رنگین ہو گئی":"⭐ خوبصورت! اور حصے رنگو");
  if(painted.size>=12)this.win()})},

/* 6) گنتی: دس بار */
count(){let round=0;const total=10;const things=["⭐","🌸","🍎","🐦","🌙","🍊","🦋","🐟","🌹","⚽"];
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head("⭐ گنتی مکمل!",total,total)+"</div>";this.win();return}
  const n=3+Math.floor(Math.random()*10),thing=things[round%things.length];
  const opts=this.mix([n,n+1,Math.max(1,n-1)]);
  this.box.innerHTML=this.head("⭐ گن کر صحیح نمبر دباؤ",round,total)+
  `<div style="font-size:2.5rem;line-height:1.5;word-break:break-all">${thing.repeat(n)}</div>
   <div>${opts.map(o=>`<button type="button" class="kg-btn" data-n="${o}"><span class="num">${o}</span></button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(+b.dataset.n===n){round++;this.say("⭐ شاباش! صحیح گنا");draw()}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say("آہستہ آہستہ دوبارہ گنو")}})};
 draw()},

/* 7) رنگ چھانٹی: چیز صحیح ڈبے میں */
sort(){const boxes=[["#ef4444","لال"],["#3b82f6","نیلا"],["#22c55e","ہرا"],["#f6c453","پیلا"]];
 const items=[["🍎",0],["🫐",1],["🍏",2],["🍌",3],["🍓",0],["🐳",1],["🥒",2],["🍋",3],["🌹",0],["🦋",1],["🌿",2],["⭐",3]];
 let round=0;const total=items.length;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head("🧺 ساری چیزیں ڈبوں میں!",total,total)+"</div>";this.win();return}
  const [emoji,good]=items[round];
  this.box.innerHTML=this.head("🧺 یہ چیز کس رنگ کے ڈبے میں جائے گی؟",round,total)+
  `<div class="kg-sky" style="height:150px"><div class="kg-pencil" id="kgItem">${emoji}</div></div>
   <div class="kg-cups">${boxes.map((c,n)=>`<button type="button" class="kg-cup" data-n="${n}" style="background:${c[0]}">${c[1]}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-cup").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
   if(n!==good){b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say("رنگ دیکھ کر دوبارہ چنو");return}
   this.box.querySelectorAll(".kg-cup").forEach(x=>x.disabled=true);
   const it=document.getElementById("kgItem");it.style.left=(14+n*24)+"%";it.style.top="82px";
   round++;setTimeout(()=>{this.say("⭐ شاباش! ڈبے میں چلی گئی");draw()},850)})};
 draw()},

/* 8) لکیر پر انگلی: حرف/نمبر پر لکھو */
trace(){const chars=["ا","ب","ت","١","٢","٣"];let round=0;const total=chars.length;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head("✍️ لکھنا مکمل!",total,total)+"</div>";this.win();return}
  this.box.innerHTML=this.head(`✍️ انگلی سے «${chars[round]}» پر لکیر چلاؤ`,round,total)+
  `<canvas width="320" height="260" style="max-width:100%;background:#fff;border-radius:16px;touch-action:none"></canvas>
   <div><button type="button" class="kg-btn" id="kgNext" disabled style="font-size:1.2rem">اگلا ➜</button></div></div>`;
  const c=this.box.querySelector("canvas"),x=c.getContext("2d");let down=false,ink=0,last=null;
  x.font="190px serif";x.textAlign="center";x.fillStyle="#dcebe6";x.fillText(chars[round],160,205);
  x.fillStyle="#8bb8ad";for(let a=0;a<12;a++){x.beginPath();x.arc(40+a*22,238,4,0,7);x.fill()}
  const at=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height]};
  c.onpointerdown=e=>{down=true;last=at(e);x.beginPath();x.moveTo(...last)};
  c.onpointermove=e=>{if(!down)return;const p=at(e);x.lineTo(...p);x.strokeStyle="#d2a02c";x.lineWidth=9;x.lineCap="round";x.stroke();
   ink+=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p;
   if(ink>260){const nb=document.getElementById("kgNext");if(nb&&nb.disabled){nb.disabled=false;this.say("⭐ شاباش! اب اگلا دباؤ")}}};
  c.onpointerup=c.onpointercancel=()=>{down=false};
  document.getElementById("kgNext").onclick=()=>{round++;draw()}};
 draw()}
};
Practice.kidsGift=function(i){i=+i||0;/* ٹیسٹ: تحفہ بھی کھلا */const act=KIDS_ACTS[i%8];
 setTimeout(()=>KG.start(i),0);
 return `<main class="kids-home"><div class="row"><button class="btn ghost sm" onclick="go('learn','kids')">${icon("back")}</button><h2 class="grow">🎁 ${S.lang==="ur"?act[1]:act[2]}</h2></div>
 <section class="card" style="text-align:center"><div id="kgame"></div><p id="kgMsg" class="kids-pace" aria-live="polite"></p></section></main>`};
