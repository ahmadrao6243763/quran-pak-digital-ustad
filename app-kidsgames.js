/* بچوں کے تحفے: بڑی سرگرمیاں (تقریباً دو منٹ) — فٹبال، خانے، جوڑی، پینسلیں، مسجد رنگ، گنتی، چھانٹی، لکیر */
const KG={i:0,fails:{},done:false,L(a,b){return S.lang==="ur"?a:b},
fail(k){const n=this.fails[k]=(this.fails[k]||0)+1;return n>=3?`<p class="kids-pace">${this.L("🤲 کوئی بات نہیں! استاد یا امی ابو کے ساتھ دوبارہ سنیں، پھر پڑھیں۔","🤲 It is okay! Listen again with your teacher or parents, then read.")}</p>`:""},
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
.kg-balloon{font-size:3.4rem;min-width:82px;min-height:104px;margin:6px;border:3px solid #fff;border-radius:50% 50% 46% 46%;color:#fff;font-weight:900;cursor:pointer;box-shadow:inset -10px -12px 18px #0003,inset 10px 12px 16px #fff7,0 8px 14px #0003}
.kg-card{font-size:2rem;min-height:78px;border:3px solid #fff;border-radius:18px;background:linear-gradient(160deg,#7c5cd6,#43307e);color:#fff;cursor:pointer;box-shadow:0 6px 0 #2c1f57}
.kg-card.open{background:#fff7d6;color:#173b3f}.kg-card.done{background:#b9f2c8;color:#14532d}
.kg-maze{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:360px;margin:auto}
.kg-cell{aspect-ratio:1;border:3px solid #fff;border-radius:14px;background:#dff6c9;font-size:1.6rem;cursor:pointer}
.kg-cell.wall{background:#8a6b45;cursor:default}.kg-cell.here{background:#ffd93b}.kg-cell.goal{background:#ffb3d9}
</style>`,
head(title,n,total,scene,decor){return `${this.css}<div class="kg-wrap kg-scene-${scene||"count"}"><div class="kg-decor" aria-hidden="true">${(decor||["☁️","⭐","🌙","🎈"]).map(d=>`<i>${d}</i>`).join("")}</div><p class="kg-big">${title}</p><div class="kg-prog"><i style="width:${Math.round(n/total*100)}%"></i></div><p><span class="num">${n}</span> / <span class="num">${total}</span> ⭐</p>`},
pencil(c){return `<svg width="54" height="96" viewBox="0 0 54 96" aria-hidden="true"><path d="M27 2 44 30H10z" fill="#f3d2a2"/><path d="M27 2l7 12H20z" fill="#333"/><rect x="10" y="30" width="34" height="52" rx="4" fill="${c}"/><rect x="17" y="30" width="7" height="52" fill="#ffffff66"/><rect x="10" y="82" width="34" height="10" rx="3" fill="#f6c453"/></svg>`},
win(){if(this.done)return;this.done=true;S.kidsGift=S.kidsGift||{};if((S.kidsGift[this.i]||0)<5){S.kidsGift[this.i]=5;addPoints(3);save()}this.say(this.L("🌟 ماشاء اللہ! سرگرمی مکمل ہو گئی، تحفہ مل گیا!","🌟 MashaAllah! Activity complete, you got the gift!"));const w=this.box&&this.box.querySelector(".kg-wrap");if(w){const c=document.createElement("div");c.className="kg-confetti";c.innerHTML=Array.from({length:26},(_,k)=>`<i style="left:${(k*37)%100}%;animation-delay:${(k%9)*.16}s">${["🎉",["⭐"],["🎈"],"🌸",["✨"]][k%5]}</i>`).join("");w.appendChild(c)}},
say(t){const e=document.getElementById("kgMsg");if(e)e.textContent=t},
letters(){return QAIDA[0].items.map(x=>x.g)},
start(i){const box=this.box=document.getElementById("kgame");if(!box)return;this.i=i;this.done=false;
 const k=((i%16)+16)%16;this.seed=Math.floor(Math.abs(i)/16);
 [this.football,this.boxes,this.match,this.pencils,this.mosque,this.count,this.sort,this.trace,this.balloon,this.memory,this.order,this.habit,this.maze,this.hunt,this.words,this.odd][k].call(this)},

/* 1) فٹبال: اوپر لائن میں آپشن، نیچے بٹن، گیند اوپر جائے */
football(){const all=this.letters();let round=0,score=0;const total=10;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("⚽ فٹبال مکمل!","⚽ Football complete!"),total,total,"football",["🏟️","☁️","🎈","⭐"])+`<p class="kg-big">${this.L("گول:","Goals:")} <span class="num">${score}</span> / <span class="num">${total}</span></p></div>`;this.win();return}
  const target=all[(this.i+round)%all.length];
  const opts=this.mix([target,...this.mix(all.filter(x=>x!==target)).slice(0,2)]);
  const lanes=[18,50,82];
  this.box.innerHTML=this.head(this.L(`⚽ گیند کو «${target}» والے دروازے میں بھیجو`,`⚽ Send the ball into the «${target}» goal`),round,total,"football",["🏟️","☁️","🎈","⭐"])+
  `<div class="kg-field">${opts.map((o,n)=>`<div class="kg-gate" style="left:${lanes[n]}%">${o}</div>`).join("")}<div class="kg-ball" id="kgBall" style="left:50%">⚽</div></div>
   <div>${opts.map((o,n)=>`<button type="button" class="kg-btn" data-n="${n}">${o}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{const n=+b.dataset.n,ball=document.getElementById("kgBall");
   this.box.querySelectorAll(".kg-btn").forEach(x=>x.disabled=true);
   ball.style.left=lanes[n]+"%";setTimeout(()=>{ball.style.bottom="235px"},470);
   const good=opts[n]===target;if(good)score++;
   setTimeout(()=>{this.say(good?this.L("⚽ گول! شاباش!","⚽ Goal! Well done!"):this.L("اچھی کوشش! اگلی گیند آ رہی ہے","Good try! The next ball is coming"));round++;draw()},1450)})};
 draw()},

/* 2) خانے بھرنا: نیچے ٹکڑے، اوپر خانے */
boxes(){const L=this.letters(),st=(this.i*7)%20,all=L.slice(st,st+10).length===10?L.slice(st,st+10):L.slice(st).concat(L.slice(0,10-(L.length-st)));const cols=["#ef5d5d","#f59e0b","#39b36b","#0ea5b7","#7c5cd6","#ec4899","#22a06b","#f97316","#3b82f6","#a16207"];
 let filled=0,sel=null;
 this.box.innerHTML=this.head(this.L("🧩 ہر حرف کو اس کے خانے میں رکھو","🧩 Put every letter in its box"),0,10,"boxes",["🌈","☁️","⭐","🎨"])+
 `<div class="kg-grid">${all.map((g,n)=>`<div class="kg-slot" data-n="${n}">${g}</div>`).join("")}</div>
  <p class="kg-big">${this.L("نیچے سے حرف چنو، پھر اوپر اس کا خانہ دباؤ","Choose a letter below, then tap its box above")}</p>
  <div>${this.mix(all.map((g,n)=>[g,n])).map(([g,n])=>`<button type="button" class="kg-btn" data-n="${n}" style="background:${cols[n]};color:#fff">${g}</button>`).join("")}</div></div>`;
 const upd=()=>{const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(filled*10)+"%"};
 this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{this.box.querySelectorAll(".kg-btn").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");sel=b});
 this.box.querySelectorAll(".kg-slot").forEach(s=>s.onclick=()=>{if(!sel||s.classList.contains("full"))return;
  if(sel.dataset.n===s.dataset.n){s.classList.add("full");s.style.background=cols[+s.dataset.n];sel.disabled=true;sel.classList.remove("sel");sel=null;filled++;upd();this.say(this.L("⭐ شاباش! خانہ بھر گیا","⭐ Well done! The box is filled"));if(filled===10)this.win()}
  else{s.classList.add("kg-shake");setTimeout(()=>s.classList.remove("kg-shake"),650);this.say(this.L("یہ خانہ دوسرے حرف کا ہے، دوبارہ دیکھو","This box is for another letter, look again"))}})}, 

/* 3) جوڑی ملاؤ: ستارے گن کر نمبر سے ملاؤ */
match(){const base=(this.seed%3),nums=[1,2,3,4,5,6,7,8].map(n=>n+base);let left=null,done=0;
 const cols=["#ef5d5d","#f59e0b","#39b36b","#0ea5b7","#7c5cd6","#ec4899","#f97316","#3b82f6"];
 this.box.innerHTML=this.head(this.L("🧠 ستارے گنو اور صحیح نمبر سے ملاؤ","🧠 Count the stars and match the right number"),0,8,"match",["🌙","⭐","✨","🪐"])+
 `<div class="kg-cols"><div class="kg-col">${this.mix(nums).map(n=>`<button type="button" class="kg-btn" data-side="l" data-n="${n}" style="font-size:1.15rem">${"⭐".repeat(n)}</button>`).join("")}</div>
  <div class="kg-col">${this.mix(nums).map(n=>`<button type="button" class="kg-btn" data-side="r" data-n="${n}"><span class="num">${n}</span></button>`).join("")}</div></div></div>`;
 this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(b.disabled)return;
  if(b.dataset.side==="l"){this.box.querySelectorAll('[data-side="l"]').forEach(x=>x.classList.remove("sel"));b.classList.add("sel");left=b;return}
  if(!left){this.say(this.L("پہلے ستارے والا خانہ چنو","Choose the stars box first"));return}
  if(left.dataset.n===b.dataset.n){const c=cols[(+b.dataset.n-1)%8];left.style.background=b.style.background=c;left.style.color=b.style.color="#fff";left.disabled=b.disabled=true;left=null;done++;
   const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(done/8*100)+"%";this.say(this.L("⭐ جوڑی مل گئی!","⭐ Pair matched!"));if(done===8)this.win()}
  else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("گن کر دوبارہ دیکھو","Count and look again"))}})}, 

/* 4) پینسلیں: اوپر سے گرتی پینسل صحیح ڈبے میں */
pencils(){const allC=[["#ef4444","لال","red"],["#f97316","نارنجی","orange"],["#22c55e","ہرا","green"],["#3b82f6","نیلا","blue"],["#a855f7","جامنی","purple"],["#ec4899","گلابی","pink"]],off=this.i%3,cups=[0,1,2,3].map(n=>allC[(off+n)%6]);
 let round=0;const total=12,counts=[0,0,0,0];
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("✏️ ساری پینسلیں ڈبوں میں!","✏️ All pencils are in the boxes!"),total,total,"pencils",["🎨","🌈","⭐","☁️"])+`<div class="kg-cups">${cups.map((c,n)=>`<div class="kg-cup" style="background:${c[0]}"><small>${"┃".repeat(counts[n])}</small><span class="num">${counts[n]}</span></div>`).join("")}</div></div>`;this.win();return}
  const cur=Math.floor(Math.random()*4);
  this.box.innerHTML=this.head(this.L(`✏️ ${cups[cur][1]} پینسل اسی رنگ کے ڈبے میں گراؤ`,`✏️ Drop the ${cups[cur][2]} pencil into the same-colour box`),round,total,"pencils",["🎨","🌈","⭐","☁️"])+
  `<div class="kg-sky"><div class="kg-pencil" id="kgPen">${this.pencil(cups[cur][0])}</div></div>
   <div class="kg-cups">${cups.map((c,n)=>`<button type="button" class="kg-cup" data-n="${n}" style="background:${c[0]}"><small>${"┃".repeat(counts[n])}</small><span class="num">${counts[n]}</span></button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-cup").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
   if(n!==cur){b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("یہ ڈبہ دوسرے رنگ کا ہے","This box is a different colour"));return}
   this.box.querySelectorAll(".kg-cup").forEach(x=>x.disabled=true);
   const pen=document.getElementById("kgPen");pen.style.left=(14+n*24)+"%";pen.style.top="130px";
   counts[n]++;round++;setTimeout(()=>{this.say(this.L("⭐ پینسل ڈبے میں گر گئی!","⭐ The pencil dropped into the box!"));draw()},900)})};
 draw()},

/* 5) مسجد میں رنگ بھرو */
mosque(){const palette=["#ef4444","#f97316","#f6c453","#39b36b","#0ea5b7","#3b82f6","#7c5cd6","#ec4899"];
 let colour=palette[3];const painted=new Set();
 const part=(id,shape)=>shape.replace("/>",` class="kg-part" data-p="${id}" fill="#ffffff"/>`);
 this.box.innerHTML=this.head(this.L("🕌 مسجد میں خوبصورت رنگ بھرو","🕌 Colour the mosque beautifully"),0,12,"mosque",["🌙","⭐","🌴","☁️"])+
 `<div class="kg-pal">${palette.map(c=>`<button type="button" class="kg-swatch${c===colour?" sel":""}" data-c="${c}" style="background:${c}" aria-label="${this.L("رنگ","Colour")}"></button>`).join("")}</div>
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
  <p class="kg-big">${this.L("پہلے رنگ چنو، پھر مسجد کے حصے کو دباؤ","Choose a colour first, then tap a part of the mosque")}</p></div>`;
 this.box.querySelectorAll(".kg-swatch").forEach(b=>b.onclick=()=>{colour=b.dataset.c;this.box.querySelectorAll(".kg-swatch").forEach(x=>x.classList.toggle("sel",x===b))});
 this.box.querySelectorAll(".kg-part").forEach(p=>p.onclick=()=>{p.setAttribute("fill",colour);painted.add(p.dataset.p);
  const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(painted.size/12*100)+"%";
  this.say(painted.size>=12?this.L("🕌 ماشاء اللہ! مسجد رنگین ہو گئی","🕌 MashaAllah! The mosque is colourful"):this.L("⭐ خوبصورت! اور حصے رنگو","⭐ Beautiful! Colour more parts"));
  if(painted.size>=12)this.win()})},

/* 6) گنتی: دس بار */
count(){let round=0;const total=10;const things=["🦉","🌸","🐦","🌙","🪁","🐝","🌻","🍄","🐞","🦩"];
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("⭐ گنتی مکمل!","⭐ Counting complete!"),total,total,"count",["🌻","🦋","☁️","🌈"])+"</div>";this.win();return}
  const n=3+Math.floor(Math.random()*10),thing=things[round%things.length];
  const opts=this.mix([n,n+1,Math.max(1,n-1)]);
  this.box.innerHTML=this.head(this.L("⭐ گن کر صحیح نمبر دباؤ","⭐ Count and tap the right number"),round,total,"count",["🌻","🦋","☁️","🌈"])+
  `<div class="kg-stage">${thing.repeat(n)}</div>
   <div>${opts.map(o=>`<button type="button" class="kg-btn" data-n="${o}"><span class="num">${o}</span></button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(+b.dataset.n===n){round++;this.say(this.L("⭐ شاباش! صحیح گنا","⭐ Well done! You counted right"));draw()}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("آہستہ آہستہ دوبارہ گنو","Count again slowly"))}})};
 draw()},

/* 7) رنگ چھانٹی: چیز صحیح ڈبے میں */
sort(){const boxes=[["#ef4444","لال","Red"],["#3b82f6","نیلا","Blue"],["#22c55e","ہرا","Green"],["#f6c453","پیلا","Yellow"]];
 const items=[["🎈",0],["🐳",1],["🐸",2],["☀️",3],["🚗",0],["🦋",1],["🌿",2],["🐤",3],["🌹",0],["🐟",1],["🐢",2],["⭐",3]];
 let round=0;const total=items.length;items.push(...items.splice(0,this.i%items.length));
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("🧺 ساری چیزیں ڈبوں میں!","🧺 Everything is in the boxes!"),total,total,"sort",["🧸","🎈","⭐","🌈"])+"</div>";this.win();return}
  const [emoji,good]=items[round];
  this.box.innerHTML=this.head(this.L("🧺 یہ چیز کس رنگ کے ڈبے میں جائے گی؟","🧺 Which colour box does this go in?"),round,total,"sort",["🧸","🎈","⭐","🌈"])+
  `<div class="kg-sky" style="height:150px"><div class="kg-pencil" id="kgItem">${emoji}</div></div>
   <div class="kg-cups">${boxes.map((c,n)=>`<button type="button" class="kg-cup" data-n="${n}" style="background:${c[0]}">${this.L(c[1],c[2])}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-cup").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
   if(n!==good){b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("رنگ دیکھ کر دوبارہ چنو","Look at the colour and choose again"));return}
   this.box.querySelectorAll(".kg-cup").forEach(x=>x.disabled=true);
   const it=document.getElementById("kgItem");it.style.left=(14+n*24)+"%";it.style.top="82px";
   round++;setTimeout(()=>{this.say(this.L("⭐ شاباش! ڈبے میں چلی گئی","⭐ Well done! It went into the box"));draw()},850)})};
 draw()},

/* 8) لکیر پر انگلی: حرف/نمبر پر لکھو */
trace(){const sets=[["ا","ب","ت","١","٢","٣"],["ث","ج","ح","٤","٥","٦"],["خ","د","ذ","٧","٨","٩"],["ر","ز","س","ش","ص","ض"]],chars=sets[this.i%4];let round=0;const total=chars.length;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("✍️ لکھنا مکمل!","✍️ Writing complete!"),total,total,"trace",["📒","✏️","⭐","🌈"])+"</div>";this.win();return}
  this.box.innerHTML=this.head(this.L(`✍️ انگلی سے «${chars[round]}» پر لکیر چلاؤ`,`✍️ Trace over «${chars[round]}» with your finger`),round,total,"trace",["📒","✏️","⭐","🌈"])+
  `<canvas width="320" height="260" style="max-width:100%;background:#fff;border-radius:16px;touch-action:none"></canvas>
   <div><button type="button" class="kg-btn" id="kgNext" disabled style="font-size:1.2rem">${this.L("اگلا","Next")} ➜</button></div></div>`;
  const c=this.box.querySelector("canvas"),x=c.getContext("2d");let down=false,ink=0,last=null;
  x.font="190px serif";x.textAlign="center";x.fillStyle="#dcebe6";x.fillText(chars[round],160,205);
  x.fillStyle="#8bb8ad";for(let a=0;a<12;a++){x.beginPath();x.arc(40+a*22,238,4,0,7);x.fill()}
  const at=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height]};
  c.onpointerdown=e=>{down=true;last=at(e);x.beginPath();x.moveTo(...last)};
  c.onpointermove=e=>{if(!down)return;const p=at(e);x.lineTo(...p);x.strokeStyle="#d2a02c";x.lineWidth=9;x.lineCap="round";x.stroke();
   ink+=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p;
   if(ink>260){const nb=document.getElementById("kgNext");if(nb&&nb.disabled){nb.disabled=false;this.say(this.L("⭐ شاباش! اب اگلا دباؤ","⭐ Well done! Now tap Next"))}}};
  c.onpointerup=c.onpointercancel=()=>{down=false};
  document.getElementById("kgNext").onclick=()=>{round++;draw()}};
 draw()}
,
/* 9) غبارے: صحیح حرف والا غبارہ پھوڑو */
balloon(){const all=this.letters();let round=0;const total=12;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("🎈 سارے غبارے پھوڑ دیے!","🎈 You popped all the balloons!"),total,total,"boxes",["🎈","☁️","⭐","🌈"])+"</div>";this.win();return}
  const target=all[(this.i*3+round)%all.length];
  const opts=this.mix([target,...this.mix(all.filter(x=>x!==target)).slice(0,3)]);
  const cols=["#ef4444","#3b82f6","#22c55e","#a855f7"];
  this.box.innerHTML=this.head(this.L(`🎈 «${target}» والا غبارہ پھوڑو`,`🎈 Pop the «${target}» balloon`),round,total,"boxes",["🎈","☁️","⭐","🌈"])+
  `<div>${opts.map((o,n)=>`<button type="button" class="kg-balloon" data-o="${o}" style="background:${cols[n]}">${o}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-balloon").forEach(b=>b.onclick=()=>{if(b.dataset.o===target){b.textContent="💥";round++;setTimeout(()=>{this.say(this.L("⭐ شاباش! غبارہ پھوٹ گیا","⭐ Well done! The balloon popped"));draw()},450)}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("حرف غور سے دیکھو","Look at the letter carefully"))}})};
 draw()},

/* 10) یادداشت کارڈ: جوڑیاں یاد کر کے ملاؤ */
memory(){const L=this.letters(),st=(this.i*5)%24,picks=L.slice(st,st+6).length===6?L.slice(st,st+6):L.slice(st).concat(L.slice(0,6-(L.length-st)));
 let cards=this.mix(picks.concat(picks).map((g,n)=>({g,id:n}))),open=[],done=0;
 this.box.innerHTML=this.head(this.L("🃏 ایک جیسے حروف کی جوڑیاں ملاؤ","🃏 Match pairs of the same letters"),0,6,"match",["🌙","⭐","🃏","✨"])+
 `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px">${cards.map((c,n)=>`<button type="button" class="kg-card" data-n="${n}">؟</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-card").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
  if(b.classList.contains("open")||b.classList.contains("done")||open.length>=2)return;
  b.classList.add("open");b.textContent=cards[n].g;open.push(b);
  if(open.length===2){const[a,c]=open;
   if(cards[+a.dataset.n].g===cards[+c.dataset.n].g){a.classList.add("done");c.classList.add("done");open=[];done++;
    const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(done/6*100)+"%";
    this.say(this.L("⭐ جوڑی مل گئی!","⭐ Pair matched!"));if(done===6)this.win()}
   else setTimeout(()=>{a.classList.remove("open");c.classList.remove("open");a.textContent=c.textContent="؟";open=[];this.say(this.L("یاد کر کے دوبارہ کوشش کرو","Remember and try again"))},900)}})},

/* 11) ترتیب: حروف/نمبر ترتیب سے دباؤ */
order(){const sets=[["ا","ب","ت","ث","ج","ح","خ","د","ذ","ر"],["١","٢","٣","٤","٥","٦","٧","٨","٩","١٠"],["س","ش","ص","ض","ط","ظ","ع","غ","ف","ق"]],seq=sets[this.i%3];
 let next=0;const total=seq.length;
 this.box.innerHTML=this.head(this.L("🔢 ترتیب سے دباؤ: پہلے «"+seq[0]+"»","🔢 Tap in order: first «"+seq[0]+"»"),0,total,"count",["🔢","⭐","🌈","☁️"])+
 `<div>${this.mix(seq.map((g,n)=>[g,n])).map(([g,n])=>`<button type="button" class="kg-btn" data-n="${n}">${g}</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(+b.dataset.n===next){b.disabled=true;b.classList.add("ok");next++;
   const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(next/total*100)+"%";
   this.say(next<total?this.L(`⭐ شاباش! اب «${seq[next]}»`,`⭐ Well done! Now «${seq[next]}»`):this.L("⭐ ترتیب مکمل!","⭐ Order complete!"));if(next===total)this.win()}
  else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L(`پہلے «${seq[next]}» دباؤ`,`Tap «${seq[next]}» first`))}})},

/* 12) اچھی عادت: سوال جواب */
habit(){const qs=this.L([
 ["کھانا شروع کرنے سے پہلے کیا کہتے ہیں؟","بسم اللہ","کھیل شروع","شور مچانا"],
 ["چھینک آئے تو کیا کہتے ہیں؟","الحمد للہ","ہنستے ہیں","بھاگتے ہیں"],
 ["کسی سے ملیں تو پہلے کیا کہیں؟","السلام علیکم","خاموش رہیں","منہ پھیر لیں"],
 ["غلطی ہو جائے تو کیا کریں؟","معافی مانگیں","چھپائیں","دوسرے پر ڈالیں"],
 ["امی ابو بلائیں تو؟","فوراً آئیں","سنتے رہیں","کھیلتے رہیں"],
 ["پانی پینے کے بعد کیا کہتے ہیں؟","الحمد للہ","بسم اللہ","کچھ نہیں"],
 ["سونے سے پہلے کیا پڑھتے ہیں؟","سونے کی دعا","کہانی کا شور","گیم"],
 ["دوست گر جائے تو؟","مدد کریں","ہنسیں","دیکھتے رہیں"],
 ["مسجد میں کیسے رہیں؟","ادب سے خاموش","دوڑیں","شور کریں"],
 ["کھانا کھا کر کیا کہتے ہیں؟","الحمد للہ","اور مانگیں","اٹھ بھاگیں"]],[
 ["What do we say before starting to eat?","Bismillah","Start playing","Make noise"],
 ["What do we say when we sneeze?","Alhamdulillah","We laugh","We run away"],
 ["What do we say first when we meet someone?","Assalamu alaikum","Stay silent","Turn our face away"],
 ["What should we do if we make a mistake?","Say sorry","Hide it","Blame someone else"],
 ["When Mum and Dad call us, what do we do?","Come at once","Keep listening","Keep playing"],
 ["What do we say after drinking water?","Alhamdulillah","Bismillah","Nothing"],
 ["What do we read before sleeping?","The sleeping dua","Noisy stories","A game"],
 ["If a friend falls down, what do we do?","Help them","Laugh","Just watch"],
 ["How should we be in the masjid?","Quiet and respectful","Run around","Make noise"],
 ["What do we say after eating food?","Alhamdulillah","Ask for more","Jump up and run"]]);
 let round=0;const total=qs.length,order=this.mix(qs.map((q,n)=>n));
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("💚 اچھی عادتیں مکمل!","💚 Good habits complete!"),total,total,"mosque",["💚","⭐","🌙","🌸"])+"</div>";this.win();return}
  const q=qs[order[round]],opts=this.mix([q[1],q[2],q[3]]);
  this.box.innerHTML=this.head("💚 "+q[0],round,total,"mosque",["💚","⭐","🌙","🌸"])+
  `<div>${opts.map(o=>`<button type="button" class="kg-btn" data-o="${o}" style="font-size:1.15rem;min-width:130px">${o}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(b.dataset.o===q[1]){round++;this.say(this.L("⭐ ماشاء اللہ! صحیح عادت","⭐ MashaAllah! That is the good habit"));draw()}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("سوچ کر دوبارہ چنو","Think and choose again"))}})};
 draw()},

/* 13) راستہ: ستارے جمع کرتے ہوئے تحفے تک */
maze(){const walls=new Set([2,7,12,13,18,22]);let pos=0,stars=new Set([4,10,15,20,24]);const total=5;
 const draw=()=>{this.box.innerHTML=this.head(this.L("🗺️ ستارے جمع کرو اور تحفے تک پہنچو","🗺️ Collect the stars and reach the gift"),total-stars.size,total,"count",["🗺️","⭐","🌳","☁️"])+
  `<div class="kg-maze">${Array.from({length:25},(_,n)=>`<button type="button" class="kg-cell ${walls.has(n)?"wall":n===pos?"here":n===24?"goal":""}" data-n="${n}">${walls.has(n)?"🌳":n===pos?"🧒":stars.has(n)?"⭐":n===24?"🎁":""}</button>`).join("")}</div>
   <p class="kg-big">${this.L("ساتھ والے خانے کو دباؤ","Tap the box next to you")}</p></div>`;
  this.box.querySelectorAll(".kg-cell").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
   const near=Math.abs(n%5-pos%5)+Math.abs(Math.floor(n/5)-Math.floor(pos/5))===1;
   if(!near||walls.has(n)){this.say(this.L("صرف ساتھ والے خانے میں جاؤ","Only move to the box next to you"));return}
   pos=n;if(stars.has(n)){stars.delete(n);this.say(this.L("⭐ ستارہ مل گیا!","⭐ You got a star!"))}
   if(n===24&&stars.size===0){draw();this.win();return}
   if(n===24)this.say(this.L("پہلے سارے ستارے جمع کرو","Collect all the stars first"));
   draw()})};
 draw()},

/* 14) حرف تلاش: بہت سوں میں صحیح حرف */
hunt(){const all=this.letters();let round=0;const total=8;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("🔎 سارے حروف مل گئے!","🔎 You found all the letters!"),total,total,"boxes",["🔎","⭐","🌈","☁️"])+"</div>";this.win();return}
  const target=all[(this.i*4+round*3)%all.length];
  const pool=this.mix([target,target,...this.mix(all.filter(x=>x!==target)).slice(0,18)]);
  let left=2;
  this.box.innerHTML=this.head(this.L(`🔎 «${target}» دو بار تلاش کرو`,`🔎 Find «${target}» two times`),round,total,"boxes",["🔎","⭐","🌈","☁️"])+
  `<div>${pool.map(o=>`<button type="button" class="kg-btn" data-o="${o}" style="min-width:58px;min-height:58px">${o}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(b.disabled)return;
   if(b.dataset.o===target){b.disabled=true;b.classList.add("ok");left--;
    if(left===0){round++;setTimeout(()=>{this.say(this.L("⭐ شاباش! دونوں مل گئے","⭐ Well done! You found both"));draw()},400)}else this.say(this.L("⭐ ایک مل گیا، ایک اور تلاش کرو","⭐ You found one, find one more"))}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("یہ دوسرا حرف ہے","This is a different letter"))}})};
 draw()},

/* 15) الفاظ جوڑو: دعا کے الفاظ ترتیب سے */
words(){const phrases=[["بِسْمِ","اللَّهِ","الرَّحْمٰنِ","الرَّحِيمِ"],["أَعُوذُ","بِاللَّهِ","مِنَ","الشَّيْطَانِ","الرَّجِيمِ"],["الْحَمْدُ","لِلَّهِ","رَبِّ","الْعَالَمِينَ"],["بِسْمِ","اللَّهِ","تَوَكَّلْتُ","عَلَى","اللَّهِ"],["اللَّهُمَّ","بِاسْمِكَ","أَمُوتُ","وَأَحْيَا"],["غُفْرَانَكَ","يَا","اللَّهُ"]];
 let round=0;const total=phrases.length;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("📿 سارے الفاظ جڑ گئے!","📿 All the words are joined!"),total,total,"mosque",["📿","⭐","🌙","🌸"])+"</div>";this.win();return}
  const ph=phrases[(round+this.i)%phrases.length];let next=0;
  this.box.innerHTML=this.head(this.L("📿 الفاظ صحیح ترتیب سے دباؤ","📿 Tap the words in the right order"),round,total,"mosque",["📿","⭐","🌙","🌸"])+
  `<p class="kg-big" id="kgBuilt" dir="rtl">…</p><div dir="rtl">${this.mix(ph.map((w,n)=>[w,n])).map(([w,n])=>`<button type="button" class="kg-btn" data-n="${n}" style="font-size:1.3rem">${w}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(+b.dataset.n===next){b.disabled=true;b.classList.add("ok");next++;
    document.getElementById("kgBuilt").textContent=ph.slice(0,next).join(" ");
    if(next===ph.length){round++;setTimeout(()=>{this.say(this.L("⭐ ماشاء اللہ! دعا بن گئی","⭐ MashaAllah! The dua is complete"));draw()},700)}else this.say(this.L("⭐ اگلا لفظ دباؤ","⭐ Tap the next word"))}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("پہلا لفظ سوچ کر دباؤ","Think and tap the first word"))}})};
 draw()},

/* 16) الگ چیز: مختلف شکل/حرف پہچانو */
odd(){const sets=[["⭐","🌙"],["🍎","🍐"],["🔴","🔵"],["ا","ب"],["🐦","🦋"],["🌸","🌻"],["٣","٥"],["🕌","🏠"],["🎈","🪁"],["☀️","⭐"]];
 let round=0;const total=10;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("🔺 ساری الگ چیزیں پہچان لیں!","🔺 You spotted every different one!"),total,total,"sort",["🔺","⭐","🌈","☁️"])+"</div>";this.win();return}
  const [same,diff]=sets[(round+this.i)%sets.length],at=Math.floor(Math.random()*9);
  this.box.innerHTML=this.head(this.L("🔺 کون سی چیز الگ ہے؟","🔺 Which one is different?"),round,total,"sort",["🔺","⭐","🌈","☁️"])+
  `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;max-width:330px;margin:auto">${Array.from({length:9},(_,n)=>`<button type="button" class="kg-btn" data-n="${n}" style="margin:0">${n===at?diff:same}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(+b.dataset.n===at){round++;this.say(this.L("⭐ شاباش! الگ چیز مل گئی","⭐ Well done! You found the different one"));draw()}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("غور سے دیکھو","Look carefully"))}})};
 draw()}

};
Practice.kidsGift=function(i){i=+i||0;/* ٹیسٹ: تحفہ بھی کھلا */const act=kidsAct(i);
 setTimeout(()=>KG.start(i),0);
 return `<main class="kids-home kw"><div class="kw-sign small"><span class="kw-leaf">⭐</span><div><h1>🎁 ${S.lang==="ur"?act[1]:act[2]}</h1><p>${S.lang==="ur"?"کھیلو اور ستارے جیتو":"Play and win stars"}</p></div><span class="kw-leaf flip">⭐</span></div><button type="button" class="kw-nextbtn prev" onclick="go('learn','kids')">⬅️ ${S.lang==="ur"?"بچوں کی دنیا":"Children's World"}</button>
 <section class="card kw-gamecard" style="text-align:center"><div id="kgame"></div><p id="kgMsg" class="kids-pace" aria-live="polite"></p></section></main>`};
