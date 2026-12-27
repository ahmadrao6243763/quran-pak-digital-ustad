/* بچوں کے تحفے: بڑی سرگرمیاں (تقریباً دو منٹ) — فٹبال، خانے، جوڑی، پینسلیں، مسجد رنگ، گنتی، چھانٹی، لکیر */
const KG={i:0,fails:{},done:false,
fail(k){const n=this.fails[k]=(this.fails[k]||0)+1;return n>=3?`<p class="kids-pace">🤲 کوئی بات نہیں! استاد یا امی ابو کے ساتھ دوبارہ سنیں، پھر پڑھیں۔</p>`:""},
mix(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1])},
r(a){return a[Math.floor(Math.random()*a.length)]},
css:`<style>
.kg-wrap{position:relative;overflow:hidden;border-radius:24px;padding:16px;color:#173b3f;box-shadow:inset 0 0 0 3px #ffffff88,0 10px 24px #0002;background:linear-gradient(180deg,#aee6ff,#eafff2)}
.kg-wrap>*{position:relative;z-index:1}
.kg-decor{position:absolute!important;inset:0;z-index:0!important;pointer-events:none;font-size:2rem;opacity:.9}
.kg-decor i{position:absolute;font-style:normal;animation:kgfloat 3.2s ease-in-out infinite;filter:drop-shadow(0 3px 3px #0003)}
.kg-decor i:nth-child(1){top:6px;inset-inline-start:8px}.kg-decor i:nth-child(2){top:10px;inset-inline-end:10px;animation-delay:.7s}
.kg-decor i:nth-child(3){bottom:8px;inset-inline-start:12px;animation-delay:1.3s}.kg-decor i:nth-child(4){bottom:10px;inset-inline-end:12px;animation-delay:1.9s}
@keyframes kgfloat{50%{transform:translateY(-8px) rotate(-4deg)}}
.kg-scene-football{background:linear-gradient(180deg,#7ed0ff 0,#c9f2ff 34%,#8fe3a8 100%)}
.kg-scene-boxes{background:linear-gradient(180deg,#ffe3f1,#fff6d9 55%,#dff6ff)}
.kg-scene-match{background:linear-gradient(180deg,#20306e,#4b3f8f 55%,#7c5cd6);color:#fff}
.kg-scene-pencils{background:linear-gradient(180deg,#fff1c9,#ffe0ec 60%,#e2f4ff)}
.kg-scene-mosque{background:linear-gradient(180deg,#ffd9a0,#fff3d6 45%,#c9f2dc)}
.kg-scene-count{background:linear-gradient(180deg,#b8ecff,#eaffd9 60%,#fff7c9)}
.kg-scene-sort{background:linear-gradient(180deg,#ffe7c2,#fff8ea 55%,#d9f4ff)}
.kg-scene-trace{background:repeating-linear-gradient(180deg,#fffdf4 0 34px,#e8f2ff 34px 36px)}
.kg-prog{height:16px;background:#ffffffcc;border:2px solid #fff;border-radius:99px;overflow:hidden;margin:8px 0;box-shadow:inset 0 2px 4px #0002}
.kg-prog i{display:block;height:100%;border-radius:99px;background:repeating-linear-gradient(45deg,#f6c453 0 14px,#39b36b 14px 28px);transition:width .5s}
.kg-big{font-size:1.3rem;font-weight:900;margin:6px 0;text-shadow:0 1px 0 #fff9}
.kg-scene-match .kg-big{text-shadow:0 2px 4px #0008}
.kg-btn{font-size:1.7rem;min-width:76px;min-height:68px;margin:5px;border:3px solid #fff;border-radius:20px;background:linear-gradient(180deg,#fff,#eef7f2);box-shadow:0 6px 0 #b9cfc6,0 10px 16px #0002;cursor:pointer;font-weight:900}
.kg-btn:active{transform:translateY(4px);box-shadow:0 2px 0 #b9cfc6}.kg-btn.sel{outline:4px solid #f6c453}.kg-btn.ok{background:#b9f2c8}.kg-btn:disabled{opacity:.6}
.kg-field{position:relative;height:350px;border-radius:20px;overflow:hidden;border:4px solid #fff;box-shadow:0 10px 20px #0003;
 background:linear-gradient(180deg,#69c7ff 0 58px,#2b5ea7 58px 92px,transparent 92px),repeating-linear-gradient(90deg,#57b368 0 46px,#4da75e 46px 92px)}
.kg-field:before{content:"👧👦🧒👧👦🧒👧👦🧒👧👦🧒";position:absolute;top:56px;left:0;right:0;font-size:1.35rem;letter-spacing:6px;text-align:center;white-space:nowrap;overflow:hidden}
.kg-field:after{content:"";position:absolute;left:50%;top:190px;width:120px;height:120px;border:4px solid #ffffffcc;border-radius:50%;transform:translateX(-50%);box-shadow:0 0 0 4px #ffffff22}
.kg-gate{position:absolute;top:104px;transform:translateX(-50%);width:86px;height:88px;border:5px solid #fff;border-bottom:none;border-radius:16px 16px 0 0;font-size:2.6rem;display:flex;align-items:center;justify-content:center;color:#fff;text-shadow:0 2px 4px #000a;z-index:1;
 background:repeating-linear-gradient(45deg,#ffffff55 0 2px,transparent 2px 14px),repeating-linear-gradient(-45deg,#ffffff55 0 2px,transparent 2px 14px),#0e7c8655}
.kg-ball{position:absolute;bottom:16px;transform:translateX(-50%);font-size:3.6rem;transition:left .45s,bottom .8s;filter:drop-shadow(0 8px 5px #0006);z-index:2}
.kg-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:9px;padding:12px;border-radius:18px;background:linear-gradient(180deg,#b7793f,#8a5527);box-shadow:inset 0 0 0 4px #ffffff55,0 8px 16px #0003}
.kg-slot{min-height:76px;border:3px dashed #fff;border-radius:16px;background:#fffdf6;font-size:2.2rem;display:flex;align-items:center;justify-content:center;color:#c4a484;cursor:pointer;box-shadow:inset 0 3px 6px #0002}
.kg-slot.full{border-style:solid;color:#fff;text-shadow:0 2px 3px #0007}
.kg-cols{display:flex;justify-content:space-between;gap:12px}.kg-col{display:flex;flex-direction:column;gap:8px;flex:1}
.kg-sky{position:relative;height:215px;border-radius:20px;overflow:hidden;border:4px solid #fff;box-shadow:0 10px 20px #0002;
 background:radial-gradient(circle at 18% 18%,#fff 0 26px,transparent 27px),radial-gradient(circle at 82% 14%,#fff 0 20px,transparent 21px),linear-gradient(180deg,#8fdcff,#dff8ff)}
.kg-pencil{position:absolute;top:10px;left:50%;transform:translateX(-50%);font-size:4.4rem;transition:left .45s,top .8s;filter:drop-shadow(0 7px 5px #0004);line-height:1}
.kg-cups{display:flex;justify-content:space-around;gap:6px;margin-top:12px;padding:12px 4px;border-radius:18px;background:linear-gradient(180deg,#c98a4b,#9a622e);box-shadow:inset 0 0 0 4px #ffffff44}
.kg-cup{width:74px;min-height:100px;border-radius:10px 10px 20px 20px;border:4px solid #fff;color:#fff;font-size:1.5rem;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:5px;text-shadow:0 2px 3px #0008;box-shadow:inset -10px 0 14px #0003,inset 8px 0 10px #fff5,0 6px 10px #0003}
.kg-cup small{font-size:.8rem;letter-spacing:1px;min-height:20px;word-break:break-all}
.kg-pal{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;margin:10px 0;padding:10px;border-radius:18px;background:#ffffffaa}
.kg-swatch{width:54px;height:54px;border-radius:50%;border:4px solid #fff;box-shadow:0 4px 8px #0004,inset -6px -6px 10px #0003;cursor:pointer}.kg-swatch.sel{outline:4px solid #173b3f;transform:scale(1.12)}
.kg-part{cursor:pointer;stroke:#173b3f;stroke-width:3}
.kg-stage{font-size:2.6rem;line-height:1.55;word-break:break-all;padding:18px 10px;border-radius:20px;border:4px solid #fff;background:linear-gradient(180deg,#c9f2ff 0 62%,#8fe3a8 62%);box-shadow:0 10px 20px #0002}
.kg-confetti{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:3}
.kg-confetti i{position:absolute;top:-10px;font-style:normal;animation:kgfall 2.4s ease-in forwards}
@keyframes kgfall{to{transform:translateY(420px) rotate(340deg);opacity:.9}}
@keyframes kgshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}.kg-shake{animation:kgshake .3s 2}
</style>`,
head(title,n,total,scene,decor){return `${this.css}<div class="kg-wrap kg-scene-${scene||"count"}"><div class="kg-decor" aria-hidden="true">${(decor||["☁️","⭐","🌙","🎈"]).map(d=>`<i>${d}</i>`).join("")}</div><p class="kg-big">${title}</p><div class="kg-prog"><i style="width:${Math.round(n/total*100)}%"></i></div><p><span class="num">${n}</span> / <span class="num">${total}</span> ⭐</p>`},
pencil(c){return `<svg width="54" height="96" viewBox="0 0 54 96" aria-hidden="true"><path d="M27 2 44 30H10z" fill="#f3d2a2"/><path d="M27 2l7 12H20z" fill="#333"/><rect x="10" y="30" width="34" height="52" rx="4" fill="${c}"/><rect x="17" y="30" width="7" height="52" fill="#ffffff66"/><rect x="10" y="82" width="34" height="10" rx="3" fill="#f6c453"/></svg>`},
win(){if(this.done)return;this.done=true;S.kidsGift=S.kidsGift||{};if((S.kidsGift[this.i]||0)<5){S.kidsGift[this.i]=5;addPoints(3);save()}this.say("🌟 ماشاء اللہ! سرگرمی مکمل ہو گئی، تحفہ مل گیا!");const w=this.box&&this.box.querySelector(".kg-wrap");if(w){const c=document.createElement("div");c.className="kg-confetti";c.innerHTML=Array.from({length:26},(_,k)=>`<i style="left:${(k*37)%100}%;animation-delay:${(k%9)*.16}s">${["🎉",["⭐"],["🎈"],"🌸",["✨"]][k%5]}</i>`).join("");w.appendChild(c)}},
say(t){const e=document.getElementById("kgMsg");if(e)e.textContent=t},
letters(){return QAIDA[0].items.map(x=>x.g)},
start(i){const box=this.box=document.getElementById("kgame");if(!box)return;this.i=i;this.done=false;
 const k=i%8;
 if(k===0)this.football();else if(k===1)this.boxes();else if(k===2)this.match();
 else if(k===3)this.pencils();else if(k===4)this.mosque();else if(k===5)this.count();
 else if(k===6)this.sort();else this.trace()},

/* 1) فٹبال: اوپر لائن میں آپشن، نیچے بٹن، گیند اوپر جائے */
football(){const all=this.letters();let round=0,score=0;const total=10;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head("⚽ فٹبال مکمل!",total,total,"football",["🏟️","☁️","🎈","⭐"])+`<p class="kg-big">گول: <span class="num">${score}</span> / <span class="num">${total}</span></p></div>`;this.win();return}
  const target=all[(this.i+round)%all.length];
  const opts=this.mix([target,...this.mix(all.filter(x=>x!==target)).slice(0,2)]);
  const lanes=[18,50,82];
  this.box.innerHTML=this.head(`⚽ گیند کو «${target}» والے دروازے میں بھیجو`,round,total,"football",["🏟️","☁️","🎈","⭐"])+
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
 this.box.innerHTML=this.head("🧩 ہر حرف کو اس کے خانے میں رکھو",0,10,"boxes",["🌈","☁️","⭐","🎨"])+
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
 this.box.innerHTML=this.head("🧠 ستارے گنو اور صحیح نمبر سے ملاؤ",0,8,"match",["🌙","⭐","✨","🪐"])+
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
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head("✏️ ساری پینسلیں ڈبوں میں!",total,total,"pencils",["🎨","🌈","⭐","☁️"])+`<div class="kg-cups">${cups.map((c,n)=>`<div class="kg-cup" style="background:${c[0]}"><small>${"┃".repeat(counts[n])}</small><span class="num">${counts[n]}</span></div>`).join("")}</div></div>`;this.win();return}
  const cur=Math.floor(Math.random()*4);
  this.box.innerHTML=this.head(`✏️ ${cups[cur][1]} پینسل اسی رنگ کے ڈبے میں گراؤ`,round,total,"pencils",["🎨","🌈","⭐","☁️"])+
  `<div class="kg-sky"><div class="kg-pencil" id="kgPen">${this.pencil(cups[cur][0])}</div></div>
   <div class="kg-cups">${cups.map((c,n)=>`<button type="button" class="kg-cup" data-n="${n}" style="background:${c[0]}"><small>${"┃".repeat(counts[n])}</small><span class="num">${counts[n]}</span></button>`).join("")}</div></div>`;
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
 this.box.innerHTML=this.head("🕌 مسجد میں خوبصورت رنگ بھرو",0,12,"mosque",["🌙","⭐","🌴","☁️"])+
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
  <text x="18" y="238" font-size="34">🌴</text><text x="288" y="238" font-size="34">🌴</text><text x="96" y="40" font-size="20">🕊️</text><text x="220" y="66" font-size="18">🕊️</text>
  </svg>
  <p class="kg-big">پہلے رنگ چنو، پھر مسجد کے حصے کو دباؤ</p></div>`;
 this.box.querySelectorAll(".kg-swatch").forEach(b=>b.onclick=()=>{colour=b.dataset.c;this.box.querySelectorAll(".kg-swatch").forEach(x=>x.classList.toggle("sel",x===b))});
 this.box.querySelectorAll(".kg-part").forEach(p=>p.onclick=()=>{p.setAttribute("fill",colour);painted.add(p.dataset.p);
  const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(painted.size/12*100)+"%";
  this.say(painted.size>=12?"🕌 ماشاء اللہ! مسجد رنگین ہو گئی":"⭐ خوبصورت! اور حصے رنگو");
  if(painted.size>=12)this.win()})},

/* 6) گنتی: دس بار */
count(){let round=0;const total=10;const things=["🦉","🌸","🐦","🌙","🪁","🐝","🌻","🍄","🐞","🦩"];
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head("⭐ گنتی مکمل!",total,total,"count",["🌻","🦋","☁️","🌈"])+"</div>";this.win();return}
  const n=3+Math.floor(Math.random()*10),thing=things[round%things.length];
  const opts=this.mix([n,n+1,Math.max(1,n-1)]);
  this.box.innerHTML=this.head("⭐ گن کر صحیح نمبر دباؤ",round,total,"count",["🌻","🦋","☁️","🌈"])+
  `<div class="kg-stage">${thing.repeat(n)}</div>
   <div>${opts.map(o=>`<button type="button" class="kg-btn" data-n="${o}"><span class="num">${o}</span></button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(+b.dataset.n===n){round++;this.say("⭐ شاباش! صحیح گنا");draw()}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say("آہستہ آہستہ دوبارہ گنو")}})};
 draw()},

/* 7) رنگ چھانٹی: چیز صحیح ڈبے میں */
sort(){const boxes=[["#ef4444","لال"],["#3b82f6","نیلا"],["#22c55e","ہرا"],["#f6c453","پیلا"]];
 const items=[["🎈",0],["🐳",1],["🐸",2],["☀️",3],["🚗",0],["🦋",1],["🌿",2],["🐤",3],["🌹",0],["🐟",1],["🐢",2],["⭐",3]];
 let round=0;const total=items.length;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head("🧺 ساری چیزیں ڈبوں میں!",total,total,"sort",["🧸","🎈","⭐","🌈"])+"</div>";this.win();return}
  const [emoji,good]=items[round];
  this.box.innerHTML=this.head("🧺 یہ چیز کس رنگ کے ڈبے میں جائے گی؟",round,total,"sort",["🧸","🎈","⭐","🌈"])+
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
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head("✍️ لکھنا مکمل!",total,total,"trace",["📒","✏️","⭐","🌈"])+"</div>";this.win();return}
  this.box.innerHTML=this.head(`✍️ انگلی سے «${chars[round]}» پر لکیر چلاؤ`,round,total,"trace",["📒","✏️","⭐","🌈"])+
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
 return `<main class="kids-home kw"><div class="kw-sign small"><span class="kw-leaf">⭐</span><div><h1>🎁 ${S.lang==="ur"?act[1]:act[2]}</h1><p>${S.lang==="ur"?"کھیلو اور ستارے جیتو":"Play and win stars"}</p></div><span class="kw-leaf flip">⭐</span></div><button type="button" class="kw-nextbtn prev" onclick="go('learn','kids')">⬅️ ${S.lang==="ur"?"بچوں کی دنیا":"Children's World"}</button>
 <section class="card kw-gamecard" style="text-align:center"><div id="kgame"></div><p id="kgMsg" class="kids-pace" aria-live="polite"></p></section></main>`};
