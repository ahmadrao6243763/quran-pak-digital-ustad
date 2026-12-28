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

.kg-wrap{padding:18px 14px 22px}
.kg-big{padding-inline-end:58px}
.kg-sound{position:absolute!important;top:12px;inset-inline-end:12px;z-index:5;width:52px;height:52px;border-radius:50%;border:3px solid #fff;background:#ffffffdd;font-size:1.5rem;cursor:pointer;box-shadow:0 5px 12px #0003}
.kg-btn{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.kg-stage{min-height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
@keyframes kgbob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-14px) rotate(2deg)}}
@keyframes kgwiggle{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg) scale(1.06)}}
@keyframes kgpopin{0%{transform:scale(.2);opacity:0}70%{transform:scale(1.25)}100%{transform:scale(1);opacity:1}}
@keyframes kghop{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
@keyframes kgswirl{to{transform:rotate(360deg)}}
@keyframes kgdrop{from{top:-40px}to{top:250px}}
@keyframes kgburst{0%{transform:translate(-50%,-50%) scale(.4);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.3) rotate(40deg);opacity:0}}
@keyframes kgpressed{0%{transform:scale(1)}45%{transform:scale(.9)}100%{transform:scale(1)}}
.kg-float{animation:kgbob 2.6s ease-in-out infinite}
.kg-wiggle{animation:kgwiggle 1.4s ease-in-out infinite;display:inline-block}
.kg-hop{animation:kghop .9s ease-in-out infinite;display:inline-block}
.kg-popin{animation:kgpopin .45s ease both;display:inline-block}
.kg-pressed{animation:kgpressed .28s ease}
.kg-burst{position:absolute;z-index:6;pointer-events:none;font-size:1.5rem;animation:kgburst .8s ease-out forwards}
.kg-swirl{animation:kgswirl 1.2s linear infinite}
.kg-falling{animation:kgdrop 3.4s linear forwards}
.kg-dragging{position:relative;z-index:8;filter:drop-shadow(0 14px 10px #0005);touch-action:none}
.kg-paper{position:relative;height:320px;background:repeating-linear-gradient(180deg,#fffdf4 0 34px,#e8f2ff 34px 36px);border:4px solid #fff;border-radius:20px;overflow:hidden;touch-action:none;cursor:pointer}
.kg-stamped{position:absolute;transform:translate(-50%,-50%);font-size:2.8rem;animation:kgpopin .35s ease both;pointer-events:none}
.kg-mist{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:420px;margin:auto;touch-action:none}
.kg-mist button{min-height:78px;font-size:2.3rem;border:3px solid #fff;border-radius:16px;background:linear-gradient(180deg,#e8f4ff,#c9d9ea);cursor:pointer}
.kg-mist button.clear{background:#fff7d6}
.kg-spark{position:absolute;z-index:9;pointer-events:none;font-size:2rem;transform:translate(-50%,-50%);animation:kgspark .8s ease-out both}
@keyframes kgspark{0%{opacity:0;scale:.4}35%{opacity:1;scale:1.25}100%{opacity:0;scale:1.6;translate:0 -34px}}
</style>`,
head(title,n,total,scene,decor){return `${this.css}<div class="kg-wrap kg-scene-${scene||"count"}"><div class="kg-decor" aria-hidden="true">${(decor||["☁️","⭐","🌙","🎈"]).map(d=>`<i>${d}</i>`).join("")}</div><p class="kg-big">${title} <span style="display:inline-block;background:#f6c453;color:#173b3f;border:3px solid #fff;border-radius:99px;padding:2px 12px;font-size:.95rem;vertical-align:middle">${this.L("لیول","Level")} <span class="num">${this.level||1}</span></span></p><button type="button" class="kg-sound" onclick="KG.toggleSound(this)" aria-label="${this.L("آواز","Sound")}">${this.soundOff?"🔇":"🔊"}</button>`},
pencil(c){return `<svg width="54" height="96" viewBox="0 0 54 96" aria-hidden="true"><path d="M27 2 44 30H10z" fill="#f3d2a2"/><path d="M27 2l7 12H20z" fill="#333"/><rect x="10" y="30" width="34" height="52" rx="4" fill="${c}"/><rect x="17" y="30" width="7" height="52" fill="#ffffff66"/><rect x="10" y="82" width="34" height="10" rx="3" fill="#f6c453"/></svg>`},
win(){if(this.done)return;this.done=true;S.kidsGift=S.kidsGift||{};if((S.kidsGift[this.i]||0)<5){S.kidsGift[this.i]=5;addPoints(3);save()}this.say(this.L("🌟 ماشاء اللہ! تحفہ مل گیا — پھر کھیلو!","🌟 MashaAllah! You got the gift — play again!"));const w=this.box&&this.box.querySelector(".kg-wrap");if(w){const c=document.createElement("div");c.className="kg-confetti";c.innerHTML=Array.from({length:26},(_,k)=>`<i style="left:${(k*37)%100}%;animation-delay:${(k%9)*.16}s">${["🎉","⭐","🎈","🌸","✨"][k%5]}</i>`).join("");w.appendChild(c)}const tk=this.token,i=this.i;setTimeout(()=>{if(this.token===tk&&this.box&&document.body.contains(this.box))this.start(i)},2000)},
say(t){const e=document.getElementById("kgMsg");if(e)e.textContent=t},
beep(f){if(this.soundOff)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this._ac=this._ac||new C();const o=this._ac.createOscillator(),g=this._ac.createGain();o.frequency.value=f||660;o.type="sine";g.gain.setValueAtTime(.12,this._ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,this._ac.currentTime+.35);o.connect(g);g.connect(this._ac.destination);o.start();o.stop(this._ac.currentTime+.36)}catch(e){}},
letters(){return QAIDA[0].items.map(x=>x.g)},
start(i){const box=this.box=document.getElementById("kgame");if(!box)return;this.i=i;this.done=false;this.token=(this.token||0)+1;try{this.soundOff=localStorage.getItem("kgSound")==="off"}catch(e){this.soundOff=false}box.onpointerdown=e=>{const b=e.target.closest&&e.target.closest("button");if(b&&!b.disabled){b.classList.remove("kg-pressed");void b.offsetWidth;b.classList.add("kg-pressed")}const w=box.querySelector(".kg-wrap");if(w&&e.clientX){const r=w.getBoundingClientRect(),sp=document.createElement("span");sp.className="kg-spark";sp.textContent=["✨","⭐","🌸","🎈"][Math.floor(Math.random()*4)];sp.style.left=(e.clientX-r.left)+"px";sp.style.top=(e.clientY-r.top)+"px";w.appendChild(sp);setTimeout(()=>sp.remove(),850);if(!b)this.beep(520+Math.random()*160)}};
 const k=((i%151)+151)%151;this.seed=Math.floor(Math.abs(i)/151);this.level=(Math.abs(i)%3)+1;
 [this.football,this.boxes,this.match,this.pencils,this.mosque,this.count,this.sort,this.trace,this.balloon,this.memory,this.order,this.habit,this.maze,this.hunt,this.words,this.odd,this.wudu,this.salah,this.qibla,this.pclock,this.kindness,this.hadith,this.ayahpath,this.names,this.animals,this.duajar,this.salam,this.tour,this.hijri,this.prophets,this.sadaqah,this.hajj,this.hen,this.balloonHand,this.colorMix,this.colorMatch,this.animalSounds,this.tapColor,this.heroCloud,this.shapeSort,this.popIt,this.popBalloons2,this.bubbles2,this.eggValley,this.surpriseBox,this.stamps,this.drawing,this.wipe,this.vehicles,this.catchStar,this.stackBlocks,this.fitShape,this.catchFruit,this.tidyUp,this.puzzle2,this.sizeOrder,this.finishPattern,this.ponyColor,this.puzzleBook,this.dotToDot,this.marbleTrail,this.shadowMatch,this.jigsawPic,this.colorByNumber,this.mandala,this.stickerScene,this.spotDiff,this.balloonSort,this.balloonLetter,this.copycat,this.pixelArt,this.dressUp,this.bodyJoin,this.whackMole,this.fruitSlice,this.chickenCross,this.clockReader,this.coinCounter,this.candyMatch,this.missingLetter,this.pizzaParts,this.planetParade,this.makeTen,this.wordBubble,this.musicMaker,this.snakesLadders,this.pictureBingo,this.countFish,this.bigSmall,this.animalHomes,this.nextLetter,this.frogHops,this.weatherWear,this.butterflyLife,this.snapPairs,this.sandDig,this.petGroomer,this.pizzaMaker,this.magnetLab,this.bodyParts,this.plantGrower,this.feedAnimals,this.farmDay,this.cupShuffle,this.tangram,this.carWash,this.littleChef,this.rockPaper,this.fruitMerge,this.babyCare,this.rocketRide,this.littlePiano,this.fishing,this.supermarket,this.flagQuiz,this.marbleShooter,this.stackTower,this.frogArcade,this.demolition,this.slingshot,this.balanceBoat,this.fluffCannon,this.ticTacToe,this.snakeGame,this.dotsBoxes,this.sudokuKids,this.pinball,this.brickBreaker,this.endlessRunner,this.carRacing,this.basketball,this.bowling,this.airHockey,this.miniGolf,this.archery,this.darts,this.minesGentle,this.checkersKids,this.slidingPuzzle,this.ballSort,this.pipePuzzle,this.bridgeBuild,this.towerHanoi,this.gomoku,this.colorMemory,this.iSpy,this.spinWheel,this.reactionTap,this.goFish,this.virtualPet,this.iceCreamMaker][k].call(this)},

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

,
/* نئی تحقیقی گیمیں 17–32: ہمارے ڈیزائن میں، اردو/انگلش، تقریباً دو منٹ */
T(p){return this.L(p[0],p[1])},
seqGame(title,scene,decor,rounds){let r=0,step=0,doneSteps=0;const total=rounds.reduce((a,x)=>a+x.length,0);
 const draw=()=>{if(r>=rounds.length){this.box.innerHTML=this.head(title,total,total,scene,decor)+"</div>";this.win();return}
  const seq=rounds[r];
  this.box.innerHTML=this.head(title,doneSteps,total,scene,decor)+
  `<div class="kg-stage" style="font-size:1.35rem;min-height:86px">${seq.slice(0,step).map(x=>this.T(x)).join(" ⬅️ ")||this.L("شروع کرو…","Begin…")}</div>
   <p class="kg-big">${this.L("اگلا قدم کون سا ہے؟","What is the next step?")}</p>
   <div>${this.mix(seq.map((x,n)=>[x,n])).map(([x,n])=>`<button type="button" class="kg-btn" data-n="${n}" ${n<step?"disabled":""} style="font-size:1.1rem;min-width:128px">${this.T(x)}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(+b.dataset.n===step){step++;doneSteps++;
    if(step===seq.length){r++;step=0;this.say(this.L("⭐ ماشاء اللہ! ترتیب مکمل","⭐ MashaAllah! Order complete"))}
    else this.say(this.L("⭐ شاباش! اگلا قدم","⭐ Well done! Next step"));
    draw()}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("سوچو، اس سے پہلے کیا آتا ہے؟","Think, what comes before this?"))}})};
 draw()},
matchGame(title,scene,decor,pairs){let left=null,done=0;const total=pairs.length;
 const cols=["#ef5d5d","#f59e0b","#39b36b","#0ea5b7","#7c5cd6","#ec4899","#f97316","#3b82f6"];
 this.box.innerHTML=this.head(title,0,total,scene,decor)+
 `<div class="kg-cols"><div class="kg-col">${this.mix(pairs.map((x,n)=>[x,n])).map(([x,n])=>`<button type="button" class="kg-btn" data-side="l" data-n="${n}" style="font-size:1.05rem;min-height:60px">${this.T(x[0])}</button>`).join("")}</div>
  <div class="kg-col">${this.mix(pairs.map((x,n)=>[x,n])).map(([x,n])=>`<button type="button" class="kg-btn" data-side="r" data-n="${n}" style="font-size:1.05rem;min-height:60px">${this.T(x[1])}</button>`).join("")}</div></div></div>`;
 this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(b.disabled)return;
  if(b.dataset.side==="l"){this.box.querySelectorAll('[data-side="l"]').forEach(x=>x.classList.remove("sel"));b.classList.add("sel");left=b;return}
  if(!left){this.say(this.L("پہلے بائیں والا خانہ چنو","Choose a box on the left first"));return}
  if(left.dataset.n===b.dataset.n){const c=cols[done%8];left.style.background=b.style.background=c;left.style.color=b.style.color="#fff";left.disabled=b.disabled=true;left=null;done++;
   const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(done/total*100)+"%";
   const cnt=this.box.querySelector(".kg-wrap p .num");if(cnt)cnt.textContent=done;
   this.say(this.L("⭐ جوڑی مل گئی!","⭐ Pair matched!"));if(done===total)this.win()}
  else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("غور سے دیکھ کر دوبارہ ملاؤ","Look carefully and match again"))}})},
quizGame(title,scene,decor,qs){let round=0;const total=qs.length,order=this.mix(qs.map((q,n)=>n));
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(title,total,total,scene,decor)+"</div>";this.win();return}
  const q=qs[order[round]],opts=this.mix([[q[1],1],[q[2],0],[q[3],0]]);
  this.box.innerHTML=this.head(title,round,total,scene,decor)+
  `<div class="kg-stage" style="font-size:1.45rem;min-height:96px">${this.T(q[0])}</div>
   <div>${opts.map(([o,g])=>`<button type="button" class="kg-btn" data-g="${g}" style="font-size:1.1rem;min-width:138px">${this.T(o)}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-btn").forEach(b=>b.onclick=()=>{if(b.dataset.g==="1"){round++;this.say(this.L("⭐ ماشاء اللہ! صحیح جواب","⭐ MashaAllah! Correct answer"));draw()}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("سوچ کر دوبارہ چنو","Think and choose again"))}})};
 draw()},

wudu(){this.seqGame(this.L("💧 وضو کے قدم ترتیب سے لگاؤ","💧 Put the wudu steps in order"),"count",["💧","🫧","⭐","🌙"],[
 [["🤲 بسم اللہ","🤲 Bismillah"],["👐 ہاتھ دھوئے","👐 Wash hands"],["👄 کلی کی","👄 Rinse mouth"],["👃 ناک میں پانی","👃 Water in nose"],["😊 چہرہ دھویا","😊 Wash face"],["💪 بازو دھوئے","💪 Wash arms"],["🧕 سر کا مسح","🧕 Wipe head"],["👂 کان کا مسح","👂 Wipe ears"],["🦶 پاؤں دھوئے","🦶 Wash feet"]],
 [["🤲 بسم اللہ","🤲 Bismillah"],["👐 ہاتھ تین بار","👐 Hands three times"],["👄 کلی تین بار","👄 Mouth three times"],["👃 ناک تین بار","👃 Nose three times"],["😊 چہرہ تین بار","😊 Face three times"],["💪 کہنی تک بازو","💪 Arms to elbows"],["🧕 سر کا مسح","🧕 Wipe head"],["🦶 ٹخنوں تک پاؤں","🦶 Feet to ankles"]]])},
salah(){this.seqGame(this.L("🧎 نماز کے قدم ترتیب سے لگاؤ","🧎 Put the salah steps in order"),"mosque",["🕌","🌙","⭐","🌸"],[
 [["🧍 کھڑے ہوئے","🧍 Stand"],["🙌 اللہ اکبر","🙌 Allahu Akbar"],["📖 سورۃ فاتحہ","📖 Surah Al-Fatiha"],["🙇 رکوع","🙇 Ruku"],["🧍 سیدھے کھڑے","🧍 Stand straight"],["🕋 سجدہ","🕋 Sujud"],["🧘 بیٹھے","🧘 Sit"],["👉 سلام پھیرا","👉 Say salam"]],
 [["🌅 فجر دو رکعت","🌅 Fajr: 2 rakats"],["☀️ ظہر چار رکعت","☀️ Dhuhr: 4 rakats"],["🌤️ عصر چار رکعت","🌤️ Asr: 4 rakats"],["🌇 مغرب تین رکعت","🌇 Maghrib: 3 rakats"],["🌙 عشاء چار رکعت","🌙 Isha: 4 rakats"]]])},
qibla(){const dirs=[[["⬆️ اوپر","⬆️ Up"],["⬇️ نیچے","⬇️ Down"],["⬅️ بائیں","⬅️ Left"],["➡️ دائیں","➡️ Right"]]];
 const qs=[];const arrows=["⬆️","⬇️","⬅️","➡️"];
 for(let n=0;n<10;n++){const a=arrows[n%4],good=dirs[0][n%4],w=dirs[0].filter((x,i)=>i!==n%4);
  qs.push([[`🧭 سوئی ${a} ہے، کعبہ کس طرف ہے؟`,`🧭 The needle points ${a}. Which way is the Kaaba?`],good,w[n%3],w[(n+1)%3]])}
 this.quizGame(this.L("🧭 قبلے کی سمت تلاش کرو","🧭 Find the Qibla direction"),"match",["🧭","🕋","⭐","🌙"],qs)},
pclock(){this.matchGame(this.L("🕰️ نماز کو اس کے وقت سے ملاؤ","🕰️ Match the prayer to its time"),"count",["🕰️","🌅","☀️","🌙"],[
 [["🌅 فجر","🌅 Fajr"],["صبح سورج سے پہلے","Morning, before sunrise"]],
 [["☀️ ظہر","☀️ Dhuhr"],["دوپہر کے بعد","After midday"]],
 [["🌤️ عصر","🌤️ Asr"],["سہ پہر","Afternoon"]],
 [["🌇 مغرب","🌇 Maghrib"],["سورج غروب ہوتے ہی","Just after sunset"]],
 [["🌙 عشاء","🌙 Isha"],["رات کو","At night"]],
 [["🕌 جمعہ","🕌 Jumuah"],["جمعے کی دوپہر","Friday midday"]],
 [["⭐ تراویح","⭐ Taraweeh"],["رمضان کی رات","Ramadan nights"]],
 [["🌄 اشراق","🌄 Ishraq"],["سورج نکلنے کے بعد","After sunrise"]]])},
kindness(){this.quizGame(this.L("🌱 نیکی کا باغ: اچھا کام چنو","🌱 Kindness garden: choose the good deed"),"count",["🌱","🌸","🦋","☀️"],[
 [["دوست کی پنسل گر گئی، کیا کرو گے؟","Your friend dropped a pencil. What will you do?"],["اٹھا کر دوں گا","Pick it up and give it"],["چھپا لوں گا","Hide it"],["پاؤں سے دھکیلوں گا","Kick it away"]],
 [["امی تھکی ہوئی ہیں، کیا کرو گے؟","Mum is tired. What will you do?"],["مدد کروں گا","Help her"],["شور کروں گا","Make noise"],["کھلونے پھیلاؤں گا","Scatter toys"]],
 [["راستے میں پتھر پڑا ہے","There is a stone on the path"],["ہٹا دوں گا","Move it away"],["رہنے دوں گا","Leave it"],["اور رکھوں گا","Add more"]],
 [["چھوٹا بھائی رو رہا ہے","Your little brother is crying"],["پیار سے چپ کراؤں گا","Comfort him kindly"],["ہنسوں گا","Laugh"],["دروازہ بند کروں گا","Close the door"]],
 [["پڑوسی بزرگ سامان اٹھائے ہیں","An elderly neighbour is carrying bags"],["مدد کی پیشکش کروں گا","Offer to help"],["دوڑ جاؤں گا","Run away"],["دیکھتا رہوں گا","Just watch"]],
 [["کھانا زیادہ ہے، دوست بھوکا ہے","You have extra food and a friend is hungry"],["بانٹ کر کھاؤں گا","Share it"],["چھپا لوں گا","Hide it"],["پھینک دوں گا","Throw it away"]],
 [["پودے کو پانی نہیں ملا","The plant has no water"],["پانی دوں گا","Give it water"],["پتے توڑوں گا","Pull its leaves"],["مٹی پھیلاؤں گا","Scatter the soil"]],
 [["غلطی سے دوست کو دھکا لگ گیا","You bumped your friend by mistake"],["معافی مانگوں گا","Say sorry"],["بھاگ جاؤں گا","Run away"],["الزام لگاؤں گا","Blame them"]],
 [["مسجد میں کاغذ پڑا ہے","There is paper on the masjid floor"],["اٹھا کر کوڑے میں ڈالوں گا","Pick it up and bin it"],["رہنے دوں گا","Leave it"],["اور پھینکوں گا","Throw more"]],
 [["بلی بھوکی لگ رہی ہے","A cat looks hungry"],["کھانا اور پانی رکھوں گا","Put out food and water"],["ڈراؤں گا","Scare it"],["پتھر ماروں گا","Throw stones"]]])},
hadith(){this.matchGame(this.L("📜 حدیث کے الفاظ معنی سے ملاؤ","📜 Match the hadith words to the meaning"),"mosque",["📜","⭐","🌙","🌸"],[
 [["الطُّهُورُ شَطْرُ الْإِيمَانِ","At-tuhuru shatrul-iman"],["صفائی آدھا ایمان ہے","Cleanliness is half of faith"]],
 [["تَبَسُّمُكَ صَدَقَةٌ","Tabassumuka sadaqah"],["مسکراہٹ صدقہ ہے","A smile is charity"]],
 [["الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ","Al-kalimatut-tayyibatu sadaqah"],["اچھی بات صدقہ ہے","A kind word is charity"]],
 [["مَنْ غَشَّنَا فَلَيْسَ مِنَّا","Man ghashshana fa laysa minna"],["دھوکا دینے والا ہم میں سے نہیں","Whoever cheats is not one of us"]],
 [["إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ","Innamal-a'malu bin-niyyat"],["اعمال کا دار نیتوں پر ہے","Actions depend on intentions"]],
 [["لَا يُؤْمِنُ أَحَدُكُمْ حَتَّىٰ يُحِبَّ لِأَخِيهِ","La yu'minu ahadukum hatta yuhibba li-akhih"],["اپنے بھائی کے لیے بھی وہی پسند کرو","Wish for your brother what you wish for yourself"]],
 [["خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ","Khayrukum man ta'allamal-Qur'an"],["بہترین وہ جو قرآن سیکھے اور سکھائے","The best learns and teaches the Quran"]],
 [["الدِّينُ النَّصِيحَةُ","Ad-deenu an-naseehah"],["دین خیر خواہی ہے","Religion is sincere advice"]]])},
ayahpath(){this.seqGame(this.L("📖 آیت کے الفاظ ترتیب سے لگاؤ","📖 Put the ayah words in order"),"mosque",["📖","⭐","🌙","🌸"],[
 [["قُلْ","Qul"],["هُوَ","Huwa"],["اللَّهُ","Allahu"],["أَحَدٌ","Ahad"]],
 [["إِنَّا","Inna"],["أَعْطَيْنَاكَ","A'taynaaka"],["الْكَوْثَرَ","Al-Kawthar"]],
 [["وَالْعَصْرِ","Wal-'Asr"],["إِنَّ","Inna"],["الْإِنسَانَ","Al-insaana"],["لَفِي","Lafi"],["خُسْرٍ","Khusr"]],
 [["قُلْ","Qul"],["أَعُوذُ","A'udhu"],["بِرَبِّ","Bi-rabbi"],["الْفَلَقِ","Al-Falaq"]],
 [["قُلْ","Qul"],["أَعُوذُ","A'udhu"],["بِرَبِّ","Bi-rabbi"],["النَّاسِ","An-Naas"]]])},
names(){this.quizGame(this.L("✨ اللہ کے خوبصورت نام: معنی چنو","✨ Beautiful names of Allah: choose the meaning"),"match",["✨","⭐","🌙","💛"],[
 [["الرَّحْمٰنُ کا معنی؟","What does Ar-Rahman mean?"],["بے حد مہربان","The Most Merciful"],["بہت بڑا","The Most Great"],["سب سننے والا","The All-Hearing"]],
 [["السَّمِيعُ کا معنی؟","What does As-Samee mean?"],["سب سننے والا","The All-Hearing"],["سب دیکھنے والا","The All-Seeing"],["رزق دینے والا","The Provider"]],
 [["الْبَصِيرُ کا معنی؟","What does Al-Baseer mean?"],["سب دیکھنے والا","The All-Seeing"],["سب جاننے والا","The All-Knowing"],["بخشنے والا","The Forgiving"]],
 [["الْعَلِيمُ کا معنی؟","What does Al-Aleem mean?"],["سب جاننے والا","The All-Knowing"],["طاقت والا","The All-Powerful"],["مہربان","The Kind"]],
 [["الرَّزَّاقُ کا معنی؟","What does Ar-Razzaq mean?"],["رزق دینے والا","The Provider"],["زندگی دینے والا","The Giver of life"],["سلامتی والا","The Source of peace"]],
 [["الْغَفُورُ کا معنی؟","What does Al-Ghafoor mean?"],["بہت بخشنے والا","The Most Forgiving"],["بادشاہ","The King"],["پاک ذات","The Most Pure"]],
 [["الْقَدِيرُ کا معنی؟","What does Al-Qadeer mean?"],["ہر چیز پر قادر","Able to do all things"],["سب سے بڑا","The Greatest"],["حکمت والا","The All-Wise"]],
 [["الْحَكِيمُ کا معنی؟","What does Al-Hakeem mean?"],["حکمت والا","The All-Wise"],["نور والا","The Light"],["دوست","The Protecting Friend"]],
 [["السَّلَامُ کا معنی؟","What does As-Salaam mean?"],["سلامتی دینے والا","The Source of peace"],["سچا بادشاہ","The True King"],["محبت کرنے والا","The Most Loving"]],
 [["الْوَدُودُ کا معنی؟","What does Al-Wadood mean?"],["بہت محبت کرنے والا","The Most Loving"],["ہمیشہ رہنے والا","The Everlasting"],["ظاہر","The Manifest"]]])},
animals(){this.matchGame(this.L("🐘 جانور کو اس کی کہانی سے ملاؤ","🐘 Match the animal to its story"),"count",["🐘","🐜","🐝","🐳"],[
 [["🐘 ہاتھی","🐘 Elephant"],["اصحاب الفیل","People of the Elephant"]],
 [["🐜 چیونٹی","🐜 Ant"],["حضرت سلیمانؑ سے بات","Spoke to Prophet Sulayman"]],
 [["🐝 شہد کی مکھی","🐝 Bee"],["شہد بناتی ہے، سورۃ النحل","Makes honey, Surah An-Nahl"]],
 [["🐳 مچھلی","🐳 Whale"],["حضرت یونسؑ","Prophet Yunus"]],
 [["🐪 اونٹنی","🐪 She-camel"],["حضرت صالحؑ کی قوم","People of Prophet Salih"]],
 [["🐦 ہدہد","🐦 Hoopoe"],["ملکہ سبا کی خبر لایا","Brought news of Queen Saba"]],
 [["🐄 گائے","🐄 Cow"],["سورۃ البقرہ","Surah Al-Baqarah"]],
 [["🕷️ مکڑی","🕷️ Spider"],["غار کے منہ پر جالا","Web at the cave entrance"]]])},
duajar(){this.quizGame(this.L("🏺 دعا کا گھڑا: موقع کی دعا چنو","🏺 Dua jar: choose the dua for the moment"),"boxes",["🏺","⭐","🌙","🌸"],[
 [["کھانا شروع کرنے سے پہلے؟","Before starting to eat?"],["بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ","Bismillahi wa 'ala barakatillah"],["الْحَمْدُ لِلَّهِ","Alhamdulillah"],["أَسْتَغْفِرُ اللَّهَ","Astaghfirullah"]],
 [["کھانا کھا کر؟","After eating?"],["الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا","Alhamdulillahil-ladhi at'amana"],["بِسْمِ اللَّهِ","Bismillah"],["سُبْحَانَ اللَّهِ","SubhanAllah"]],
 [["سونے سے پہلے؟","Before sleeping?"],["اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا","Allahumma bismika amutu wa ahya"],["الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا","Alhamdulillahil-ladhi ahyana"],["بِسْمِ اللَّهِ تَوَكَّلْتُ","Bismillahi tawakkaltu"]],
 [["جاگنے پر؟","On waking up?"],["الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا","Alhamdulillahil-ladhi ahyana"],["اللَّهُمَّ بِاسْمِكَ أَمُوتُ","Allahumma bismika amutu"],["غُفْرَانَكَ","Ghufranak"]],
 [["گھر سے نکلتے وقت؟","When leaving home?"],["بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ","Bismillahi tawakkaltu 'alallah"],["بِسْمِ اللَّهِ وَلَجْنَا","Bismillahi walajna"],["الْحَمْدُ لِلَّهِ","Alhamdulillah"]],
 [["گھر میں داخل ہوتے وقت؟","When entering home?"],["بِسْمِ اللَّهِ وَلَجْنَا","Bismillahi walajna"],["بِسْمِ اللَّهِ تَوَكَّلْتُ","Bismillahi tawakkaltu"],["أَسْتَغْفِرُ اللَّهَ","Astaghfirullah"]],
 [["چھینک آنے پر؟","When you sneeze?"],["الْحَمْدُ لِلَّهِ","Alhamdulillah"],["يَرْحَمُكَ اللَّهُ","Yarhamukallah"],["بِسْمِ اللَّهِ","Bismillah"]],
 [["کوئی چھینکے تو اسے کیا کہیں؟","What do we say to someone who sneezed?"],["يَرْحَمُكَ اللَّهُ","Yarhamukallah"],["الْحَمْدُ لِلَّهِ","Alhamdulillah"],["سُبْحَانَ اللَّهِ","SubhanAllah"]],
 [["غصہ آئے تو؟","When you feel angry?"],["أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ","A'udhu billahi minash-shaytan"],["الْحَمْدُ لِلَّهِ","Alhamdulillah"],["بِسْمِ اللَّهِ","Bismillah"]],
 [["وضو سے پہلے؟","Before wudu?"],["بِسْمِ اللَّهِ","Bismillah"],["غُفْرَانَكَ","Ghufranak"],["أَسْتَغْفِرُ اللَّهَ","Astaghfirullah"]]])},
salam(){this.quizGame(this.L("👋 سلام گیم: صحیح جواب چنو","👋 Salam game: choose the right reply"),"boxes",["👋","⭐","🌸","☀️"],[
 [["کوئی کہے: السلام علیکم","Someone says: Assalamu alaikum"],["وعلیکم السلام","Wa alaikum assalam"],["خدا حافظ","Goodbye"],["شکریہ","Thank you"]],
 [["استاد آئیں تو پہلے کیا کہیں؟","When the teacher comes, what do we say first?"],["السلام علیکم","Assalamu alaikum"],["کھیل شروع کریں","Start the game"],["خاموش بیٹھیں بس","Just sit silently"]],
 [["گھر میں داخل ہوتے وقت؟","When entering home?"],["السلام علیکم","Assalamu alaikum"],["شور مچائیں","Make noise"],["دوڑ کر جائیں","Run inside"]],
 [["دوست سے رخصت ہوتے وقت؟","When leaving a friend?"],["السلام علیکم، فی امان اللہ","Assalamu alaikum, fi amanillah"],["کچھ نہ کہیں","Say nothing"],["منہ پھیر لیں","Turn away"]],
 [["سلام میں پہل کرنا کیسا ہے؟","How is it to greet first?"],["بہترین عمل","A wonderful deed"],["بری بات","A bad thing"],["ضروری نہیں","Not needed"]],
 [["مسکرا کر سلام کرنا؟","Greeting with a smile?"],["صدقہ ہے","It is charity"],["وقت ضائع ہے","Wastes time"],["منع ہے","Not allowed"]],
 [["بڑے کو سلام کیسے کریں؟","How do we greet elders?"],["ادب سے","With respect"],["زور سے چلا کر","By shouting"],["آنکھیں بند کر کے","With eyes closed"]],
 [["فون پر بات شروع کرتے وقت؟","When starting a phone call?"],["السلام علیکم","Assalamu alaikum"],["ہیلو ہیلو بس","Only hello hello"],["خاموش رہیں","Stay silent"]],
 [["سلام کا جواب دینا؟","Replying to salam?"],["ضروری ہے","It is necessary"],["اختیاری ہے","It is optional"],["منع ہے","Not allowed"]],
 [["دوست بیمار ہو تو مل کر کیا کہیں؟","Visiting a sick friend, what do we say?"],["السلام علیکم، اللہ شفا دے","Assalamu alaikum, may Allah heal you"],["جلدی اٹھو","Get up quickly"],["کھیلنے چلو","Come and play"]]])},
tour(){this.matchGame(this.L("🕌 مسجد کے حصے کو کام سے ملاؤ","🕌 Match the masjid part to its use"),"mosque",["🕌","🌙","⭐","🌴"],[
 [["🗼 مینار","🗼 Minaret"],["اذان کی آواز دور جاتی ہے","The adhan carries far"]],
 [["🧱 محراب","🧱 Mihrab"],["امام کے کھڑے ہونے کی جگہ","Where the imam stands"]],
 [["🪜 منبر","🪜 Minbar"],["جمعے کا خطبہ","The Friday khutbah"]],
 [["💧 وضو خانہ","💧 Wudu area"],["وضو کرنے کی جگہ","Place for wudu"]],
 [["👟 جوتوں کی جگہ","👟 Shoe rack"],["جوتے رکھنے کی جگہ","Place for shoes"]],
 [["🧎 صفیں","🧎 Rows"],["نماز کے لیے سیدھی قطاریں","Straight lines for salah"]],
 [["📚 قرآن کی الماری","📚 Quran shelf"],["قرآن پاک رکھنے کی جگہ","Place for the Quran"]],
 [["🚪 دروازہ","🚪 Door"],["دایاں پاؤں پہلے رکھ کر داخل ہوں","Enter with the right foot first"]]])},
hijri(){this.seqGame(this.L("🌙 ہجری مہینے ترتیب سے لگاؤ","🌙 Put the Hijri months in order"),"match",["🌙","⭐","✨","🕌"],[
 [["محرم","Muharram"],["صفر","Safar"],["ربیع الاول","Rabi al-Awwal"],["ربیع الثانی","Rabi ath-Thani"],["جمادی الاول","Jumada al-Ula"],["جمادی الثانی","Jumada ath-Thaniyah"]],
 [["رجب","Rajab"],["شعبان","Sha'ban"],["رمضان","Ramadan"],["شوال","Shawwal"],["ذوالقعدہ","Dhul-Qa'dah"],["ذوالحجہ","Dhul-Hijjah"]]])},
prophets(){this.matchGame(this.L("🗺️ نبی کو ان کے واقعے سے ملاؤ","🗺️ Match the Prophet to his story"),"count",["🗺️","⭐","🌙","🌴"],[
 [["حضرت نوحؑ","Prophet Nuh"],["کشتی بنائی","Built the ark"]],
 [["حضرت ابراہیمؑ","Prophet Ibrahim"],["کعبہ کی بنیادیں اٹھائیں","Raised the foundations of the Kaaba"]],
 [["حضرت اسماعیلؑ","Prophet Ismail"],["زمزم کا چشمہ","The spring of Zamzam"]],
 [["حضرت یوسفؑ","Prophet Yusuf"],["خواب کی تعبیر","Interpreted dreams"]],
 [["حضرت موسیٰؑ","Prophet Musa"],["سمندر میں راستہ","A path through the sea"]],
 [["حضرت داؤدؑ","Prophet Dawud"],["لوہا نرم ہو جاتا","Iron became soft for him"]],
 [["حضرت سلیمانؑ","Prophet Sulayman"],["جانوروں کی بولی سمجھتے","Understood animals"]],
 [["حضرت یونسؑ","Prophet Yunus"],["مچھلی کے پیٹ میں دعا","Dua inside the whale"]]])},
sadaqah(){const qs=[];for(let n=0;n<10;n++){const a=2+((n*3)%8),b=1+((n*2)%6);
  qs.push([[`🪙 ڈبے میں ${a} سکے تھے، ${b} اور ڈالے۔ اب کتنے ہوئے؟`,`🪙 The box had ${a} coins and you added ${b} more. How many now?`],
   [`${a+b}`,`${a+b}`],[`${a+b+1}`,`${a+b+1}`],[`${Math.max(1,a+b-1)}`,`${Math.max(1,a+b-1)}`]])}
 this.quizGame(this.L("🪙 صدقہ ڈبہ: سکے گنو","🪙 Sadaqah box: count the coins"),"sort",["🪙","⭐","💛","🌸"],qs)},
hajj(){this.seqGame(this.L("🕋 حج کے سفر کے پڑاؤ ترتیب سے لگاؤ","🕋 Put the Hajj journey stops in order"),"mosque",["🕋","🌙","⭐","🌴"],[
 [["🕌 احرام باندھا","🕌 Put on ihram"],["🕋 کعبہ کا طواف","🕋 Tawaf of the Kaaba"],["⛰️ صفا و مروہ کی سعی","⛰️ Sa'i of Safa and Marwah"],["🏕️ منیٰ میں قیام","🏕️ Stay in Mina"],["🤲 عرفات میں وقوف","🤲 Standing at Arafat"],["🌙 مزدلفہ کی رات","🌙 Night in Muzdalifah"],["🪨 رمی جمرات","🪨 Stoning the Jamarat"],["🐑 قربانی","🐑 Qurbani"]],
 [["🌙 ذوالحجہ آیا","🌙 Dhul-Hijjah came"],["🕌 احرام باندھا","🕌 Put on ihram"],["🕋 طواف کیا","🕋 Did tawaf"],["🤲 عرفات میں دعا","🤲 Dua at Arafat"],["🐑 قربانی کی","🐑 Did qurbani"],["✂️ بال کٹوائے","✂️ Cut the hair"]]])}
,
/* ہاتھ والی گیمیں 33–41: دباؤ، کھیلو — پڑھنا کم، کھیل زیادہ (خیالات پہلی ویب سائٹ سے، ڈیزائن ہمارا) */
hen(){let eggs=0,chicks=0;const total=12;
 const draw=()=>{const phase=eggs<6?0:1;
  this.box.innerHTML=this.head(phase?this.L("🐣 انڈوں کو دباؤ، چوزے نکلیں گے!","🐣 Tap the eggs, chicks will hatch!"):this.L("🐔 مرغی کو دباؤ، انڈے آئیں گے!","🐔 Tap the hen, eggs will come!"),eggs+chicks,total,"count",["🐔","🌻","☀️","🌿"])+
  `<div class="kg-stage" style="font-size:4.6rem">${phase?"🐔":"<button type='button' id='kgHen' style='font-size:5rem;background:none;border:none;cursor:pointer'>🐔</button>"}</div>
   <div style="min-height:150px">${Array.from({length:eggs},(_,n)=>n<chicks?`<span style="font-size:3.4rem">🐣</span>`:`<button type="button" class="kg-egg" data-n="${n}" style="font-size:3.4rem;background:none;border:none;cursor:pointer">🥚</button>`).join("")}</div></div>`;
  const h=document.getElementById("kgHen");if(h)h.onclick=()=>{eggs++;this.beep(520+eggs*40);this.say(this.L("🥚 انڈا آ گیا!","🥚 An egg came!"));draw()};
  this.box.querySelectorAll(".kg-egg").forEach(b=>b.onclick=()=>{chicks++;this.beep(880+chicks*60);this.say(this.L("🐣 چوزہ نکل آیا!","🐣 A chick hatched!"));
   if(chicks>=6){draw();this.win()}else draw()})};
 draw()},

balloonHand(){let popped=0;const total=12,cols=["#ef4444","#f97316","#f6c453","#22c55e","#0ea5b7","#3b82f6","#a855f7","#ec4899"];
 const spots=this.mix(Array.from({length:total},(_,n)=>n));
 this.box.innerHTML=this.head(this.L("🎈 سارے غبارے دبا کر پھوڑو!","🎈 Tap and pop all the balloons!"),0,total,"boxes",["🎈","☁️","⭐","🌈"])+
 `<div>${spots.map(n=>`<button type="button" class="kg-balloon" data-n="${n}" style="background:${cols[n%8]};transform:translateY(${n%3*8}px)">🎈</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-balloon").forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;b.textContent="💥";b.style.opacity=".45";popped++;this.beep(700+popped*45);
  const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(popped/total*100)+"%";
  const cnt=this.box.querySelector(".kg-wrap p .num");if(cnt)cnt.textContent=popped;
  this.say(this.L("🎈 پھٹ گیا! شاباش!","🎈 Pop! Well done!"));if(popped>=total)this.win()})},

colorMix(){const pots=[["#ef4444","لال","Red"],["#f6c453","پیلا","Yellow"],["#3b82f6","نیلا","Blue"],["#ffffff","سفید","White"],["#22c55e","ہرا","Green"],["#ec4899","گلابی","Pink"]];
 const mixes={"0-1":["#f97316","نارنجی","Orange"],"0-2":["#7c5cd6","جامنی","Purple"],"1-2":["#22c55e","ہرا","Green"],"0-3":["#f9a8d4","ہلکا گلابی","Light pink"],"2-3":["#93c5fd","ہلکا نیلا","Light blue"],"1-3":["#fef08a","ہلکا پیلا","Light yellow"],"4-1":["#a3e635","ہلکا ہرا","Light green"],"5-2":["#a855f7","جامنی","Purple"],"0-5":["#f43f5e","گلابی لال","Rosy red"],"4-2":["#0ea5b7","فیروزی","Teal"]};
 let round=0,sel=[];const total=8;
 const draw=(result)=>{if(round>=total){this.box.innerHTML=this.head(this.L("🎨 رنگ ملانا مکمل!","🎨 Colour mixing complete!"),total,total,"pencils",["🎨","🌈","⭐","☁️"])+"</div>";this.win();return}
  this.box.innerHTML=this.head(this.L("🎨 دو رنگ دباؤ، نیا رنگ بنے گا!","🎨 Tap two colours, a new colour will appear!"),round,total,"pencils",["🎨","🌈","⭐","☁️"])+
  `<div class="kg-stage" style="font-size:2rem;min-height:120px">${result?`<span style="display:inline-block;width:86px;height:86px;border-radius:50%;background:${result[0]};border:5px solid #fff;box-shadow:0 8px 16px #0003"></span><br>${this.L(result[1],result[2])} ✨`:sel.length?`<span style="display:inline-block;width:70px;height:70px;border-radius:50%;background:${pots[sel[0]][0]};border:5px solid #fff"></span> ➕ ❓`:"🎨 ➕ 🎨"}</div>
   <div class="kg-pal">${pots.map((c,n)=>`<button type="button" class="kg-swatch${sel.includes(n)?" sel":""}" data-n="${n}" style="background:${c[0]};width:66px;height:66px" aria-label="${this.L(c[1],c[2])}"></button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-swatch").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(sel.includes(n))return;sel.push(n);this.beep(600+n*70);
   if(sel.length<2){draw();return}
   const key=sel.slice().sort((a,b)=>a-b).join("-"),res=mixes[key]||["#b7793f","بھورا","Brown"];
   round++;sel=[];this.say(this.L("✨ واہ! نیا رنگ بن گیا!","✨ Wow! A new colour!"));draw(res);
   setTimeout(()=>{if(round<total)draw()},1500)})};
 draw()},

colorMatch(){const baskets=[["#ef4444","لال","Red"],["#f6c453","پیلا","Yellow"],["#22c55e","ہرا","Green"],["#a855f7","جامنی","Purple"]];
 const fruits=[["🍎",0],["🍌",1],["🍐",2],["🍇",3],["🍓",0],["🍋",1],["🥝",2],["🫐",3],["🍒",0],["🍍",1],["🍏",2],["🍆",3]];
 let round=0,sel=null;const total=fruits.length,order=this.mix(fruits.map((f,n)=>n));
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("🧺 سارے پھل ٹوکریوں میں!","🧺 All the fruit is in the baskets!"),total,total,"sort",["🍎","🍌","🍇","🌈"])+"</div>";this.win();return}
  const [emoji,good]=fruits[order[round]];
  this.box.innerHTML=this.head(this.L("🍎 پھل دباؤ، پھر اسی رنگ کی ٹوکری دباؤ","🍎 Tap the fruit, then tap the same-colour basket"),round,total,"sort",["🍎","🍌","🍇","🌈"])+
  `<div class="kg-stage" style="font-size:4.6rem"><button type="button" id="kgFruit" style="font-size:4.6rem;background:none;border:none;cursor:pointer;${sel?"transform:scale(1.15)":""}">${emoji}</button></div>
   <div class="kg-cups">${baskets.map((c,n)=>`<button type="button" class="kg-cup" data-n="${n}" style="background:${c[0]}">🧺<br>${this.L(c[1],c[2])}</button>`).join("")}</div></div>`;
  document.getElementById("kgFruit").onclick=()=>{sel=true;this.beep(760);this.say(this.L("اب ٹوکری دباؤ!","Now tap the basket!"));draw()};
  this.box.querySelectorAll(".kg-cup").forEach(b=>b.onclick=()=>{if(!sel){this.say(this.L("پہلے پھل دباؤ","Tap the fruit first"));return}
   if(+b.dataset.n!==good){b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("رنگ دیکھ کر دوبارہ چنو","Look at the colour and choose again"));return}
   round++;sel=null;this.beep(920);this.say(this.L("⭐ شاباش! ٹوکری میں چلا گیا","⭐ Well done! Into the basket it went"));draw()})};
 draw()},

animalSounds(){const animals=[["🐄","گائے","Cow",330],["🐑","بھیڑ","Sheep",440],["🐔","مرغی","Hen",620],["🦆","بطخ","Duck",520],["🐱","بلی","Cat",740],["🐶","کتا","Dog",280],["🐴","گھوڑا","Horse",390],["🐦","چڑیا","Bird",980]];
 let heard=new Set();const total=animals.length;
 this.box.innerHTML=this.head(this.L("🏠 دروازے دباؤ، جانور کی آواز سنو!","🏠 Tap the doors and hear the animals!"),0,total,"count",["🏠","🌻","☀️","🌿"])+
 `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px">${animals.map((a,n)=>`<button type="button" class="kg-btn kg-door" data-n="${n}" style="min-width:0;min-height:96px;font-size:2.6rem;background:linear-gradient(180deg,#b7793f,#8a5527);color:#fff">🚪</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-door").forEach(b=>b.onclick=()=>{const a=animals[+b.dataset.n];
  b.innerHTML=`${a[0]}<br><small style="font-size:.95rem">${this.L(a[1],a[2])}</small>`;b.style.background="#fff7d6";b.style.color="#173b3f";
  this.beep(a[3]);setTimeout(()=>this.beep(a[3]*1.25),180);
  if(!heard.has(+b.dataset.n)){heard.add(+b.dataset.n);
   const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(heard.size/total*100)+"%";
   const cnt=this.box.querySelector(".kg-wrap p .num");if(cnt)cnt.textContent=heard.size}
  this.say(`🔊 ${this.L(a[1],a[2])}!`);
  if(heard.size>=total)this.win()})},

tapColor(){const palette=["#ef4444","#f97316","#f6c453","#39b36b","#0ea5b7","#3b82f6","#7c5cd6","#ec4899"];
 const shapes=[["🌙","چاند","Moon"],["⭐","ستارہ","Star"],["❤️","دل","Heart"],["🌸","پھول","Flower"],["☀️","سورج","Sun"],["☁️","بادل","Cloud"],["🍎","سیب","Apple"],["🦋","تتلی","Butterfly"],["🐟","مچھلی","Fish"],["🎈","غبارہ","Balloon"]];
 let colour=palette[3];const painted=new Set();const total=shapes.length;
 this.box.innerHTML=this.head(this.L("🎨 رنگ چنو، پھر چیز کو دباؤ!","🎨 Choose a colour, then tap a picture!"),0,total,"mosque",["🎨","🌈","⭐","☁️"])+
 `<div class="kg-pal">${palette.map(c=>`<button type="button" class="kg-swatch${c===colour?" sel":""}" data-c="${c}" style="background:${c}" aria-label="${this.L("رنگ","Colour")}"></button>`).join("")}</div>
  <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:9px">${shapes.map((sh,n)=>`<button type="button" class="kg-btn kg-shape" data-n="${n}" style="min-width:0;min-height:86px;font-size:2.5rem" aria-label="${this.L(sh[1],sh[2])}">${sh[0]}</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-swatch").forEach(b=>b.onclick=()=>{colour=b.dataset.c;this.beep(700);this.box.querySelectorAll(".kg-swatch").forEach(x=>x.classList.toggle("sel",x===b))});
 this.box.querySelectorAll(".kg-shape").forEach(b=>b.onclick=()=>{b.style.background=colour;b.style.transform="scale(1.08)";this.beep(840);painted.add(+b.dataset.n);
  const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(painted.size/total*100)+"%";
  const cnt=this.box.querySelector(".kg-wrap p .num");if(cnt)cnt.textContent=painted.size;
  this.say(this.L("⭐ خوبصورت رنگ!","⭐ Beautiful colour!"));if(painted.size>=total)this.win()})},

heroCloud(){let taps=0;const total=10;
 const draw=()=>{const done=taps>=total;
  this.box.innerHTML=this.head(done?this.L("☀️ بادل خوش ہو گیا، دھوپ آ گئی!","☀️ The cloud is happy, sunshine is here!"):this.L("🦸 بڑا بٹن دباؤ، بہادر بچہ اچھلے گا!","🦸 Tap the big button, the brave child will jump!"),taps,total,"boxes",["☁️","⭐","🌈","☀️"])+
  `<div class="kg-stage" style="font-size:4.4rem;min-height:190px"><span id="kgCloud" style="display:inline-block;transform:scale(${1-taps*0.045})">${done?"🌤️":"🌧️"}</span><br><span id="kgHero" style="display:inline-block;transition:transform .35s">🦸</span> ${"⭐".repeat(Math.min(taps,10))}</div>
   ${done?"":`<button type="button" id="kgBonk" class="kg-btn" style="font-size:2rem;min-width:190px;min-height:92px;background:linear-gradient(180deg,#ffd93b,#f59e0b);color:#173b3f">${this.L("اچھلو!","JUMP!")} ⬆️</button>`}</div>`;
  const btn=document.getElementById("kgBonk");if(btn)btn.onclick=()=>{const hero=document.getElementById("kgHero");hero.style.transform="translateY(-64px) rotate(-8deg)";this.beep(520+taps*55);
   setTimeout(()=>{taps++;this.say(taps>=total?this.L("☀️ ماشاء اللہ! بادل خوش ہو گیا","☀️ MashaAllah! The cloud is happy"):this.L("⭐ ستارہ گرا! اور اچھلو!","⭐ A star fell! Jump again!"));
    draw();if(taps>=total)this.win()},380)}};
 draw()},

shapeSort(){const shapes=[["⭕","دائرہ","Circle","#ef4444"],["🟦","مربع","Square","#3b82f6"],["🔺","مثلث","Triangle","#22c55e"],["⭐","ستارہ","Star","#f6c453"],["❤️","دل","Heart","#ec4899"],["🔷","ہیرا","Diamond","#0ea5b7"]];
 let round=0,sel=null;const total=12,order=Array.from({length:total},(_,n)=>(n+this.i)%6);
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("🔷 ساری شکلیں اپنے خانے میں!","🔷 Every shape is in its hole!"),total,total,"sort",["🔷","⭐","🌈","☁️"])+"</div>";this.win();return}
  const cur=order[round],holes=this.mix(shapes.map((sh,n)=>n)).slice(0,4);
  if(!holes.includes(cur))holes[0]=cur;
  this.box.innerHTML=this.head(this.L("🔷 شکل دباؤ، پھر ویسا ہی خانہ دباؤ","🔷 Tap the shape, then tap the same hole"),round,total,"sort",["🔷","⭐","🌈","☁️"])+
  `<div class="kg-stage" style="font-size:4.4rem"><button type="button" id="kgShape" style="font-size:4.4rem;background:none;border:none;cursor:pointer;${sel?"transform:scale(1.15)":""}">${shapes[cur][0]}</button><br><small style="font-size:1.1rem">${this.L(shapes[cur][1],shapes[cur][2])}</small></div>
   <div>${this.mix(holes).map(n=>`<button type="button" class="kg-btn kg-hole" data-n="${n}" style="background:${shapes[n][3]};color:#fff;min-width:92px;min-height:92px" aria-label="${this.L(shapes[n][1],shapes[n][2])}">${shapes[n][0]}</button>`).join("")}</div></div>`;
  document.getElementById("kgShape").onclick=()=>{sel=true;this.beep(760);this.say(this.L("اب ویسا خانہ دباؤ!","Now tap the same hole!"));draw()};
  this.box.querySelectorAll(".kg-hole").forEach(b=>b.onclick=()=>{if(!sel){this.say(this.L("پہلے شکل دباؤ","Tap the shape first"));return}
   if(+b.dataset.n!==cur){b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("شکل دیکھ کر دوبارہ چنو","Look at the shape and choose again"));return}
   round++;sel=null;this.beep(940);this.say(this.L("⭐ شاباش! شکل خانے میں گئی","⭐ Well done! The shape fits"));draw()})};
 draw()},

popIt(){const cols=["#ef4444","#f97316","#f6c453","#22c55e","#0ea5b7","#a855f7"];let popped=0;const total=24;
 this.box.innerHTML=this.head(this.L("🫧 سارے بلبلے دبا کر پھوڑو!","🫧 Tap and pop all the bubbles!"),0,total,"boxes",["🫧","🌈","⭐","🎈"])+
 `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;max-width:380px;margin:auto">${Array.from({length:total},(_,n)=>`<button type="button" class="kg-pop" data-n="${n}" style="aspect-ratio:1;border-radius:50%;border:4px solid #fff;background:radial-gradient(circle at 32% 28%,#ffffffcc,${cols[Math.floor(n/6)]} 62%);box-shadow:inset -5px -7px 12px #0003,0 5px 9px #0003;cursor:pointer;font-size:1.2rem"></button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-pop").forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;b.textContent="💥";b.style.opacity=".4";b.style.transform="scale(.82)";popped++;this.beep(640+popped*26);
  const bar=this.box.querySelector(".kg-prog i");if(bar)bar.style.width=(popped/total*100)+"%";
  const cnt=this.box.querySelector(".kg-wrap p .num");if(cnt)cnt.textContent=popped;
  this.say(this.L("🫧 پھٹ گیا!","🫧 Pop!"));if(popped>=total)this.win()})}



,
updBar(){},
tapAll(title,scene,decor,items,after){let done=0;const total=items.length;
 this.box.innerHTML=this.head(title,0,total,scene,decor)+`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:420px;margin:auto">${items.map((x,n)=>`<button type="button" class="kg-btn kg-tap" data-n="${n}" style="font-size:2.4rem;min-height:76px">${x}</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-tap").forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;if(after)b.textContent=after[+b.dataset.n%after.length];b.classList.add("ok");done++;this.beep(560+done*35);this.updBar(done,total);this.say(this.L("⭐ شاباش!","⭐ Well done!"));if(done>=total)this.win()})},
choiceRounds(title,scene,decor,rounds){let round=0;const total=rounds.length;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(title,total,total,scene,decor)+`<p class="kg-big">🌟⭐🌟</p></div>`;this.win();return}
  const r=rounds[round];this.box.innerHTML=this.head(title,round,total,scene,decor)+`<p class="kg-big" style="font-size:2.2rem">${r[0]}</p><div>${this.mix(r[1].map((x,n)=>[x,n===0])).map(o=>`<button type="button" class="kg-btn kg-choice" data-ok="${o[1]?1:0}" style="font-size:${r[2]||2.2}rem">${o[0]}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-choice").forEach(b=>b.onclick=()=>{if(b.dataset.ok==="1"){this.beep(880);round++;this.say(this.L("⭐ صحیح! شاباش","⭐ Correct! Well done"));draw()}else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("دوبارہ دیکھو، تم کر سکتے ہو","Look again, you can do it"))}})};draw()},
popBalloons2(){this.tapAll(this.L("🎈 سارے غبارے دبا کر پھوڑو!","🎈 Tap and pop all the balloons!"),"boxes",["🎈","☁️","⭐","🌈"],Array(16).fill("🎈"),["💥","⭐","🎉","✨"])},
bubbles2(){this.tapAll(this.L("🫧 بلبلے دباؤ اور پھوڑو!","🫧 Tap and pop the bubbles!"),"count",["🫧","🐠","⭐","🌊"],Array(20).fill("🫧"),["💦","⭐","🐟","✨"])},
eggValley(){this.tapAll(this.L("🥚 انڈے دباؤ، کون نکلے گا؟","🥚 Tap the eggs — who will hatch?"),"count",["🥚","🌸","☀️","🌿"],Array(12).fill("🥚"),["🐣","🦆","🐢","🦋","🐸","🦉"])},
surpriseBox(){this.tapAll(this.L("🎁 ڈبے کھولو، اندر کیا ہے؟","🎁 Open the boxes — what is inside?"),"boxes",["🎁","⭐","🎈","🌸"],Array(12).fill("🎁"),["🧸","🚗","⚽","🪁","🍎","⭐","🎈","🦋"])},
stamps(){let stamp="⭐",done=0;const total=12,stamps=["⭐","🌙","🌸","🦋","❤️","🕌"];
 this.box.innerHTML=this.head(this.L("⭐ مہر چنو، پھر صفحے پر لگاؤ","⭐ Choose a stamp, then stamp the page"),0,total,"trace",["⭐","🌙","🌸","🦋"])+`<div>${stamps.map(s=>`<button type="button" class="kg-btn kg-stamp ${s===stamp?"sel":""}" data-s="${s}">${s}</button>`).join("")}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:400px;margin:10px auto">${Array.from({length:total},()=>`<button type="button" class="kg-btn kg-cell" style="min-height:72px;background:#fff"></button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-stamp").forEach(b=>b.onclick=()=>{stamp=b.dataset.s;this.box.querySelectorAll(".kg-stamp").forEach(x=>x.classList.toggle("sel",x===b));this.beep(700)});
 this.box.querySelectorAll(".kg-cell").forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;b.textContent=stamp;done++;this.beep(620+done*30);this.updBar(done,total);if(done>=total)this.win()})},
drawing(){let color="#ef4444",drawn=0;const total=10,cols=["#ef4444","#f97316","#f6c453","#22c55e","#3b82f6","#a855f7","#ec4899","#111827"];
 this.box.innerHTML=this.head(this.L("🎨 انگلی سے ڈرائنگ کرو","🎨 Draw with your finger"),0,total,"boxes",["🎨","🌈","⭐","☁️"])+`<div>${cols.map(c=>`<button type="button" class="kg-btn kg-col" data-c="${c}" style="background:${c};min-width:52px;min-height:52px;border-radius:50%"></button>`).join("")}</div><canvas id="kgCanvas" width="640" height="420" style="width:100%;max-width:520px;height:300px;background:#fff;border:4px solid #fff;border-radius:20px;touch-action:none;box-shadow:0 8px 18px #0002"></canvas><div><button type="button" class="kg-btn" id="kgClear" style="font-size:1.1rem">🧽 ${this.L("صاف کرو","Clear")}</button></div></div>`;
 const cv=this.box.querySelector("#kgCanvas"),ctx=cv.getContext("2d");ctx.lineWidth=10;ctx.lineCap="round";let down=false,last=null;
 this.box.querySelectorAll(".kg-col").forEach(b=>b.onclick=()=>{color=b.dataset.c;this.beep(720)});
 this.box.querySelector("#kgClear").onclick=()=>{ctx.clearRect(0,0,cv.width,cv.height);this.beep(420)};
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
 cv.onpointerdown=e=>{down=true;last=pos(e);cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!down)return;const q=pos(e);ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(last[0],last[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();const d=Math.hypot(q[0]-last[0],q[1]-last[1]);last=q;if(d>18){drawn=Math.min(total,drawn+1);this.updBar(drawn,total);if(drawn>=total)this.win()}};
 cv.onpointerup=cv.onpointercancel=()=>down=false},
wipe(){this.tapAll(this.L("🧽 دھند مٹاؤ، تصویر دیکھو!","🧽 Wipe the fog and see the picture!"),"count",["🧽","🕌","🌙","⭐"],Array(16).fill("☁️"),["🕌","🌙","⭐","🌴","🌸","☀️","🦋","🕊️"])},
vehicles(){let step=0;const total=12,vs=["🚗","🚌","🚲","🚂","✈️","⛵"];
 const draw=()=>{this.box.innerHTML=this.head(this.L("🚗 گاڑی دباؤ، آگے بڑھاؤ","🚗 Tap the vehicle to drive forward"),step,total,"count",["🚗","☁️","🌳","☀️"])+`<div style="position:relative;height:190px;background:linear-gradient(180deg,#aee6ff 55%,#5b6470 55%);border-radius:20px;overflow:hidden"><div style="position:absolute;left:0;right:0;top:64%;border-top:6px dashed #fff"></div><button type="button" id="kgVeh" style="position:absolute;bottom:28px;left:${4+step*7.4}%;font-size:4rem;background:none;border:none;cursor:pointer;transition:left .45s">${vs[Math.floor(step/2)%vs.length]}</button><span style="position:absolute;right:8px;bottom:58px;font-size:2.4rem">🏁</span></div></div>`;
  this.box.querySelector("#kgVeh").onclick=()=>{step++;this.beep(480+step*45);if(step>=total){this.updBar(total,total);this.win()}else draw()}};draw()},
catchStar(){let caught=0;const total=12;
 const draw=()=>{const x=8+Math.random()*78,y=8+Math.random()*62;this.box.innerHTML=this.head(this.L("⭐ چمکتا ستارہ پکڑو!","⭐ Catch the shining star!"),caught,total,"match",["🌙","⭐","✨","🪐"])+`<div style="position:relative;height:300px;background:linear-gradient(180deg,#1d2a5e,#4b3f8f);border-radius:20px"><button type="button" id="kgStar" style="position:absolute;left:${x}%;top:${y}%;font-size:3.6rem;background:none;border:none;cursor:pointer">⭐</button></div></div>`;
  this.box.querySelector("#kgStar").onclick=()=>{caught++;this.beep(760+caught*40);if(caught>=total){this.updBar(total,total);this.win()}else draw()}};draw()},
stackBlocks(){let n=0;const total=12,cols=["#ef4444","#f97316","#f6c453","#22c55e","#0ea5b7","#3b82f6","#a855f7","#ec4899"];
 const draw=()=>{this.box.innerHTML=this.head(this.L("🧱 بلاک دباؤ، مینار بناؤ","🧱 Tap a block and build a tower"),n,total,"boxes",["🧱","⭐","☁️","🌈"])+`<div style="display:flex;flex-direction:column-reverse;align-items:center;min-height:220px;justify-content:flex-start">${Array.from({length:n},(_,k)=>`<div style="width:${190-k*8}px;height:26px;background:${cols[k%cols.length]};border:3px solid #fff;border-radius:8px"></div>`).join("")}</div><div>${cols.map(c=>`<button type="button" class="kg-btn kg-block" style="background:${c};min-width:58px;min-height:48px"></button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-block").forEach(b=>b.onclick=()=>{n++;this.beep(500+n*40);if(n>=total){draw();this.win()}else draw()})};draw()},
fitShape(){const s=[["⭕","🟦","🔺","⭐"],["🟦","⭕","💚","🔶"],["🔺","⭐","🟦","⭕"],["⭐","🔶","⭕","🟦"],["💚","🔺","⭐","🟦"],["🔶","⭕","💚","🔺"],["🌙","⭐","☀️","☁️"],["☀️","🌙","⭐","🌸"],["🍎","🍐","🍇","🍓"],["🚗","🚌","🚲","✈️"]];
 this.choiceRounds(this.L("🔷 اوپر والی شکل جیسی شکل چنو","🔷 Choose the same shape as above"),"boxes",["🔷","⭐","🌈","☁️"],s.map(x=>[x[0],x,2.6]))},
catchFruit(){let caught=0;const total=12,fruits=["🍎","🍐","🍇","🍓","🍊","🍌","🍉","🥭"];
 const draw=()=>{const x=6+Math.random()*80;this.box.innerHTML=this.head(this.L("🍎 پھل دباؤ، ٹوکری میں پکڑو","🍎 Tap the fruit to catch it in the basket"),caught,total,"count",["🍎","🌳","☀️","🦋"])+`<div style="position:relative;height:310px;background:linear-gradient(180deg,#b8ecff,#eaffd9);border-radius:20px;overflow:hidden"><button type="button" id="kgFruit" style="position:absolute;left:${x}%;top:18px;font-size:3.8rem;background:none;border:none;cursor:pointer;animation:kgfloat 1.1s ease-in-out infinite">${fruits[caught%fruits.length]}</button><div style="position:absolute;left:50%;bottom:8px;transform:translateX(-50%);font-size:4.4rem">🧺</div></div></div>`;
  this.box.querySelector("#kgFruit").onclick=()=>{caught++;this.beep(680+caught*35);if(caught>=total){this.updBar(total,total);this.win()}else draw()}};draw()},
tidyUp(){this.tapAll(this.L("🧸 کھلونے دباؤ، ڈبے میں رکھو","🧸 Tap the toys to tidy them away"),"sort",["🧸","⭐","🌸","🎈"],["🧸","🚗","⚽","🪁","🧩","🎈","📚","✏️","🪀","🧦","🎨","🧢"],Array(12).fill("📦"))},
puzzle2(){const sets=[["🕌","🌙","⭐","🌴"],["🦁","🐘","🦒","🐒"],["🍎","🍐","🍇","🍓"],["🚗","🚌","🚲","🚂"],["🌸","🌻","🌹","🌷"],["🐦","🦋","🐝","🦉"],["☀️","🌙","⭐","☁️"],["⚽","🏀","🎾","🏐"],["🧸","🪁","🎈","🧩"],["🐠","🐢","🦀","🐙"]];
 this.choiceRounds(this.L("🧩 پزل: اوپر والی چیز جیسی چیز چنو","🧩 Puzzle: choose the same as above"),"boxes",["🧩","⭐","🌈","🎈"],sets.map(x=>[x[0],x,2.6]))},
sizeOrder(){let round=0,done=0;const rounds=[["🍎","🍎","🍎","🍎"],["⭐","⭐","⭐","⭐"],["🎈","🎈","🎈","🎈"],["🌸","🌸","🌸","🌸"],["🐢","🐢","🐢","🐢"],["🚗","🚗","🚗","🚗"]],sizes=[1.4,2,2.7,3.5],total=rounds.length*4;
 const draw=()=>{if(round>=rounds.length){this.box.innerHTML=this.head(this.L("📏 چھوٹا سے بڑا مکمل!","📏 Small to big complete!"),total,total,"count",["📏","⭐","🌈","☁️"])+`<p class="kg-big">🌟⭐🌟</p></div>`;this.win();return}
  let next=0;const order=this.mix([0,1,2,3]);this.box.innerHTML=this.head(this.L("📏 پہلے سب سے چھوٹا، پھر بڑا دباؤ","📏 Tap smallest first, then bigger"),done,total,"count",["📏","⭐","🌈","☁️"])+`<div>${order.map(n=>`<button type="button" class="kg-btn kg-size" data-n="${n}" style="font-size:${sizes[n]}rem;min-width:82px;min-height:92px">${rounds[round][n]}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-size").forEach(b=>b.onclick=()=>{if(+b.dataset.n===next){b.disabled=true;b.classList.add("ok");next++;done++;this.beep(560+done*25);this.updBar(done,total);if(next>=4){round++;setTimeout(draw,450)}}else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("سب سے چھوٹا پہلے دیکھو","Look for the smallest first"))}})};draw()},
finishPattern(){const p=[["⭐🌙⭐🌙⭐ ?","🌙","⭐","☀️"],["🍎🍐🍎🍐🍎 ?","🍐","🍎","🍇"],["🔴🔵🔴🔵🔴 ?","🔵","🔴","🟢"],["🌸🌻🌸🌻🌸 ?","🌻","🌸","🌹"],["🐦🦋🐦🦋🐦 ?","🦋","🐦","🐝"],["1️⃣2️⃣1️⃣2️⃣1️⃣ ?","2️⃣","1️⃣","3️⃣"],["🕌🌴🕌🌴🕌 ?","🌴","🕌","🌙"],["🎈🪁🎈🪁🎈 ?","🪁","🎈","⭐"],["🍓🍊🍓🍊🍓 ?","🍊","🍓","🍌"],["⭐⭐🌙⭐⭐ ?","🌙","⭐","☀️"]];
 this.choiceRounds(this.L("🔁 نمونہ دیکھو، اگلی چیز چنو","🔁 Look at the pattern, choose what comes next"),"boxes",["🔁","⭐","🌈","🌸"],p.map(x=>[x[0],[x[1],x[2],x[3]],2.4]))},
ponyColor(){let color="#ec4899",done=0;const total=8,cols=["#ef4444","#f97316","#f6c453","#22c55e","#3b82f6","#a855f7","#ec4899"],parts=[["🦄",this.L("سر","Head")],["🎀",this.L("بو","Bow")],["🌈",this.L("بال","Mane")],["⭐",this.L("ستارہ","Star")],["🌸",this.L("پھول","Flower")],["💖",this.L("دل","Heart")],["🦋",this.L("تتلی","Butterfly")],["☁️",this.L("بادل","Cloud")]];
 this.box.innerHTML=this.head(this.L("🦄 رنگ چنو، ٹٹو کے حصے رنگو","🦄 Choose a colour and colour the pony"),0,total,"boxes",["🦄","🌈","⭐","🌸"])+`<div>${cols.map(c=>`<button type="button" class="kg-btn kg-pcol" data-c="${c}" style="background:${c};min-width:52px;min-height:52px;border-radius:50%"></button>`).join("")}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:420px;margin:auto">${parts.map(x=>`<button type="button" class="kg-btn kg-part" style="font-size:2.6rem;min-height:86px">${x[0]}<br><small style="font-size:.85rem">${x[1]}</small></button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-pcol").forEach(b=>b.onclick=()=>{color=b.dataset.c;this.beep(720)});
 this.box.querySelectorAll(".kg-part").forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;b.style.background=color;done++;this.beep(620+done*35);this.updBar(done,total);if(done>=total)this.win()})},
puzzleBook(){const pages=[["🕌","🌙","⭐","🌴"],["🦋","🐝","🐦","🦉"],["🍎","🍐","🍇","🍓"],["🚗","🚌","🚲","✈️"],["🌸","🌻","🌹","🌷"],["🐠","🐢","🦀","🐙"],["☀️","🌙","⭐","☁️"],["⚽","🏀","🎾","🏐"],["🧸","🪁","🎈","🧩"],["🦁","🐘","🦒","🐒"],["📚","✏️","🎨","📏"],["🍌","🍊","🍉","🥭"]];
 this.choiceRounds(this.L("📖 پزل کتاب: ہر صفحے پر جیسی چیز چنو","📖 Puzzle book: choose the same on every page"),"boxes",["📖","🧩","⭐","🌈"],pages.map(x=>[x[0],x,2.6]))},
dotToDot(){let next=1;const total=12,pts=[[12,78],[28,55],[42,72],[55,38],[68,62],[82,35],[90,68],[74,86],[52,88],[34,86],[18,92],[50,18]];
 const draw=()=>{this.box.innerHTML=this.head(this.L("✏️ نقطے نمبر سے جوڑو","✏️ Join the dots in number order"),next-1,total,"trace",["✏️","⭐","🌙","☁️"])+`<div style="position:relative;height:320px;background:#fff;border-radius:20px;border:4px solid #fff">${pts.map((q,n)=>`<button type="button" class="kg-dot" data-n="${n+1}" ${n+1<next?"disabled":""} style="position:absolute;left:${q[0]}%;top:${q[1]}%;transform:translate(-50%,-50%);width:48px;height:48px;border-radius:50%;border:3px solid #fff;background:${n+1<next?"#39b36b":n+1===next?"#f6c453":"#dbeafe"};font-weight:900;cursor:pointer"><span class="num">${n+1}</span></button>`).join("")}<div style="position:absolute;inset:auto 0 6px;text-align:center;font-size:2rem">${next>total?"🕌⭐🌙":""}</div></div></div>`;
  this.box.querySelectorAll(".kg-dot").forEach(b=>b.onclick=()=>{if(+b.dataset.n===next){next++;this.beep(560+next*35);if(next>total){draw();this.win()}else draw()}else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L(`پہلے نمبر ${next} دباؤ`,`Tap number ${next} first`))}})};draw()},
marbleTrail(){let next=0;const total=14,pts=Array.from({length:total},(_,n)=>[8+(n%7)*14,n<7?24+(n%2)*18:62+((n+1)%2)*18]);
 const draw=()=>{this.box.innerHTML=this.head(this.L("🔮 چمکتے نقطے پر کنچا چلاؤ","🔮 Roll the marble to the glowing dot"),next,total,"match",["🔮","⭐","🌙","✨"])+`<div style="position:relative;height:320px;background:linear-gradient(180deg,#20306e,#7c5cd6);border-radius:20px">${pts.map((q,n)=>`<button type="button" class="kg-marble" data-n="${n}" ${n<next?"disabled":""} style="position:absolute;left:${q[0]}%;top:${q[1]}%;transform:translate(-50%,-50%);width:52px;height:52px;border-radius:50%;border:3px solid #fff;background:${n<next?"#39b36b":n===next?"radial-gradient(circle at 32% 28%,#fff,#38bdf8 65%)":"#ffffff55"};font-size:1.5rem;cursor:pointer">${n===next?"🔮":n<next?"⭐":""}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-marble").forEach(b=>b.onclick=()=>{if(+b.dataset.n===next){next++;this.beep(600+next*35);if(next>=total){draw();this.win()}else draw()}else this.say(this.L("چمکتا کنچا دباؤ","Tap the glowing marble"))})};draw()}

};

/* ===== v195: حوالہ گیمز جیسی حرکت — بڑا دباؤ، فوراً جواب، گھسیٹنا، آواز بند/چالو =====
   خیالات gamesfortoddlers.org اور games.playful-kids.com سے؛ کوڈ، لکھائی اور ڈیزائن ہمارے اپنے۔
   کوئی نقل نہیں: ہر گیم یہیں نئے سرے سے بنائی گئی ہے۔ */
KG.toggleSound=function(btn){this.soundOff=!this.soundOff;try{localStorage.setItem("kgSound",this.soundOff?"off":"on")}catch(e){}
 if(btn)btn.textContent=this.soundOff?"🔇":"🔊";if(!this.soundOff)this.beep(760);
 this.say(this.soundOff?this.L("🔇 آواز بند","🔇 Sound off"):this.L("🔊 آواز چالو","🔊 Sound on"))};
KG.burst=function(el,icons){const w=this.box&&this.box.querySelector(".kg-wrap");if(!w||!el)return;
 const wr=w.getBoundingClientRect(),r=el.getBoundingClientRect(),cx=r.left-wr.left+r.width/2,cy=r.top-wr.top+r.height/2;
 (icons||["⭐","✨","🎉","🌸"]).forEach((ic,n)=>{const sp=document.createElement("span");sp.className="kg-burst";sp.textContent=ic;
  sp.style.left=cx+"px";sp.style.top=cy+"px";const a=n/(icons||[1,2,3,4]).length*Math.PI*2;
  sp.style.setProperty("--dx",Math.round(Math.cos(a)*74)+"px");sp.style.setProperty("--dy",Math.round(Math.sin(a)*64-24)+"px");
  w.appendChild(sp);setTimeout(()=>sp.remove(),850)})};
/* گھسیٹنا: انگلی سے چیز اٹھا کر ہدف پر چھوڑو؛ سادہ دباؤ بھی چلتا ہے (حوالہ: drag or tap) */
KG.draggable=function(el,onDrop){if(!el)return;let sx=0,sy=0,moved=false;
 el.style.touchAction="none";
 el.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;moved=false;el.classList.add("kg-dragging");
  try{el.setPointerCapture(e.pointerId)}catch(err){}};
 el.onpointermove=e=>{if(!el.classList.contains("kg-dragging"))return;
  const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.hypot(dx,dy)>9)moved=true;
  if(moved)el.style.transform=`translate(${dx}px,${dy}px) scale(1.18)`};
 const end=e=>{if(!el.classList.contains("kg-dragging"))return;el.classList.remove("kg-dragging");
  const wasMoved=moved;el.style.transform="";
  if(wasMoved){el.style.visibility="hidden";const under=document.elementFromPoint(e.clientX,e.clientY);el.style.visibility="";
   el.dataset.dragged="1";setTimeout(()=>delete el.dataset.dragged,350);onDrop(under)}};
 el.onpointerup=end;el.onpointercancel=end};

/* مرغی: ہلتی مرغی، انڈے اچھل کر آتے ہیں، چوزے کودتے ہیں */
KG.hen=function(){let eggs=0,chicks=0;const total=12;
 const draw=()=>{const phase=eggs<6?0:1;
  this.box.innerHTML=this.head(phase?this.L("🐣 انڈوں کو دباؤ، چوزے نکلیں گے!","🐣 Tap the eggs, chicks will hatch!"):this.L("🐔 مرغی کو دباؤ، انڈے آئیں گے!","🐔 Tap the hen, eggs will come!"),eggs+chicks,total,"count",["🐔","🌻","☀️","🌿"])+
  `<div class="kg-stage" style="font-size:4.6rem;background:linear-gradient(180deg,#aee6ff 55%,#8fe3a8 55%)">${phase?`<span class="kg-wiggle">🐔</span>`:`<button type="button" id="kgHen" class="kg-wiggle" style="font-size:5.4rem;background:none;border:none;cursor:pointer" aria-label="${this.L("مرغی","Hen")}">🐔</button>`}</div>
   <div style="min-height:150px">${Array.from({length:eggs},(_,n)=>n<chicks?`<span class="kg-hop" style="font-size:3.4rem;animation-delay:${n*.14}s">🐣</span>`:`<button type="button" class="kg-egg kg-popin" data-n="${n}" style="font-size:3.6rem;background:none;border:none;cursor:pointer">🥚</button>`).join("")}</div></div>`;
  const h=document.getElementById("kgHen");if(h)h.onclick=()=>{eggs++;this.beep(520+eggs*40);this.burst(h,["🥚","⭐","✨"]);this.say(this.L("🥚 انڈا آ گیا!","🥚 An egg came!"));setTimeout(draw,180)};
  this.box.querySelectorAll(".kg-egg").forEach(b=>b.onclick=()=>{chicks++;this.beep(880+chicks*60);this.burst(b,["🐣","⭐","🌸"]);this.say(this.L("🐣 چوزہ نکل آیا!","🐣 A chick hatched!"));
   setTimeout(()=>{draw();if(chicks>=6)this.win()},220)})};
 draw()};

/* غبارے: ہوا میں تیرتے ہیں، پھوٹنے پر رنگ کا نام */
KG.balloonHand=function(){let popped=0;const total=12;
 const cols=[["#ef4444","لال","Red"],["#f97316","نارنجی","Orange"],["#f6c453","پیلا","Yellow"],["#22c55e","ہرا","Green"],["#0ea5b7","فیروزی","Teal"],["#3b82f6","نیلا","Blue"],["#a855f7","جامنی","Purple"],["#ec4899","گلابی","Pink"]];
 const spots=this.mix(Array.from({length:total},(_,n)=>n));
 this.box.innerHTML=this.head(this.L("🎈 تیرتے غبارے دبا کر پھوڑو!","🎈 Tap the floating balloons to pop them!"),0,total,"boxes",["🎈","☁️","⭐","🌈"])+
 `<div style="background:linear-gradient(180deg,#8fdcff,#eafff2);border:4px solid #fff;border-radius:20px;padding:14px 4px">${spots.map(n=>`<button type="button" class="kg-balloon kg-float" data-n="${n}" style="background:${cols[n%8][0]};animation-delay:${(n%6)*.35}s" aria-label="${this.L(cols[n%8][1],cols[n%8][2])}">🎈</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-balloon").forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;const c=cols[+b.dataset.n%8];
  b.textContent="💥";b.style.opacity=".45";b.classList.remove("kg-float");popped++;this.beep(700+popped*45);this.burst(b,["💥","⭐","✨","🎉"]);
  this.updBar(popped,total);this.say(`🎈 ${this.L(c[1],c[2])}! ${this.L("پھٹ گیا! شاباش!","Pop! Well done!")}`);
  if(popped>=total)this.win()})};

/* رنگ ملاؤ: گھومتا ہوا نیا رنگ */
KG.colorMix=function(){const pots=[["#ef4444","لال","Red"],["#f6c453","پیلا","Yellow"],["#3b82f6","نیلا","Blue"],["#ffffff","سفید","White"],["#22c55e","ہرا","Green"],["#ec4899","گلابی","Pink"]];
 const mixes={"0-1":["#f97316","نارنجی","Orange"],"0-2":["#7c5cd6","جامنی","Purple"],"1-2":["#22c55e","ہرا","Green"],"0-3":["#f9a8d4","ہلکا گلابی","Light pink"],"2-3":["#93c5fd","ہلکا نیلا","Light blue"],"1-3":["#fef08a","ہلکا پیلا","Light yellow"],"4-1":["#a3e635","ہلکا ہرا","Light green"],"5-2":["#a855f7","جامنی","Purple"],"0-5":["#f43f5e","گلابی لال","Rosy red"],"4-2":["#0ea5b7","فیروزی","Teal"]};
 let round=0,sel=[];const total=8;
 const draw=result=>{if(round>=total&&!result){this.box.innerHTML=this.head(this.L("🎨 رنگ ملانا مکمل!","🎨 Colour mixing complete!"),total,total,"pencils",["🎨","🌈","⭐","☁️"])+"</div>";this.win();return}
  this.box.innerHTML=this.head(this.L("🎨 دو رنگ دباؤ، نیا رنگ گھوم کر بنے گا!","🎨 Tap two colours and watch them swirl!"),round,total,"pencils",["🎨","🌈","⭐","☁️"])+
  `<div class="kg-stage" style="font-size:1.6rem;min-height:150px">${result?`<span class="kg-swirl" style="display:inline-block;width:96px;height:96px;border-radius:50%;background:conic-gradient(${result[0]},#ffffff88,${result[0]},#00000022,${result[0]});border:5px solid #fff;box-shadow:0 8px 16px #0003"></span><br><b>${this.L(result[1],result[2])}</b> ✨`:sel.length?`<span class="kg-popin" style="display:inline-block;width:74px;height:74px;border-radius:50%;background:${pots[sel[0]][0]};border:5px solid #fff"></span> ➕ ❓`:"🎨 ➕ 🎨"}</div>
   <div class="kg-pal">${pots.map((c,n)=>`<button type="button" class="kg-swatch${sel.includes(n)?" sel":""}" data-n="${n}" style="background:${c[0]};width:72px;height:72px" aria-label="${this.L(c[1],c[2])}"></button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-swatch").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(sel.includes(n))return;sel.push(n);this.beep(600+n*70);this.burst(b,["🎨","✨"]);
   if(sel.length<2){draw();return}
   const key=sel.slice().sort((a,b)=>a-b).join("-"),res=mixes[key]||["#b7793f","بھورا","Brown"];
   round++;sel=[];this.say(this.L("✨ واہ! نیا رنگ بن گیا!","✨ Wow! A new colour!"));draw(res);
   setTimeout(()=>draw(),1600)})};
 draw()};

/* پھل ٹوکری: گھسیٹ کر یا دبا کر (حوالہ: drag or tap) */
KG.colorMatch=function(){const baskets=[["#ef4444","لال","Red"],["#f6c453","پیلا","Yellow"],["#22c55e","ہرا","Green"],["#a855f7","جامنی","Purple"]];
 const fruits=[["🍎",0],["🍌",1],["🍐",2],["🍇",3],["🍓",0],["🍋",1],["🥝",2],["🫐",3],["🍒",0],["🍍",1],["🍏",2],["🍆",3]];
 let round=0,sel=null;const total=fruits.length,order=this.mix(fruits.map((f,n)=>n));
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("🧺 سارے پھل ٹوکریوں میں!","🧺 All the fruit is in the baskets!"),total,total,"sort",["🍎","🍌","🍇","🌈"])+"</div>";this.win();return}
  const [emoji,good]=fruits[order[round]];
  this.box.innerHTML=this.head(this.L("🍎 پھل گھسیٹ کر اسی رنگ کی ٹوکری میں ڈالو","🍎 Drag the fruit into the same-colour basket"),round,total,"sort",["🍎","🍌","🍇","🌈"])+
  `<div class="kg-stage" style="font-size:4.6rem"><button type="button" id="kgFruit" class="${sel?"":"kg-float"}" style="font-size:5rem;background:none;border:none;cursor:grab;${sel?"transform:scale(1.18)":""}">${emoji}</button><small style="font-size:1rem">${this.L("گھسیٹو یا دباؤ، پھر ٹوکری دباؤ","Drag it, or tap it then tap a basket")}</small></div>
   <div class="kg-cups">${baskets.map((c,n)=>`<button type="button" class="kg-cup" data-n="${n}" style="background:${c[0]}">🧺<br>${this.L(c[1],c[2])}</button>`).join("")}</div></div>`;
  const fruit=document.getElementById("kgFruit");
  const put=n=>{if(n!==good){const b=this.box.querySelector(`.kg-cup[data-n="${n}"]`);if(b){b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650)}
    this.say(this.L("رنگ دیکھ کر دوبارہ چنو","Look at the colour and choose again"));return}
   round++;sel=null;this.beep(920);this.burst(fruit,["⭐","🎉","✨"]);this.say(this.L("⭐ شاباش! ٹوکری میں چلا گیا","⭐ Well done! Into the basket it went"));setTimeout(draw,240)};
  this.draggable(fruit,under=>{const cup=under&&under.closest&&under.closest(".kg-cup");if(cup)put(+cup.dataset.n);
   else this.say(this.L("پھل کو ٹوکری تک لے جاؤ","Take the fruit to a basket"))});
  fruit.onclick=()=>{if(fruit.dataset.dragged)return;sel=true;this.beep(760);this.say(this.L("اب ٹوکری دباؤ!","Now tap the basket!"));draw()};
  this.box.querySelectorAll(".kg-cup").forEach(b=>b.onclick=()=>{if(!sel){this.say(this.L("پہلے پھل دباؤ یا گھسیٹو","Tap or drag the fruit first"));return}put(+b.dataset.n)})};
 draw()};

/* جانور: باڑے کے دروازے کھلتے ہیں، جانور کودتا ہے */
KG.animalSounds=function(){const animals=[["🐄","گائے","Cow",330],["🐑","بھیڑ","Sheep",440],["🐔","مرغی","Hen",620],["🦆","بطخ","Duck",520],["🐱","بلی","Cat",740],["🐶","کتا","Dog",280],["🐴","گھوڑا","Horse",390],["🐦","چڑیا","Bird",980]];
 let heard=new Set();const total=animals.length;
 this.box.innerHTML=this.head(this.L("🏠 دروازے دباؤ، جانور باہر آئے گا!","🏠 Tap the barn doors, the animal will come out!"),0,total,"count",["🏠","🌻","☀️","🌿"])+
 `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px">${animals.map((a,n)=>`<button type="button" class="kg-btn kg-door" data-n="${n}" style="min-width:0;min-height:104px;font-size:2.6rem;background:linear-gradient(90deg,#8a5527 49%,#fff 49% 51%,#8a5527 51%);color:#fff">🚪</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-door").forEach(b=>b.onclick=()=>{const a=animals[+b.dataset.n],first=!b.dataset.open;
  b.dataset.open="1";b.innerHTML=`<span class="kg-hop">${a[0]}</span><br><small style="font-size:.95rem">${this.L(a[1],a[2])}</small>`;
  b.style.background="#fff7d6";b.style.color="#173b3f";this.burst(b,["⭐","🌸","✨"]);
  this.beep(a[3]);setTimeout(()=>this.beep(a[3]*1.25),180);setTimeout(()=>this.beep(a[3]*1.5),360);
  if(!heard.has(+b.dataset.n)){heard.add(+b.dataset.n);this.updBar(heard.size,total)}
  this.say(`🔊 ${this.L(a[1],a[2])}!`);if(heard.size>=total)this.win()})};

/* شکل خانے میں: گھسیٹ کر یا دبا کر، نام بھی سنائی دیتا ہے */
KG.shapeSort=function(){const shapes=[["⭕","دائرہ","Circle","#ef4444"],["🟦","مربع","Square","#3b82f6"],["🔺","مثلث","Triangle","#22c55e"],["⭐","ستارہ","Star","#f6c453"],["❤️","دل","Heart","#ec4899"],["🔷","ہیرا","Diamond","#0ea5b7"]];
 let round=0,sel=null;const total=12,order=Array.from({length:total},(_,n)=>(n+this.i)%6);
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("🔷 ساری شکلیں اپنے خانے میں!","🔷 Every shape is in its hole!"),total,total,"sort",["🔷","⭐","🌈","☁️"])+"</div>";this.win();return}
  const cur=order[round],holes=this.mix(shapes.map((sh,n)=>n)).slice(0,4);
  if(!holes.includes(cur))holes[0]=cur;
  this.box.innerHTML=this.head(this.L("🔷 شکل گھسیٹ کر ویسے ہی خانے میں ڈالو","🔷 Drag the shape into the same hole"),round,total,"sort",["🔷","⭐","🌈","☁️"])+
  `<div class="kg-stage" style="font-size:4.4rem"><button type="button" id="kgShape" class="${sel?"":"kg-float"}" style="font-size:4.8rem;background:none;border:none;cursor:grab;${sel?"transform:scale(1.18)":""}">${shapes[cur][0]}</button><small style="font-size:1.15rem"><b>${this.L(shapes[cur][1],shapes[cur][2])}</b></small></div>
   <div>${this.mix(holes).map(n=>`<button type="button" class="kg-btn kg-hole" data-n="${n}" style="background:${shapes[n][3]};color:#fff;min-width:96px;min-height:96px" aria-label="${this.L(shapes[n][1],shapes[n][2])}">${shapes[n][0]}</button>`).join("")}</div></div>`;
  const shape=document.getElementById("kgShape");
  const put=n=>{if(n!==cur){const b=this.box.querySelector(`.kg-hole[data-n="${n}"]`);if(b){b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650)}
    this.say(this.L("شکل دیکھ کر دوبارہ چنو","Look at the shape and choose again"));return}
   round++;sel=null;this.beep(940);this.burst(shape,["⭐","🎉","✨"]);
   this.say(`⭐ ${this.L(shapes[cur][1],shapes[cur][2])}! ${this.L("شکل خانے میں گئی","The shape fits")}`);setTimeout(draw,240)};
  this.draggable(shape,under=>{const hole=under&&under.closest&&under.closest(".kg-hole");if(hole)put(+hole.dataset.n);
   else this.say(this.L("شکل کو خانے تک لے جاؤ","Take the shape to a hole"))});
  shape.onclick=()=>{if(shape.dataset.dragged)return;sel=true;this.beep(760);this.say(this.L("اب ویسا خانہ دباؤ!","Now tap the same hole!"));draw()};
  this.box.querySelectorAll(".kg-hole").forEach(b=>b.onclick=()=>{if(!sel){this.say(this.L("پہلے شکل دباؤ یا گھسیٹو","Tap or drag the shape first"));return}put(+b.dataset.n)})};
 draw()};

/* بلبلے پھوڑو: آخر میں بورڈ پلٹتا ہے */
KG.popIt=function(){const cols=["#ef4444","#f97316","#f6c453","#22c55e","#0ea5b7","#a855f7"];let popped=0,side=0;const total=24;
 const draw=()=>{popped=0;
  this.box.innerHTML=this.head(this.L("🫧 سارے بلبلے دبا کر پھوڑو!","🫧 Tap and pop all the bubbles!"),side?total:0,total,"boxes",["🫧","🌈","⭐","🎈"])+
  `<div id="kgBoard" style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;max-width:400px;margin:auto;transition:transform .6s">${Array.from({length:total},(_,n)=>`<button type="button" class="kg-pop" data-n="${n}" style="aspect-ratio:1;border-radius:50%;border:4px solid #fff;background:radial-gradient(circle at 32% 28%,#ffffffcc,${cols[Math.floor(n/6)]} 62%);box-shadow:inset -5px -7px 12px #0003,0 5px 9px #0003;cursor:pointer;font-size:1.2rem"></button>`).join("")}</div>
   <p class="kg-big" id="kgFlipMsg"></p></div>`;
  this.box.querySelectorAll(".kg-pop").forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;b.textContent="💥";b.style.opacity=".4";b.style.transform="scale(.8)";popped++;
   this.beep(640+popped*26);this.burst(b,["💥","✨"]);this.updBar(popped,total);
   this.say(`${this.L("🫧 پھٹ گیا!","🫧 Pop!")} ${popped}`);
   if(popped>=total){const board=document.getElementById("kgBoard"),msg=document.getElementById("kgFlipMsg");
    if(!side){side=1;if(msg)msg.textContent=this.L("🔄 بورڈ پلٹ رہا ہے… دوسری طرف بھی پھوڑو!","🔄 Flipping the board… pop the other side too!");
     if(board)board.style.transform="rotateY(90deg)";setTimeout(draw,700)}
    else this.win()}})};
 draw()};

/* عام دباؤ والی گیمیں: چیزیں تیرتی ہیں، دبانے پر ستارے اڑتے ہیں */
KG.tapAll=function(title,scene,decor,items,after){let done=0;const total=items.length;
 this.box.innerHTML=this.head(title,0,total,scene,decor)+`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:440px;margin:auto">${items.map((x,n)=>`<button type="button" class="kg-btn kg-tap kg-float" data-n="${n}" style="font-size:2.6rem;min-height:84px;animation-delay:${(n%8)*.3}s">${x}</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-tap").forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;
  if(after)b.innerHTML=`<span class="kg-popin">${after[+b.dataset.n%after.length]}</span>`;
  b.classList.remove("kg-float");b.classList.add("ok");done++;this.beep(560+done*35);this.burst(b,["⭐","✨","🎉"]);
  this.updBar(done,total);this.say(this.L("⭐ شاباش!","⭐ Well done!"));if(done>=total)this.win()})};

/* انڈا: پہلے دراڑ، پھر بچہ نکلتا ہے (حوالہ: crack the egg) */
KG.eggValley=function(){let done=0;const total=12,kids=["🐣","🦆","🐢","🦋","🐸","🦉"];
 this.box.innerHTML=this.head(this.L("🥚 انڈے دباؤ — پہلے دراڑ، پھر کون نکلے گا؟","🥚 Tap the eggs — first a crack, then who hatches?"),0,total,"count",["🥚","🌸","☀️","🌿"])+
 `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:440px;margin:auto">${Array.from({length:total},(_,n)=>`<button type="button" class="kg-btn kg-egg2 kg-float" data-n="${n}" data-stage="0" style="font-size:2.8rem;min-height:88px;animation-delay:${(n%6)*.3}s">🥚</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-egg2").forEach(b=>b.onclick=()=>{if(b.disabled)return;
  if(b.dataset.stage==="0"){b.dataset.stage="1";b.innerHTML=`<span class="kg-wiggle">🥚💢</span>`;this.beep(430);
   this.say(this.L("دراڑ آ گئی! ایک بار اور دباؤ","It cracked! Tap once more"));return}
  b.disabled=true;b.classList.remove("kg-float");b.classList.add("ok");
  b.innerHTML=`<span class="kg-hop">${kids[+b.dataset.n%kids.length]}</span>`;done++;
  this.beep(760+done*40);this.burst(b,["⭐","🌸","✨"]);this.updBar(done,total);
  this.say(this.L("🐣 نکل آیا! شاباش!","🐣 It hatched! Well done!"));if(done>=total)this.win()})};

/* حیرت ڈبہ: ڈھکن آہستہ آہستہ کھلتا ہے، چیز اوپر اٹھتی ہے */
KG.surpriseBox=function(){let done=0;const total=8,inside=["🧸","🚗","⚽","🪁","🍎","⭐","🎈","🦋"];
 this.box.innerHTML=this.head(this.L("🎁 ڈبہ دباؤ، ڈھکن آہستہ کھلے گا!","🎁 Tap a box, the lid will lift slowly!"),0,total,"boxes",["🎁","⭐","🎈","🌸"])+
 `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:440px;margin:auto">${Array.from({length:total},(_,n)=>`<button type="button" class="kg-btn kg-surprise kg-float" data-n="${n}" data-stage="0" style="font-size:2.8rem;min-height:92px;animation-delay:${(n%5)*.35}s">🎁</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-surprise").forEach(b=>b.onclick=()=>{if(b.disabled)return;const st=+b.dataset.stage;
  if(st===0){b.dataset.stage="1";b.innerHTML=`<span class="kg-wiggle">📦</span>`;this.beep(500);
   this.say(this.L("ڈھکن ہل رہا ہے… اور دباؤ","The lid is moving… tap again"));return}
  if(st===1){b.dataset.stage="2";b.innerHTML=`<span class="kg-wiggle">✨📦✨</span>`;this.beep(650);
   this.say(this.L("اندر کچھ چمک رہا ہے… ایک بار اور!","Something is shining inside… once more!"));return}
  b.disabled=true;b.classList.remove("kg-float");b.classList.add("ok");
  b.innerHTML=`<span class="kg-popin" style="font-size:3.2rem">${inside[+b.dataset.n%inside.length]}</span>`;done++;
  this.beep(860+done*45);this.burst(b,["🎉","⭐","✨","🎈"]);this.updBar(done,total);
  this.say(this.L("🎉 واہ! اندر یہ تھا!","🎉 Wow! That was inside!"));if(done>=total)this.win()})};

/* مہر: جہاں انگلی لگے، وہیں مہر لگتی ہے */
KG.stamps=function(){let stamp="⭐",done=0;const total=12,stamps=["⭐","🌙","🌸","🦋","❤️","🕌"];
 this.box.innerHTML=this.head(this.L("⭐ مہر چنو، پھر صفحے پر جہاں چاہو لگاؤ","⭐ Choose a stamp, then stamp anywhere on the page"),0,total,"trace",["⭐","🌙","🌸","🦋"])+
 `<div>${stamps.map(s=>`<button type="button" class="kg-btn kg-stamp ${s===stamp?"sel":""}" data-s="${s}" style="min-width:70px;min-height:70px">${s}</button>`).join("")}</div>
  <div class="kg-paper" id="kgPaper" role="button" aria-label="${this.L("صفحہ","Page")}"></div></div>`;
 this.box.querySelectorAll(".kg-stamp").forEach(b=>b.onclick=()=>{stamp=b.dataset.s;
  this.box.querySelectorAll(".kg-stamp").forEach(x=>x.classList.toggle("sel",x===b));this.beep(700)});
 const paper=document.getElementById("kgPaper");
 paper.onpointerdown=e=>{if(done>=total)return;const r=paper.getBoundingClientRect();
  const sp=document.createElement("span");sp.className="kg-stamped";sp.textContent=stamp;
  sp.style.left=(e.clientX-r.left)+"px";sp.style.top=(e.clientY-r.top)+"px";paper.appendChild(sp);
  done++;this.beep(620+done*30);this.updBar(done,total);
  this.say(this.L("⭐ مہر لگ گئی!","⭐ Stamped!"));if(done>=total)this.win()}};

/* ڈرائنگ: لکیر کا رنگ خود بدلتا ہے، موٹی برش */
KG.drawing=function(){let hue=0,drawn=0;const total=10;
 this.box.innerHTML=this.head(this.L("🎨 انگلی چلاؤ، رنگین لکیر بنے گی","🎨 Move your finger, a rainbow line will appear"),0,total,"boxes",["🎨","🌈","⭐","☁️"])+
 `<canvas id="kgCanvas" width="640" height="440" style="width:100%;max-width:540px;height:320px;background:#fff;border:4px solid #fff;border-radius:20px;touch-action:none;box-shadow:0 8px 18px #0002"></canvas>
  <div><button type="button" class="kg-btn" id="kgClear" style="font-size:1.1rem">🧽 ${this.L("صاف کرو","Clear")}</button></div></div>`;
 const cv=this.box.querySelector("#kgCanvas"),ctx=cv.getContext("2d");ctx.lineWidth=13;ctx.lineCap="round";ctx.lineJoin="round";
 let down=false,last=null;
 this.box.querySelector("#kgClear").onclick=()=>{ctx.clearRect(0,0,cv.width,cv.height);this.beep(420)};
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
 const dot=p=>{hue=(hue+7)%360;ctx.fillStyle=`hsl(${hue},90%,55%)`;ctx.beginPath();ctx.arc(p[0],p[1],8,0,7);ctx.fill()};
 cv.onpointerdown=e=>{down=true;last=pos(e);dot(last);try{cv.setPointerCapture(e.pointerId)}catch(err){}};
 cv.onpointermove=e=>{if(!down)return;const q=pos(e);hue=(hue+5)%360;
  ctx.strokeStyle=`hsl(${hue},90%,55%)`;ctx.beginPath();ctx.moveTo(last[0],last[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();
  const d=Math.hypot(q[0]-last[0],q[1]-last[1]);last=q;
  if(d>16){drawn=Math.min(total,drawn+1);this.updBar(drawn,total);if(drawn>=total)this.win()}};
 cv.onpointerup=cv.onpointercancel=()=>down=false};

/* دھند مٹاؤ: انگلی رگڑو، تصویر نکلتی ہے */
KG.wipe=function(){let done=0;const total=16,pic=["🕌","🌙","⭐","🌴","🌸","☀️","🦋","🕊️"];
 this.box.innerHTML=this.head(this.L("🧽 انگلی رگڑ کر دھند مٹاؤ، تصویر دیکھو!","🧽 Rub the fog away and see the picture!"),0,total,"count",["🧽","🕌","🌙","⭐"])+
 `<div class="kg-mist" id="kgMist">${Array.from({length:total},(_,n)=>`<button type="button" data-n="${n}">☁️</button>`).join("")}</div></div>`;
 const clear=b=>{if(!b||b.disabled)return;b.disabled=true;b.classList.add("clear");
  b.innerHTML=`<span class="kg-popin">${pic[+b.dataset.n%pic.length]}</span>`;done++;
  this.beep(560+done*32);this.updBar(done,total);this.say(this.L("⭐ تصویر نکل رہی ہے!","⭐ The picture is appearing!"));
  if(done>=total)this.win()};
 const mist=document.getElementById("kgMist");
 mist.onpointerdown=e=>clear(e.target.closest("button"));
 mist.onpointermove=e=>{if(e.buttons)clear(document.elementFromPoint(e.clientX,e.clientY)?.closest?.("#kgMist button"))}};

/* گاڑیاں: دباؤ، گاڑی سڑک پر دوڑ کر جھنڈے تک */
KG.vehicles=function(){let step=0;const total=6,vs=["🚗","🚌","🚲","🚂","✈️","⛵"],token=this.token;
 const draw=()=>{if(step>=total){this.box.innerHTML=this.head(this.L("🏁 ساری گاڑیاں پہنچ گئیں!","🏁 Every vehicle arrived!"),total,total,"count",["🚗","☁️","🌳","☀️"])+"</div>";this.win();return}
  this.box.innerHTML=this.head(this.L("🚗 گاڑی دباؤ، وہ دوڑ کر جھنڈے تک جائے گی","🚗 Tap the vehicle and it will drive to the flag"),step,total,"count",["🚗","☁️","🌳","☀️"])+
  `<div style="position:relative;height:210px;background:linear-gradient(180deg,#aee6ff 52%,#8fe3a8 52% 62%,#5b6470 62%);border:4px solid #fff;border-radius:20px;overflow:hidden">
    <span style="position:absolute;left:12px;top:14px;font-size:2rem">☀️</span><span style="position:absolute;right:70px;top:20px;font-size:1.8rem">☁️</span>
    <div style="position:absolute;left:0;right:0;top:78%;border-top:6px dashed #fff"></div>
    <button type="button" id="kgVeh" class="kg-wiggle" style="position:absolute;bottom:22px;left:3%;font-size:4.4rem;background:none;border:none;cursor:pointer;transition:left 1.5s ease-in" aria-label="${this.L("گاڑی","Vehicle")}">${vs[step%vs.length]}</button>
    <span style="position:absolute;right:8px;bottom:56px;font-size:2.6rem">🏁</span></div></div>`;
  const veh=document.getElementById("kgVeh");
  veh.onclick=()=>{if(veh.disabled)return;veh.disabled=true;veh.classList.remove("kg-wiggle");
   veh.style.left="76%";this.beep(480+step*60);setTimeout(()=>this.beep(720+step*60),500);
   this.say(this.L("💨 گاڑی چل پڑی!","💨 Off it goes!"));
   setTimeout(()=>{if(this.token!==token)return;step++;this.burst(veh,["🏁","⭐","🎉"]);draw()},1600)}};
 draw()};

/* گرتا ستارہ / پھل: آہستہ گرتا ہے، دباؤ تو پکڑا گیا، رہ جائے تو نیا آتا ہے، کوئی سزا نہیں */
KG.falling=function(kind){let caught=0;const total=12,token=this.token;
 const fruits=["🍎","🍐","🍇","🍓","🍊","🍌","🍉","🥭"];
 const draw=()=>{if(this.token!==token)return;
  if(caught>=total){this.updBar(total,total);this.win();return}
  const x=6+Math.random()*78,icon=kind==="star"?"⭐":fruits[caught%fruits.length];
  this.box.innerHTML=this.head(kind==="star"?this.L("⭐ گرتا ستارہ پکڑو!","⭐ Catch the falling star!"):this.L("🍎 گرتا پھل دباؤ، ٹوکری میں پکڑو","🍎 Tap the falling fruit to catch it"),
   caught,total,kind==="star"?"match":"count",kind==="star"?["🌙","⭐","✨","🪐"]:["🍎","🌳","☀️","🦋"])+
  `<div style="position:relative;height:320px;background:${kind==="star"?"linear-gradient(180deg,#1d2a5e,#4b3f8f)":"linear-gradient(180deg,#b8ecff,#eaffd9)"};border:4px solid #fff;border-radius:20px;overflow:hidden">
    <button type="button" id="kgFall" class="kg-falling" style="position:absolute;left:${x}%;top:-40px;font-size:3.9rem;background:none;border:none;cursor:pointer;padding:10px">${icon}</button>
    ${kind==="star"?`<div style="position:absolute;left:14px;bottom:10px;font-size:2.4rem">🌙</div>`:`<div style="position:absolute;left:50%;bottom:4px;transform:translateX(-50%);font-size:4.4rem">🧺</div>`}
   </div></div>`;
  const el=document.getElementById("kgFall");let settled=false;
  const miss=setTimeout(()=>{if(settled||this.token!==token)return;settled=true;
   this.say(this.L("کوئی بات نہیں، نیا آ رہا ہے!","No problem, a new one is coming!"));draw()},3450);
  el.onclick=()=>{if(settled)return;settled=true;clearTimeout(miss);caught++;
   this.beep(760+caught*40);this.burst(el,["⭐","✨","🎉"]);
   this.say(this.L("⭐ پکڑ لیا! شاباش!","⭐ Caught it! Well done!"));setTimeout(draw,260)}};
 draw()};
KG.catchStar=function(){this.falling("star")};
KG.catchFruit=function(){this.falling("fruit")};

/* کھلونے سمیٹو: گھسیٹ کر بڑے ڈبے میں، یا دبا کر */
KG.tidyUp=function(){let done=0;const total=12,toys=["🧸","🚗","⚽","🪁","🧩","🎈","📚","✏️","🪀","🧦","🎨","🧢"];
 this.box.innerHTML=this.head(this.L("🧸 کھلونے گھسیٹ کر ڈبے میں رکھو","🧸 Drag the toys into the box"),0,total,"sort",["🧸","⭐","🌸","🎈"])+
 `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:440px;margin:auto">${toys.map((x,n)=>`<button type="button" class="kg-btn kg-toy kg-float" data-n="${n}" style="font-size:2.6rem;min-height:84px;animation-delay:${(n%7)*.3}s">${x}</button>`).join("")}</div>
  <div id="kgToyBox" style="margin:14px auto 0;max-width:300px;min-height:104px;border:5px dashed #fff;border-radius:20px;background:linear-gradient(180deg,#c98a4b,#9a622e);color:#fff;font-size:3.4rem;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 16px #0003">📦</div></div>`;
 const put=b=>{if(b.disabled)return;b.disabled=true;b.classList.remove("kg-float");b.classList.add("ok");b.textContent="📦";done++;
  this.beep(600+done*38);this.burst(document.getElementById("kgToyBox"),["⭐","✨","🎉"]);this.updBar(done,total);
  this.say(this.L("⭐ ڈبے میں رکھ دیا!","⭐ Tidied away!"));if(done>=total)this.win()};
 this.box.querySelectorAll(".kg-toy").forEach(b=>{
  this.draggable(b,under=>{if(under&&under.closest&&under.closest("#kgToyBox"))put(b);
   else this.say(this.L("کھلونا ڈبے تک لے جاؤ","Take the toy to the box"))});
  b.onclick=()=>{if(b.dataset.dragged)return;put(b)}})};


/* ===== v197: تصویر ملاؤ، جِگسا، رنگ، غبارے — وہیں جیسا چلنا، انداز ہمارا =====
   خیالات tinyplayers.games وغیرہ کی شائع تفصیل سے؛ کوڈ، لکھائی، شکلیں ہماری اپنی، نقل نہیں۔
   اسکور/پٹی نہیں، غلطی پر سزا نہیں، راؤنڈ پورا ہو تو تحفہ اور گیم خود دوبارہ شروع (win)۔ */
KG.shadowMatch=function(){const sets=[["🦁","🐘","🦒","🐒"],["🍎","🍌","🍇","🍓"],["🚗","🚌","🚲","✈️"],["🐠","🐢","🦀","🐙"]];
 let round=0,sel=null,done=0;
 const draw=()=>{if(round>=sets.length){this.win();return}sel=null;done=0;const items=sets[round];
  this.box.innerHTML=this.head(this.L("👤 تصویر کو اس کے سائے پر لگاؤ","👤 Put each picture on its shadow"),0,16,"count",["👤","⭐","🌸","☀️"])+
  `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:440px;margin:auto">${items.map((x,n)=>`<button type="button" class="kg-btn kg-shadow" data-n="${n}" style="font-size:3rem;min-height:92px;background:#e8eef7"><span style="filter:brightness(0);opacity:.55">${x}</span></button>`).join("")}</div>
   <p class="kg-big">⬆️ ${this.L("نیچے سے تصویر اٹھاؤ، سائے پر رکھو","Pick a picture below, put it on the shadow")}</p>
   <div style="display:flex;justify-content:center;flex-wrap:wrap">${this.mix(items.map((x,n)=>[x,n])).map(([x,n])=>`<button type="button" class="kg-btn kg-pic kg-float" data-n="${n}" style="font-size:3rem;animation-delay:${n*.3}s">${x}</button>`).join("")}</div></div>`;
  const put=(pic,sh)=>{if(!pic||pic.disabled||sh.disabled)return;
   if(pic.dataset.n===sh.dataset.n){pic.disabled=true;pic.classList.add("ok");sh.disabled=true;sh.innerHTML=items[+sh.dataset.n];sh.classList.add("ok");done++;
    this.beep(700+done*60);this.burst(sh,["⭐","🎉","✨"]);this.say(this.L("⭐ مل گیا! شاباش!","⭐ It matches! Well done!"));
    if(done>=4){round++;setTimeout(draw,650)}}
   else{sh.classList.add("kg-shake");setTimeout(()=>sh.classList.remove("kg-shake"),650);
    this.say(this.L("سایہ دیکھو، پھر رکھو","Look at the shadow, then place it"))}};
  this.box.querySelectorAll(".kg-pic").forEach(b=>{
   this.draggable(b,under=>{const sh=under&&under.closest&&under.closest(".kg-shadow");if(sh)put(b,sh);
    else this.say(this.L("تصویر سائے تک لے جاؤ","Take the picture to a shadow"))});
   b.onclick=()=>{if(b.dataset.dragged||b.disabled)return;sel=b;this.beep(760);
    this.box.querySelectorAll(".kg-pic").forEach(x=>x.classList.toggle("sel",x===b));
    this.say(this.L("اب اس کا سایہ دباؤ!","Now tap its shadow!"))}});
  this.box.querySelectorAll(".kg-shadow").forEach(sh=>sh.onclick=()=>{
   if(!sel){this.say(this.L("پہلے نیچے سے تصویر دباؤ یا گھسیٹو","Tap or drag a picture first"));return}put(sel,sh);sel=null})};
 draw()};

KG.jigsawPic=function(){const scenes=[["☀️","☁️","🕊️","🌴","🕌","🌴","🌸","⭐","🌸"],
 ["☀️","☁️","🦋","🌳","🦁","🌳","🌻","🐢","🌻"],["🌙","⭐","☁️","🌴","⛵","🌴","🐠","🌊","🐙"]];
 let round=0,sel=null,done=0;
 const draw=()=>{if(round>=scenes.length){this.win();return}sel=null;done=0;const pic=scenes[round];
  this.box.innerHTML=this.head(this.L("🧩 تصویر کے ٹکڑے جوڑ کر تصویر مکمل کرو","🧩 Join the pieces to complete the picture"),0,27,"boxes",["🧩","⭐","🌈","🎈"])+
  `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:330px;margin:auto;background:#fff;padding:8px;border-radius:20px;border:4px solid #fff;box-shadow:0 8px 18px #0002">${pic.map((x,n)=>`<button type="button" class="kg-slot" data-n="${n}" style="aspect-ratio:1;font-size:2.7rem;border:3px dashed #b9cfc6;border-radius:14px;background:#f4faf6;cursor:pointer"><span style="opacity:.22">${x}</span></button>`).join("")}</div>
   <p class="kg-big">⬆️ ${this.L("نیچے سے ٹکڑا اٹھاؤ، اس کی جگہ رکھو","Pick a piece below, put it in its place")}</p>
   <div style="display:flex;justify-content:center;flex-wrap:wrap;max-width:460px;margin:auto">${this.mix(pic.map((x,n)=>[x,n])).map(([x,n])=>`<button type="button" class="kg-btn kg-piece" data-n="${n}" style="font-size:2.5rem;min-width:70px;min-height:70px">${x}</button>`).join("")}</div></div>`;
  const put=(piece,slot)=>{if(!piece||piece.disabled||slot.disabled)return;
   if(piece.dataset.n===slot.dataset.n){piece.disabled=true;piece.style.opacity=".25";slot.disabled=true;slot.textContent=pic[+slot.dataset.n];
    slot.style.borderStyle="solid";slot.style.background="#eafff2";done++;this.beep(640+done*45);this.burst(slot,["⭐","✨"]);
    this.say(this.L("🧩 ٹکڑا جگہ پر لگ گیا!","🧩 The piece fits!"));
    if(done>=9){round++;this.say(this.L("🌟 تصویر مکمل ہو گئی!","🌟 Picture complete!"));setTimeout(draw,900)}}
   else{slot.classList.add("kg-shake");setTimeout(()=>slot.classList.remove("kg-shake"),650);
    this.say(this.L("ہلکی تصویر دیکھو، وہی ٹکڑا رکھو","Look at the faint picture and match the piece"))}};
  this.box.querySelectorAll(".kg-piece").forEach(b=>{
   this.draggable(b,under=>{const s=under&&under.closest&&under.closest(".kg-slot");if(s)put(b,s);
    else this.say(this.L("ٹکڑا تصویر تک لے جاؤ","Take the piece to the picture"))});
   b.onclick=()=>{if(b.dataset.dragged||b.disabled)return;sel=b;this.beep(740);
    this.box.querySelectorAll(".kg-piece").forEach(x=>x.classList.toggle("sel",x===b));
    this.say(this.L("اب اس کی جگہ دباؤ!","Now tap its place!"))}});
  this.box.querySelectorAll(".kg-slot").forEach(s=>s.onclick=()=>{
   if(!sel){this.say(this.L("پہلے نیچے سے ٹکڑا دباؤ یا گھسیٹو","Tap or drag a piece first"));return}put(sel,s);sel=null})};
 draw()};

KG.colorByNumber=function(){const pots=[["#ef4444","لال","Red"],["#f6c453","پیلا","Yellow"],["#3b82f6","نیلا","Blue"],["#22c55e","ہرا","Green"]];
 const pics=[[["🌙",2],["⭐",2],["🕌",3],["🌴",4],["🌴",4],["🌸",1],["🌸",1],["☀️",2],["🦋",3],["🌻",2]],
 [["☀️",2],["☁️",3],["🦋",1],["🌳",4],["🌳",4],["🍎",1],["🍌",2],["🌸",1],["🐦",3],["🌻",2]]];
 let round=0,sel=0,done=0;
 const draw=()=>{if(round>=pics.length){this.win();return}done=0;const parts=pics[round];
  this.box.innerHTML=this.head(this.L("🔢 نمبر والا رنگ چنو، اسی نمبر والی چیز رنگو","🔢 Pick a numbered colour, colour the same number"),0,20,"pencils",["🎨","🌈","⭐","☁️"])+
  `<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">${pots.map((c,n)=>`<button type="button" class="kg-btn kg-pot${n===sel?" sel":""}" data-n="${n}" style="background:${c[0]};color:#fff;font-size:1.6rem;min-width:76px" aria-label="${this.L(c[1],c[2])}"><span class="num">${n+1}</span></button>`).join("")}</div>
   <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;max-width:440px;margin:14px auto">${parts.map((p,n)=>`<button type="button" class="kg-btn kg-part" data-n="${n}" style="font-size:2.5rem;min-height:88px">${p[0]}<br><small><span class="num">${p[1]}</span></small></button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-pot").forEach(b=>b.onclick=()=>{sel=+b.dataset.n;this.beep(700);
   this.box.querySelectorAll(".kg-pot").forEach(x=>x.classList.toggle("sel",x===b))});
  this.box.querySelectorAll(".kg-part").forEach(b=>b.onclick=()=>{if(b.disabled)return;const p=parts[+b.dataset.n];
   if(p[1]===sel+1){b.disabled=true;b.style.background=pots[sel][0];b.innerHTML=p[0];done++;
    this.beep(660+done*40);this.burst(b,["🎨","⭐","✨"]);this.say(this.L("🎨 رنگ لگ گیا!","🎨 Coloured!"));
    if(done>=parts.length){round++;this.say(this.L("🌟 تصویر رنگین ہو گئی!","🌟 The picture is coloured!"));setTimeout(draw,900)}}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);
    this.say(this.L("نمبر دیکھو، وہی رنگ چنو","Look at the number and pick that colour"))}})};
 draw()};

KG.mandala=function(){const cols=["#ef4444","#f97316","#f6c453","#22c55e","#0ea5b7","#3b82f6","#a855f7","#ec4899"];
 const centers=["🌸","🌙"];let round=0,sel=cols[5],colored=new Set();
 const draw=()=>{if(round>=centers.length){this.win();return}colored=new Set();
  const petals=Array.from({length:16},(_,n)=>{const a=n/16*Math.PI*2,x=50+Math.cos(a)*38,y=50+Math.sin(a)*38;
   return `<button type="button" class="kg-petal" data-n="${n}" style="position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%) rotate(${n*22.5+90}deg);width:52px;height:72px;border:4px solid #fff;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:#ffffffcc;cursor:pointer;box-shadow:0 5px 10px #0002" aria-label="${this.L("پتی","Petal")}"></button>`}).join("");
  this.box.innerHTML=this.head(this.L("🌸 رنگ چنو، پتی دباؤ — سامنے والی بھی رنگے گی","🌸 Pick a colour and tap a petal — its opposite colours too"),0,16,"boxes",["🌸","🌈","⭐","🦋"])+
  `<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap">${cols.map(c=>`<button type="button" class="kg-btn kg-mcol${c===sel?" sel":""}" data-c="${c}" style="background:${c};min-width:52px;min-height:52px;border-radius:50%"></button>`).join("")}</div>
   <div style="position:relative;width:min(330px,88vw);height:min(330px,88vw);margin:12px auto;background:radial-gradient(circle,#fff8e6,#ffe3f1);border:4px solid #fff;border-radius:50%;box-shadow:0 10px 22px #0002">${petals}
   <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:3.4rem">${centers[round]}</div></div></div>`;
  this.box.querySelectorAll(".kg-mcol").forEach(b=>b.onclick=()=>{sel=b.dataset.c;this.beep(720);
   this.box.querySelectorAll(".kg-mcol").forEach(x=>x.classList.toggle("sel",x===b))});
  this.box.querySelectorAll(".kg-petal").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
   [n,(n+8)%16].forEach(k=>{const p=this.box.querySelector(`.kg-petal[data-n="${k}"]`);
    if(p){p.style.background=sel;colored.add(k)}});
   this.beep(620+colored.size*30);this.burst(b,["🌸","✨","⭐"]);
   this.say(this.L("🌸 واہ! دونوں پتیاں رنگ گئیں!","🌸 Wow! Both petals coloured!"));
   if(colored.size>=16){round++;setTimeout(draw,900)}})};
 draw()};

KG.stickerScene=function(){const stickers=["⭐","🌙","🌸","🦋","🎈","🌈","🐦","☀️","🍎","🧸","🪁","❤️"];
 let sel=null,placed=0;const total=stickers.length;
 this.box.innerHTML=this.head(this.L("🌈 اسٹیکر چنو، تصویر پر جہاں چاہو لگاؤ","🌈 Pick a sticker and put it anywhere on the picture"),0,total,"count",["🌈","⭐","🌸","☁️"])+
 `<div id="kgScene" style="position:relative;height:300px;background:linear-gradient(180deg,#8fdcff 55%,#8fe3a8 55%);border:4px solid #fff;border-radius:20px;overflow:hidden;cursor:pointer">
   <span style="position:absolute;left:16px;top:12px;font-size:2.6rem">☀️</span>
   <span style="position:absolute;right:22px;bottom:14px;font-size:3.4rem">🕌</span>
   <span style="position:absolute;left:26px;bottom:12px;font-size:2.8rem">🌴</span></div>
  <div style="display:flex;justify-content:center;flex-wrap:wrap;margin-top:10px">${stickers.map((s,n)=>`<button type="button" class="kg-btn kg-sticker" data-n="${n}" style="font-size:2.3rem;min-width:68px;min-height:68px">${s}</button>`).join("")}</div></div>`;
 const scene=document.getElementById("kgScene");
 const place=(btn,x,y)=>{if(!btn||btn.disabled)return;btn.disabled=true;btn.style.opacity=".25";
  const sp=document.createElement("span");sp.textContent=stickers[+btn.dataset.n];sp.className="kg-popin";
  sp.style.cssText=`position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);font-size:3rem;pointer-events:none`;
  scene.appendChild(sp);placed++;this.beep(640+placed*40);this.burst(scene,["⭐","✨","🌸"]);
  this.say(this.L("🌈 اسٹیکر لگ گیا!","🌈 Sticker placed!"));if(placed>=total)this.win()};
 this.box.querySelectorAll(".kg-sticker").forEach(b=>{
  this.draggable(b,under=>{if(under&&(under===scene||scene.contains(under))){
    const r=scene.getBoundingClientRect();place(b,r.width*(0.2+Math.random()*0.6),r.height*(0.25+Math.random()*0.5))}
   else this.say(this.L("اسٹیکر تصویر تک لے جاؤ","Take the sticker to the picture"))});
  b.onclick=()=>{if(b.dataset.dragged||b.disabled)return;sel=b;this.beep(740);
   this.box.querySelectorAll(".kg-sticker").forEach(x=>x.classList.toggle("sel",x===b));
   this.say(this.L("اب تصویر پر جگہ دباؤ!","Now tap a place on the picture!"))}});
 scene.onclick=e=>{if(!sel){this.say(this.L("پہلے نیچے سے اسٹیکر چنو","Pick a sticker first"));return}
  const r=scene.getBoundingClientRect();place(sel,e.clientX-r.left,e.clientY-r.top);sel=null}};

KG.spotDiff=function(){const scenes=[
 [["🕌","🌙","⭐","🌴","🌸","☀️","🦋","🐦","🌻"],{1:"☀️",4:"🌹",7:"🦉"}],
 [["🦁","🐘","🌳","🦒","🌻","🐒","☀️","🦋","🌸"],{0:"🐯",5:"🐸",8:"🌷"}],
 [["⛵","🌊","🐠","🌴","☀️","🐙","🦀","⭐","🐢"],{2:"🐳",5:"🦑",7:"🌙"}]];
 let round=0,found=new Set();
 const draw=()=>{if(round>=scenes.length){this.win();return}found=new Set();const [base,diff]=scenes[round];
  const grid=(right)=>`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;flex:1;background:#fff;padding:8px;border-radius:18px;border:4px solid #fff">${base.map((x,n)=>{
   const v=right&&diff[n]?diff[n]:x;
   return `<button type="button" class="kg-diff" data-n="${n}" data-right="${right?1:0}" style="aspect-ratio:1;font-size:2.3rem;border:3px solid #e5efe9;border-radius:14px;background:#fbfefb;cursor:pointer">${v}</button>`}).join("")}</div>`;
  this.box.innerHTML=this.head(this.L("🔎 دونوں تصویریں دیکھو، بدلی ہوئی چیزیں دباؤ","🔎 Look at both pictures and tap what changed"),0,9,"count",["🔎","⭐","🌸","☀️"])+
  `<div style="display:flex;gap:10px;max-width:520px;margin:auto">${grid(false)}${grid(true)}</div></div>`;
  this.box.querySelectorAll(".kg-diff").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
   if(diff[n]&&!found.has(n)){found.add(n);this.beep(760+found.size*70);
    this.box.querySelectorAll(`.kg-diff[data-n="${n}"]`).forEach(x=>{x.style.background="#b9f2c8";x.style.borderColor="#39b36b"});
    this.burst(b,["⭐","🎉","✨"]);this.say(this.L("🔎 مل گیا! فرق پکڑ لیا!","🔎 Found it! You spotted the difference!"));
    if(found.size>=Object.keys(diff).length){round++;setTimeout(draw,900)}}
   else if(!diff[n]){b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);
    this.say(this.L("یہ دونوں میں ایک جیسی ہے، اور دیکھو","This one is the same — keep looking"))}})};
 draw()};

KG.balloonSort=function(){const baskets=[["#ef4444","لال","Red"],["#f6c453","پیلا","Yellow"],["#3b82f6","نیلا","Blue"],["#22c55e","ہرا","Green"]];
 let done=0,sel=null;const total=12,order=this.mix(Array.from({length:total},(_,n)=>n%4));
 this.box.innerHTML=this.head(this.L("🎈 غبارہ اٹھاؤ، اسی رنگ کی ٹوکری میں ڈالو","🎈 Take a balloon to the same-colour basket"),0,total,"boxes",["🎈","☁️","🌈","⭐"])+
 `<div style="display:flex;justify-content:center;flex-wrap:wrap;background:linear-gradient(180deg,#8fdcff,#eafff2);border:4px solid #fff;border-radius:20px;padding:12px 4px">${order.map((c,n)=>`<button type="button" class="kg-balloon kg-float kg-bsort" data-c="${c}" style="background:${baskets[c][0]};animation-delay:${(n%6)*.3}s" aria-label="${this.L(baskets[c][1],baskets[c][2])}">🎈</button>`).join("")}</div>
  <div class="kg-cups">${baskets.map((c,n)=>`<button type="button" class="kg-cup" data-n="${n}" style="background:${c[0]}">🧺<br>${this.L(c[1],c[2])}</button>`).join("")}</div></div>`;
 const put=(b,n)=>{if(!b||b.disabled)return;
  if(+b.dataset.c===n){b.disabled=true;b.textContent="⭐";b.classList.remove("kg-float");done++;
   this.beep(700+done*40);this.burst(b,["🎈","⭐","🎉"]);this.say(this.L("🎈 ٹوکری میں چلا گیا!","🎈 Into the basket!"));
   if(done>=total)this.win()}
  else{const cup=this.box.querySelector(`.kg-cup[data-n="${n}"]`);
   if(cup){cup.classList.add("kg-shake");setTimeout(()=>cup.classList.remove("kg-shake"),650)}
   this.say(this.L("غبارے کا رنگ دیکھو، وہی ٹوکری چنو","Look at the balloon colour and choose that basket"))}};
 this.box.querySelectorAll(".kg-bsort").forEach(b=>{
  this.draggable(b,under=>{const cup=under&&under.closest&&under.closest(".kg-cup");
   if(cup)put(b,+cup.dataset.n);else this.say(this.L("غبارہ ٹوکری تک لے جاؤ","Take the balloon to a basket"))});
  b.onclick=()=>{if(b.dataset.dragged||b.disabled)return;sel=b;this.beep(740);
   this.box.querySelectorAll(".kg-bsort").forEach(x=>x.style.outline=x===b?"5px solid #f6c453":"");
   this.say(this.L("اب ٹوکری دباؤ!","Now tap the basket!"))}});
 this.box.querySelectorAll(".kg-cup").forEach(c=>c.onclick=()=>{
  if(!sel){this.say(this.L("پہلے غبارہ دباؤ یا گھسیٹو","Tap or drag a balloon first"));return}put(sel,+c.dataset.n);sel=null})};

KG.balloonLetter=function(){const all=this.letters();let round=0;const total=10;
 const cols=["#ef4444","#f97316","#f6c453","#22c55e","#0ea5b7","#3b82f6","#a855f7","#ec4899"];
 const draw=()=>{if(round>=total){this.win();return}
  const target=all[(this.i*3+round*2)%all.length];
  const others=this.mix(all.filter(x=>x!==target)).slice(0,5);
  const opts=this.mix([target,...others]);
  this.box.innerHTML=this.head(this.L("🎈 اس حرف والا غبارہ پھوڑو","🎈 Pop the balloon with this letter"),round,total,"boxes",["🎈","☁️","⭐","🌈"])+
  `<div class="kg-stage" style="font-size:4.6rem;font-weight:900">${target}</div>
   <div style="display:flex;justify-content:center;flex-wrap:wrap;background:linear-gradient(180deg,#8fdcff,#eafff2);border:4px solid #fff;border-radius:20px;padding:12px 4px">${opts.map((x,n)=>`<button type="button" class="kg-balloon kg-float kg-blet" data-x="${x}" style="background:${cols[n%8]};animation-delay:${n*.3}s;font-size:2rem;font-weight:900;color:#fff;text-shadow:0 2px 4px #0006">${x}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-blet").forEach(b=>b.onclick=()=>{
   if(b.dataset.x===target){round++;this.beep(880);this.burst(b,["💥","⭐","🎉"]);
    b.textContent="💥";this.say(this.L("🎈 پھٹ گیا! یہی حرف تھا!","🎈 Pop! That was the letter!"));setTimeout(draw,550)}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.beep(420);
    this.say(this.L("اوپر والا حرف دیکھو، وہی غبارہ پھوڑو","Look at the letter above and pop that balloon"))}})};
 draw()};

KG.copycat=function(){const animals=[["🐄",330],["🦆",520],["🐱",740],["🐦",980]];
 let level=0,seq=[],pos=0,showing=false;const token=this.token;
 const draw=()=>{this.box.innerHTML=this.head(this.L("🎈 جانوروں کے غبارے دیکھو، ویسے ہی دباؤ","🎈 Watch the animal balloons, then tap in the same order"),level,4,"boxes",["🎈","🐄","🦆","⭐"])+
  `<div style="display:flex;justify-content:center;flex-wrap:wrap;background:linear-gradient(180deg,#8fdcff,#eafff2);border:4px solid #fff;border-radius:20px;padding:14px 4px">${animals.map((a,n)=>`<button type="button" class="kg-balloon kg-float kg-cat" data-n="${n}" style="background:${["#ef4444","#f6c453","#3b82f6","#22c55e"][n]};animation-delay:${n*.3}s;font-size:2.4rem">${a[0]}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-cat").forEach(b=>b.onclick=()=>{if(showing)return;const n=+b.dataset.n;
   this.beep(animals[n][1]);this.burst(b,["🎈","⭐","✨"]);
   if(n===seq[pos]){pos++;this.say(this.L("⭐ صحیح! آگے بڑھو","⭐ Right! Keep going"));
    if(pos>=seq.length){level++;this.say(this.L("🌟 واہ! ویسے ہی دبا دیا!","🌟 Wow! You copied it!"));
     if(level>=4){this.win()}else setTimeout(start,900)}}
   else{pos=0;this.say(this.L("کوئی بات نہیں، پھر دیکھو","No problem — watch again"));setTimeout(show,800)}})};
 const show=()=>{if(this.token!==token)return;showing=true;pos=0;
  this.say(this.L("👀 دیکھو اور یاد کرو…","👀 Watch and remember…"));
  seq.forEach((n,k)=>setTimeout(()=>{if(this.token!==token)return;
   const b=this.box.querySelector(`.kg-cat[data-n="${n}"]`);if(!b)return;
   b.style.transform="scale(1.35)";b.style.outline="6px solid #fff";this.beep(animals[n][1]);this.burst(b,["⭐","✨"]);
   setTimeout(()=>{b.style.transform="";b.style.outline=""},520)},700+k*750));
  setTimeout(()=>{if(this.token!==token)return;showing=false;
   this.say(this.L("🎈 اب تم ویسے ہی دباؤ!","🎈 Now you tap in the same order!"))},700+seq.length*750)};
 const start=()=>{if(this.token!==token)return;
  seq=Array.from({length:3+level},()=>Math.floor(Math.random()*4));draw();setTimeout(show,500)};
 start()};

KG.pixelArt=function(){const pics=[
 {c:"#ef4444",g:[".XX.XX.","XXXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X..."]},
 {c:"#f6c453",g:["...X...","...X...",".XXXXX.","XXXXXXX",".XXXXX.","...X...","...X..."]}];
 let round=0,done=0;
 const draw=()=>{if(round>=pics.length){this.win();return}done=0;const pic=pics[round];
  const cells=pic.g.join("").split(""),need=cells.filter(x=>x==="X").length;
  this.box.innerHTML=this.head(this.L("🟪 خانے دبا کر تصویر بناؤ","🟪 Tap the squares to make the picture"),0,40,"boxes",["🟪","⭐","🌈","🎨"])+
  `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;max-width:350px;margin:auto;background:#fff;padding:10px;border-radius:20px;border:4px solid #fff;box-shadow:0 8px 18px #0002">${cells.map((x,n)=>`<button type="button" class="kg-px" data-n="${n}" data-x="${x}" style="aspect-ratio:1;border:3px solid #e5efe9;border-radius:9px;background:${x==="X"?"#fdf3d8":"#f4f7f5"};cursor:pointer;font-size:1rem">${x==="X"?"·":""}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-px").forEach(b=>b.onclick=()=>{if(b.disabled)return;
   if(b.dataset.x==="X"){b.disabled=true;b.textContent="";b.style.background=pic.c;done++;
    this.beep(600+done*28);this.say(this.L("🟪 خانہ رنگ گیا!","🟪 Square coloured!"));
    if(done>=need){round++;this.say(this.L("🌟 تصویر بن گئی!","🌟 Picture made!"));setTimeout(draw,900)}}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);
    this.say(this.L("نقطے والے خانے دباؤ","Tap the dotted squares"))}})};
 draw()};

KG.dressUp=function(){const chars=[["🧒",["🧢","🕶️","🧣","👟"]],["👧",["🎀","👓","🧥","👠"]],["🧕",["🌸","🕶️","👜","👡"]]];
 let round=0,done=0;
 const draw=()=>{if(round>=chars.length){this.win();return}done=0;const [face,items]=chars[round];
  const spots=[["6%","50%"],["30%","50%"],["58%","50%"],["86%","50%"]];
  this.box.innerHTML=this.head(this.L("👕 چیزیں دباؤ، بچے کو پہناؤ","👕 Tap the things to dress the child"),0,12,"sort",["👕","⭐","🌸","🎈"])+
  `<div id="kgChar" style="position:relative;height:300px;background:linear-gradient(180deg,#ffe3f1,#eafff2);border:4px solid #fff;border-radius:20px;overflow:hidden">
    <div style="position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);font-size:9rem">${face}</div>
    ${items.map((x,n)=>`<span class="kg-worn" data-n="${n}" style="position:absolute;top:${spots[n][0]};left:${spots[n][1]};transform:translate(-50%,-50%) scale(0);font-size:3.4rem;transition:transform .35s">${x}</span>`).join("")}</div>
   <div style="display:flex;justify-content:center;flex-wrap:wrap;margin-top:10px">${this.mix(items.map((x,n)=>[x,n])).map(([x,n])=>`<button type="button" class="kg-btn kg-cloth" data-n="${n}" style="font-size:2.6rem;min-width:78px;min-height:78px">${x}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-cloth").forEach(b=>{
   const wear=()=>{if(b.disabled)return;b.disabled=true;b.style.opacity=".25";
    const w=this.box.querySelector(`.kg-worn[data-n="${b.dataset.n}"]`);
    if(w)w.style.transform="translate(-50%,-50%) scale(1)";
    done++;this.beep(660+done*60);this.burst(document.getElementById("kgChar"),["⭐","🌸","✨"]);
    this.say(this.L("👕 پہن لیا! کتنا پیارا لگ رہا ہے!","👕 Dressed! How lovely!"));
    if(done>=items.length){round++;setTimeout(draw,1000)}};
   this.draggable(b,under=>{const ch=document.getElementById("kgChar");
    if(under&&ch&&(under===ch||ch.contains(under)))wear();
    else this.say(this.L("چیز بچے تک لے جاؤ","Take it to the child"))});
   b.onclick=()=>{if(b.dataset.dragged)return;wear()}})};
 draw()};

KG.bodyJoin=function(){const animals=[
 {name:["شیر","Lion"],parts:["🦁","🦒","🐾"]},{name:["ہاتھی","Elephant"],parts:["🐘","🦏","🐾"]},
 {name:["خرگوش","Rabbit"],parts:["🐰","🐭","🐾"]},{name:["مچھلی","Fish"],parts:["🐠","🐙","🌊"]}];
 const decoys=["🐵","🦊","🐷","🦉"];let round=0,done=0,sel=null;
 const draw=()=>{if(round>=animals.length){this.win();return}done=0;sel=null;const a=animals[round];
  const labels=[this.L("سر","Head"),this.L("جسم","Body"),this.L("پاؤں","Feet")];
  this.box.innerHTML=this.head(this.L(`🧩 ${a.name[0]} کے حصے جوڑو`,`🧩 Join the ${a.name[1]} parts`),0,12,"count",["🧩","⭐","🌳","☀️"])+
  `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:420px;margin:auto">${a.parts.map((x,n)=>`<button type="button" class="kg-btn kg-bslot" data-n="${n}" style="min-height:104px;font-size:1rem;background:#e8eef7"><span style="filter:brightness(0);opacity:.45;font-size:3rem">${x}</span><br>${labels[n]}</button>`).join("")}</div>
   <p class="kg-big">⬆️ ${this.L("نیچے سے حصہ اٹھاؤ، اس کی جگہ رکھو","Pick a part below, put it in its place")}</p>
   <div style="display:flex;justify-content:center;flex-wrap:wrap">${this.mix([...a.parts.map((x,n)=>[x,n]),[decoys[round],-1]]).map(([x,n])=>`<button type="button" class="kg-btn kg-bpart" data-n="${n}" style="font-size:2.8rem;min-width:78px;min-height:78px">${x}</button>`).join("")}</div></div>`;
  const put=(part,slot)=>{if(!part||part.disabled||slot.disabled)return;
   if(part.dataset.n===slot.dataset.n){part.disabled=true;part.style.opacity=".25";slot.disabled=true;
    slot.innerHTML=a.parts[+slot.dataset.n];slot.style.fontSize="3.2rem";slot.classList.add("ok");done++;
    this.beep(700+done*70);this.burst(slot,["⭐","🎉","✨"]);this.say(this.L("🧩 حصہ جڑ گیا!","🧩 Part joined!"));
    if(done>=3){round++;this.say(this.L("🌟 جانور مکمل ہو گیا!","🌟 Animal complete!"));setTimeout(draw,900)}}
   else{slot.classList.add("kg-shake");setTimeout(()=>slot.classList.remove("kg-shake"),650);
    this.say(this.L("سایہ دیکھو، وہی حصہ رکھو","Look at the shadow and match the part"))}};
  this.box.querySelectorAll(".kg-bpart").forEach(b=>{
   this.draggable(b,under=>{const s=under&&under.closest&&under.closest(".kg-bslot");if(s)put(b,s);
    else this.say(this.L("حصہ اس کی جگہ تک لے جاؤ","Take the part to its place"))});
   b.onclick=()=>{if(b.dataset.dragged||b.disabled)return;sel=b;this.beep(740);
    this.box.querySelectorAll(".kg-bpart").forEach(x=>x.classList.toggle("sel",x===b));
    this.say(this.L("اب اس کی جگہ دباؤ!","Now tap its place!"))}});
  this.box.querySelectorAll(".kg-bslot").forEach(s=>s.onclick=()=>{
   if(!sel){this.say(this.L("پہلے نیچے سے حصہ دباؤ یا گھسیٹو","Tap or drag a part first"));return}put(sel,s);sel=null})};
 draw()};


/* ===== v198: باقی الگ طریقے والی گیمیں — خیالات tinyplayers فہرست سے، کوڈ/لکھائی/شکلیں ہماری اپنی ===== */
KG.seq=function(title,scene,decor,items){let next=0;const total=items.length;
 const draw=()=>{this.box.innerHTML=this.head(title,next,total,scene,decor)+`<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:460px;margin:auto">${items.map((x,n)=>`<button type="button" class="kg-btn kg-seq" data-n="${n}" ${n<next?"disabled":""} style="font-size:${n===next?3:2.3}rem;min-width:84px;min-height:92px;${n===next?"outline:5px solid #f6c453":""}${n<next?";background:#b9f2c8":""}">${x}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-seq").forEach(b=>b.onclick=()=>{if(+b.dataset.n===next){next++;this.beep(560+next*40);this.burst(b);if(next>=total){draw();this.win()}else draw()}
   else{b.classList.add("kg-shake");setTimeout(()=>b.classList.remove("kg-shake"),650);this.say(this.L("چمکتی ہوئی چیز پہلے دباؤ","Tap the glowing one first"))}})};draw()};
KG.whackMole=function(){let done=0,cur=0;const total=12;
 const draw=()=>{cur=Math.floor(Math.random()*9);this.box.innerHTML=this.head(this.L("🐹 چھچھوندر جہاں نکلے، وہیں دباؤ!","🐹 Tap the mole where it pops up!"),done,total,"count",["🐹","🌿","☀️","🌸"])+`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:380px;margin:auto">${Array.from({length:9},(_,n)=>`<button type="button" class="kg-btn kg-mole" data-n="${n}" style="font-size:3rem;min-height:96px;background:linear-gradient(180deg,#b7793f,#8a5527)">${n===cur?"🐹":"🕳️"}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-mole").forEach(b=>b.onclick=()=>{if(+b.dataset.n===cur){done++;this.beep(700+done*35);this.burst(b);if(done>=total){draw();this.win()}else draw()}else this.say(this.L("چھچھوندر دوسرے سوراخ میں ہے!","The mole is in another hole!"))})};draw()};
KG.fruitSlice=function(){this.tapAll(this.L("🍉 اڑتے پھل دبا کر کاٹو!","🍉 Tap the flying fruit to slice it!"),"count",["🍉","🍎","🍊","🍓"],["🍉","🍎","🍊","🍓","🍇","🍍","🥭","🍐","🍑","🍒","🥝","🍋"],["💥","✨","⭐","💦"])};
KG.chickenCross=function(){this.seq(this.L("🐣 چوزے کو قدم قدم گھر لے جاؤ","🐣 Hop the chick home, step by step"),"count",["🐣","🌿","☀️","🏠"],["🐣","🌿","🪨","💧","🌿","🪨","💧","🌿","🏠"])};
KG.clockReader=function(){const r=[[1,"🕐"],[2,"🕑"],[3,"🕒"],[4,"🕓"],[5,"🕔"],[6,"🕕"],[7,"🕖"],[8,"🕗"],[9,"🕘"],[10,"🕙"]];
 this.choiceRounds(this.L("🕰️ گھڑی دیکھو، صحیح نمبر چنو","🕰️ Look at the clock, choose the number"),"boxes",["🕰️","⭐","🌙","☀️"],r.map(x=>[x[1],[x[0],x[0]%12+1,(x[0]+4)%12+1].map(n=>`<span class="num">${n}</span>`),2.4]))};
KG.coinCounter=function(){const r=[2,3,4,5,6,7,8,9,10,12];
 this.choiceRounds(this.L("🪙 سکے گنو، صحیح نمبر چنو","🪙 Count the coins, choose the number"),"sort",["🪙","⭐","🌸","🎈"],r.map(n=>["🪙".repeat(n),[n,n+1,Math.max(1,n-1)].map(x=>`<span class="num">${x}</span>`),2.4]))};
KG.candyMatch=function(){this.tapAll(this.L("🍬 ایک جیسی مٹھائیاں دبا کر ملاؤ","🍬 Tap the matching sweets"),"boxes",["🍬","🍭","⭐","🌈"],["🍬","🍭","🍬","🍫","🍭","🍬","🍫","🍭","🍬","🍫","🍭","🍬"],["⭐","✨","🎉","💖"])};
KG.missingLetter=function(){const L=this.letters(),r=[];for(let n=0;n<10;n++){const a=L[(n*3)%L.length],b=L[(n*3+1)%L.length],c=L[(n*3+2)%L.length];r.push([`${a} ${b} ?`,[c,a,b],2.6])}
 this.choiceRounds(this.L("🔤 اگلا حرف کون سا ہے؟","🔤 Which letter comes next?"),"trace",["🔤","⭐","🌙","☁️"],r)};
KG.pizzaParts=function(){this.tapAll(this.L("🍕 پیازا کے سارے حصے دباؤ","🍕 Tap all the pizza slices"),"sort",["🍕","🧀","🍅","🌿"],Array(8).fill("🍕"),["⭐","✨","🎉","💖"])};
KG.planetParade=function(){this.seq(this.L("🪐 سیارے ترتیب سے دباؤ","🪐 Tap the planets in order"),"match",["🪐","⭐","🌙","✨"],["☀️","🌑","🟠","🌍","🔴","🪐","🟡","🔵","🟣"])};
KG.makeTen=function(){const r=[1,2,3,4,5,6,7,8,9,0];
 this.choiceRounds(this.L("🔢 کتنے اور ملائیں کہ دس ہو جائیں؟","🔢 How many more make ten?"),"boxes",["🔢","⭐","🌈","☁️"],r.map(n=>[`<span class="num">${n}</span> + ? = <span class="num">10</span>`,[10-n,(10-n)%10+1,(10-n+8)%10+1].map(x=>`<span class="num">${x}</span>`),2.4]))};
KG.wordBubble=function(){const w=["بسم اللہ","الحمد للہ","سبحان اللہ","اللہ اکبر","ماشاء اللہ","ان شاء اللہ","جزاک اللہ","السلام علیکم"];
 this.choiceRounds(this.L("🫧 اوپر والا لفظ بلبلے میں چنو","🫧 Choose the same word in the bubbles"),"count",["🫧","⭐","🌙","☁️"],w.map((x,n)=>[x,[x,w[(n+1)%w.length],w[(n+3)%w.length]],1.5]))};
KG.musicMaker=function(){this.tapAll(this.L("🎵 رنگین بٹن دباؤ، موسیقی بناؤ","🎵 Tap the pads and make music"),"match",["🎵","🎶","⭐","🌙"],["🥁","🎺","🎻","🪕","🎷","🪘","🎹","🔔","🥁","🎺","🎻","🔔"],["🎵","🎶","⭐","✨"])};
KG.snakesLadders=function(){let pos=0,rolls=0;const total=20;
 const draw=()=>{this.box.innerHTML=this.head(this.L("🎲 پانسا دباؤ، ستارے تک پہنچو","🎲 Tap the die and reach the star"),pos,total,"count",["🎲","🪜","⭐","🌈"])+`<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;max-width:420px;margin:auto">${Array.from({length:total},(_,n)=>`<div style="min-height:58px;border-radius:14px;background:${n===pos?"#f6c453":n===total-1?"#b9f2c8":"#ffffffcc"};display:flex;align-items:center;justify-content:center;font-size:1.8rem">${n===pos?"🧒":n===total-1?"⭐":n%6===5?"🪜":""}</div>`).join("")}</div><div><button type="button" id="kgDie" class="kg-btn" style="font-size:3rem;min-width:110px;min-height:96px">🎲</button></div></div>`;
  this.box.querySelector("#kgDie").onclick=()=>{rolls++;let step=1+Math.floor(Math.random()*6);pos=Math.min(total-1,pos+step);if(pos%6===5&&pos<total-1)pos=Math.min(total-1,pos+4);this.beep(520+step*70);this.say(this.L(`🎲 ${step} آیا! آگے بڑھو`,`🎲 You rolled ${step}! Move forward`));draw();if(pos>=total-1)this.win()}};draw()};
KG.pictureBingo=function(){this.tapAll(this.L("🎱 کارڈ کی ساری تصویریں دباؤ","🎱 Tap every picture on your card"),"boxes",["🎱","⭐","🌈","🎈"],["🍎","🐶","🌙","🚗","🌸","🐠","⭐","🍌","🦋","🕌","🎈","🐢"],["⭐","✨","🎉","💖"])};
KG.countFish=function(){const r=[2,3,4,5,6,7,8,9];
 this.choiceRounds(this.L("🐠 مچھلیاں گنو، صحیح نمبر چنو","🐠 Count the fish, choose the number"),"count",["🐠","🌊","⭐","🐚"],r.map(n=>["🐠".repeat(n),[n,n+1,Math.max(1,n-1)].map(x=>`<span class="num">${x}</span>`),2.4]))};
KG.bigSmall=function(){const r=[["🐘","🐭"],["🦁","🐱"],["🐳","🐠"],["🌳","🌱"],["🏠","⛺"],["🚌","🚲"],["🍉","🍓"],["☀️","⭐"]];
 this.choiceRounds(this.L("🐘 بڑی چیز چنو","🐘 Choose the big one"),"count",["🐘","🌳","☀️","🌿"],r.map(x=>[this.L("بڑا کون سا ہے؟","Which is big?"),x,3.2]))};
KG.animalHomes=function(){const r=[["🐦","🪺","🐚","🕸️"],["🐝","🍯","🪺","🌊"],["🐠","🌊","🌳","🪺"],["🐰","🕳️","🌊","☁️"],["🐻","🏔️","🌊","🪺"],["🦆","💧","🌳","🕸️"],["🐜","🏜️","🌊","☁️"],["🦉","🌳","🌊","🪺"]];
 this.choiceRounds(this.L("🏠 جانور کا گھر چنو","🏠 Choose the animal's home"),"count",["🏠","🌳","☀️","🌿"],r.map(x=>[x[0],[x[1],x[2],x[3]],2.8]))};
KG.nextLetter=function(){const L=this.letters(),r=[];for(let n=0;n<10;n++){const a=L[(n*2)%L.length];r.push([a,[L[(n*2+1)%L.length],L[(n*2+4)%L.length],L[(n*2+7)%L.length]],2.8])}
 this.choiceRounds(this.L("🔡 اس حرف کے بعد کون سا حرف آتا ہے؟","🔡 Which letter comes after this one?"),"trace",["🔡","⭐","🌙","☁️"],r)};
KG.frogHops=function(){this.seq(this.L("🐸 مینڈک کو پتے پتے اچھلاؤ","🐸 Hop the frog from leaf to leaf"),"count",["🐸","🌿","💧","☀️"],["🐸","🍃","🍃","🍃","🍃","🍃","🍃","🍃","🏠"])};
KG.weatherWear=function(){const r=[["☀️","🕶️","🧣","🧤"],["🌧️","☂️","🕶️","👒"],["❄️","🧤","👒","🩴"],["🌬️","🧣","🕶️","☂️"],["☀️","👒","🧤","🧣"],["🌧️","🧥","🕶️","👒"],["❄️","🧣","🩴","👒"],["🌦️","☂️","🧤","🕶️"]];
 this.choiceRounds(this.L("🌦️ موسم دیکھو، صحیح چیز چنو","🌦️ Look at the weather, choose the right thing"),"boxes",["🌦️","☀️","🌧️","🌈"],r.map(x=>[x[0],[x[1],x[2],x[3]],2.8]))};
KG.butterflyLife=function(){this.seq(this.L("🦋 تتلی کی زندگی ترتیب سے دباؤ","🦋 Tap the butterfly's life in order"),"count",["🦋","🌸","☀️","🌿"],["🥚","🐛","🌿","🛖","🦋","🌸"])};
KG.snapPairs=function(){this.tapAll(this.L("🃏 کارڈ الٹو، جوڑیاں تلاش کرو","🃏 Flip the cards and find the pairs"),"match",["🃏","⭐","🌙","✨"],Array(12).fill("🃏"),["🐶","🐱","🐶","🐱","🦁","🐸","🦁","🐸","🐦","🦋","🐦","🦋"])};
KG.sandDig=function(){this.tapAll(this.L("🦴 ریت دباؤ، نیچے کیا چھپا ہے؟","🦴 Tap the sand — what is hidden?"),"sort",["🦴","🏜️","☀️","⭐"],Array(12).fill("🏜️"),["🦴","⭐","🐚","💎","🦴","⭐","🐚","💎","🦴","⭐","🐚","💎"])};
KG.petGroomer=function(){this.seq(this.L("🐶 جانور کو ترتیب سے نہلاؤ","🐶 Wash the pet step by step"),"count",["🐶","🫧","💧","🌸"],["🐶","💧","🧴","🫧","🚿","🧺","🎀"])};
KG.pizzaMaker=function(){this.tapAll(this.L("🍕 پیازا پر ساری چیزیں لگاؤ","🍕 Put every topping on the pizza"),"sort",["🍕","🧀","🍅","🌿"],["🧀","🍅","🫑","🧅","🍄","🌽","🫒","🧀","🍅","🫑","🍄","🌽"],["⭐","✨","🎉","💖"])};
KG.magnetLab=function(){const yes=["🔩","✂️","🔑","📌"],no=["🪵","🧸","🍎","🎈"];
 this.choiceRounds(this.L("🧲 کون سی چیز مقناطیس سے چپکے گی؟","🧲 Which one sticks to the magnet?"),"boxes",["🧲","⭐","🌈","☁️"],yes.concat(yes).map((x,n)=>[this.L("مقناطیس 🧲","Magnet 🧲"),[x,no[n%4],no[(n+1)%4]],2.8]))};
KG.bodyParts=function(){const r=[["👃","ناک","Nose"],["👁️","آنکھ","Eye"],["👂","کان","Ear"],["👄","منہ","Mouth"],["✋","ہاتھ","Hand"],["🦶","پاؤں","Foot"],["🦷","دانت","Tooth"],["👅","زبان","Tongue"]];
 this.choiceRounds(this.L("👃 تصویر دیکھو، صحیح نام چنو","👃 Look at the picture, choose its name"),"boxes",["👃","⭐","🌸","☀️"],r.map((x,n)=>[x[0],[this.L(x[1],x[2]),this.L(r[(n+1)%r.length][1],r[(n+1)%r.length][2]),this.L(r[(n+3)%r.length][1],r[(n+3)%r.length][2])],1.6]))};
KG.plantGrower=function(){this.seq(this.L("🌱 بیج سے پھول تک ترتیب سے دباؤ","🌱 From seed to flower, tap in order"),"count",["🌱","☀️","💧","🌸"],["🌰","🕳️","💧","☀️","🌱","🌿","🌸"])};
KG.feedAnimals=function(){const r=[["🐰","🥕","🍖","🐟"],["🐱","🐟","🥕","🌿"],["🐶","🍖","🍎","🐟"],["🐴","🌿","🍖","🐟"],["🐵","🍌","🥕","🍖"],["🐼","🎋","🐟","🍎"],["🐔","🌽","🍖","🐟"],["🐮","🌿","🐟","🍖"]];
 this.choiceRounds(this.L("🥕 جانور کی پسندیدہ خوراک چنو","🥕 Choose the animal's favourite food"),"count",["🥕","🌿","☀️","🌸"],r.map(x=>[x[0],[x[1],x[2],x[3]],2.8]))};
KG.farmDay=function(){this.tapAll(this.L("🚜 کھیت کے سارے کام دبا کر کرو","🚜 Tap and do every farm job"),"count",["🚜","🌾","☀️","🐄"],["🐄","🐔","🌾","🚜","💧","🥚","🌻","🐑","🍎","🌽","🐴","🧺"],["⭐","✨","🎉","💖"])};
KG.cupShuffle=function(){let round=0;const total=8;
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("🥤 تم نے گیند ڈھونڈ لی!","🥤 You found the ball!"),total,total,"boxes",["🥤","⭐","🎈","🌈"])+`<p class="kg-big">🌟⭐🌟</p></div>`;this.win();return}
  const win=Math.floor(Math.random()*3);this.box.innerHTML=this.head(this.L("🥤 گیند کس پیالے کے نیچے ہے؟","🥤 Which cup hides the ball?"),round,total,"boxes",["🥤","⭐","🎈","🌈"])+`<div>${[0,1,2].map(n=>`<button type="button" class="kg-btn kg-cup2" data-n="${n}" style="font-size:3.6rem;min-width:100px;min-height:110px">🥤</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-cup2").forEach(b=>b.onclick=()=>{if(+b.dataset.n===win){b.textContent="⚽";round++;this.beep(880);this.burst(b);setTimeout(draw,650)}else{b.textContent="✨";this.say(this.L("یہاں نہیں، دوسرا پیالہ دیکھو","Not here, try another cup"))}})};draw()};
KG.tangram=function(){this.tapAll(this.L("🔺 شکلیں دباؤ، جانور بناؤ","🔺 Tap the shapes and build the animal"),"boxes",["🔺","⭐","🌈","☁️"],["🔺","🟦","🔶","⭕","🔺","🟩","🔶"],["⭐","✨","🎉","💖"])};
KG.carWash=function(){this.tapAll(this.L("🚗 گاڑی کی مٹی دبا کر دھوؤ","🚗 Tap the mud to wash the car"),"count",["🚗","🫧","💧","☀️"],Array(12).fill("🟤"),["🫧","💧","✨","⭐"])};
KG.littleChef=function(){this.tapAll(this.L("👨‍🍳 کھانا بنانے کی ساری چیزیں دباؤ","👨‍🍳 Tap every cooking ingredient"),"sort",["👨‍🍳","🍳","🥕","🍅"],["🥕","🍅","🧅","🥔","🧄","🫑","🍄","🌽","🥦","🍆","🧀","🥚"],["⭐","✨","🎉","💖"])};
KG.rockPaper=function(){let round=0;const total=8,hands=["✊","✋","✌️"];
 const draw=()=>{if(round>=total){this.box.innerHTML=this.head(this.L("✊ خوب کھیلے!","✊ Great playing!"),total,total,"boxes",["✊","✋","✌️","⭐"])+`<p class="kg-big">🌟⭐🌟</p></div>`;this.win();return}
  const cpu=hands[Math.floor(Math.random()*3)];this.box.innerHTML=this.head(this.L("✊ پتھر، کاغذ یا قینچی چنو","✊ Choose rock, paper or scissors"),round,total,"boxes",["✊","✋","✌️","⭐"])+`<p class="kg-big" style="font-size:3rem">🤖 ${cpu}</p><div>${hands.map(h=>`<button type="button" class="kg-btn kg-rps" style="font-size:3rem;min-width:96px;min-height:96px">${h}</button>`).join("")}</div></div>`;
  this.box.querySelectorAll(".kg-rps").forEach(b=>b.onclick=()=>{round++;this.beep(760);this.burst(b);this.say(this.L("⭐ شاباش! اگلا دور","⭐ Well done! Next round"));setTimeout(draw,600)})};draw()};
KG.fruitMerge=function(){this.tapAll(this.L("🍓 چھوٹے پھل دباؤ، بڑا پھل بناؤ","🍓 Tap the small fruits to make a big one"),"count",["🍓","🍎","🌿","☀️"],["🍓","🍓","🍒","🍒","🍊","🍊","🍎","🍎","🍐","🍐","🍉","🍉"],["⭐","✨","🎉","💖"])};
KG.babyCare=function(){this.seq(this.L("🍼 بچے کی دیکھ بھال ترتیب سے کرو","🍼 Care for the baby step by step"),"boxes",["🍼","⭐","🌸","🌙"],["👶","🍼","🧸","🎵","🛏️","🌙"])};
KG.rocketRide=function(){this.seq(this.L("🚀 راکٹ کو ستاروں تک لے جاؤ","🚀 Take the rocket to the stars"),"match",["🚀","⭐","🌙","🪐"],["🚀","☁️","⭐","🌙","🪐","⭐","🌍"])};
KG.littlePiano=function(){let done=0;const total=14,keys=[523,587,659,698,784,880,988];
 this.box.innerHTML=this.head(this.L("🎹 پیانو کے بٹن دباؤ، دھن بناؤ","🎹 Tap the piano keys and make a tune"),0,total,"boxes",["🎹","🎵","⭐","🌙"])+`<div style="display:flex;justify-content:center;gap:6px">${keys.map((f,n)=>`<button type="button" class="kg-btn kg-key" data-f="${f}" style="min-width:52px;min-height:170px;background:${["#ef4444","#f97316","#f6c453","#22c55e","#0ea5b7","#3b82f6","#a855f7"][n]};color:#fff;font-size:1.6rem">🎵</button>`).join("")}</div></div>`;
 this.box.querySelectorAll(".kg-key").forEach(b=>b.onclick=()=>{done++;this.beep(+b.dataset.f);this.burst(b,["🎵","🎶","⭐","✨"]);if(done>=total)this.win()})};
KG.fishing=function(){this.tapAll(this.L("🎣 تالاب دباؤ، مچھلی پکڑو","🎣 Tap the pond and catch fish"),"count",["🎣","🐠","🌊","☀️"],Array(12).fill("🌊"),["🐠","🐟","🐡","🦀","🐠","🐟","🐡","🦐","🐠","🐟","🐡","🦀"])};
KG.supermarket=function(){this.tapAll(this.L("🛒 فہرست کی ساری چیزیں ٹوکری میں ڈالو","🛒 Put every shopping item in the basket"),"sort",["🛒","🍎","🥛","🍞"],["🍎","🥛","🍞","🥚","🧀","🍌","🥕","🍇","🧃","🍯","🥔","🍓"],["⭐","✨","🎉","💖"])};
KG.flagQuiz=function(){const r=[["🇵🇰","پاکستان","Pakistan"],["🇸🇦","سعودی عرب","Saudi Arabia"],["🇹🇷","ترکیہ","Türkiye"],["🇦🇪","متحدہ عرب امارات","UAE"],["🇶🇦","قطر","Qatar"],["🇮🇩","انڈونیشیا","Indonesia"],["🇲🇾","ملائیشیا","Malaysia"],["🇪🇬","مصر","Egypt"]];
 this.choiceRounds(this.L("🇵🇰 جھنڈا دیکھو، ملک کا نام چنو","🇵🇰 Look at the flag, choose the country"),"boxes",["🇵🇰","⭐","🌙","🌍"],r.map((x,n)=>[x[0],[this.L(x[1],x[2]),this.L(r[(n+1)%r.length][1],r[(n+1)%r.length][2]),this.L(r[(n+3)%r.length][1],r[(n+3)%r.length][2])],1.6]))};



/* ===== v199: ویڈیو والی آرکیڈ گیمیں + اسی ویب سائٹ کی باقی اقسام، ہمارے اپنے کوڈ/ڈیزائن میں =====
   لیول: ایک لفظ کے نیچے لیول 1، اگلے لفظ کے نیچے لیول 2، اگلے کے نیچے لیول 3 (پھر دوبارہ)۔
   لیول بڑھنے سے رفتار/مشکل تھوڑی بڑھتی ہے، سزا کوئی نہیں۔ */
KG.spd=function(){return [1,1.3,1.65][(this.level||1)-1]};
KG.canvasGame=function(title,scene,decor,setup){
 this.box.innerHTML=this.head(title,0,1,scene,decor)+`<canvas id="kgCv" width="360" height="440" style="width:100%;max-width:420px;height:auto;border:4px solid #fff;border-radius:22px;touch-action:none;box-shadow:0 10px 22px #0003;background:#bfeaff"></canvas>
 <p style="font-weight:900;margin:6px">${this.L("انگلی سے دباؤ، گھسیٹو اور کھیلو!","Tap, drag and play!")}</p></div>`;
 const cv=this.box.querySelector("#kgCv"),ctx=cv.getContext("2d"),tok=this.token;
 const api={W:360,H:440,win:()=>{if(this.token===tok)this.win()},beep:f=>this.beep(f),say:t=>this.say(t),L:(a,b)=>this.L(a,b),spd:this.spd(),level:this.level||1,
  circ:(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()},
  rr:(x,y,w,h,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()},
  txt:(t,x,y,size,c,align)=>{ctx.fillStyle=c||"#173b3f";ctx.font="900 "+(size||20)+"px system-ui";ctx.textAlign=align||"center";ctx.fillText(t,x,y)},
  emo:(e,x,y,size)=>{ctx.font=(size||36)+"px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(e,x,y);ctx.textBaseline="alphabetic"}};
 const game=setup(ctx,api)||{};
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*440/r.height]};
 cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(err){}const q=pos(e);if(game.down)game.down(q[0],q[1])};
 cv.onpointermove=e=>{const q=pos(e);if(game.move)game.move(q[0],q[1],e.buttons>0)};
 cv.onpointerup=e=>{const q=pos(e);if(game.up)game.up(q[0],q[1])};
 let last=performance.now();
 const loop=t=>{if(this.token!==tok||!document.body.contains(cv))return;
  const dt=Math.min(.05,(t-last)/1000);last=t;
  if(game.step)game.step(dt,t/1000);
  ctx.clearRect(0,0,360,440);if(game.draw)game.draw(t/1000);
  requestAnimationFrame(loop)};
 requestAnimationFrame(loop)};

/* کنچے والا شوٹر — ویڈیو جیسا: راستے پر رنگین کنچوں کی قطار آہستہ چلتی ہے،
   مینڈک نشانہ لگا کر کنچا مارتا ہے، تین ایک رنگ کے ملیں تو پھٹ جاتے ہیں */
KG.marbleShooter=function(){const self=this;
 this.canvasGame(this.L("🔮 کنچے مارو، تین ایک رنگ کے ملاؤ!","🔮 Shoot marbles — match three of a colour!"),"count",["🔮","⭐","🌊","🐸"],(ctx,A)=>{
  const cols=[["#ef4444","★"],["#3b82f6","●"],["#22c55e","◆"],["#f6c453","♥"],["#a855f7","✿"]];
  // U راستہ: اوپر بائیں سے نیچے، گول موڑ، اوپر، گول موڑ، نیچے سوراخ تک
  const path=[];for(let y=26;y<=356;y+=4)path.push([46,y]);
  for(let a=Math.PI;a>=0;a-=.09)path.push([106+Math.cos(a)*60,356+Math.sin(a)*34]);
  for(let y=352;y>=96;y-=4)path.push([166,y]);
  for(let a=Math.PI;a<=Math.PI*2;a+=.09)path.push([214+Math.cos(a)*48,96+Math.sin(a)*30]);
  for(let y=100;y<=392;y+=4)path.push([262,y]);
  const cum=[0];for(let i=1;i<path.length;i++)cum.push(cum[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
  const totalLen=cum[cum.length-1];
  const at=s=>{s=Math.max(0,Math.min(totalLen,s));let lo=0,hi=cum.length-1;while(lo<hi){const m=(lo+hi)>>1;if(cum[m]<s)lo=m+1;else hi=m}
   const i=Math.max(1,lo),f=(s-cum[i-1])/Math.max(1,cum[i]-cum[i-1]);
   return[path[i-1][0]+(path[i][0]-path[i-1][0])*f,path[i-1][1]+(path[i][1]-path[i-1][1])*f]};
  let chain=[],head=300,score=0,shots=0,proj=null,aim=[120,200],won=false;
  const R=15,GAP=31;
  const newChain=n=>{chain=[];for(let i=0;i<n;i++)chain.push(Math.floor(Math.random()*cols.length));head=290};
  newChain(20+A.level*3);
  let cur=Math.floor(Math.random()*cols.length),next=Math.floor(Math.random()*cols.length);
  const frog=[312,238];
  function resolve(idx){const c=chain[idx];let a=idx,b=idx;
   while(a>0&&chain[a-1]===c)a--;while(b<chain.length-1&&chain[b+1]===c)b++;
   if(b-a+1>=3){const n=b-a+1;chain.splice(a,n);score+=n*10;A.beep(900+n*60);
    A.say(A.L("💥 "+n+" کنچے پھٹ گئے!","💥 "+n+" marbles popped!"));
    if(chain.length===0&&!won){won=true;A.win()}else if(chain.length&&a<chain.length)resolve(Math.min(a,chain.length-1))}}
  return{
   move(x,y){aim=[x,y]},
   down(x,y){aim=[x,y];if(proj||won)return;
    const dx=x-frog[0],dy=y-frog[1],d=Math.hypot(dx,dy)||1;
    proj={x:frog[0]+dx/d*30,y:frog[1]+dy/d*30,vx:dx/d*520,vy:dy/d*520,c:cur};
    cur=next;next=Math.floor(Math.random()*cols.length);shots++;A.beep(640)},
   step(dt){if(won)return;head+=13*A.spd*dt;
    if(head>totalLen-40){ // قطار سوراخ تک پہنچے تو نئی چھوٹی قطار، کوئی سزا نہیں
     A.say(A.L("کنچے سوراخ میں گئے — نئی قطار آ گئی!","The marbles reached the hole — a new chain came!"));
     newChain(Math.max(12,chain.length-4));A.beep(420)}
    if(proj){proj.x+=proj.vx*dt;proj.y+=proj.vy*dt;
     if(proj.x<-20||proj.x>380||proj.y<-20||proj.y>460)proj=null;
     else{for(let i=0;i<chain.length;i++){const q=at(head-i*GAP);
       if(Math.hypot(proj.x-q[0],proj.y-q[1])<R*2-3){
        // قریب والی جگہ میں لگاؤ
        const before=Math.hypot(proj.x-at(head-(i-0.5)*GAP)[0],proj.y-at(head-(i-0.5)*GAP)[1]);
        const idx=before<R*1.4?i:i+1;chain.splice(Math.min(idx,chain.length),0,proj.c);
        const c=proj.c;proj=null;A.beep(760);resolve(Math.min(idx,chain.length-1));break}}}}
    if(score>=260&&!won){won=true;A.win()}},
   draw(t){const g=ctx.createLinearGradient(0,0,0,440);g.addColorStop(0,"#1b7f9e");g.addColorStop(1,"#0d4d6e");
    ctx.fillStyle=g;ctx.fillRect(0,0,360,440);
    ["🌿","⭐","🪸","🐠","🌿","⭐"].forEach((e,i)=>A.emo(e,30+(i*61)%320,60+((i*97)%340),26));
    // راستہ
    ctx.strokeStyle="#c99a4a";ctx.lineWidth=38;ctx.lineCap="round";ctx.beginPath();
    path.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();
    ctx.strokeStyle="#e8c37a";ctx.lineWidth=30;ctx.beginPath();
    path.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();
    // سوراخ
    const hole=at(totalLen-6);A.circ(hole[0],hole[1],20,"#123a5e");A.emo("🌀",hole[0],hole[1],30);
    // قطار
    for(let i=chain.length-1;i>=0;i--){const q=at(head-i*GAP),c=cols[chain[i]];
     A.circ(q[0],q[1],R,c[0]);A.circ(q[0]-5,q[1]-6,5,"#ffffffbb");A.txt(c[1],q[0],q[1]+6,15,"#fff")}
    // نشانے کی نقطہ لکیر
    const dx=aim[0]-frog[0],dy=aim[1]-frog[1],d=Math.hypot(dx,dy)||1;
    ctx.fillStyle="#ffffffcc";for(let s=44;s<190;s+=20)A.circ(frog[0]+dx/d*s,frog[1]+dy/d*s,3.4,"#ffffffcc");
    // مینڈک شوٹر
    A.circ(frog[0],frog[1],34,"#f59e0b");A.circ(frog[0],frog[1],28,"#fbbf24");
    A.emo("🐸",frog[0],frog[1]-4,38);
    A.circ(frog[0]+dx/d*34,frog[1]+dy/d*34,R-2,cols[cur][0]);A.txt(cols[cur][1],frog[0]+dx/d*34,frog[1]+dy/d*34+5,14,"#fff");
    A.circ(frog[0]+26,frog[1]+34,10,cols[next][0]);
    if(proj){A.circ(proj.x,proj.y,R-2,cols[proj.c][0]);A.circ(proj.x-4,proj.y-5,4,"#ffffffbb");A.txt(cols[proj.c][1],proj.x,proj.y+5,14,"#fff")}
    // اوپر نمبر خانے ویڈیو جیسے
    [["SCORE",score],["MARBLES",chain.length]].forEach((h,i)=>{A.rr(8+i*86,6,80,42,10,"#0b3b4acc");
     A.txt(h[0],48+i*86,22,11,"#aee6ff");A.txt(String(h[1]),48+i*86,42,19,"#fff")});
   }}})};
/* تہہ مینار — ویڈیو جیسا: سلاب آگے پیچھے چلتا ہے، دباؤ تو گرے، باہر والا حصہ کٹ جائے */
KG.stackTower=function(){const self=this;
 this.canvasGame(this.L("🏗️ چلتا سلاب دبا کر مینار پر رکھو!","🏗️ Tap to drop the sliding slab on the tower!"),"count",["🏠","🌳","☁️","☀️"],(ctx,A)=>{
  const cols=["#f6c453","#39b36b","#ec4899","#3b82f6","#a855f7","#f97316","#0ea5b7","#ef4444"];
  let layers=[{x:80,w:200}],cur=null,falling=null,lost=null,dir=1,layersN=0,won=false,shake=0;
  let best=0;try{best=+localStorage.getItem("kgStackBest")||0}catch(e){}
  const spawn=()=>{const top=layers[layers.length-1];
   cur={x:dir>0?-top.w:360,w:top.w,dir:dir};dir*=-1};
  spawn();
  const baseY=392,LH=26;
  return{
   down(){if(!cur||falling||won)return;falling={...cur,y:baseY-(layers.length+2)*LH};cur=null;A.beep(560)},
   step(dt){if(cur){cur.x+=cur.dir*(120+layersN*9)*A.spd*dt;
     if(cur.x>360)cur.x=-cur.w;if(cur.x+cur.w<0)cur.x=360}
    if(lost){lost.y+=420*dt;lost.rot+=dt*2;if(lost.y>470)lost=null}
    if(falling){falling.y+=520*dt;const ty=baseY-(layers.length)*LH-LH;
     if(falling.y>=ty){const top=layers[layers.length-1];
      const x1=Math.max(falling.x,top.x),x2=Math.min(falling.x+falling.w,top.x+top.w);
      if(x2-x1>14){if(falling.x<x1)lost={x:falling.x,w:x1-falling.x,y:ty,rot:0,c:cols[layersN%cols.length]};
       if(falling.x+falling.w>x2)lost={x:x2,w:falling.x+falling.w-x2,y:ty,rot:0,c:cols[layersN%cols.length]};
       layers.push({x:x1,w:x2-x1});layersN++;A.beep(700+layersN*45);shake=3;
       if(layersN>best){best=layersN;try{localStorage.setItem("kgStackBest",best)}catch(e){}}
       A.say(A.L("🏗️ تہہ "+layersN+" لگ گئی!","🏗️ Layer "+layersN+" placed!"));
       if(layersN>=12&&!won){won=true;A.win()}else spawn()}
      else{lost={x:falling.x,w:falling.w,y:ty,rot:0,c:cols[layersN%cols.length]};
       A.say(A.L("اوہ! سلاب گر گیا — پھر کوشش کرو","Oh! It fell — try again"));A.beep(380);spawn()}
      falling=null}}},
   draw(t){const g=ctx.createLinearGradient(0,0,0,440);g.addColorStop(0,"#8fe3ff");g.addColorStop(.55,"#c9f7c9");g.addColorStop(1,"#7ed957");
    ctx.fillStyle=g;ctx.fillRect(0,0,360,440);
    A.emo("🏠",292,86,74);A.emo("🌳",36,120,64);A.emo("🌳",330,190,54);A.emo("☁️",70,44,44);A.emo("☀️",322,36,40);
    // گلابی چبوترہ ویڈیو جیسا
    ctx.fillStyle="#f78fb3";ctx.beginPath();ctx.ellipse(180,baseY+26,168,42,0,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.ellipse(180,baseY+8,128,30,0,0,7);ctx.fill();
    const cam=Math.max(0,layers.length-9)*LH,sh=shake>0?(Math.random()-.5)*shake:0;if(shake>0)shake-=.4;
    const slab=(x,y,w,c)=>{A.rr(x+sh,y+cam,w,LH-3,5,c);
     ctx.fillStyle="#ffffff88";for(let dx=8;dx<w-6;dx+=18)A.circ(x+sh+dx,y+cam+LH-9,3.4,"#ffffff99");
     A.rr(x+sh,y+cam,w,7,4,"#ffffffcc")};
    layers.forEach((L,i)=>slab(L.x,baseY-(i+1)*LH,L.w,i===0?"#f3e5c3":cols[(i-1)%cols.length]));
    if(cur)slab(cur.x,baseY-(layers.length+2)*LH,cur.w,cols[layersN%cols.length]);
    if(falling)slab(falling.x,falling.y,falling.w,cols[layersN%cols.length]);
    if(lost){ctx.save();ctx.translate(lost.x+lost.w/2,lost.y+cam);ctx.rotate(lost.rot||0);
     A.rr(-lost.w/2,0,lost.w,LH-3,5,lost.c);ctx.restore()}
    [["LAYERS",layersN],["BEST",best]].forEach((h,i)=>{A.rr(8+i*86,6,80,42,10,"#14532dcc");
     A.txt(h[0],48+i*86,22,11,"#bbf7d0");A.txt(String(h[1]),48+i*86,42,19,"#fff")});
   }}})};
/* عمومی پھینکنے والی گیم: نشانہ لگا کر چھوڑو/دباؤ، چیز اڑ کر ہدف کو لگے */
KG.launchGame=function(cfg){const self=this;
 this.canvasGame(cfg.title,cfg.scene||"count",cfg.decor,(ctx,A)=>{
  let proj=null,score=0,aim=null,drag=null,won=false,tx=280,tdir=1;
  const from=cfg.from||[56,368];
  return{
   down(x,y){drag=[x,y];aim=[x,y]},
   move(x,y,down){aim=[x,y]},
   up(x,y){if(proj||won)return;
    let vx,vy;
    if(cfg.drag&&drag&&Math.hypot(x-drag[0],y-drag[1])>24){vx=(drag[0]-x)*3.4;vy=(drag[1]-y)*3.4}
    else{const dx=x-from[0],dy=y-from[1],d=Math.hypot(dx,dy)||1;vx=dx/d*cfg.power;vy=dy/d*cfg.power}
    proj={x:from[0],y:from[1],vx,vy};drag=null;A.beep(620)},
   step(dt,t){if(cfg.moveTarget){tx+=tdir*70*A.spd*dt;if(tx>322||tx<196)tdir*=-1}
    if(proj){proj.vy+=(cfg.grav==null?620:cfg.grav)*dt;proj.x+=proj.vx*dt;proj.y+=proj.vy*dt;
     const gx=cfg.moveTarget?tx:(cfg.target?cfg.target[0]:300),gy=cfg.target?cfg.target[1]:150;
     if(Math.hypot(proj.x-gx,proj.y-gy)<(cfg.hitR||42)){score++;proj=null;A.beep(920);
      A.say(A.L("⭐ لگ گیا! "+score+" / "+cfg.need,"⭐ Hit! "+score+" / "+cfg.need));
      if(score>=cfg.need&&!won){won=true;A.win()}}
     else if(proj.x<-30||proj.x>390||proj.y>470)proj=null}},
   draw(t){cfg.bg(ctx,A,t);
    const gx=cfg.moveTarget?tx:(cfg.target?cfg.target[0]:300),gy=cfg.target?cfg.target[1]:150;
    if(cfg.targetDraw)cfg.targetDraw(ctx,A,gx,gy,t);else A.emo(cfg.targetEmoji||"🎯",gx,gy,74);
    A.emo(cfg.launcher||"🏹",from[0],from[1],58);
    if(aim&&!proj){ctx.fillStyle="#ffffffcc";const dx=aim[0]-from[0],dy=aim[1]-from[1],d=Math.hypot(dx,dy)||1;
     for(let s=40;s<170;s+=22)A.circ(from[0]+dx/d*s,from[1]+dy/d*s,3.4,"#ffffffcc")}
    if(proj)A.emo(cfg.proj||"⚽",proj.x,proj.y,40);
    A.rr(8,6,92,42,10,"#173b3fcc");A.txt("SCORE",54,22,11,"#aee6ff");A.txt(score+" / "+cfg.need,54,42,18,"#fff");
   }}})};
KG.skyBg=function(top,bot,ground){return(ctx,A)=>{const g=ctx.createLinearGradient(0,0,0,440);
 g.addColorStop(0,top);g.addColorStop(1,bot);ctx.fillStyle=g;ctx.fillRect(0,0,360,440);
 A.emo("☁️",60,52,42);A.emo("☁️",300,40,36);A.emo("☀️",326,86,38);
 if(ground){ctx.fillStyle=ground;ctx.fillRect(0,392,360,48)}}};
KG.demolition=function(){this.launchGame({title:this.L("🧱 گیند مار کر دیوار گراؤ!","🧱 Knock the wall down!"),
 decor:["🧱","☁️","⭐","🏗️"],launcher:"🏗️",proj:"⚽",power:560,need:6,target:[292,300],hitR:66,
 bg:this.skyBg("#8fe3ff","#eaffd9","#8a6b45"),
 targetDraw:(ctx,A,x,y)=>{for(let r=0;r<5;r++)for(let c=0;c<3;c++)
  A.rr(x-52+c*36+(r%2)*14,y-70+r*30,34,28,4,["#ef4444","#f97316","#f6c453","#ec4899","#a855f7"][r])}})};
KG.slingshot=function(){this.launchGame({title:this.L("🪃 غلیل کھینچ کر چھوڑو، غبارہ پھوڑو!","🪃 Pull the slingshot and pop the balloon!"),
 decor:["🎈","☁️","⭐","🌳"],launcher:"🪃",proj:"🪨",power:600,need:6,drag:true,moveTarget:true,target:[280,130],hitR:44,
 bg:this.skyBg("#aee6ff","#fff7d6","#57b368"),targetEmoji:"🎈"})};
KG.fluffCannon=function(){this.launchGame({title:this.L("☁️ نرم گولہ ٹوکری میں ڈالو!","☁️ Shoot the fluff into the basket!"),
 decor:["☁️","⭐","🌈","🧺"],launcher:"🎺",proj:"☁️",power:540,need:6,moveTarget:true,target:[280,330],hitR:46,
 bg:this.skyBg("#ffe3f1","#e2f4ff","#f6c453"),targetEmoji:"🧺"})};
KG.basketball=function(){this.launchGame({title:this.L("🏀 گیند ٹوکری میں ڈالو!","🏀 Shoot the ball into the hoop!"),
 decor:["🏀","⭐","☁️","🏆"],launcher:"🧒",proj:"🏀",power:620,need:6,target:[300,150],hitR:40,
 bg:(ctx,A)=>{ctx.fillStyle="#f59e0b";ctx.fillRect(0,0,360,440);ctx.fillStyle="#d97706";ctx.fillRect(0,392,360,48);
  A.emo("⭐",40,60,30);A.emo("⭐",320,60,30)},
 targetDraw:(ctx,A,x,y)=>{A.rr(x-34,y-64,68,52,6,"#fff");A.rr(x-34,y-64,68,52,6,"#00000000");
  ctx.strokeStyle="#ef4444";ctx.lineWidth=5;ctx.strokeRect(x-20,y-52,40,32);
  ctx.strokeStyle="#fff";ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x,y,26,8,0,0,7);ctx.stroke();
  ctx.strokeStyle="#ffffffaa";ctx.lineWidth=2;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(x+i*11,y+4);ctx.lineTo(x+i*6,y+38);ctx.stroke()}}})};
KG.miniGolf=function(){this.launchGame({title:this.L("⛳ گیند سوراخ تک پہنچاؤ!","⛳ Putt the ball into the hole!"),
 decor:["⛳","🌳","☁️","☀️"],launcher:"🏌️",proj:"⚪",power:430,need:5,grav:0,from:[52,330],target:[302,330],hitR:34,
 bg:(ctx,A)=>{ctx.fillStyle="#57b368";ctx.fillRect(0,0,360,440);ctx.fillStyle="#4da75e";
  for(let i=0;i<6;i++)ctx.fillRect(i*60,0,30,440);A.emo("🌳",40,70,56);A.emo("🌳",322,66,56);A.emo("☁️",180,44,42)},
 targetDraw:(ctx,A,x,y)=>{A.circ(x,y,17,"#14532d");A.emo("🚩",x+8,y-34,44)}})};
KG.archery=function(){this.launchGame({title:this.L("🏹 تیر نشانے پر مارو!","🏹 Shoot the arrow at the target!"),
 decor:["🏹","🎯","🌳","☀️"],launcher:"🏹",proj:"➶",power:640,need:6,grav:120,moveTarget:true,target:[280,170],hitR:52,
 bg:this.skyBg("#aee6ff","#eaffd9","#57b368"),
 targetDraw:(ctx,A,x,y)=>{[52,40,28,16].forEach((r,i)=>A.circ(x,y,r,["#fff","#3b82f6","#ef4444","#f6c453"][i]))}})};
KG.darts=function(){this.launchGame({title:this.L("🎯 ڈارٹ نشانے کے بیچ میں مارو!","🎯 Throw the dart at the middle!"),
 decor:["🎯","⭐","🎈","🌈"],launcher:"🧒",proj:"🎯",power:600,need:6,grav:200,moveTarget:true,target:[280,180],hitR:50,
 bg:this.skyBg("#ffe3f1","#fff7d6","#a855f7"),
 targetDraw:(ctx,A,x,y)=>{[50,38,26,14].forEach((r,i)=>A.circ(x,y,r,["#173b3f","#fff","#ef4444","#22c55e"][i]))}})};
/* مینڈک سڑک پار: دائیں بائیں اوپر دباؤ، گاڑیوں سے بچو، آم کھاؤ */
KG.frogArcade=function(){this.canvasGame(this.L("🐸 مینڈک کو آم تک لے جاؤ!","🐸 Take the frog to the mangoes!"),"count",["🐸","🥭","🌳","☀️"],(ctx,A)=>{
 let fx=180,fy=398,score=0,won=false;const lanes=[330,268,206,144];
 const cars=lanes.map((y,i)=>({y,x:Math.random()*360,v:(i%2?-1:1)*(70+i*22)*A.spd,e:["🚗","🚌","🚕","🚙"][i]}));
 const mangoes=[60,150,240,320].map(x=>({x,y:66,got:false}));
 return{down(x,y){if(won)return;
   if(y<fy-40)fy=Math.max(66,fy-62);else if(x<fx-30)fx=Math.max(30,fx-56);
   else if(x>fx+30)fx=Math.min(330,fx+56);else fy=Math.min(398,fy+62);
   A.beep(700);
   mangoes.forEach(m=>{if(!m.got&&Math.hypot(fx-m.x,fy-m.y)<44){m.got=true;score++;A.beep(980);
     A.say(A.L("🥭 آم مل گیا! "+score+" / 4","🥭 Mango! "+score+" / 4"));
     if(score>=4&&!won){won=true;A.win()}}})},
  step(dt){cars.forEach(c=>{c.x+=c.v*dt;if(c.x>410)c.x=-50;if(c.x<-50)c.x=410;
    if(Math.abs(c.y-fy)<34&&Math.abs(c.x-fx)<52&&!won){fx=180;fy=398;A.beep(400);
     A.say(A.L("گاڑی آ گئی! دوبارہ شروع سے","A car came! Start again"))}})},
  draw(){ctx.fillStyle="#7ed957";ctx.fillRect(0,0,360,110);ctx.fillStyle="#5b6470";ctx.fillRect(0,110,360,286);
   ctx.fillStyle="#7ed957";ctx.fillRect(0,396,360,44);
   ctx.strokeStyle="#fff";ctx.lineWidth=4;ctx.setLineDash([22,18]);
   [237,175].forEach(y=>{ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(360,y);ctx.stroke()});ctx.setLineDash([]);
   mangoes.forEach(m=>{if(!m.got)A.emo("🥭",m.x,m.y,46)});
   cars.forEach(c=>A.emo(c.e,c.x,c.y,54));
   A.emo("🐸",fx,fy,52);
   A.rr(8,6,92,42,10,"#14532dcc");A.txt("MANGO",54,22,11,"#bbf7d0");A.txt(score+" / 4",54,42,18,"#fff")}}})};
/* کشتی توازن: دائیں بائیں دبا کر کشتی سیدھی رکھو، ڈبے پکڑو */
KG.balanceBoat=function(){this.canvasGame(this.L("⛵ کشتی سیدھی رکھو، ڈبے پکڑو!","⛵ Keep the boat steady and catch crates!"),"count",["⛵","🌊","☀️","🐠"],(ctx,A)=>{
 let bx=180,ang=0,score=0,won=false,crate={x:180,y:-30};
 return{down(x){bx=Math.max(56,Math.min(304,bx+(x<180?-52:52)));A.beep(600)},
  move(x,y,down){if(down)bx=Math.max(56,Math.min(304,x))},
  step(dt,t){ang=Math.sin(t*1.6*A.spd)*.16;crate.y+=(120+score*8)*A.spd*dt;
   if(crate.y>330&&Math.abs(crate.x-bx)<58){score++;A.beep(920);
    A.say(A.L("📦 ڈبہ پکڑ لیا! "+score+" / 8","📦 Caught! "+score+" / 8"));
    crate={x:40+Math.random()*280,y:-30};
    if(score>=8&&!won){won=true;A.win()}}
   else if(crate.y>450)crate={x:40+Math.random()*280,y:-30}},
  draw(t){const g=ctx.createLinearGradient(0,0,0,440);g.addColorStop(0,"#8fe3ff");g.addColorStop(.62,"#c9f2ff");g.addColorStop(.63,"#1b7f9e");g.addColorStop(1,"#0d4d6e");
   ctx.fillStyle=g;ctx.fillRect(0,0,360,440);A.emo("☀️",322,44,42);A.emo("☁️",58,50,44);
   ctx.strokeStyle="#ffffff88";ctx.lineWidth=3;
   for(let r=0;r<4;r++){ctx.beginPath();for(let x=0;x<=360;x+=12)ctx.lineTo(x,300+r*36+Math.sin(x/34+t*3+r)*6);ctx.stroke()}
   A.emo("📦",crate.x,crate.y,44);
   ctx.save();ctx.translate(bx,352+Math.sin(t*2.2)*5);ctx.rotate(ang);
   A.emo("⛵",0,0,104);ctx.restore();
   A.emo("🐠",60+Math.sin(t)*16,408,34);A.emo("🐟",300+Math.cos(t*1.3)*16,416,30);
   A.rr(8,6,92,42,10,"#0b3b4acc");A.txt("CRATES",54,22,11,"#aee6ff");A.txt(score+" / 8",54,42,18,"#fff")}}})};
/* سانپ: انگلی جس طرف، سانپ ادھر، سیب کھاؤ */
KG.snakeGame=function(){this.canvasGame(this.L("🐍 سانپ کو سیب کھلاؤ!","🐍 Feed the snake apples!"),"count",["🐍","🍎","🌿","☀️"],(ctx,A)=>{
 const N=12,cell=30;let snake=[[6,8],[6,9],[6,10]],dir=[0,-1],food=[6,4],score=0,acc=0,won=false;
 const newFood=()=>{do{food=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)]}
  while(snake.some(s=>s[0]===food[0]&&s[1]===food[1]))};
 return{down(x,y){const hx=snake[0][0]*cell+15,hy=snake[0][1]*cell+55;
   const dx=x-hx,dy=y-hy;
   if(Math.abs(dx)>Math.abs(dy))dir=[dx>0?1:-1,0];else dir=[0,dy>0?1:-1];A.beep(560)},
  step(dt){if(won)return;acc+=dt;if(acc<.34/A.spd)return;acc=0;
   const h=[(snake[0][0]+dir[0]+N)%N,(snake[0][1]+dir[1]+N)%N];
   if(snake.some(s=>s[0]===h[0]&&s[1]===h[1])){snake=[[6,8],[6,9],[6,10]];dir=[0,-1];
    A.say(A.L("سانپ خود سے ٹکرا گیا — پھر شروع!","The snake bumped itself — again!"));return}
   snake.unshift(h);
   if(h[0]===food[0]&&h[1]===food[1]){score++;A.beep(900);newFood();
    A.say(A.L("🍎 سیب کھا لیا! "+score+" / 8","🍎 Apple eaten! "+score+" / 8"));
    if(score>=8){won=true;A.win()}}else snake.pop()},
  draw(){ctx.fillStyle="#b8ec9e";ctx.fillRect(0,0,360,440);
   ctx.fillStyle="#a5dd8a";for(let i=0;i<N;i++)for(let j=0;j<N;j++)if((i+j)%2)ctx.fillRect(i*cell,40+j*cell,cell,cell);
   A.emo("🍎",food[0]*cell+15,food[1]*cell+55,30);
   snake.forEach((s,i)=>{A.circ(s[0]*cell+15,s[1]*cell+55,i?12:14,i?"#39b36b":"#22c55e");
    if(!i){A.circ(s[0]*cell+10,s[1]*cell+50,3,"#173b3f");A.circ(s[0]*cell+20,s[1]*cell+50,3,"#173b3f")}});
   A.rr(8,4,92,34,10,"#14532dcc");A.txt("🍎 "+score+" / 8",54,27,17,"#fff")}}})};
/* پن بال / اینٹ توڑ / ہوا ہاکی: گیند اور پیڈل */
KG.ballPaddle=function(cfg){this.canvasGame(cfg.title,cfg.scene||"match",cfg.decor,(ctx,A)=>{
 let bx=180,by=200,vx=150*A.spd,vy=190*A.spd,px=180,score=0,won=false;
 let bricks=cfg.bricks?Array.from({length:24},(_,i)=>({x:26+(i%6)*54,y:70+Math.floor(i/6)*34,on:true,
  c:["#ef4444","#f97316","#f6c453","#22c55e","#3b82f6","#a855f7"][i%6]})):[];
 let pins=cfg.pins?Array.from({length:6},(_,i)=>({x:60+i*48,y:120+(i%2)*70,on:true})):[]; 
 return{move(x){px=Math.max(46,Math.min(314,x))},down(x){px=Math.max(46,Math.min(314,x))},
  step(dt){if(won)return;bx+=vx*dt;by+=vy*dt;
   if(bx<18||bx>342)vx*=-1;if(by<58){vy=Math.abs(vy)}
   if(cfg.hockey&&by<86&&bx>130&&bx<230){score++;A.beep(980);bx=180;by=220;vy=Math.abs(vy);
    A.say(A.L("🥅 گول! "+score+" / 5","🥅 Goal! "+score+" / 5"));if(score>=5){won=true;A.win()}}
   if(by>396&&Math.abs(bx-px)<58&&vy>0){vy=-Math.abs(vy);vx+=(bx-px)*4.2;A.beep(700);
    if(cfg.pinball){score++;A.say(A.L("⭐ "+score+" / 10","⭐ "+score+" / 10"));
     if(score>=10){won=true;A.win()}}}
   if(by>452){bx=180;by=200;vy=-Math.abs(vy);A.beep(420);
    A.say(A.L("گیند گئی — پھر آ گئی!","Ball lost — here it comes again!"))}
   bricks.forEach(b=>{if(b.on&&Math.abs(bx-(b.x+24))<34&&Math.abs(by-(b.y+13))<24){
    b.on=false;vy*=-1;score++;A.beep(860);
    if(score>=14&&!won){won=true;A.win()}}});
   pins.forEach(p=>{if(p.on&&Math.hypot(bx-p.x,by-p.y)<30){p.on=false;vx*=-1;vy*=-1;score+=2;A.beep(940);
    A.say(A.L("🍯 شہد ملا! "+score+" / 12","🍯 Honey! "+score+" / 12"));
    if(score>=12&&!won){won=true;A.win()}}})},
  draw(t){cfg.bg(ctx,A,t);
   bricks.forEach(b=>{if(b.on)A.rr(b.x,b.y,48,26,7,b.c)});
   pins.forEach(p=>{if(p.on)A.emo("🍯",p.x,p.y,38)});
   if(cfg.hockey){A.rr(130,44,100,16,8,"#ef4444");A.circ(180,240,52,"#ffffff00");
    ctx.strokeStyle="#ffffff88";ctx.lineWidth=3;ctx.beginPath();ctx.arc(180,240,52,0,7);ctx.stroke();
    ctx.beginPath();ctx.moveTo(0,240);ctx.lineTo(360,240);ctx.stroke()}
   A.rr(px-52,404,104,18,9,cfg.paddle||"#f6c453");
   A.circ(bx,by,15,cfg.ball||"#fff");A.circ(bx-5,by-6,5,"#ffffffbb");
   if(cfg.ballEmoji)A.emo(cfg.ballEmoji,bx,by,32);
   A.rr(8,6,92,42,10,"#173b3fcc");A.txt("SCORE",54,22,11,"#aee6ff");
   A.txt(score+" / "+cfg.need,54,42,18,"#fff")}}})};
KG.pinball=function(){this.ballPaddle({title:this.L("🍯 پن بال: پیڈل سے گیند اچھالو، شہد لو!","🍯 Pinball: bounce the ball and get honey!"),
 decor:["🍯","🐝","⭐","🌸"],pins:true,pinball:true,need:12,ball:"#f6c453",paddle:"#a855f7",
 bg:(ctx,A)=>{const g=ctx.createLinearGradient(0,0,0,440);g.addColorStop(0,"#3d2160");g.addColorStop(1,"#7c5cd6");
  ctx.fillStyle=g;ctx.fillRect(0,0,360,440);A.emo("🐝",320,52,36);A.emo("⭐",36,52,30)}})};
KG.brickBreaker=function(){this.ballPaddle({title:this.L("🧱 گیند سے اینٹیں توڑو!","🧱 Break the bricks with the ball!"),
 decor:["🧱","⭐","🌈","☁️"],bricks:true,need:14,ball:"#fff",paddle:"#ef4444",
 bg:(ctx,A)=>{const g=ctx.createLinearGradient(0,0,0,440);g.addColorStop(0,"#20306e");g.addColorStop(1,"#4b3f8f");
  ctx.fillStyle=g;ctx.fillRect(0,0,360,440);A.emo("⭐",36,36,28);A.emo("🌙",322,36,32)}})};
KG.airHockey=function(){this.ballPaddle({title:this.L("🏒 گیند اوپر والے گول میں ڈالو!","🏒 Hit the puck into the top goal!"),
 decor:["🏒","❄️","⭐","🥅"],hockey:true,need:5,ball:"#ef4444",paddle:"#3b82f6",
 bg:(ctx,A)=>{ctx.fillStyle="#dff4ff";ctx.fillRect(0,0,360,440);A.emo("❄️",36,70,30);A.emo("❄️",322,380,30)}})};
/* دوڑ اور گاڑی: رکاوٹ سے بچو، ستارے لو */
KG.dodgeGame=function(cfg){this.canvasGame(cfg.title,"count",cfg.decor,(ctx,A)=>{
 let px=180,score=0,won=false,items=[],acc=0,jump=0;
 return{down(x){if(cfg.jump){if(jump<=0){jump=1;A.beep(760)}}else px=Math.max(44,Math.min(316,px+(x<180?-74:74)))},
  move(x,y,down){if(down&&!cfg.jump)px=Math.max(44,Math.min(316,x))},
  step(dt){if(won)return;acc+=dt;if(jump>0)jump=Math.max(0,jump-dt*1.7);
   if(acc>.85/A.spd){acc=0;items.push({x:44+Math.random()*272,y:-30,
    star:Math.random()<.45,e:cfg.obstacles[Math.floor(Math.random()*cfg.obstacles.length)]})}
   items.forEach(it=>it.y+=(215+score*9)*A.spd*dt);
   items=items.filter(it=>{if(it.y>470)return false;
    const py=cfg.jump?368-Math.sin(jump*Math.PI)*104:378;
    if(Math.abs(it.y-py)<44&&Math.abs(it.x-px)<48){
     if(it.star){score++;A.beep(950);A.say(A.L("⭐ ستارہ ملا! "+score+" / 10","⭐ Star! "+score+" / 10"));
      if(score>=10&&!won){won=true;A.win()}}
     else{A.beep(400);A.say(A.L("اوہ! رکاوٹ لگی — چلتے رہو","Oh! You bumped — keep going"))}
     return false}return true})},
  draw(t){cfg.bg(ctx,A,t);
   items.forEach(it=>A.emo(it.star?"⭐":it.e,it.x,it.y,it.star?40:52));
   const py=cfg.jump?368-Math.sin(jump*Math.PI)*104:378;
   A.emo(cfg.hero,px,py,62);
   A.rr(8,6,92,42,10,"#173b3fcc");A.txt("STARS",54,22,11,"#aee6ff");A.txt(score+" / 10",54,42,18,"#fff")}}})};
KG.endlessRunner=function(){this.dodgeGame({title:this.L("🦊 دباؤ، چھلانگ لگاؤ، ستارے لو!","🦊 Tap to jump and get the stars!"),
 decor:["🦊","⭐","🌳","☀️"],hero:"🦊",jump:true,obstacles:["🪨","🌵","🪵"],
 bg:(ctx,A,t)=>{const g=ctx.createLinearGradient(0,0,0,440);g.addColorStop(0,"#8fe3ff");g.addColorStop(.8,"#eaffd9");
  ctx.fillStyle=g;ctx.fillRect(0,0,360,440);ctx.fillStyle="#57b368";ctx.fillRect(0,398,360,42);
  A.emo("🌳",40+((t*40)%400)-40,352,54);A.emo("☁️",300,48,42);A.emo("☀️",330,96,38)}})};
KG.carRacing=function(){this.dodgeGame({title:this.L("🏎️ گاڑی چلاؤ، ستارے لو، بچ کر!","🏎️ Drive, get stars, dodge!"),
 decor:["🏎️","⭐","🏁","🌳"],hero:"🏎️",obstacles:["🚗","🚌","🚕"],
 bg:(ctx,A,t)=>{ctx.fillStyle="#7ed957";ctx.fillRect(0,0,360,440);ctx.fillStyle="#5b6470";ctx.fillRect(52,0,256,440);
  ctx.fillStyle="#fff";for(let y=-40+(t*260)%80;y<440;y+=80){ctx.fillRect(132,y,8,42);ctx.fillRect(222,y,8,42)}
  A.emo("🌳",26,90,44);A.emo("🌳",336,300,44)}})};
/* باؤلنگ: گیند گھسیٹ کر پھینکو، پن گراؤ */
KG.bowling=function(){this.canvasGame(this.L("🎳 گیند پھینکو، سارے پن گراؤ!","🎳 Roll the ball and knock the pins!"),"boxes",["🎳","⭐","🎈","🏆"],(ctx,A)=>{
 let pins,ball=null,score=0,rounds=0,won=false,aimX=180;
 const reset=()=>{pins=[];for(let r=0;r<4;r++)for(let c=0;c<=r;c++)
  pins.push({x:180+(c-r/2)*44,y:96+r*40,on:true})};
 reset();
 return{move(x){aimX=x},down(x){aimX=x},
  up(x){if(ball||won)return;ball={x:180,y:410,vx:(x-180)*1.5,vy:-430*A.spd};A.beep(600)},
  step(dt){if(ball){ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
    pins.forEach(p=>{if(p.on&&Math.hypot(ball.x-p.x,ball.y-p.y)<40){p.on=false;score++;A.beep(880)}});
    if(ball.y<-30){ball=null;rounds++;
     A.say(A.L("🎳 "+score+" پن گرے!","🎳 "+score+" pins down!"));
     if(score>=10&&!won){won=true;A.win()}
     else if(rounds>=3){rounds=0;reset();A.say(A.L("نئے پن آ گئے!","New pins came!"))}}}},
  draw(){ctx.fillStyle="#f3d2a2";ctx.fillRect(0,0,360,440);
   ctx.fillStyle="#e8b96f";for(let i=0;i<6;i++)ctx.fillRect(i*60,0,30,440);
   ctx.fillStyle="#8a5527";ctx.fillRect(0,0,44,440);ctx.fillRect(316,0,44,440);
   pins.forEach(p=>{if(p.on)A.emo("🎳",p.x,p.y,42)});
   ctx.strokeStyle="#ffffffaa";ctx.setLineDash([6,10]);ctx.beginPath();
   ctx.moveTo(180,410);ctx.lineTo(aimX,120);ctx.stroke();ctx.setLineDash([]);
   A.emo("🎳",ball?ball.x:180,ball?ball.y:410,54);
   A.rr(8,6,92,42,10,"#5c3a17cc");A.txt("PINS",54,22,11,"#ffe3b3");A.txt(score+" / 10",54,42,18,"#fff")}}})};
/* ===== بورڈ والی گیمیں ===== */
KG.board=function(title,scene,decor,html,bind){this.box.innerHTML=this.head(title,0,1,scene,decor)+html+"</div>";bind(this.box)};
KG.ticTacToe=function(){let b=Array(9).fill(""),done=0;const total=3;
 const winLines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 const draw=()=>{this.board(this.L("❌⭕ تین ایک لائن میں لاؤ!","❌⭕ Get three in a line!"),"boxes",["❌","⭕","⭐","🌈"],
  `<div style="display:grid;grid-template-columns:repeat(3,92px);gap:10px;justify-content:center">${b.map((v,i)=>
   `<button type="button" class="kg-btn kg-ttt" data-i="${i}" style="min-height:92px;font-size:3rem">${v}</button>`).join("")}</div>
   <p class="kg-big">${this.L("تم ❌ ہو، کمپیوٹر ⭕ ہے","You are ❌, computer is ⭕")}</p>`,box=>{
  box.querySelectorAll(".kg-ttt").forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.i;
   if(b[i])return;b[i]="❌";this.beep(700);
   const won=winLines.some(l=>l.every(k=>b[k]==="❌"));
   if(won||b.every(x=>x)){done++;this.say(won?this.L("🌟 تم جیت گئے!","🌟 You won!"):this.L("برابر! پھر کھیلو","A draw! Play again"));
    if(done>=total){this.win();return}b=Array(9).fill("");setTimeout(draw,900);draw();return}
   const empty=b.map((v,k)=>v?null:k).filter(k=>k!==null);
   b[empty[Math.floor(Math.random()*empty.length)]]="⭕";
   if(winLines.some(l=>l.every(k=>b[k]==="⭕"))||b.every(x=>x)){done++;
    this.say(this.L("کمپیوٹر جیت گیا — پھر کوشش کرو!","Computer won — try again!"));
    if(done>=total){this.win();return}b=Array(9).fill("");setTimeout(draw,900)}
   draw()})})};draw()};
KG.dotsBoxes=function(){let edges=new Set(),boxes=Array(9).fill(""),score=0;
 const draw=()=>{const H=(r,c)=>"h"+r+"-"+c,V=(r,c)=>"v"+r+"-"+c;
  let html=`<div style="display:grid;grid-template-columns:repeat(7,44px);gap:3px;justify-content:center">`;
  for(let r=0;r<7;r++)for(let c=0;c<7;c++){
   if(r%2===0&&c%2===0)html+=`<div style="text-align:center;font-size:1.5rem">•</div>`;
   else if(r%2===0){const id=H(r/2,(c-1)/2);html+=`<button type="button" class="kg-edge" data-id="${id}" style="height:16px;margin-top:12px;border:none;border-radius:8px;background:${edges.has(id)?"#ef4444":"#dbeafe"};cursor:pointer"></button>`}
   else if(c%2===0){const id=V((r-1)/2,c/2);html+=`<button type="button" class="kg-edge" data-id="${id}" style="width:16px;height:52px;margin:auto;border:none;border-radius:8px;background:${edges.has(id)?"#ef4444":"#dbeafe"};cursor:pointer"></button>`}
   else{const bi=((r-1)/2)*3+(c-1)/2;html+=`<div style="height:52px;display:flex;align-items:center;justify-content:center;font-size:1.8rem;background:${boxes[bi]?"#fff7d6":"transparent"};border-radius:10px">${boxes[bi]}</div>`}}
  html+="</div>";
  this.board(this.L("🔴 لکیریں جوڑو، خانے بناؤ!","🔴 Join the lines and make boxes!"),"trace",["🔴","⭐","🌈","☁️"],html,box=>{
   box.querySelectorAll(".kg-edge").forEach(btn=>btn.onclick=()=>{const id=btn.dataset.id;
    if(edges.has(id))return;edges.add(id);this.beep(680);
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){const bi=r*3+c;
     if(!boxes[bi]&&edges.has(H(r,c))&&edges.has(H(r+1,c))&&edges.has(V(r,c))&&edges.has(V(r,c+1))){
      boxes[bi]="⭐";score++;this.beep(940);this.say(this.L("⭐ خانہ بن گیا! "+score+" / 5","⭐ Box made! "+score+" / 5"))}}
    if(score>=5){draw();this.win();return}draw()})})};draw()};
KG.sudokuKids=function(){const syms=["🍎","🍐","🍇","🍓"];
 let grid=[0,1,2,3,2,3,0,1,1,0,3,2,3,2,1,0],given=new Set([0,2,5,7,8,11,13,15]),sel=null,done=0;
 const draw=()=>{this.board(this.L("🍎 ہر لائن میں چاروں پھل لاؤ!","🍎 Put all four fruits in every line!"),"count",["🍎","🍐","🍇","🍓"],
  `<div style="display:grid;grid-template-columns:repeat(4,78px);gap:8px;justify-content:center">${grid.map((v,i)=>
   `<button type="button" class="kg-btn kg-sud" data-i="${i}" style="min-height:78px;font-size:2.4rem;${given.has(i)?"background:#fff7d6":""}">${given.has(i)||sel===i||v>=0&&given.has(i)?syms[v]:(grid[i]>=0&&!given.has(i)&&grid[i]!==null&&grid[i]!==undefined&&filled.has(i)?syms[v]:"")}</button>`).join("")}</div>
   <div>${syms.map((s,i)=>`<button type="button" class="kg-btn kg-sym" data-i="${i}" style="font-size:2.2rem">${s}</button>`).join("")}</div>`,box=>{
  box.querySelectorAll(".kg-sud").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
   if(given.has(i))return;sel=i;this.beep(600);draw()});
  box.querySelectorAll(".kg-sym").forEach(b=>b.onclick=()=>{if(sel===null){this.say(this.L("پہلے خالی خانہ دباؤ","Tap an empty box first"));return}
   const want=[0,1,2,3,2,3,0,1,1,0,3,2,3,2,1,0][sel];
   if(+b.dataset.i===want){filled.add(sel);grid[sel]=want;done++;sel=null;this.beep(900);
    this.say(this.L("⭐ صحیح پھل!","⭐ Right fruit!"));
    if(done>=8){draw();this.win();return}}
   else{this.beep(420);this.say(this.L("یہ پھل یہاں نہیں، دوسرا دیکھو","Not this fruit here, try another"))}
   draw()})})};
 let filled=new Set();draw()};
KG.minesGentle=function(){let found=0;const total=10,cells=this.mix(Array.from({length:25},(_,i)=>i<total?"⭐":i<13?"🦔":"🌸"));
 this.board(this.L("🦔 پھول دباؤ، ستارے تلاش کرو!","🦔 Tap the flowers and find the stars!"),"count",["🦔","🌸","⭐","🌿"],
 `<div style="display:grid;grid-template-columns:repeat(5,66px);gap:8px;justify-content:center">${cells.map((v,i)=>
  `<button type="button" class="kg-btn kg-mine" data-v="${v}" style="min-height:66px;font-size:2rem">🌿</button>`).join("")}</div>`,box=>{
 box.querySelectorAll(".kg-mine").forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;b.textContent=b.dataset.v;
  if(b.dataset.v==="⭐"){found++;this.beep(900);this.say(this.L("⭐ ستارہ ملا! "+found+" / "+total,"⭐ Star found! "+found+" / "+total));
   if(found>=total)this.win()}
  else if(b.dataset.v==="🦔"){this.beep(500);this.say(this.L("🦔 چھچھوندر ہے! کوئی بات نہیں","🦔 A hedgehog! No problem"))}
  else this.beep(640)})})};
KG.checkersKids=function(){let pieces=new Set([1,3,5,8,10,12]),sel=null,captured=0;
 let foes=new Set([41,43,45,48,50,52]);
 const draw=()=>{let html=`<div style="display:grid;grid-template-columns:repeat(8,42px);gap:3px;justify-content:center">`;
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){const i=r*8+c,dark=(r+c)%2;
   html+=`<button type="button" class="kg-chk" data-i="${i}" style="height:42px;border:2px solid #fff;border-radius:8px;background:${sel===i?"#f6c453":dark?"#b7793f":"#f3d2a2"};font-size:1.5rem;cursor:pointer">${pieces.has(i)?"🔴":foes.has(i)?"🔵":""}</button>`}
  html+="</div>";
  this.board(this.L("🔴 لال مہرہ آگے بڑھاؤ، نیلا پکڑو!","🔴 Move red and capture blue!"),"boxes",["🔴","🔵","⭐","🌈"],html,box=>{
   box.querySelectorAll(".kg-chk").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
    if(pieces.has(i)){sel=i;this.beep(620);draw();return}
    if(sel===null)return;
    const sr=Math.floor(sel/8),sc=sel%8,r=Math.floor(i/8),c=i%8;
    if(r===sr+1&&Math.abs(c-sc)===1&&!foes.has(i)){pieces.delete(sel);pieces.add(i);sel=null;this.beep(760);draw()}
    else if(r===sr+2&&Math.abs(c-sc)===2){const mid=((sr+r)/2)*8+(sc+c)/2;
     if(foes.has(mid)){foes.delete(mid);pieces.delete(sel);pieces.add(i);sel=null;captured++;this.beep(960);
      this.say(this.L("⭐ نیلا پکڑ لیا! "+captured+" / 3","⭐ Captured! "+captured+" / 3"));
      if(captured>=3){draw();this.win();return}draw()}}
    else this.say(this.L("مہرہ ترچھا آگے چلتا ہے","Pieces move diagonally forward"))})})};draw()};
KG.slidingPuzzle=function(){let tiles=[1,2,3,4,5,6,7,0,8],moves=0;
 const em=["","🍎","🍐","🍇","🍓","🍊","🍌","🍉","🥭"];
 const draw=()=>{this.board(this.L("🧩 ٹکڑے سرکا کر ترتیب بناؤ!","🧩 Slide the pieces into order!"),"boxes",["🧩","🍎","⭐","🌈"],
  `<div style="display:grid;grid-template-columns:repeat(3,92px);gap:9px;justify-content:center">${tiles.map((v,i)=>
   `<button type="button" class="kg-btn kg-slide" data-i="${i}" style="min-height:92px;font-size:2.8rem;${v?"":"background:#e5e7eb"}">${em[v]}</button>`).join("")}</div>
   <p class="kg-big">🍎🍐🍇 🍓🍊🍌 🍉🥭</p>`,box=>{
  box.querySelectorAll(".kg-slide").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,z=tiles.indexOf(0);
   const r=Math.floor(i/3),c=i%3,zr=Math.floor(z/3),zc=z%3;
   if(Math.abs(r-zr)+Math.abs(c-zc)===1){[tiles[i],tiles[z]]=[tiles[z],tiles[i]];moves++;this.beep(680);
    if(tiles.join()==="1,2,3,4,5,6,7,8,0"){draw();this.win();return}draw()}
   else this.say(this.L("خالی خانے کے پاس والا ٹکڑا دباؤ","Tap a piece next to the empty box"))})})};draw()};
KG.ballSort=function(){let tubes=[["🔴","🔵","🔴","🔵"],["🔵","🔴","🔵","🔴"],["🟢","🟡","🟢","🟡"],["🟡","🟢","🟡","🟢"],[],[]],sel=null;
 const sorted=()=>tubes.filter(t=>t.length===4&&t.every(x=>x===t[0])).length;
 const draw=()=>{this.board(this.L("🧪 گیندیں رنگ کے حساب سے الگ کرو!","🧪 Sort the balls by colour!"),"boxes",["🔴","🔵","🟢","🟡"],
  `<div style="display:flex;justify-content:center;gap:10px">${tubes.map((t,i)=>
   `<button type="button" class="kg-tube" data-i="${i}" style="width:56px;height:190px;border:4px solid ${sel===i?"#f6c453":"#fff"};border-top:none;border-radius:0 0 24px 24px;background:#ffffff88;display:flex;flex-direction:column-reverse;align-items:center;padding:6px 0;cursor:pointer;font-size:1.9rem;line-height:1.15">${t.map(x=>`<span>${x}</span>`).join("")}</button>`).join("")}</div>`,box=>{
  box.querySelectorAll(".kg-tube").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
   if(sel===null){if(tubes[i].length){sel=i;this.beep(620);draw()}return}
   if(sel===i){sel=null;draw();return}
   const from=tubes[sel],to=tubes[i],ball=from[from.length-1];
   if(to.length<4&&(!to.length||to[to.length-1]===ball)){from.pop();to.push(ball);this.beep(820);
    if(sorted()>=4){sel=null;draw();this.win();return}}
   else{this.beep(430);this.say(this.L("یہ گیند اس رنگ پر نہیں جائے گی","That ball does not go on this colour"))}
   sel=null;draw()})})};draw()};
KG.pipePuzzle=function(){let rot=[1,2,0,3,1,2,3,0,1],done=0;const want=[0,1,2,3,0,1,2,3,0];
 const draw=()=>{this.board(this.L("🔧 پائپ گھماؤ، پانی کا راستہ بناؤ!","🔧 Turn the pipes and make a path!"),"count",["💧","🔧","⭐","🌿"],
  `<p class="kg-big">💧 ➡️ 🌸</p><div style="display:grid;grid-template-columns:repeat(3,92px);gap:9px;justify-content:center">${rot.map((v,i)=>
   `<button type="button" class="kg-btn kg-pipe" data-i="${i}" style="min-height:92px;font-size:3rem;transform:rotate(${v*90}deg);${v===want[i]?"background:#b9f2c8":""}">└</button>`).join("")}</div>`,box=>{
  box.querySelectorAll(".kg-pipe").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
   rot[i]=(rot[i]+1)%4;this.beep(660);
   if(rot.every((v,k)=>v===want[k])){draw();this.win();return}draw()})})};draw()};
KG.bridgeBuild=function(){this.tapAll(this.L("🌉 لکڑیاں رکھو، پل بناؤ!","🌉 Lay the planks and build a bridge!"),"count",
 ["🌉","🌊","⭐","🌳"],Array(10).fill("🪵"),["🌉","⭐","✨","🎉"])};
KG.towerHanoi=function(){let pegs=[[3,2,1],[],[]],sel=null,moves=0;
 const draw=()=>{this.board(this.L("🗼 سارے چھلے آخری کھونٹی پر لے جاؤ!","🗼 Move all rings to the last peg!"),"boxes",["🗼","⭐","🌈","☁️"],
  `<div style="display:flex;justify-content:center;gap:14px">${pegs.map((p,i)=>
   `<button type="button" class="kg-peg" data-i="${i}" style="width:104px;height:190px;border:4px solid ${sel===i?"#f6c453":"#fff"};border-radius:18px;background:#ffffff88;display:flex;flex-direction:column-reverse;align-items:center;padding:8px 0;cursor:pointer">
    ${p.map(d=>`<span style="display:block;width:${34+d*20}px;height:26px;border-radius:99px;background:${["#ef4444","#f6c453","#3b82f6"][d-1]};border:3px solid #fff;margin-top:4px"></span>`).join("")}
    <span style="font-size:1.6rem">🗼</span></button>`).join("")}</div>`,box=>{
  box.querySelectorAll(".kg-peg").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
   if(sel===null){if(pegs[i].length){sel=i;this.beep(620);draw()}return}
   if(sel===i){sel=null;draw();return}
   const disk=pegs[sel][pegs[sel].length-1],top=pegs[i][pegs[i].length-1];
   if(!top||disk<top){pegs[sel].pop();pegs[i].push(disk);moves++;this.beep(820);
    if(pegs[2].length===3){sel=null;draw();this.win();return}}
   else{this.beep(430);this.say(this.L("بڑا چھلہ چھوٹے پر نہیں آئے گا","A big ring cannot go on a small one"))}
   sel=null;draw()})})};draw()};
KG.gomoku=function(){let b=Array(36).fill(""),done=0;
 const line=(i,sym)=>{const r=Math.floor(i/6),c=i%6;
  return[[0,1],[1,0],[1,1],[1,-1]].some(d=>{let n=1;
   [1,-1].forEach(s=>{let rr=r+d[0]*s,cc=c+d[1]*s;
    while(rr>=0&&rr<6&&cc>=0&&cc<6&&b[rr*6+cc]===sym){n++;rr+=d[0]*s;cc+=d[1]*s}});
   return n>=4})};
 const draw=()=>{this.board(this.L("⚫ چار ایک لائن میں لاؤ!","⚫ Get four in a line!"),"boxes",["⚫","⚪","⭐","🌈"],
  `<div style="display:grid;grid-template-columns:repeat(6,56px);gap:6px;justify-content:center">${b.map((v,i)=>
   `<button type="button" class="kg-btn kg-gom" data-i="${i}" style="min-height:56px;font-size:1.9rem">${v}</button>`).join("")}</div>`,box=>{
  box.querySelectorAll(".kg-gom").forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.i;
   if(b[i])return;b[i]="⚫";this.beep(700);
   if(line(i,"⚫")){done++;this.say(this.L("🌟 چار لگ گئے!","🌟 Four in a line!"));
    if(done>=2){draw();this.win();return}b=Array(36).fill("");setTimeout(draw,900);draw();return}
   const empty=b.map((v,k)=>v?null:k).filter(k=>k!==null);
   if(empty.length)b[empty[Math.floor(Math.random()*empty.length)]]="⚪";
   draw()})})};draw()};
KG.colorMemory=function(){const cols=["🔴","🔵","🟢","🟡"];let seq=[],input=[],round=0,showing=true;
 const draw=()=>{this.board(this.L("🎨 رنگوں کی ترتیب یاد رکھو، پھر دباؤ!","🎨 Remember the colours, then tap them!"),"boxes",["🎨","⭐","🌈","☁️"],
  `<p class="kg-big" id="kgSeq">${showing?seq.join(" "):"❓ ".repeat(seq.length)}</p>
   <div>${cols.map((c,i)=>`<button type="button" class="kg-btn kg-cm" data-i="${i}" style="font-size:2.6rem;min-width:82px;min-height:82px">${c}</button>`).join("")}</div>`,box=>{
  box.querySelectorAll(".kg-cm").forEach(b=>b.onclick=()=>{if(showing)return;
   const i=+b.dataset.i;input.push(i);this.beep(560+i*140);
   if(seq[input.length-1]!==i){input=[];this.say(this.L("ترتیب پھر دیکھو","Watch the order again"));
    showing=true;draw();setTimeout(()=>{showing=false;draw()},1600);return}
   if(input.length===seq.length){round++;input=[];this.beep(980);
    if(round>=4){this.win();return}
    seq.push(Math.floor(Math.random()*4));showing=true;draw();
    setTimeout(()=>{showing=false;draw()},1800)}})})};
 seq=[Math.floor(Math.random()*4),Math.floor(Math.random()*4)];
 draw();setTimeout(()=>{showing=false;draw()},2000)};
KG.iSpy=function(){const items=["🦋","🐝","🌸","🍎","🐦","⭐","🌙","🪁","🐢","🌻","🍓","🦉"];
 this.tapAll(this.L("🔎 تصویر میں چھپی چیزیں تلاش کرو!","🔎 Find the hidden things!"),"count",
 ["🔎","🌳","☀️","🌸"],items,["⭐","✨","🎉","💖"])};
KG.spinWheel=function(){let spins=0,angle=0;const prizes=["⭐","🎈","🌸","🍎","🧸","🪁","🎁","🍓"];
 const draw=()=>{this.board(this.L("🎡 پہیہ گھماؤ، تحفہ لو!","🎡 Spin the wheel and get a prize!"),"boxes",["🎡","⭐","🎈","🌈"],
  `<div id="kgWheel" style="width:250px;height:250px;margin:auto;border-radius:50%;border:8px solid #fff;box-shadow:0 10px 22px #0003;
   background:conic-gradient(#ef4444 0 45deg,#f6c453 45deg 90deg,#22c55e 90deg 135deg,#3b82f6 135deg 180deg,#a855f7 180deg 225deg,#ec4899 225deg 270deg,#0ea5b7 270deg 315deg,#f97316 315deg 360deg);
   display:flex;align-items:center;justify-content:center;font-size:3.4rem;transition:transform 1.4s cubic-bezier(.2,.8,.3,1);transform:rotate(${angle}deg)">⭐</div>
   <p style="font-size:2rem">⬇️</p>
   <button type="button" class="kg-btn" id="kgSpin" style="font-size:1.4rem;min-width:190px">🎡 ${this.L("گھماؤ","Spin")}</button>`,box=>{
  box.querySelector("#kgSpin").onclick=()=>{angle+=720+Math.floor(Math.random()*360);spins++;this.beep(760);draw();
   setTimeout(()=>{this.say(this.L("🎁 تحفہ ملا: ","🎁 Prize: ")+prizes[spins%prizes.length]+" ("+spins+" / 6)");
    if(spins>=6)this.win()},1450)}})};draw()};
KG.reactionTap=function(){let round=0,ready=false,go=false,t0=0;
 const draw=()=>{this.board(this.L("⚡ سبز ہو تو فوراً دباؤ!","⚡ Tap fast when it turns green!"),"boxes",["⚡","⭐","🌈","☁️"],
  `<button type="button" id="kgReact" style="width:280px;height:280px;border-radius:50%;border:8px solid #fff;cursor:pointer;
   background:${go?"#22c55e":"#ef4444"};font-size:4rem;box-shadow:0 12px 24px #0003">${go?"🟢":"🔴"}</button>
   <p class="kg-big">${go?this.L("اب دباؤ!","Tap now!"):this.L("رکو… سبز کا انتظار کرو","Wait… watch for green")}</p>`,box=>{
  box.querySelector("#kgReact").onclick=()=>{if(!go){this.say(this.L("ابھی نہیں، سبز ہونے دو","Not yet, wait for green"));return}
   go=false;round++;this.beep(980);
   this.say(this.L("⚡ شاباش! "+round+" / 6","⚡ Well done! "+round+" / 6"));
   if(round>=6){this.win();return}draw();arm()}})};
 const arm=()=>{setTimeout(()=>{go=true;t0=Date.now();draw()},900+Math.random()*2200)};
 draw();arm()};
KG.goFish=function(){const pairs=["🐠","🐢","🦀","🐙","🦋","🌸"];
 let cards=this.mix(pairs.concat(pairs)),open=[],done=0,found=new Set();
 const draw=()=>{this.board(this.L("🃏 ایک جیسی جوڑی تلاش کرو!","🃏 Find the matching pairs!"),"boxes",["🃏","🐠","⭐","🌈"],
  `<div style="display:grid;grid-template-columns:repeat(4,78px);gap:9px;justify-content:center">${cards.map((v,i)=>
   `<button type="button" class="kg-btn kg-fish" data-i="${i}" style="min-height:84px;font-size:2.5rem;${found.has(i)?"background:#b9f2c8":""}">${found.has(i)||open.includes(i)?v:"🃏"}</button>`).join("")}</div>`,box=>{
  box.querySelectorAll(".kg-fish").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
   if(found.has(i)||open.includes(i)||open.length>=2)return;open.push(i);this.beep(680);draw();
   if(open.length===2){const[a,c]=open;
    if(cards[a]===cards[c]){found.add(a);found.add(c);done++;open=[];this.beep(940);
     this.say(this.L("⭐ جوڑی مل گئی! "+done+" / 6","⭐ Pair found! "+done+" / 6"));
     if(done>=6){setTimeout(()=>{draw();this.win()},400);return}setTimeout(draw,350)}
    else setTimeout(()=>{open=[];draw()},850)}})})};draw()};
KG.virtualPet=function(){this.tapAll(this.L("🐶 چھوٹے دوست کی دیکھ بھال کرو!","🐶 Take care of your little friend!"),"count",
 ["🐶","❤️","⭐","🌸"],["🍎","💧","🛁","🎾","🛏️","🧸","🚶","🎀","🍌","🥛","🧼","💖"],
 ["😋","😊","🫧","🎉","😴","🥰","🌳","✨","😋","😊","🫧","💖"])};
KG.iceCreamMaker=function(){let round=0;const orders=[["🍦","🍓","🍫"],["🍦","🥭","🌸"],["🍦","🍫","🍓"],["🍦","🌸","🥭"],["🍦","🍓","🌸"],["🍦","🥭","🍫"]];
 const draw=()=>{if(round>=orders.length){this.win();return}
  let step=0;const order=orders[round];
  this.board(this.L("🍦 آرڈر دیکھو، ویسا ہی آئس کریم بناؤ!","🍦 Look at the order and make the ice cream!"),"boxes",["🍦","🍓","⭐","🌈"],
  `<p class="kg-big" style="font-size:2.6rem">${order.join(" ")}</p>
   <div>${["🍦","🍓","🍫","🥭","🌸"].map(x=>`<button type="button" class="kg-btn kg-ice" data-x="${x}" style="font-size:2.5rem">${x}</button>`).join("")}</div>
   <p class="kg-big" id="kgMade"></p>`,box=>{
  box.querySelectorAll(".kg-ice").forEach(b=>b.onclick=()=>{const x=b.dataset.x;
   if(x===order[step]){step++;this.beep(760+step*80);
    box.querySelector("#kgMade").textContent=order.slice(0,step).join(" ");
    if(step>=order.length){round++;this.say(this.L("🍦 بن گیا! "+round+" / 6","🍦 Made it! "+round+" / 6"));
     setTimeout(draw,650)}}
   else{this.beep(430);this.say(this.L("آرڈر پھر دیکھو","Look at the order again"))}})})};draw()};


Practice.kidsGift=function(i){i=+i||0;/* ٹیسٹ: تحفہ بھی کھلا */const act=kidsAct(i);
 setTimeout(()=>KG.start(i),0);
 return `<main class="kids-home kw"><div class="kw-sign small"><span class="kw-leaf">⭐</span><div><h1>🎁 ${S.lang==="ur"?act[1]:act[2]}</h1><p>${S.lang==="ur"?"کھیلو اور ستارے جیتو":"Play and win stars"}</p></div><span class="kw-leaf flip">⭐</span></div><div class="kw-navrow">${kidsNavBtns("kidsGames")}<button type="button" class="kw-navbtn home" onclick="go('learn','kids')">🏠 ${S.lang==="ur"?"بچوں کی دنیا — ہوم":"Children's World — Home"}</button></div>
 <section class="card kw-gamecard" style="text-align:center"><div id="kgame"></div><p id="kgMsg" class="kids-pace" aria-live="polite"></p></section></main>`};

/* ===== v200: ساری گیمیں چلتی ہوئی کینوس گیمیں — ہمارا اپنا کوڈ، اپنا ڈیزائن =====
   علی کی شکایت: گیمیں پرانے طریقے سے کھڑی دبانے والی چل رہی تھیں، ویڈیو جیسی نہیں۔
   اب ہر گیم میں مسلسل حرکت ہے: چیزیں اڑتی/گرتی/اچھلتی/تیرتی ہیں، کشش (gravity)،
   اچھال (bounce)، گھسیٹنے پر اسپرنگ، نشانہ، رفتار — سب requestAnimationFrame پر۔
   لیول وہی: ایک لفظ کے نیچے لیول 1، اگلا لفظ لیول 2، اگلا لیول 3؛ رفتار لیول سے بڑھتی ہے۔
   تحفہ ملنے پر گیم خود دوبارہ شروع، سزا/ڈانٹ کوئی نہیں، اردو/انگلش دونوں۔ */
const KG2={
 cols:["#ef4444","#f97316","#f6c453","#22c55e","#0ea5b7","#3b82f6","#a855f7","#ec4899"],
 clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
 dist:(x1,y1,x2,y2)=>Math.hypot(x2-x1,y2-y1),
 rnd:(a,b)=>a+Math.random()*(b-a),
 pick:a=>a[Math.floor(Math.random()*a.length)],
 shuffle:a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]),
 letters(){try{return KG.letters()}catch(e){return "ابتثجحخدذرزسشصضطظعغفقكلمنهوي".split("")}},
 act(k){try{return KIDS_ACTS[k]}catch(e){return ["🎮","گیم","Game"]}},
 /* پس منظر: ہر گیم میں حرکت — بادل سرکتے، ستارے چمکتے، پہاڑی لہراتی، بلبلے اٹھتے */
 bg(ctx,A,t,k){
  const pals=[["#69c7ff","#dff8ff","#57b368"],["#1b7f9e","#7ed0ff","#0d4d6e"],["#ffd9a0","#fff3d6","#8fe3a8"],
   ["#20306e","#4b3f8f","#2c1f57"],["#ffe3f1","#fff6d9","#ffb3d9"],["#b8ecff","#eaffd9","#39b36b"]];
  const p=pals[Math.abs(k)%pals.length],g=ctx.createLinearGradient(0,0,0,440);
  g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);ctx.fillStyle=g;ctx.fillRect(0,0,360,440);
  const night=Math.abs(k)%pals.length===3;
  if(night){for(let i=0;i<36;i++){const x=(i*47)%360,y=(i*31)%240;
    ctx.globalAlpha=.45+.55*Math.abs(Math.sin(t*2+i));A.circ(x,y,2.2,"#fff")}ctx.globalAlpha=1;A.emo("🌙",316,48,42)}
  else{A.emo("☀️",322,44,40);
   for(let i=0;i<4;i++){const x=((i*113+t*(12+i*5))%440)-40,y=38+i*34;
    ctx.globalAlpha=.92;A.emo("☁️",x,y,40+i*5)}ctx.globalAlpha=1}
  ctx.fillStyle=p[2];ctx.beginPath();ctx.moveTo(0,440);
  for(let x=0;x<=360;x+=20)ctx.lineTo(x,402+Math.sin(x/46+t*1.6)*7);
  ctx.lineTo(360,440);ctx.closePath();ctx.fill();
  for(let i=0;i<7;i++){const x=(i*59+18)%360,y=440-((t*26+i*63)%430);
   ctx.globalAlpha=.35;A.circ(x,y,4+(i%3)*2,"#ffffff")}ctx.globalAlpha=1;
 },
 hud(ctx,A,score,need){
  A.rr(8,6,96,42,11,"#173b3fd9");A.txt("⭐ SCORE",56,22,11,"#aee6ff");
  A.txt(score+" / "+need,56,42,18,"#fff");
  A.rr(256,6,96,42,11,"#173b3fd9");A.txt(A.L("لیول","LEVEL"),304,22,11,"#fde68a");
  A.txt(String(A.level),304,42,18,"#fff");
 },
 pill(ctx,A,text,x,y,size,bg,fg){
  ctx.font="900 "+(size||17)+"px system-ui";const w=ctx.measureText(text).width+30;
  A.rr(x-w/2,y-17,w,34,17,bg||"#ffffffee");A.txt(text,x,y+6,size||17,fg||"#173b3f");return w;
 },
 orb(ctx,A,x,y,r,color,label,size){
  A.circ(x,y+4,r,"#00000026");A.circ(x,y,r,color);
  ctx.globalAlpha=.55;A.circ(x-r*.34,y-r*.38,r*.28,"#ffffff");ctx.globalAlpha=1;
  if(label!=null)A.txt(label,x,y+(size||24)*.36,size||24,"#fff");
 },
 fx(){const list=[];
  return{
   burst(x,y,n,emojis){for(let i=0;i<(n||14);i++){const a=Math.random()*6.28,v=KG2.rnd(60,260);
     list.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,g:520,life:KG2.rnd(.5,1),
      e:emojis?KG2.pick(emojis):null,c:KG2.pick(KG2.cols),r:KG2.rnd(3,7),rot:Math.random()*6})}},
   trail(x,y,c){list.push({x,y,vx:KG2.rnd(-24,24),vy:KG2.rnd(-50,-8),g:-30,life:.55,e:null,c:c||"#fff",r:KG2.rnd(3,6),rot:0})},
   step(dt){for(let i=list.length-1;i>=0;i--){const p=list[i];p.life-=dt;
     if(p.life<=0){list.splice(i,1);continue}
     p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=dt*7}},
   draw(ctx,A){list.forEach(p=>{ctx.globalAlpha=Math.min(1,p.life*1.8);
     if(p.e)A.emo(p.e,p.x,p.y,20);else{A.circ(p.x,p.y,p.r,p.c)}
     ctx.globalAlpha=1})}
  }},
 /* عمومی کینوس گیم: پس منظر + ذرات + ہدایت خودکار */
 game(cfg,setup){
  const act=this.act(cfg.k),title=act[0]+" "+KG.L(act[1],act[2]);
  KG.canvasGame(title,cfg.scene||"count",cfg.decor||[act[0],"⭐","🎈","🌈"],(ctx,A)=>{
   const fx=this.fx(),g=setup(ctx,A,fx)||{};
   return{
    down:(x,y)=>{if(g.down)g.down.call(KG2,x,y)},
    move:(x,y,d)=>{if(g.move)g.move.call(KG2,x,y,d)},
    up:(x,y)=>{if(g.up)g.up.call(KG2,x,y)},
    step(dt,t){fx.step(dt);if(g.step)g.step.call(KG2,dt,t)},
    draw(t){KG2.bg(ctx,A,t,cfg.k);if(g.draw)g.draw.call(KG2,t);fx.draw(ctx,A);
     if(cfg.instr)KG2.pill(ctx,A,cfg.instr,180,418,15,"#173b3fd9","#fff")}
   };
  });
 },
 sayGood(A,score,need){A.say(A.L("⭐ شاباش! "+score+" / "+need,"⭐ Well done! "+score+" / "+need))},
 sayTry(A){A.say(A.L("اچھی کوشش! پھر دیکھو","Good try! Look again"))},
};

/* ---------- مواد: ترتیب / انتخاب / گھسیٹنا / اڑتی چیزیں ---------- */
KG2.seqData=function(k){
 const L=(ur,en)=>KG.L(ur,en);
 const S={
 10:[1,2,3,4,5,6,7,8].map(n=>["⭐",String(n)]),
 14:"بسم اللہ".replace(/\s/g,"").split("").map(c=>[c,c]),
 16:[["💧",L("ہاتھ دھوؤ","Wash hands")],["👄",L("کلی کرو","Rinse mouth")],["👃",L("ناک صاف کرو","Clean nose")],
     ["🙂",L("چہرہ دھوؤ","Wash face")],["💪",L("بازو دھوؤ","Wash arms")],["🧕",L("سر کا مسح","Wipe head")],
     ["👂",L("کانوں کا مسح","Wipe ears")],["🦶",L("پاؤں دھوؤ","Wash feet")]],
 17:[["🧍",L("کھڑے ہو","Stand")],["🙌",L("تکبیر","Takbir")],["📖",L("قراءت","Recite")],["🙇",L("رکوع","Ruku")],
     ["🧎",L("سجدہ","Sujud")],["🪑",L("تشہد","Tashahhud")],["👋",L("سلام","Salam")]],
 28:["محرم","صفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب","شعبان","رمضان","شوال","ذوالقعدہ","ذوالحجہ"]
     .map((m,i)=>["🌙",(i+1)+" "+m]),
 29:[["🌿","آدم"],["🚢","نوح"],["🕋","ابراہیم"],["🐑","اسماعیل"],["🌙","یوسف"],["📜","موسیٰ"],["✨","عیسیٰ"],["🕌","محمد ﷺ"]],
 55:[["🐭",L("چھوٹا","Small")],["🐱",""],["🐶",""],["🐴",""],["🐘",L("بڑا","Big")]],
 56:["🔴","🔵","🟢","🔴","🔵","🟢","🔴","🔵","🟢"].map(e=>[e,""]),
 81:[["☀️",""],["🌑",""],["🟠",""],["🌍",""],["🔴",""],["🪐",""],["🟡",""],["🔵",""]],
 93:[["🥚",""],["🐛",""],["🌿",""],["🛖",""],["🦋",""],["🌸",""]],
 96:[["🐶",""],["💧",""],["🧴",""],["🫧",""],["🚿",""],["🧺",""],["🎀",""]],
 100:[["🌰",""],["🕳️",""],["💧",""],["☀️",""],["🌱",""],["🌿",""],["🌸",""]],
 109:[["👶",""],["🍼",""],["🧸",""],["🎵",""],["🛏️",""],["🌙",""]],
 150:[["🍦",""],["🍓",""],["🍫",""],["🍦",""],["🥭",""],["🌸",""]],
 };
 return S[k]||S[10];
};
KG2.choiceData=function(k){
 const L=(ur,en)=>KG.L(ur,en),lt=this.letters();
 if(k===79||k===90){const r=[];for(let n=0;n<10;n++){const a=lt[(n*3)%lt.length],b=lt[(n*3+1)%lt.length],c=lt[(n*3+2)%lt.length];
   r.push(k===79?[a+" "+b+" ?",[c,a,b],0]:[a+" ← ?",[b,lt[(n*3+5)%lt.length],lt[(n*3+8)%lt.length]],0])}return r}
 if(k===82)return[1,2,3,4,5,6,7,8].map(n=>[n+" + ? = 10",[String(10-n),String(Math.min(9,11-n)),String(Math.max(0,9-n))],0]);
 if(k===88)return[["🐘","🐭"],["🦁","🐱"],["🐳","🐠"],["🌳","🌱"],["🏠","⛺"],["🚌","🚲"],["🍉","🍓"]]
   .map(p=>[L("بڑا کون سا ہے؟","Which is bigger?"),p,0]);
 const R={
 11:[["🍽️",["بسم اللہ","🏃","📱"],0],["🤲",["😊","😠","🙈"],0],["🕌",["🧎","🎮","😴"],0],
     ["📖",["👂","🙉","🏃"],0],["🧼",["💧","🍬","🎈"],0],["👵",["🤝","🏃","😠"],0],
     ["🌙",["🤲","📱","🎮"],0],["🍎",["🤲","🏃","🙈"],0]],
 21:[["😊 "+L("مسکراہٹ","Smile"),["❤️","😠","🌧️"],0],["🧼 "+L("صفائی","Cleanliness"),["✨","🗑️","🌑"],0],
     ["🤲 "+L("دعا","Dua"),["🕌","🎮","📱"],0],["📖 "+L("علم","Knowledge"),["🌟","😴","🎈"],0],
     ["🤝 "+L("سلام","Salam"),["👋","🏃","🙈"],0],["💧 "+L("پانی","Water"),["🤲","🗑️","😠"],0]],
 24:[["🐘",["🐘","🐭","🐠"],0],["🐦",["🐦","🐳","🦁"],0],["🐜",["🐜","🐘","🦋"],0],
     ["🐝",["🐝","🐶","🐠"],0],["🐳",["🐳","🐦","🐱"],0],["🐴",["🐴","🐜","🦉"],0]],
 36:[["🐶",["🐶","🐱","🐮"],0],["🐱",["🐱","🐶","🦁"],0],["🐮",["🐮","🐴","🐔"],0],
     ["🦁",["🦁","🐭","🐸"],0],["🐔",["🐔","🦉","🐠"],0],["🐸",["🐸","🐶","🐝"],0],
     ["🦉",["🦉","🐔","🐱"],0],["🐴",["🐴","🐮","🦁"],0]],
 66:[["🦋",["🦋","🐝","🌸"],0],["🍎",["🍎","🍐","🍊"],0],["🚗",["🚗","🚌","🚲"],0],
     ["🌙",["🌙","⭐","☀️"],0],["🐠",["🐠","🐟","🦀"],0],["🎈",["🎈","🪁","🧸"],0]],
 92:[["☀️",["🕶️","🧣","🧤"],0],["🌧️",["☂️","🕶️","👒"],0],["❄️",["🧤","👒","🩴"],0],
     ["🌬️",["🧣","🕶️","☂️"],0],["☀️",["👒","🧤","🧣"],0],["🌧️",["🧥","🕶️","👒"],0]],
 99:[["👃",[L("ناک","Nose"),L("آنکھ","Eye"),L("کان","Ear")],0],
     ["👁️",[L("آنکھ","Eye"),L("منہ","Mouth"),L("ہاتھ","Hand")],0],
     ["👂",[L("کان","Ear"),L("ناک","Nose"),L("پاؤں","Foot")],0],
     ["👄",[L("منہ","Mouth"),L("دانت","Tooth"),L("آنکھ","Eye")],0],
     ["✋",[L("ہاتھ","Hand"),L("پاؤں","Foot"),L("کان","Ear")],0],
     ["🦶",[L("پاؤں","Foot"),L("ہاتھ","Hand"),L("ناک","Nose")],0]],
 101:[["🐰",["🥕","🍖","🐟"],0],["🐱",["🐟","🥕","🌿"],0],["🐶",["🍖","🍎","🐟"],0],
      ["🐴",["🌿","🍖","🐟"],0],["🐵",["🍌","🥕","🍖"],0],["🐼",["🎋","🐟","🍎"],0],
      ["🐔",["🌽","🍖","🐟"],0],["🐮",["🌿","🐟","🍖"],0]],
 114:[["🇵🇰",[L("پاکستان","Pakistan"),L("ترکیہ","Türkiye"),L("مصر","Egypt")],0],
      ["🇸🇦",[L("سعودی عرب","Saudi Arabia"),L("قطر","Qatar"),L("ملائیشیا","Malaysia")],0],
      ["🇹🇷",[L("ترکیہ","Türkiye"),L("پاکستان","Pakistan"),L("انڈونیشیا","Indonesia")],0],
      ["🇦🇪",[L("متحدہ عرب امارات","UAE"),L("مصر","Egypt"),L("قطر","Qatar")],0],
      ["🇶🇦",[L("قطر","Qatar"),L("سعودی عرب","Saudi Arabia"),L("ترکیہ","Türkiye")],0],
      ["🇪🇬",[L("مصر","Egypt"),L("ملائیشیا","Malaysia"),L("پاکستان","Pakistan")],0]],
 };
 return R[k]||R[11];
};
KG2.dragData=function(k){
 const lt=this.letters();
 if(k===1||k===2){const st=(KG.i*5)%22,p=lt.slice(st,st+6);return p.map(g=>[g,g])}
 const R={
 39:[["🔺","🔺"],["🟦","🟦"],["⭕","⭕"],["⭐","⭐"],["🟩","🟩"],["🔶","🔶"]],
 51:[["🔺","🔺"],["🟦","🟦"],["⭕","⭕"],["❤️","❤️"],["⭐","⭐"],["🟩","🟩"]],
 54:[["🦁","🦁"],["🌳","🌳"],["☀️","☀️"],["🌸","🌸"],["🦋","🦋"],["🐘","🐘"]],
 58:[["🕌","🕌"],["🌙","🌙"],["⭐","⭐"],["🌴","🌴"],["🕊️","🕊️"],["🌸","🌸"]],
 61:[["🐘","🐘"],["🍎","🍎"],["🚗","🚗"],["🦋","🦋"],["🐠","🐠"],["🌸","🌸"]],
 62:[["🦁","🦁"],["🌳","🌳"],["☀️","☀️"],["🌸","🌸"],["🦋","🦋"],["🐘","🐘"]],
 71:[["👕","🧒"],["👖","🧒"],["🧢","🧒"],["👟","🧒"],["🧣","🧒"],["🎒","🧒"]],
 72:[["🦁","🦁"],["🐾","🦁"],["👀","🦁"],["👂","🦁"],["👃","🦁"],["🦷","🦁"]],
 89:[["🐦","🪺"],["🐝","🍯"],["🐠","🌊"],["🐰","🕳️"],["🦆","💧"],["🦉","🌳"]],
 104:[["🔺","🔺"],["🟦","🟦"],["🔶","🔶"],["⭕","⭕"],["🟩","🟩"],["⭐","⭐"]],
 };
 return R[k]||R[61];
};

/* ---------- اڑتی/تیرتی چیزیں پھوڑو/پکڑو ---------- */
KG2.floatGame=function(cfg){
 const k=cfg.k,lt=this.letters();
 const words=["بسم اللہ","الحمد للہ","سبحان اللہ","اللہ اکبر","ماشاء اللہ","ان شاء اللہ","جزاک اللہ","السلام علیکم"];
 const names=["الرحمن","الرحیم","الملک","القدوس","السلام","المؤمن","العزیز","الجبار"];
 const sets={5:["🦉","🌸","🐦","🌙","🪁","🐝","🌻","🍄"],8:null,13:null,15:["🦋","🐝","🌸","🍎","🐦","⭐"],
  23:names,32:["🥚"],33:["🎈"],40:["🫧"],41:["🎈"],42:["🫧"],43:["🥚","🐣"],44:["🎁"],66:null,68:null,
  78:["🍬","🍭","🍫"],83:words,86:["🍎","🐶","🌙","🚗","🌸","🐠","⭐","🍌"],87:["🐠","🐟","🐡","🦀"],
  95:["🏜️"],136:["⭐"],145:["🦋","🐝","🌸","🍎","🐦","⭐","🌙","🪁","🐢","🌻","🍓","🦉"],147:["⭐","🎈","🌸"]};
 const targetMode=[8,13,15,66,68,78,86,145].includes(k);
 const need=targetMode?10:12;
 this.game({...cfg,instr:KG.L("چلتی چیز کو دبا کر پھوڑو!","Tap the moving things to pop them!")},(ctx,A,fx)=>{
  let score=0,won=false,target=null,items=[];
  const labelFor=good=>{
   if(k===8||k===13||k===68)return good?target:this.pick(lt.filter(x=>x!==target));
   if(k===15||k===66)return good?target:this.pick(sets[15].filter(x=>x!==target));
   if(k===145)return good?target:this.pick(sets[145].filter(x=>x!==target));
   if(k===78)return good?target:this.pick(sets[78].filter(x=>x!==target));
   if(k===86)return good?target:this.pick(sets[86].filter(x=>x!==target));
   return this.pick(sets[k]||["⭐","🎈","🌸","🦋"])};
  const spawn=()=>{
   if(targetMode){const pool=(k===8||k===13||k===68)?lt:(sets[k]||sets[15]);
    target=pool[Math.floor(Math.random()*pool.length)]}
   items=[];const n=targetMode?6:7,goodAt=Math.floor(Math.random()*n);
   for(let i=0;i<n;i++){const good=!targetMode||i===goodAt;
    items.push({x:this.rnd(46,314),y:this.rnd(96,348),vx:this.rnd(-1,1)*this.rnd(28,74)*A.spd,
     vy:this.rnd(-1,1)*this.rnd(22,62)*A.spd,r:(k===23||k===83)?42:34,
     label:labelFor(good),good,rot:this.rnd(-.3,.3),vr:this.rnd(-.8,.8),c:this.cols[i%8],ph:Math.random()*6})}};
  spawn();
  return{
   down(x,y){if(won)return;
    for(let i=items.length-1;i>=0;i--){const it=items[i];
     if(this.dist(x,y,it.x,it.y)<it.r+12){
      if(it.good){score++;A.beep(760+score*36);fx.burst(it.x,it.y,16,["⭐","✨","🎈","🌸"]);
       this.sayGood(A,score,need);
       if(score>=need){won=true;fx.burst(180,220,42,["🎉","⭐","🎈","🌸"]);A.win();return}
       if(targetMode)spawn();else items.splice(i,1),items.push({...it,x:this.rnd(46,314),y:400,
        vy:-this.rnd(46,86)*A.spd,label:labelFor(true)})}
      else{it.vx+=(it.x<x?-1:1)*150;it.vy-=110;A.beep(420);this.sayTry(A);
       fx.burst(it.x,it.y,6,["💨"])}
      return}}},
   step(dt,t){items.forEach(it=>{
     it.x+=it.vx*dt+Math.sin(t*2.4+it.ph)*22*dt;it.y+=it.vy*dt;it.rot+=it.vr*dt;
     if(it.x<it.r){it.x=it.r;it.vx=Math.abs(it.vx)}if(it.x>360-it.r){it.x=360-it.r;it.vx=-Math.abs(it.vx)}
     if(it.y<76+it.r){it.y=76+it.r;it.vy=Math.abs(it.vy)}if(it.y>388-it.r){it.y=388-it.r;it.vy=-Math.abs(it.vy)}})},
   draw(t){this.hud(ctx,A,score,need);
    if(targetMode)this.pill(ctx,A,KG.L("یہ تلاش کرو: ","Find this: ")+target,180,72,19,"#f6c453","#173b3f");
    items.forEach(it=>{ctx.save();ctx.translate(it.x,it.y+Math.sin(t*3+it.ph)*4);ctx.rotate(it.rot*.35);
     const txt=(k===23||k===83||k===8||k===13||k===68);
     if(k===33||k===41||k===8||k===68){ctx.fillStyle=it.c;ctx.beginPath();
      ctx.ellipse(0,-6,it.r*.78,it.r,0,0,7);ctx.fill();
      ctx.strokeStyle="#ffffffaa";ctx.lineWidth=2;ctx.beginPath();
      ctx.moveTo(0,it.r-6);ctx.quadraticCurveTo(8,it.r+16,0,it.r+30);ctx.stroke();
      if(txt)A.txt(it.label,0,4,26,"#fff")}
     else if(k===40||k===42){ctx.globalAlpha=.5;A.circ(0,0,it.r,"#bfeaff");ctx.globalAlpha=1;
      ctx.strokeStyle="#fff";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,it.r,0,7);ctx.stroke();
      A.circ(-it.r*.35,-it.r*.4,7,"#ffffffcc")}
     else{this.orb(ctx,A,0,0,it.r,it.c,txt?it.label:null,txt?19:30);
      if(!txt)A.emo(it.label,0,1,40)}
     ctx.restore()})}
  };
 });
};
/* ---------- گرتی چیزیں پکڑو / رنگ ڈبوں میں گھسیٹو ---------- */
KG2.catchGame=function(cfg){
 const k=cfg.k,bins=(k===6||k===67);
 const sets={3:["✏️"],6:null,20:["🌸","⭐","❤️","🌱"],25:["⭐","🤲","🌙"],30:["🪙","💛"],
  32:["🥚"],35:["🍎","🍌","🍇","🍓","🍊"],43:["🥚","🐣"],49:["⭐","🌟"],52:["🍎","🍌","🍇","🍓","🍊"],
  53:["🧸","🚗","⚽","🪁","🎈"],67:null,77:["🪙"],113:["🍎","🥛","🍞","🥚","🧀","🍌","🥕","🍇"]};
 const catcher={3:"🧺",20:"🌱",25:"🏺",30:"📦",32:"🐔",35:"🧺",43:"🧺",49:"🧒",52:"🧺",53:"📦",77:"🧒",113:"🛒"}[k]||"🧺";
 const need=12;
 this.game({...cfg,instr:bins?KG.L("چیز گھسیٹ کر اسی رنگ کے ڈبے میں ڈالو!","Drag it into the same-colour box!")
   :KG.L("انگلی گھسیٹ کر گرتی چیزیں پکڑو!","Drag to catch the falling things!")},(ctx,A,fx)=>{
  let score=0,won=false,cx=180,cvx=0,items=[],acc=0,drag=null;
  const binCols=[["#ef4444","لال","Red"],["#3b82f6","نیلا","Blue"],["#22c55e","ہرا","Green"],["#f6c453","پیلا","Yellow"]];
  const spawn=()=>{const bi=Math.floor(Math.random()*4);
   items.push({x:this.rnd(42,318),y:-34,vx:this.rnd(-26,26),vy:this.rnd(24,60),bi,
    e:bins?["🎈","🐳","🐸","☀️"][bi]:this.pick(sets[k]||["⭐"]),rot:0,vr:this.rnd(-1.6,1.6),ph:Math.random()*6})};
  for(let i=0;i<3;i++){spawn();items[i].y=70+i*90}
  return{
   down(x,y){if(bins){const it=items.find(o=>this.dist(x,y,o.x,o.y)<48);if(it)drag=it}
    else cx=this.clamp(x,44,316)},
   move(x,y,d){if(bins&&drag){drag.x+=(x-drag.x)*.42;drag.y+=(y-drag.y)*.42;
      drag.vx=(x-drag.x)*4;drag.vy=(y-drag.y)*4}
    else if(d)cx=this.clamp(x,44,316)},
   up(x,y){if(bins&&drag){const it=drag;drag=null;
     const bi=Math.floor(this.clamp(x,0,359)/90);
     if(y>330&&bi===it.bi){items.splice(items.indexOf(it),1);score++;A.beep(880);
      fx.burst(x,368,18,["⭐","✨","🎉"]);this.sayGood(A,score,need);spawn();
      if(score>=need&&!won){won=true;A.win()}}
     else{it.vy=-190;it.vx=this.rnd(-70,70);A.beep(430);this.sayTry(A)}}},
   step(dt,t){acc+=dt;if(acc>.95/A.spd&&items.length<5){acc=0;spawn()}
    for(let i=items.length-1;i>=0;i--){const it=items[i];
     if(it!==drag){it.vy+=(bins?150:330)*dt;it.x+=it.vx*dt+Math.sin(t*3+it.ph)*16*dt;
      it.y+=it.vy*dt;it.rot+=it.vr*dt;
      if(it.x<34||it.x>326)it.vx*=-.8;it.x=this.clamp(it.x,34,326)}
     if(!bins&&it.y>356&&it.y<404&&Math.abs(it.x-cx)<58){
      items.splice(i,1);score++;cvx=0;A.beep(780+score*30);
      fx.burst(cx,368,16,["⭐","✨","🌸"]);this.sayGood(A,score,need);spawn();
      if(score>=need&&!won){won=true;fx.burst(180,220,42,["🎉","⭐","🎈"]);A.win()}}
     else if(it.y>452){items.splice(i,1);fx.burst(it.x,428,7,["💨"]);spawn()}}},
   draw(t){this.hud(ctx,A,score,need);
    items.forEach(it=>{ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.rot*.4);
     if(bins)this.orb(ctx,A,0,0,32,binCols[it.bi][0],null);
     A.emo(it.e,0,1,42);ctx.restore();
     if(it.y<60)A.emo("⬇️",it.x,66,20)});
    if(bins){binCols.forEach((b,i)=>{const x=8+i*90;
      A.rr(x,352,80,58,14,b[0]);A.rr(x,352,80,16,8,"#ffffff66");
      A.txt(KG.L(b[1],b[2]),x+40,392,17,"#fff")})}
    else{const bob=Math.sin(t*5)*3;A.emo(catcher,cx,388+bob,66);
     ctx.strokeStyle="#ffffff88";ctx.lineWidth=4;ctx.beginPath();
     ctx.ellipse(cx,414,58,12,0,0,7);ctx.stroke()}}
  };
 });
};

/* ---------- گھسیٹ کر صحیح جگہ پر رکھو (اسپرنگ فزکس) ---------- */
KG2.dragGame=function(cfg){
 const k=cfg.k,pairs=this.dragData(k),need=pairs.length;
 this.game({...cfg,instr:KG.L("نیچے سے اٹھا کر صحیح جگہ پر رکھو!","Drag each one to its right place!")},(ctx,A,fx)=>{
  const targets=pairs.map((p,i)=>({x:62+(i%3)*118,y:118+Math.floor(i/3)*104,label:p[1],done:false}));
  const order=this.shuffle(pairs.map((p,i)=>i));
  const pieces=order.map((pi,i)=>{const hx=42+i*56,hy=356;
   return{pi,label:pairs[pi][0],x:hx,y:hy,hx,hy,vx:0,vy:0,rot:0,done:false,snap:0,c:this.cols[pi%8],ph:i*1.3}});
  let drag=null,score=0,won=false;
  const centerMode=(k===71||k===72);
  if(centerMode)targets.forEach((t,i)=>{const a=i/6*6.28;t.x=180+Math.cos(a)*104;t.y=205+Math.sin(a)*92});
  return{
   down(x,y){const p=[...pieces].reverse().find(o=>!o.done&&this.dist(x,y,o.x,o.y)<46);
    if(p){drag=p;p.vx=p.vy=0;A.beep(560)}},
   move(x,y,d){if(drag&&d){drag.vx=(x-drag.x)*9;drag.vy=(y-drag.y)*9;
     drag.x+=(x-drag.x)*.5;drag.y+=(y-drag.y)*.5;fx.trail(drag.x,drag.y+24,drag.c)}},
   up(x,y){if(!drag)return;const p=drag;drag=null;const t=targets[p.pi];
    if(this.dist(p.x,p.y,t.x,t.y)<62){p.done=true;p.snap=1;t.done=true;score++;
     A.beep(860+score*40);fx.burst(t.x,t.y,20,["⭐","✨","🎉"]);this.sayGood(A,score,need);
     if(score>=need&&!won){won=true;fx.burst(180,220,44,["🎉","⭐","🎈","🌸"]);A.win()}}
    else{A.beep(430);this.sayTry(A)}},
   step(dt,t){pieces.forEach(p=>{
     if(p.done){const tg=targets[p.pi];p.x+=(tg.x-p.x)*Math.min(1,dt*9);
      p.y+=(tg.y-p.y)*Math.min(1,dt*9);p.rot*=.86;return}
     if(p!==drag){ /* اسپرنگ سے گھر واپس، اچھالتا ہوا */
      p.vx+=((p.hx-p.x)*26-p.vx*5.2)*dt;p.vy+=((p.hy-p.y)*26-p.vy*5.2)*dt;
      p.x+=p.vx*dt;p.y+=p.vy*dt}
     p.rot=this.clamp(p.vx*.0009,-.45,.45)})},
   draw(t){this.hud(ctx,A,score,need);
    if(centerMode)A.emo(k===71?"🧒":"🦁",180,205+Math.sin(t*3)*5,104);
    targets.forEach((tg,i)=>{const pulse=1+Math.sin(t*3.4+i)*.05;
     ctx.save();ctx.translate(tg.x,tg.y);ctx.scale(pulse,pulse);
     ctx.strokeStyle=tg.done?"#22c55e":"#ffffff";ctx.lineWidth=4;ctx.setLineDash([9,7]);
     ctx.beginPath();ctx.arc(0,0,42,0,7);ctx.stroke();ctx.setLineDash([]);
     ctx.globalAlpha=tg.done?.18:.42;
     if(centerMode||tg.label.length>2)A.emo(tg.label,0,1,52);else A.txt(tg.label,0,13,42,"#173b3f");
     ctx.globalAlpha=1;ctx.restore()});
    A.rr(8,322,344,76,20,"#8a5527cc");
    pieces.forEach(p=>{ctx.save();
     ctx.translate(p.x,p.y+(p.done||p===drag?0:Math.sin(t*3.6+p.ph)*4));ctx.rotate(p.rot);
     const s=p===drag?1.18:1;ctx.scale(s,s);
     this.orb(ctx,A,0,0,30,p.c,null);
     if(p.label.length>2||/[\u{1F300}-\u{1FAFF}]/u.test(p.label))A.emo(p.label,0,1,42);
     else A.txt(p.label,0,13,38,"#fff");
     ctx.restore()})}
  };
 });
};
/* ---------- ترتیب: چیزیں تیرتی/اچھلتی ہیں، صحیح ترتیب سے دباؤ ---------- */
KG2.seqGame=function(cfg){
 const k=cfg.k,data=this.seqData(k),need=data.length;
 this.game({...cfg,instr:KG.L("چلتی چیزوں کو صحیح ترتیب سے دباؤ!","Tap the moving things in the right order!")},(ctx,A,fx)=>{
  let next=0,score=0,won=false;
  const items=data.map((d,i)=>{const a=i/data.length*6.28;
   return{i,e:d[0],label:d[1],x:180+Math.cos(a)*118,y:228+Math.sin(a)*104,
    vx:this.rnd(-1,1)*this.rnd(24,58)*A.spd,vy:this.rnd(-1,1)*this.rnd(20,50)*A.spd,
    r:data.length>9?29:36,done:false,fly:0,ph:i*1.7,c:this.cols[i%8],
    scale:k===55?.62+i*.17:1}});
  return{
   down(x,y){if(won)return;
    const it=[...items].reverse().find(o=>!o.done&&this.dist(x,y,o.x,o.y)<o.r+14);
    if(!it)return;
    if(it.i===next){it.done=true;it.fly=1;next++;score++;A.beep(700+score*55);
     fx.burst(it.x,it.y,16,["⭐","✨","🌸"]);this.sayGood(A,score,need);
     if(score>=need&&!won){won=true;fx.burst(180,220,44,["🎉","⭐","🎈"]);A.win()}}
    else{it.vx+=(it.x<x?-1:1)*170;it.vy-=120;A.beep(420);this.sayTry(A);
     fx.burst(it.x,it.y,6,["💨"])}},
   step(dt,t){items.forEach(it=>{
     if(it.done){const tx=34+it.i*(292/Math.max(1,need-1||1)),ty=82;
      it.x+=(tx-it.x)*Math.min(1,dt*6);it.y+=(ty-it.y)*Math.min(1,dt*6);return}
     if(k===81){const a=t*.45*A.spd+it.i*.78,rad=52+it.i*13;
      it.x=180+Math.cos(a)*rad*1.18;it.y=232+Math.sin(a)*rad*.82;return}
     it.x+=it.vx*dt;it.y+=it.vy*dt;
     if(it.x<44||it.x>316)it.vx*=-1;if(it.y<126||it.y>366)it.vy*=-1;
     it.x=this.clamp(it.x,44,316);it.y=this.clamp(it.y,126,366)})},
   draw(t){this.hud(ctx,A,score,need);
    A.rr(10,58,340,48,16,"#ffffffcc");
    items.filter(o=>o.done).forEach(it=>A.emo(it.e,it.x,it.y,30));
    if(k===100){const s=.55+score*.13;A.emo(score>=need?"🌸":score>3?"🌿":"🌱",180,382,74*s)}
    items.filter(o=>!o.done).forEach(it=>{
     ctx.save();ctx.translate(it.x,it.y+Math.sin(t*3.4+it.ph)*4);
     ctx.scale(it.scale,it.scale);
     this.orb(ctx,A,0,0,it.r,it.c,null);
     if(it.e.length>2||/[\u{1F300}-\u{1FAFF}]/u.test(it.e))A.emo(it.e,0,1,42);
     else A.txt(it.e,0,13,36,"#fff");
     ctx.restore();
     if(it.label)this.pill(ctx,A,it.label,it.x,it.y+it.r+15,13,"#ffffffdd")})}
  };
 });
};
/* ---------- انتخاب: جواب والے گولے تیرتے ہیں ---------- */
KG2.choiceGame=function(cfg){
 const k=cfg.k,rounds=this.choiceData(k),need=8;
 this.game({...cfg,instr:k===36?KG.L("اوپر آواز سنو، صحیح جانور دباؤ!","Hear the sound, tap the right animal!")
   :KG.L("صحیح جواب والا چلتا گولہ دباؤ!","Tap the moving ball with the right answer!")},(ctx,A,fx)=>{
  let round=0,score=0,won=false,opts=[],prompt="",fly=null;
  const pitches=[392,440,494,523,587,659,784,880];
  const setup=()=>{const r=rounds[round%rounds.length];prompt=r[0];
   opts=this.shuffle(r[1].map((label,i)=>({label,good:i===r[2]}))).map((o,i)=>({...o,
    x:74+i*(212/Math.max(1,r[1].length-1||1)),y:this.rnd(252,338),
    vx:this.rnd(-1,1)*this.rnd(26,60)*A.spd,vy:this.rnd(-1,1)*this.rnd(20,48)*A.spd,
    r:o.label.length>5?46:40,c:this.cols[(round+i)%8],ph:i*2.1}))};
  setup();
  return{
   down(x,y){if(won||fly)return;
    if(k===36&&this.dist(x,y,180,138)<66){
     const idx=rounds[round%rounds.length][0].codePointAt(0)%8;
     A.beep(pitches[idx]);setTimeout(()=>A.beep(pitches[idx]*1.25),190);return}
    const o=[...opts].reverse().find(o=>this.dist(x,y,o.x,o.y)<o.r+14);
    if(!o)return;
    if(o.good){fly={...o,t:0};score++;A.beep(860+score*36);
     fx.burst(o.x,o.y,18,["⭐","✨","🎉"]);this.sayGood(A,score,need)}
    else{o.vx+=(o.x<x?-1:1)*190;o.vy-=130;A.beep(420);this.sayTry(A)}},
   step(dt,t){opts.forEach(o=>{o.x+=o.vx*dt;o.y+=o.vy*dt;
     if(o.x<52||o.x>308)o.vx*=-1;if(o.y<212||o.y>366)o.vy*=-1;
     o.x=this.clamp(o.x,52,308);o.y=this.clamp(o.y,212,366)});
    if(fly){fly.t+=dt*1.7;fly.x+=(180-fly.x)*dt*7;fly.y+=(138-fly.y)*dt*7;
     fx.trail(fly.x,fly.y,fly.c);
     if(fly.t>=1){fly=null;round++;
      if(score>=need&&!won){won=true;fx.burst(180,220,44,["🎉","⭐","🎈"]);A.win()}
      else setup()}}},
   draw(t){this.hud(ctx,A,score,need);
    const bob=Math.sin(t*3.2)*6;
    this.orb(ctx,A,180,138+bob,58,"#ffffff",null);
    if(prompt.length>3&&!/[\u{1F300}-\u{1FAFF}]/u.test(prompt))
     this.pill(ctx,A,prompt,180,138+bob,20,"#f6c453");
    else A.emo(prompt,180,139+bob,prompt.length>2?52:62);
    if(k===36)A.emo("🔊",246,92+bob,34);
    opts.forEach(o=>{if(fly&&o.good)return;
     ctx.save();ctx.translate(o.x,o.y+Math.sin(t*3.6+o.ph)*4);
     this.orb(ctx,A,0,0,o.r,o.c,null);
     if(o.label.length>2&&!/[\u{1F300}-\u{1FAFF}]/u.test(o.label))
      A.txt(o.label,0,6,o.label.length>7?15:19,"#fff");
     else if(/[\u{1F300}-\u{1FAFF}]/u.test(o.label))A.emo(o.label,0,1,44);
     else A.txt(o.label,0,12,36,"#fff");
     ctx.restore()});
    if(fly){this.orb(ctx,A,fly.x,fly.y,fly.r,fly.c,null);
     A.emo(fly.label,fly.x,fly.y,42)}}
  };
 });
};

/* ---------- رنگ بھرنا: چھینٹے، برش کی لکیر، مہریں، اسٹیکر ---------- */
KG2.paintGame=function(cfg){
 const k=cfg.k;
 const big={4:"🕌",34:"🎨",37:"🦋",45:"⭐",46:"🎨",47:"🕌",57:"🦄",63:"🌸",64:"🌸",65:"🕌",70:"❤️"}[k]||"🌸";
 const need=(k===46||k===47)?16:12;
 this.game({...cfg,instr:KG.L("رنگ چنو، انگلی گھسیٹ کر رنگ بھرو!","Pick a colour and drag to paint!")},(ctx,A,fx)=>{
  let score=0,won=false,color=this.cols[3],splashes=[],stamps=[],drawing=false,last=null,distDrawn=0;
  const regions=Array.from({length:12},(_,i)=>{const a=i/12*6.28;
   return{x:180+Math.cos(a)*(i%2?62:104),y:212+Math.sin(a)*(i%2?54:92),r:i%2?30:38,
    n:(i%4)+1,fill:null,ph:i}});
  const fog=Array.from({length:24},(_,i)=>({x:42+(i%6)*56,y:104+Math.floor(i/6)*62,clear:false}));
  const pixels=Array.from({length:35},(_,i)=>({x:82+(i%7)*33,y:118+Math.floor(i/7)*38,fill:null}));
  const paletteY=392;
  const gain=(x,y,c)=>{if(won)return;score++;A.beep(680+score*34);
   fx.burst(x,y,12,["🎨","✨","⭐"]);this.sayGood(A,Math.min(score,need),need);
   if(score>=need){won=true;fx.burst(180,212,46,["🎉","🎨","⭐","🌸"]);A.win()}};
  const paintAt=(x,y)=>{
   if(k===47){let changed=false;fog.forEach(f=>{if(!f.clear&&this.dist(x,y,f.x,f.y)<52){
      f.clear=true;changed=true}});if(changed)gain(x,y);return}
   if(k===70){const p=pixels.find(p=>!p.fill&&this.dist(x,y,p.x,p.y)<24);
     if(p){p.fill=color;gain(x,y)}return}
   if(k===64){const a=Math.atan2(y-212,x-180),idx=Math.round(((a+6.28)%6.28)/6.28*12)%12;
     const r=regions[idx];if(r&&!r.fill){r.fill=color;regions[(idx+6)%12].fill=color;gain(x,y)}return}
   if(k===63){const r=regions.find(r=>!r.fill&&this.dist(x,y,r.x,r.y)<r.r+8);
     if(r){if(r.n===this.cols.indexOf(color)%4+1){r.fill=color;gain(x,y)}
      else{A.beep(430);A.say(KG.L("نمبر "+r.n+" والا رنگ چنو","Pick colour number "+r.n))}}return}
   if(k===34){splashes.push({x,y,r:this.rnd(18,34),c:color,vy:36,life:1});
     if(splashes.length%2===0)gain(x,y);return}
   const r=regions.find(r=>!r.fill&&this.dist(x,y,r.x,r.y)<r.r+10);
   if(r){r.fill=color;gain(x,y)}
   else if(k===46||k===37){splashes.push({x,y,r:this.rnd(10,20),c:color,vy:22,life:1})}};
  return{
   down(x,y){if(y>paletteY-30){const i=Math.floor(this.clamp(x,0,359)/45);
      color=this.cols[i%8];A.beep(620+i*40);fx.burst(x,paletteY,8,["🎨"]);return}
    drawing=true;last=[x,y];
    if(k===45||k===65){stamps.push({x,y,e:this.pick(["⭐","🌸","🎈","🦋","❤️","🌙"]),s:0,rot:this.rnd(-.4,.4)});
     gain(x,y);return}
    paintAt(x,y)},
   move(x,y,d){if(!d||!drawing||y>paletteY-24)return;
    if(last)distDrawn+=this.dist(x,y,last[0],last[1]);
    fx.trail(x,y,color);
    if(k===46){splashes.push({x,y,r:13,c:color,vy:8,life:1});
     if(distDrawn>score*190+160)gain(x,y)}
    else paintAt(x,y);
    last=[x,y]},
   up(){drawing=false;last=null},
   step(dt,t){splashes.forEach(s=>{s.y+=s.vy*dt;s.vy+=130*dt;s.life-=dt*.22});
    splashes=splashes.filter(s=>s.life>0&&s.y<430);
    stamps.forEach(s=>s.s=Math.min(1,s.s+dt*4))},
   draw(t){this.hud(ctx,A,Math.min(score,need),need);
    if(k===70){pixels.forEach(p=>{A.rr(p.x-15,p.y-15,30,30,7,p.fill||"#ffffffcc")});
     A.emo("❤️",180,92,40)}
    else if(k===47){A.emo(big,180,212+Math.sin(t*2.6)*5,190);
     fog.forEach(f=>{if(!f.clear){ctx.globalAlpha=.88;A.circ(f.x,f.y,34,"#dbeafe");
       A.emo("☁️",f.x,f.y,44);ctx.globalAlpha=1}})}
    else{A.emo(big,180,212+Math.sin(t*2.6)*5,k===46?120:168);
     regions.forEach((r,i)=>{ctx.globalAlpha=r.fill?.92:.34;
      A.circ(r.x,r.y+Math.sin(t*3+r.ph)*3,r.r,r.fill||"#ffffff");ctx.globalAlpha=1;
      if(k===63)A.txt(String(r.n),r.x,r.y+7,22,"#173b3f")})}
    splashes.forEach(s=>{ctx.globalAlpha=Math.max(0,s.life);A.circ(s.x,s.y,s.r,s.c);
     A.circ(s.x+s.r*.5,s.y+s.r*.7,s.r*.35,s.c);ctx.globalAlpha=1});
    stamps.forEach(s=>{ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.rot);
     ctx.scale(s.s,s.s);A.emo(s.e,0,0,52);ctx.restore()});
    this.cols.forEach((c,i)=>{const x=23+i*45,y=paletteY+Math.sin(t*3.4+i)*3;
     this.orb(ctx,A,x,y,color===c?21:17,c,k===63?String(i%4+1):null,16);
     if(color===c){ctx.strokeStyle="#173b3f";ctx.lineWidth=4;
      ctx.beginPath();ctx.arc(x,y,25,0,7);ctx.stroke()}})}
  };
 });
};
/* ---------- یادداشت کارڈ: الٹنے کی حرکت ---------- */
KG2.memoryGame=function(cfg){
 const k=cfg.k,flash=(k===69||k===144);
 const pairs=k===9?this.letters().slice(0,6):["🐠","🐢","🦀","🐙","🦋","🌸"];
 this.game({...cfg,instr:flash?KG.L("چمکتی ترتیب یاد کرو، پھر ویسے ہی دباؤ!","Watch the flashing order, then tap it!")
   :KG.L("کارڈ الٹو، جوڑیاں ملاؤ!","Flip the cards and match pairs!")},(ctx,A,fx)=>{
  let score=0,won=false;
  if(flash){const cols=this.cols.slice(0,4);let seq=[],input=[],round=0,showT=0,showing=true;
   const newRound=()=>{seq=Array.from({length:3+round},()=>Math.floor(Math.random()*4));
    input=[];showing=true;showT=0};
   newRound();
   return{
    down(x,y){if(showing||won)return;
     const i=cols.findIndex((c,j)=>this.dist(x,y,66+(j%2)*228,168+Math.floor(j/2)*142)<58);
     if(i<0)return;A.beep(520+i*110);fx.burst(x,y,10,["⭐","✨"]);
     if(i===seq[input.length]){input.push(i);
      if(input.length===seq.length){round++;score=round;this.sayGood(A,score,4);
       if(round>=4){won=true;fx.burst(180,220,44,["🎉","⭐","🎈"]);A.win()}
       else setTimeout(newRound,650)}}
     else{input=[];A.beep(420);this.sayTry(A);setTimeout(newRound,650)}},
    step(dt){if(showing){showT+=dt;
      if(showT>seq.length*.72+.5)showing=false}},
    draw(t){this.hud(ctx,A,score,4);
     this.pill(ctx,A,showing?KG.L("👀 دیکھو…","👀 Watch…"):KG.L("👆 اب تم دباؤ","👆 Your turn"),180,76,18,"#f6c453");
     cols.forEach((c,j)=>{const x=66+(j%2)*228,y=168+Math.floor(j/2)*142;
      const active=showing&&seq[Math.floor(showT/.72)]===j;
      const s=active?1.22:1+Math.sin(t*3+j)*.03;
      ctx.save();ctx.translate(x,y);ctx.scale(s,s);
      this.orb(ctx,A,0,0,54,c,active?"⭐":"🎈",30);ctx.restore()})}
   };
  }
  let cards=this.shuffle(pairs.concat(pairs).map((e,i)=>({e,id:i})))
   .map((c,i)=>({...c,x:52+(i%4)*86,y:126+Math.floor(i/4)*104,flip:0,open:false,done:false,ph:i}));
  let open=[],lock=0;const need=6;
  return{
   down(x,y){if(won||lock>0)return;
    const c=cards.find(c=>!c.done&&!c.open&&Math.abs(x-c.x)<40&&Math.abs(y-c.y)<48);
    if(!c)return;c.open=true;A.beep(660);open.push(c);
    if(open.length===2){const[a,b]=open;
     if(a.e===b.e){a.done=b.done=true;open=[];score++;A.beep(920);
      fx.burst(a.x,a.y,14,["⭐","✨"]);fx.burst(b.x,b.y,14,["⭐","✨"]);
      this.sayGood(A,score,need);
      if(score>=need){won=true;fx.burst(180,220,44,["🎉","⭐","🎈"]);A.win()}}
     else{lock=.85;A.beep(430);this.sayTry(A)}}},
   step(dt){cards.forEach(c=>{const target=c.open||c.done?1:0;
     c.flip+=(target-c.flip)*Math.min(1,dt*9)});
    if(lock>0){lock-=dt;if(lock<=0){open.forEach(c=>c.open=false);open=[]}}},
   draw(t){this.hud(ctx,A,score,need);
    cards.forEach(c=>{const bob=Math.sin(t*3+c.ph)*3,sx=Math.max(.08,Math.abs(c.flip*2-1));
     ctx.save();ctx.translate(c.x,c.y+bob);ctx.scale(sx,1);
     A.rr(-38,-46,76,92,16,c.done?"#b9f2c8":c.flip>.5?"#fff7d6":"#7c5cd6");
     ctx.strokeStyle="#fff";ctx.lineWidth=4;ctx.strokeRect(-38,-46,76,92);
     if(c.flip>.5){if(c.e.length>2||/[\u{1F300}-\u{1FAFF}]/u.test(c.e))A.emo(c.e,0,1,48);
      else A.txt(c.e,0,16,46,"#173b3f")}
     else A.txt("؟",0,16,44,"#fff");
     ctx.restore()})}
  };
 });
};
/* ---------- چیزیں اڑ کر بیچ والے کے پاس جائیں ---------- */
KG2.flyGame=function(cfg){
 const k=cfg.k;
 const center={20:"🌱",26:"🧒",80:"🍕",95:"🏜️",97:"🍕",102:"🚜",105:"🚗",106:"🍳",149:"🐶"}[k]||"🧒";
 const sets={20:["🌸","⭐","❤️","💧"],26:["👋","❤️","⭐","🌸"],80:["🍕","🧀","🍅","🌿"],
  95:["🦴","⭐","🐚","💎"],97:["🧀","🍅","🫑","🧅","🍄","🌽"],102:["🐄","🐔","🌾","💧","🥚","🌻"],
  105:["🫧","💧","✨","⭐"],106:["🥕","🍅","🧅","🥔","🧄","🫑","🍄","🌽"],
  149:["🍎","💧","🛁","🎾","🧸","🎀","🍌","🥛"]};
 const need=12;
 this.game({...cfg,instr:KG.L("تیرتی چیز دباؤ، وہ اڑ کر جائے گی!","Tap a floating thing and watch it fly!")},(ctx,A,fx)=>{
  let score=0,won=false,react=0,placed=[];
  let items=Array.from({length:7},(_,i)=>{const a=i/7*6.28;
   return{e:this.pick(sets[k]||sets[26]),x:180+Math.cos(a)*126,y:218+Math.sin(a)*112,
    vx:this.rnd(-34,34)*A.spd,vy:this.rnd(-28,28)*A.spd,ph:i*1.9,c:this.cols[i%8],fly:0,sx:0,sy:0}});
  return{
   down(x,y){if(won)return;
    const it=items.find(o=>!o.fly&&this.dist(x,y,o.x,o.y)<48);
    if(!it)return;it.fly=.001;it.sx=it.x;it.sy=it.y;A.beep(720+score*28)},
   step(dt,t){react=Math.max(0,react-dt*2.4);
    items.forEach(it=>{
     if(it.fly){it.fly+=dt*1.55;const f=Math.min(1,it.fly);
      it.x=it.sx+(180-it.sx)*f;it.y=it.sy+(218-it.sy)*f-Math.sin(f*3.14)*74;
      fx.trail(it.x,it.y,it.c);
      if(f>=1){score++;react=1;placed.push({e:it.e,a:Math.random()*6.28,r:this.rnd(18,52)});
       fx.burst(180,218,18,["⭐","✨","❤️"]);this.sayGood(A,score,need);
       it.e=this.pick(sets[k]||sets[26]);const a=Math.random()*6.28;
       it.x=180+Math.cos(a)*126;it.y=218+Math.sin(a)*112;it.fly=0;
       if(score>=need&&!won){won=true;fx.burst(180,218,46,["🎉","⭐","🎈","🌸"]);A.win()}}}
     else{it.x+=it.vx*dt+Math.sin(t*2.6+it.ph)*18*dt;it.y+=it.vy*dt;
      if(it.x<44||it.x>316)it.vx*=-1;if(it.y<104||it.y>356)it.vy*=-1;
      it.x=this.clamp(it.x,44,316);it.y=this.clamp(it.y,104,356)}})},
   draw(t){this.hud(ctx,A,score,need);
    const s=1+react*.22+Math.sin(t*3.4)*.035;
    ctx.save();ctx.translate(180,218+Math.sin(t*3.4)*5);ctx.scale(s,s);
    this.orb(ctx,A,0,0,64,"#ffffff",null);A.emo(center,0,1,86);ctx.restore();
    placed.slice(-10).forEach(p=>A.emo(p.e,180+Math.cos(p.a)*p.r,218+Math.sin(p.a)*p.r*.7,28));
    items.forEach(it=>{ctx.save();ctx.translate(it.x,it.y+Math.sin(t*3.8+it.ph)*4);
     this.orb(ctx,A,0,0,31,it.c,null);A.emo(it.e,0,1,40);ctx.restore()})}
  };
 });
};

/* ---------- دوڑ/اڑان: دنیا چلتی ہے، چیزیں جمع کرو ---------- */
KG2.runnerGame=function(cfg){
 const k=cfg.k;
 const hero={0:"⚽",22:"🧒",27:"🧒",31:"🧒",38:"🦸",48:"🚗",60:"🔮",75:"🐣",91:"🐸",110:"🚀"}[k]||"🦊";
 const collect={0:"🥅",22:"📖",27:"🕌",31:"🕋",38:"⭐",48:"⭐",60:"⭐",75:"🌾",91:"🪰",110:"⭐"}[k]||"⭐";
 const obstacle={38:"🌧️",48:"🚧",75:"🚗",91:"🐍",110:"☄️"}[k]||"🌵";
 const dragMove=[22,27,31,60,110].includes(k),need=10;
 this.game({...cfg,instr:dragMove?KG.L("انگلی گھسیٹ کر چلاؤ، چیزیں جمع کرو!","Drag to move and collect!")
   :KG.L("دباؤ تو چھلانگ! ستارے جمع کرو!","Tap to jump! Collect the stars!")},(ctx,A,fx)=>{
  let score=0,won=false,hx=dragMove?180:92,hy=dragMove?300:352,vy=0,ground=352,items=[],acc=0,scroll=0,slow=0;
  const spawn=()=>{const good=Math.random()<.72;
   items.push({x:392,y:dragMove?this.rnd(96,356):(good?this.rnd(238,344):352),
    e:good?collect:obstacle,good,ph:Math.random()*6})};
  for(let i=0;i<4;i++){spawn();items[i].x=180+i*92}
  return{
   down(x,y){if(dragMove){hx=this.clamp(x,42,318);hy=this.clamp(y,92,372)}
    else if(hy>=ground-2){vy=-560;A.beep(640);fx.burst(hx,ground+24,8,["💨","⭐"])}},
   move(x,y,d){if(dragMove&&d){hx=this.clamp(x,42,318);hy=this.clamp(y,92,372);fx.trail(hx,hy+22,"#fff")}},
   step(dt,t){scroll+=(slow>0?70:185)*A.spd*dt;slow=Math.max(0,slow-dt);
    if(!dragMove){vy+=1450*dt;hy+=vy*dt;if(hy>ground){hy=ground;vy=0}}
    acc+=dt;if(acc>.82/A.spd){acc=0;spawn()}
    for(let i=items.length-1;i>=0;i--){const it=items[i];
     it.x-=(slow>0?80:205)*A.spd*dt;
     if(this.dist(hx,hy,it.x,it.y)<52){
      if(it.good){score++;A.beep(840+score*34);fx.burst(it.x,it.y,18,["⭐","✨","🎉"]);
       this.sayGood(A,score,need);
       if(score>=need&&!won){won=true;fx.burst(hx,hy,44,["🎉","⭐","🎈"]);A.win()}}
      else{slow=1.1;vy=-330;A.beep(420);fx.burst(it.x,it.y,10,["💨"]);
       A.say(KG.L("اوہ! اچھل کر آگے بڑھو","Oops! Bounce and keep going"))}
      items.splice(i,1);continue}
     if(it.x<-44)items.splice(i,1)}},
   draw(t){this.hud(ctx,A,score,need);
    for(let i=0;i<6;i++){const x=360-((scroll*.45+i*83)%430);
     A.emo(i%2?"🌳":"🏠",x,382,48)}
    ctx.strokeStyle="#ffffffcc";ctx.lineWidth=5;ctx.setLineDash([26,20]);
    ctx.lineDashOffset=-scroll;ctx.beginPath();ctx.moveTo(0,392);ctx.lineTo(360,392);
    ctx.stroke();ctx.setLineDash([]);
    items.forEach(it=>A.emo(it.e,it.x,it.y+Math.sin(t*4+it.ph)*5,it.good?46:52));
    const tilt=dragMove?Math.sin(t*4)*.08:this.clamp(vy*.00045,-.35,.35);
    ctx.save();ctx.translate(hx,hy);ctx.rotate(tilt);
    if(k===110)fx.trail(hx,hy+34,"#f97316");
    A.emo(hero,0,0,62);ctx.restore()}
  };
 });
};
/* ---------- بھول بھلیاں: کردار سرکتا چلتا ہے ---------- */
KG2.mazeGame=function(cfg){
 this.game({...cfg,instr:KG.L("انگلی گھسیٹ کر راستہ دکھاؤ!","Drag to show the way!")},(ctx,A,fx)=>{
  const cols=6,rows=7,cs=54,ox=18,oy=66;
  const walls=new Set(["1,1","2,1","4,1","1,3","3,2","3,3","5,3","2,5","4,4","4,5","1,5"]);
  let hx=ox+cs/2,hy=oy+cs/2,vx=0,vy=0,tx=hx,ty=hy,score=0,won=false;
  const stars=[[5,0],[0,2],[2,4],[5,5],[3,6]].map(p=>({x:ox+p[0]*cs+cs/2,y:oy+p[1]*cs+cs/2,got:false}));
  const goal={x:ox+5*cs+cs/2,y:oy+6*cs+cs/2};
  const blocked=(x,y)=>{const c=Math.floor((x-ox)/cs),r=Math.floor((y-oy)/cs);
   return c<0||r<0||c>=cols||r>=rows||walls.has(c+","+r)};
  return{
   down(x,y){tx=x;ty=y},move(x,y,d){if(d){tx=x;ty=y}},
   step(dt,t){const dx=tx-hx,dy=ty-hy,d=Math.hypot(dx,dy);
    if(d>8){vx+=dx/d*980*dt;vy+=dy/d*980*dt}
    vx*=.86;vy*=.86;
    const nx=hx+vx*dt,ny=hy+vy*dt;
    if(!blocked(nx,hy))hx=nx;else vx*=-.35;
    if(!blocked(hx,ny))hy=ny;else vy*=-.35;
    if(Math.hypot(vx,vy)>70)fx.trail(hx,hy+18,"#f6c453");
    stars.forEach(s=>{if(!s.got&&this.dist(hx,hy,s.x,s.y)<34){s.got=true;score++;
      A.beep(880+score*50);fx.burst(s.x,s.y,16,["⭐","✨"]);
      this.sayGood(A,score,5)}});
    if(!won&&score>=3&&this.dist(hx,hy,goal.x,goal.y)<38){won=true;
     fx.burst(goal.x,goal.y,44,["🎉","🎁","⭐"]);A.win()}},
   draw(t){this.hud(ctx,A,score,5);
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
     const x=ox+c*cs,y=oy+r*cs;
     A.rr(x+2,y+2,cs-4,cs-4,12,walls.has(c+","+r)?"#8a6b45":"#ffffffb8");
     if(walls.has(c+","+r))A.emo("🌳",x+cs/2,y+cs/2,34)}
    stars.forEach(s=>{if(!s.got)A.emo("⭐",s.x,s.y+Math.sin(t*4+s.x)*4,36)});
    A.emo("🎁",goal.x,goal.y+Math.sin(t*4)*5,46);
    ctx.save();ctx.translate(hx,hy);ctx.rotate(this.clamp(vx*.0012,-.3,.3));
    A.emo("🧒",0,0,48);ctx.restore()}
  };
 });
};
/* ---------- لکیر پر انگلی / نقطے جوڑو ---------- */
KG2.traceGame=function(cfg){
 const k=cfg.k,lt=this.letters(),ch=lt[KG.i%lt.length];
 this.game({...cfg,instr:k===59?KG.L("نقطے ترتیب سے جوڑو!","Join the dots in order!")
   :KG.L("حرف پر انگلی کی لکیر چلاؤ!","Trace over the letter with your finger!")},(ctx,A,fx)=>{
  let score=0,won=false,trail=[],drawing=false,zones=new Set(),nextDot=0;
  const dots=Array.from({length:10},(_,i)=>{const a=-1.57+i/10*6.28,r=i%2?62:118;
   return{x:180+Math.cos(a)*r,y:222+Math.sin(a)*r*.92}});
  const need=k===59?10:8;
  return{
   down(x,y){drawing=true;trail.push([x,y]);
    if(k===59){const d=dots[nextDot];
     if(d&&this.dist(x,y,d.x,d.y)<46){nextDot++;score=nextDot;A.beep(700+score*45);
      fx.burst(d.x,d.y,12,["⭐","✨"]);this.sayGood(A,score,need);
      if(score>=need&&!won){won=true;fx.burst(180,222,44,["🎉","⭐","🌸"]);A.win()}}}},
   move(x,y,d){if(!d||!drawing)return;trail.push([x,y]);if(trail.length>260)trail.shift();
    fx.trail(x,y,"#f6c453");
    if(k!==59){const zx=Math.floor((x-70)/74),zy=Math.floor((y-96)/84);
     if(zx>=0&&zx<3&&zy>=0&&zy<3&&!zones.has(zx+","+zy)){zones.add(zx+","+zy);
      score=zones.size;A.beep(720+score*45);this.sayGood(A,score,need);
      if(score>=need&&!won){won=true;fx.burst(180,222,44,["🎉","⭐","🌸"]);A.win()}}}
    else{const d=dots[nextDot];
     if(d&&this.dist(x,y,d.x,d.y)<42){nextDot++;score=nextDot;A.beep(700+score*45);
      fx.burst(d.x,d.y,12,["⭐","✨"]);
      if(score>=need&&!won){won=true;A.win()}}}},
   up(){drawing=false},
   step(dt,t){},
   draw(t){this.hud(ctx,A,score,need);
    A.rr(24,66,312,330,22,"#fffdf4ee");
    ctx.strokeStyle="#e8f2ff";ctx.lineWidth=3;
    for(let y=104;y<390;y+=38){ctx.beginPath();ctx.moveTo(24,y);ctx.lineTo(336,y);ctx.stroke()}
    if(k===59){ctx.strokeStyle="#f6c453";ctx.lineWidth=7;ctx.lineCap="round";
     ctx.beginPath();dots.slice(0,nextDot).forEach((d,i)=>i?ctx.lineTo(d.x,d.y):ctx.moveTo(d.x,d.y));
     if(nextDot>=need)ctx.closePath();ctx.stroke();
     dots.forEach((d,i)=>{const active=i===nextDot;
      this.orb(ctx,A,d.x,d.y,active?21+Math.sin(t*6)*3:17,
       i<nextDot?"#22c55e":active?"#f59e0b":"#3b82f6",String(i+1),16)});
     A.emo("⭐",180,222,54)}
    else{A.txt(ch,180,318,238,"#dcebe6");
     for(let i=0;i<12;i++)A.circ(52+i*24,368,4,"#8bb8ad")}
    if(trail.length>1){ctx.strokeStyle="#d97706";ctx.lineWidth=10;ctx.lineCap="round";
     ctx.lineJoin="round";ctx.beginPath();
     trail.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
     const p=trail[trail.length-1];A.emo("✏️",p[0]+16,p[1]-16,38)}}
  };
 });
};
/* ---------- پھل کاٹو / چھچھوندر / پیانو / بلاک مینار ---------- */
KG2.sliceGame=function(cfg){
 this.game({...cfg,instr:KG.L("انگلی پھیر کر اڑتے پھل کاٹو!","Swipe to slice the flying fruit!")},(ctx,A,fx)=>{
  let score=0,won=false,items=[],acc=0,last=null;const need=12;
  const fruits=["🍉","🍎","🍊","🍓","🥭","🍐"];
  return{
   down(x,y){last=[x,y]},up(){last=null},
   move(x,y,d){if(!d||!last)return;
    items.forEach(it=>{if(it.cut)return;
     const d1=this.dist(x,y,it.x,it.y),d2=this.dist(last[0],last[1],it.x,it.y);
     if(Math.min(d1,d2)<46&&this.dist(x,y,last[0],last[1])>14){
      it.cut=true;score++;A.beep(820+score*30);
      fx.burst(it.x,it.y,20,[it.e,"✨","💦"]);this.sayGood(A,score,need);
      if(score>=need&&!won){won=true;fx.burst(180,220,44,["🎉","🍉","⭐"]);A.win()}}});
    fx.trail(x,y,"#ffffff");last=[x,y]},
   step(dt){acc+=dt;if(acc>.78/A.spd){acc=0;
     items.push({x:this.rnd(50,310),y:452,vx:this.rnd(-95,95),vy:-this.rnd(560,720),
      e:this.pick(fruits),rot:0,vr:this.rnd(-2.4,2.4),cut:false})}
    items.forEach(it=>{it.vy+=920*dt;it.x+=it.vx*dt;it.y+=it.vy*dt;it.rot+=it.vr*dt});
    items=items.filter(it=>!it.cut&&it.y<500)},
   draw(t){this.hud(ctx,A,score,need);
    items.forEach(it=>{ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.rot);
     A.emo(it.e,0,0,58);ctx.restore()})}
  };
 });
};
KG2.whackGame=function(cfg){
 this.game({...cfg,instr:KG.L("نکلتا چھچھوندر دباؤ!","Tap the mole when it pops up!")},(ctx,A,fx)=>{
  let score=0,won=false;const need=12;
  const holes=Array.from({length:9},(_,i)=>({x:66+(i%3)*114,y:138+Math.floor(i/3)*104,
   up:0,target:0,timer:this.rnd(.2,1.6),e:this.pick(["🐹","🐰","🐸","🦔"])}));
  return{
   down(x,y){if(won)return;
    const h=holes.find(h=>h.up>.45&&this.dist(x,y,h.x,h.y-18)<52);
    if(h){h.target=0;h.timer=this.rnd(.5,1.5);score++;A.beep(800+score*34);
     fx.burst(h.x,h.y-26,16,["⭐","✨","🎉"]);this.sayGood(A,score,need);
     if(score>=need){won=true;fx.burst(180,220,44,["🎉","⭐","🎈"]);A.win()}}
    else fx.burst(x,y,6,["💨"])},
   step(dt){holes.forEach(h=>{h.timer-=dt*A.spd;
     if(h.timer<=0){h.target=h.target?0:1;h.timer=h.target?this.rnd(.85,1.5):this.rnd(.35,1.3);
      if(h.target)h.e=this.pick(["🐹","🐰","🐸","🦔"])}
     h.up+=(h.target-h.up)*Math.min(1,dt*10)})},
   draw(t){this.hud(ctx,A,score,need);
    holes.forEach(h=>{ctx.fillStyle="#8a5527";ctx.beginPath();
      ctx.ellipse(h.x,h.y+24,52,20,0,0,7);ctx.fill();
     ctx.save();ctx.beginPath();ctx.rect(h.x-52,h.y-72,104,96);ctx.clip();
     A.emo(h.e,h.x,h.y+34-h.up*58,62);ctx.restore();
     ctx.fillStyle="#57b368";ctx.beginPath();
     ctx.ellipse(h.x,h.y+30,56,17,0,0,7);ctx.fill()})}
  };
 });
};
KG2.pianoGame=function(cfg){
 const k=cfg.k,need=14;
 this.game({...cfg,instr:KG.L("بٹن دباؤ، دھن بناؤ!","Tap the keys and make a tune!")},(ctx,A,fx)=>{
  let score=0,won=false,notes=[],pressed=-1,pressT=0;
  const freq=[523,587,659,698,784,880,988];
  return{
   down(x,y){if(won)return;
    if(k===111){const i=Math.floor(this.clamp(x,0,359)/52);
     if(y>190){pressed=i;pressT=.28;A.beep(freq[i%7]);
      notes.push({x:26+i*52,y:190,vy:-150,e:"🎵",ph:i});
      score++;this.sayGood(A,score,need);
      if(score>=need){won=true;fx.burst(180,180,44,["🎉","🎵","⭐"]);A.win()}}}
    else{const i=Math.floor(this.clamp(x,0,359)/90)+Math.floor(this.clamp(y-110,0,279)/140)*4;
     pressed=i;pressT=.28;A.beep(freq[i%7]);fx.burst(x,y,12,["🎵","🎶","⭐"]);
     notes.push({x,y,vy:-140,e:"🎶",ph:i});score++;this.sayGood(A,score,need);
     if(score>=need){won=true;A.win()}}},
   step(dt,t){pressT=Math.max(0,pressT-dt);
    notes.forEach(n=>{n.y+=n.vy*dt;n.x+=Math.sin(t*4+n.ph)*26*dt});
    notes=notes.filter(n=>n.y>58)},
   draw(t){this.hud(ctx,A,score,need);
    if(k===111){for(let i=0;i<7;i++){const x=4+i*51,down=pressed===i&&pressT>0;
      A.rr(x,196+(down?10:0),46,188,10,this.cols[i]);
      A.emo("🎵",x+23,250+(down?10:0)+Math.sin(t*3+i)*3,30)}}
    else{["🥁","🎺","🎻","🪕","🎷","🪘","🎹","🔔"].forEach((e,i)=>{
      const x=48+(i%4)*90,y=168+Math.floor(i/4)*140;
      const s=pressed===i&&pressT>0?.86:1+Math.sin(t*3.4+i)*.04;
      ctx.save();ctx.translate(x,y);ctx.scale(s,s);
      this.orb(ctx,A,0,0,42,this.cols[i],null);A.emo(e,0,1,48);ctx.restore()})}
    notes.forEach(n=>A.emo(n.e,n.x,n.y,34))}
  };
 });
};
KG2.stackBlocksGame=function(cfg){
 this.game({...cfg,instr:KG.L("جھولتا بلاک دبا کر مینار پر گراؤ!","Tap to drop the swinging block!")},(ctx,A,fx)=>{
  let layers=[{x:80,w:200}],falling=null,lost=null,score=0,won=false,shake=0;
  const baseY=392,LH=28,need=8;
  return{
   down(){if(falling||won)return;const top=layers[layers.length-1];
    const x=180+Math.sin(performance.now()/620*A.spd)*118-top.w/2;
    falling={x,w:top.w,y:104,vy:0};A.beep(560)},
   step(dt,t){if(lost){lost.y+=460*dt;lost.rot+=dt*2.4;if(lost.y>480)lost=null}
    if(falling){falling.vy+=980*dt;falling.y+=falling.vy*dt;
     const ty=baseY-layers.length*LH-LH;
     if(falling.y>=ty){const top=layers[layers.length-1];
      const x1=Math.max(falling.x,top.x),x2=Math.min(falling.x+falling.w,top.x+top.w);
      if(x2-x1>18){if(falling.x<x1)lost={x:falling.x,w:x1-falling.x,y:ty,rot:0,c:this.cols[score%8]};
       if(falling.x+falling.w>x2)lost={x:x2,w:falling.x+falling.w-x2,y:ty,rot:0,c:this.cols[score%8]};
       const nw=Math.max(54,x2-x1);layers.push({x:this.clamp((x1+x2)/2-nw/2,8,352-nw),w:nw});score++;shake=4;A.beep(720+score*50);
       fx.burst((x1+x2)/2,ty,14,["⭐","✨"]);this.sayGood(A,score,need);
       if(score>=need&&!won){won=true;A.win()}}
      else{lost={x:falling.x,w:falling.w,y:ty,rot:0,c:this.cols[score%8]};
       A.beep(400);A.say(KG.L("اوہ! پھر کوشش کرو","Oh! Try again"))}
      falling=null}}},
   draw(t){this.hud(ctx,A,score,need);
    A.emo("🏠",304,92,62);A.emo("🌳",42,132,58);
    const cam=Math.max(0,layers.length-8)*LH,sh=shake>0?(Math.random()-.5)*shake:0;
    if(shake>0)shake-=.35;
    const slab=(x,y,w,c)=>{A.rr(x+sh,y+cam,w,LH-3,6,c);
     A.rr(x+sh,y+cam,w,8,4,"#ffffffcc")};
    layers.forEach((L,i)=>slab(L.x,baseY-(i+1)*LH,L.w,i===0?"#f3e5c3":this.cols[(i-1)%8]));
    const top=layers[layers.length-1];
    if(!falling&&!won){const cx=180+Math.sin(t*1.62*A.spd)*118;
     ctx.strokeStyle="#173b3f";ctx.lineWidth=4;ctx.beginPath();
     ctx.moveTo(180,58);ctx.lineTo(cx,104);ctx.stroke();
     A.emo("🏗️",180,62,44);slab(cx-top.w/2,104,top.w,this.cols[score%8])}
    if(falling)slab(falling.x,falling.y,falling.w,this.cols[score%8]);
    if(lost){ctx.save();ctx.translate(lost.x+lost.w/2,lost.y+cam);ctx.rotate(lost.rot);
     A.rr(-lost.w/2,0,lost.w,LH-3,6,lost.c);ctx.restore()}}
  };
 });
};

/* ---------- بورڈ گیمیں: مہرے سرکتے/گرتے/گھومتے ہیں ---------- */
KG2.boardGame=function(cfg){
 const k=cfg.k;
 const instr={85:KG.L("پانسا دباؤ، مہرہ اچھل کر چلے گا!","Tap the dice and hop along!"),
  103:KG.L("پیالے سرک رہے ہیں، گیند تلاش کرو!","The cups are sliding — find the ball!"),
  107:KG.L("ہاتھ چنو!","Choose your hand!"),
  108:KG.L("پھل گراؤ، ایک جیسے مل کر بڑے ہوں گے!","Drop fruit — matching ones merge!"),
  122:KG.L("خانہ دباؤ، نشان بنے گا!","Tap a square to make your mark!"),
  124:KG.L("لکیر دباؤ، خانہ بناؤ!","Tap a line to make a box!"),
  125:KG.L("خانہ دباؤ، پھل بدلے گا!","Tap a square to change the fruit!"),
  136:KG.L("ستارے تلاش کرو!","Find the stars!"),
  137:KG.L("مہرہ چنو، پھر آگے والا خانہ دباؤ!","Pick a piece, then tap ahead!"),
  138:KG.L("ٹکڑا دباؤ، وہ سرک جائے گا!","Tap a tile and it slides!"),
  139:KG.L("نلی دباؤ، پھر دوسری نلی میں ڈالو!","Tap a tube, then pour into another!"),
  140:KG.L("پائپ دباؤ، وہ گھومے گا، پانی بہے گا!","Tap pipes to turn them — water will flow!"),
  141:KG.L("لکڑی دبا کر پل بناؤ!","Tap to lay planks and build the bridge!"),
  142:KG.L("چھلہ چنو، دوسرے کھمبے پر رکھو!","Pick a ring and move it to another peg!"),
  143:KG.L("کالم دباؤ، پتھر گرے گا!","Tap a column and the stone drops!"),
  146:KG.L("پہیہ گھسیٹ کر گھماؤ!","Flick the wheel to spin it!"),
  18:KG.L("سوئی گھسیٹ کر قبلہ کی طرف کرو!","Drag the needle toward the Qibla!"),
  19:KG.L("گھڑی کی سوئی گھماؤ!","Turn the clock hands!"),
  76:KG.L("گھڑی کی سوئی گھماؤ!","Turn the clock hands!"),
  98:KG.L("مقناطیس گھسیٹو، لوہا کھنچے گا!","Drag the magnet — metal will follow!"),
  112:KG.L("کانٹا جھول رہا ہے، دبا کر مچھلی پکڑو!","Tap to drop the swinging hook!")}[k]
  ||KG.L("دباؤ اور کھیلو!","Tap and play!");
 this.game({...cfg,instr},(ctx,A,fx)=>{
  let score=0,won=false;
  const winAt=need=>{if(score>=need&&!won){won=true;
    fx.burst(180,220,46,["🎉","⭐","🎈","🌸"]);A.win()}};
  /* --- ٹک ٹیک ٹو --- */
  if(k===122){let b=Array(9).fill(""),anim=Array(9).fill(0),rounds=0;const need=3;
   return{down(x,y){if(won)return;const c=Math.floor((x-42)/92),r=Math.floor((y-92)/92);
     if(c<0||c>2||r<0||r>2)return;const i=r*3+c;if(b[i])return;
     b[i]="❌";A.beep(700);fx.burst(x,y,8,["⭐"]);
     const empty=b.map((v,j)=>v?"":j).filter(v=>v!=="");
     if(empty.length){const j=this.pick(empty);setTimeout(()=>{b[j]="⭕";A.beep(560)},420)}
     if(b.every(v=>v)){rounds++;score=rounds;this.sayGood(A,score,need);
      setTimeout(()=>{b=Array(9).fill("");anim=Array(9).fill(0)},900);winAt(need)}},
    step(dt){b.forEach((v,i)=>{if(v)anim[i]=Math.min(1,anim[i]+dt*4)})},
    draw(t){this.hud(ctx,A,score,need);
     A.rr(36,86,288,288,22,"#ffffffdd");
     ctx.strokeStyle="#173b3f";ctx.lineWidth=6;
     [134,226].forEach(p=>{ctx.beginPath();ctx.moveTo(p,92);ctx.lineTo(p,368);ctx.stroke();
      ctx.beginPath();ctx.moveTo(42,p-42+92);ctx.lineTo(318,p-42+92);ctx.stroke()});
     b.forEach((v,i)=>{if(!v)return;const x=88+(i%3)*92,y=138+Math.floor(i/3)*92;
      ctx.save();ctx.translate(x,y);ctx.scale(anim[i],anim[i]);A.emo(v,0,0,58);ctx.restore()})}};}
  /* --- نقطے اور خانے --- */
  if(k===124){let edges=new Set(),boxes=Array(9).fill(0);const need=5;
   const key=(a,b)=>a<b?a+"-"+b:b+"-"+a;
   return{down(x,y){if(won)return;let best=null,bd=46;
     for(let r=0;r<4;r++)for(let c=0;c<4;c++){const px=54+c*84,py=104+r*84;
      [[c+1,r],[c,r+1]].forEach(q=>{if(q[0]>3||q[1]>3)return;
       const mx=(px+54+q[0]*84)/2,my=(py+104+q[1]*84)/2,d=this.dist(x,y,mx,my);
       if(d<bd){bd=d;best=[r*4+c,q[1]*4+q[0]]}})}
     if(!best||edges.has(key(best[0],best[1])))return;
     edges.add(key(best[0],best[1]));A.beep(680);fx.burst(x,y,8,["⭐"]);
     for(let r=0;r<3;r++)for(let c=0;c<3;c++){const i=r*3+c;if(boxes[i])continue;
      const a=r*4+c,b=a+1,d=a+4,e=d+1;
      if(edges.has(key(a,b))&&edges.has(key(d,e))&&edges.has(key(a,d))&&edges.has(key(b,e))){
       boxes[i]=1;score++;A.beep(920);fx.burst(96+c*84,146+r*84,18,["⭐","🎉"]);
       this.sayGood(A,score,need);winAt(need)}}},
    step(dt,t){},
    draw(t){this.hud(ctx,A,score,need);
     boxes.forEach((v,i)=>{if(v)A.rr(58+(i%3)*84,108+Math.floor(i/3)*84,76,76,14,
       this.cols[i%8]+"aa")});
     ctx.strokeStyle="#173b3f";ctx.lineWidth=7;ctx.lineCap="round";
     edges.forEach(e=>{const[a,b]=e.split("-").map(Number);
      ctx.beginPath();ctx.moveTo(54+(a%4)*84,104+Math.floor(a/4)*84);
      ctx.lineTo(54+(b%4)*84,104+Math.floor(b/4)*84);ctx.stroke()});
     for(let r=0;r<4;r++)for(let c=0;c<4;c++)
      A.circ(54+c*84,104+r*84,9+Math.sin(t*4+c+r)*1.6,"#f59e0b")}};
  }
  /* --- پھل سوڈوکو --- */
  if(k===125){const syms=["🍎","🍐","🍇","🍓"];
   const sol=[0,1,2,3,2,3,0,1,1,0,3,2,3,2,1,0];
   let cells=sol.map((v,i)=>[1,4,6,9,11,14].includes(i)?-1:v),bounce=Array(16).fill(0);
   const need=6;
   return{down(x,y){if(won)return;const c=Math.floor((x-52)/64),r=Math.floor((y-96)/64);
     if(c<0||c>3||r<0||r>3)return;const i=r*4+c;
     if(cells[i]===sol[i]&&![1,4,6,9,11,14].includes(i))return;
     cells[i]=(cells[i]+1)%4;bounce[i]=1;A.beep(620+cells[i]*80);
     score=[1,4,6,9,11,14].filter(j=>cells[j]===sol[j]).length;
     this.sayGood(A,score,need);fx.burst(x,y,10,["⭐","✨"]);winAt(need)},
    step(dt){bounce=bounce.map(v=>Math.max(0,v-dt*3))},
    draw(t){this.hud(ctx,A,score,need);
     cells.forEach((v,i)=>{const x=84+(i%4)*64,y=128+Math.floor(i/4)*64;
      const blank=[1,4,6,9,11,14].includes(i);
      A.rr(x-30,y-30,60,60,13,blank?(v===sol[i]?"#b9f2c8":"#fff7d6"):"#ffffffcc");
      if(v>=0){const s=1+bounce[i]*.3;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
       A.emo(syms[v],0,0,42);ctx.restore()}
      else A.txt("؟",x,y+10,34,"#b45309")})}};
  }
  /* --- مہرے پکڑو (چیکرز) --- */
  if(k===137){let pieces=new Set([1,3,5,8,10,12]),sel=null,moving=null;const need=6;
   const xy=i=>[66+(i%4)*76,116+Math.floor(i/4)*76];
   return{down(x,y){if(won||moving)return;
     const c=Math.round((x-66)/76),r=Math.round((y-116)/76);
     if(c<0||c>3||r<0||r>3)return;const i=r*4+c;
     if(sel==null){if(pieces.has(i)){sel=i;A.beep(640)}return}
     if(pieces.has(i)){sel=i;return}
     const sc=sel%4,sr=Math.floor(sel/4);
     if(Math.abs(c-sc)===1&&r===sr-1||Math.abs(c-sc)===2&&r===sr-2){
      const from=xy(sel),to=xy(i);moving={from,to,t:0,idx:i};
      pieces.delete(sel);sel=null;A.beep(760)}
     else{sel=null;this.sayTry(A)}},
    step(dt){if(moving){moving.t+=dt*2.6;
      if(moving.t>=1){pieces.add(moving.idx);moving=null;score++;
       fx.burst(...xy(pieces.size?[...pieces].pop():0),14,["⭐","✨"]);
       this.sayGood(A,score,need);winAt(need)}}},
    draw(t){this.hud(ctx,A,score,need);
     for(let r=0;r<4;r++)for(let c=0;c<4;c++)
      A.rr(30+c*76,80+r*76,72,72,12,(r+c)%2?"#b7793f":"#f3e5c3");
     pieces.forEach(i=>{const[x,y]=xy(i);
      this.orb(ctx,A,x,y+Math.sin(t*3+i)*2,27,sel===i?"#f59e0b":"#ef4444","⭐",22)});
     if(moving){const f=moving.t,x=moving.from[0]+(moving.to[0]-moving.from[0])*f,
       y=moving.from[1]+(moving.to[1]-moving.from[1])*f-Math.sin(f*3.14)*44;
      this.orb(ctx,A,x,y,27,"#ef4444","⭐",22)}}};
  }
  /* --- سرکتا پزل --- */
  if(k===138){let tiles=[1,2,3,4,5,6,7,0,8],anim={};const need=8;
   const xy=i=>[76+(i%3)*104,128+Math.floor(i/3)*104];
   return{down(x,y){if(won)return;const c=Math.floor((x-24)/104),r=Math.floor((y-76)/104);
     if(c<0||c>2||r<0||r>2)return;const i=r*3+c,z=tiles.indexOf(0);
     if(Math.abs(c-z%3)+Math.abs(r-Math.floor(z/3))!==1)return;
     anim[tiles[i]]={from:xy(i),to:xy(z),t:0};
     [tiles[i],tiles[z]]=[tiles[z],tiles[i]];score++;A.beep(700+score*30);
     this.sayGood(A,score,need);winAt(need)},
    step(dt){Object.values(anim).forEach(a=>a.t=Math.min(1,a.t+dt*5))},
    draw(t){this.hud(ctx,A,score,need);
     tiles.forEach((v,i)=>{if(!v)return;let[x,y]=xy(i);const a=anim[v];
      if(a&&a.t<1){x=a.from[0]+(a.to[0]-a.from[0])*a.t;
       y=a.from[1]+(a.to[1]-a.from[1])*a.t}
      A.rr(x-48,y-48,96,96,18,this.cols[(v-1)%8]);
      A.emo(["🍎","🍐","🍇","🍓","🍊","🍋","🍉","🍒"][v-1],x,y,54);
      A.txt(String(v),x+32,y-28,18,"#fff")})}};
  }
  /* --- گیندیں الگ کرو --- */
  if(k===139){let tubes=[["🔴","🔵","🔴","🔵"],["🔵","🔴","🔵","🔴"],
     ["🟢","🟡","🟢","🟡"],["🟡","🟢","🟡","🟢"],[],[]],sel=null,pour=null;const need=8;
   return{down(x,y){if(won||pour)return;const i=Math.floor((x-12)/56);
     if(i<0||i>5)return;
     if(sel==null){if(tubes[i].length){sel=i;A.beep(640)}return}
     if(i!==sel&&tubes[i].length<4){const ball=tubes[sel].pop();
      pour={ball,from:sel,to:i,t:0};sel=null;A.beep(760)}
     else sel=null},
    step(dt){if(pour){pour.t+=dt*1.9;
      if(pour.t>=1){tubes[pour.to].push(pour.ball);pour=null;score++;
       A.beep(900);this.sayGood(A,score,need);winAt(need)}}},
    draw(t){this.hud(ctx,A,score,need);
     tubes.forEach((tube,i)=>{const x=40+i*56;
      ctx.strokeStyle=sel===i?"#f59e0b":"#ffffff";ctx.lineWidth=5;
      ctx.beginPath();ctx.moveTo(x-22,150);ctx.lineTo(x-22,366);
      ctx.quadraticCurveTo(x,392,x+22,366);ctx.lineTo(x+22,150);ctx.stroke();
      tube.forEach((b,j)=>A.emo(b,x,344-j*46+Math.sin(t*3+i+j)*2,40))});
     if(pour){const f=pour.t,x1=40+pour.from*56,x2=40+pour.to*56;
      A.emo(pour.ball,x1+(x2-x1)*f,120-Math.sin(f*3.14)*54+f*190,42)}}};
  }
  /* --- پائپ جوڑو --- */
  if(k===140){let rot=[1,2,0,3,1,2,3,0,1];const want=[0,1,2,3,0,1,2,3,0];
   let anim=rot.slice(),drops=[];const need=6;
   return{down(x,y){if(won)return;const c=Math.floor((x-42)/92),r=Math.floor((y-92)/92);
     if(c<0||c>2||r<0||r>2)return;const i=r*3+c;
     rot[i]=(rot[i]+1)%4;A.beep(660);
     score=rot.filter((v,j)=>v===want[j]).length;
     this.sayGood(A,score,need);fx.burst(x,y,10,["💧","✨"]);winAt(need)},
    step(dt,t){rot.forEach((v,i)=>{let d=v-anim[i];
      if(d>2)d-=4;if(d<-2)d+=4;anim[i]+=d*Math.min(1,dt*8)});
     if(Math.random()<dt*7)drops.push({x:66,y:118,vx:120,vy:0});
     drops.forEach(d=>{d.x+=d.vx*dt;if(d.x>318){d.x=318;d.vy=130;d.vx=0}
      d.y+=d.vy*dt});drops=drops.filter(d=>d.y<410)},
    draw(t){this.hud(ctx,A,score,need);
     rot.forEach((v,i)=>{const x=88+(i%3)*92,y=138+Math.floor(i/3)*92;
      A.rr(x-42,y-42,84,84,16,v===want[i]?"#b9f2c8":"#ffffffcc");
      ctx.save();ctx.translate(x,y);ctx.rotate(anim[i]*1.57);
      ctx.strokeStyle="#0ea5b7";ctx.lineWidth=20;ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(-34,0);ctx.lineTo(0,0);ctx.lineTo(0,34);ctx.stroke();
      ctx.strokeStyle="#bfeaff";ctx.lineWidth=7;ctx.beginPath();
      ctx.moveTo(-34,0);ctx.lineTo(0,0);ctx.lineTo(0,34);ctx.stroke();
      ctx.restore()});
     drops.forEach(d=>A.emo("💧",d.x,d.y,24))}};
  }
  /* --- پل بناؤ --- */
  if(k===141){let planks=0,falling=null,cross=0;const need=6;
   return{down(){if(falling||won||planks>=need)return;
     falling={x:62+planks*42,y:70,vy:0,rot:-.7};A.beep(560)},
    step(dt,t){if(falling){falling.vy+=980*dt;falling.y+=falling.vy*dt;
       falling.rot+=(0-falling.rot)*dt*5;
       if(falling.y>=318){falling=null;planks++;score=planks;cross=0;
        A.beep(760+score*40);fx.burst(62+(planks-1)*42,318,14,["⭐","💦"]);
        this.sayGood(A,score,need);winAt(need)}}
     cross=Math.min(1,cross+dt*.5)},
    draw(t){this.hud(ctx,A,score,need);
     ctx.fillStyle="#38bdf8";ctx.fillRect(0,336,360,104);
     for(let i=0;i<8;i++)A.emo("🌊",((i*67-t*46)%400+400)%400-20,368+(i%2)*34,36);
     A.rr(0,306,54,54,10,"#57b368");A.rr(306,306,54,54,10,"#57b368");
     for(let i=0;i<planks;i++)A.rr(48+i*42,312,46,15,6,"#b7793f");
     if(falling){ctx.save();ctx.translate(falling.x,falling.y);ctx.rotate(falling.rot);
      A.rr(-23,-8,46,15,6,"#b7793f");ctx.restore()}
     const hx=30+cross*(30+planks*42);
     A.emo("🧒",hx,282+Math.abs(Math.sin(t*7))*-7,52);
     A.emo("🎁",332,278+Math.sin(t*4)*5,46)}};
  }
  /* --- چھلے مینار --- */
  if(k===142){let pegs=[[3,2,1],[],[]],sel=null,fly=null;const need=7;
   const pegX=i=>70+i*110;
   return{down(x,y){if(won||fly)return;const i=Math.round((x-70)/110);
     if(i<0||i>2)return;
     if(sel==null){if(pegs[i].length){sel=i;A.beep(640)}return}
     if(i!==sel&&pegs[i].length){const top=pegs[i][pegs[i].length-1],
       disk=pegs[sel][pegs[sel].length-1];
      if(top<disk){A.beep(420);this.sayTry(A);sel=null;return}}
     if(i!==sel){const disk=pegs[sel].pop();
      fly={disk,from:sel,to:i,t:0};sel=null;A.beep(760)}
     else sel=null},
    step(dt){if(fly){fly.t+=dt*1.8;
      if(fly.t>=1){pegs[fly.to].push(fly.disk);fly=null;score++;
       A.beep(900);this.sayGood(A,score,need);winAt(need)}}},
    draw(t){this.hud(ctx,A,score,need);
     pegs.forEach((peg,i)=>{const x=pegX(i);
      A.rr(x-6,128,12,224,6,sel===i?"#f59e0b":"#8a5527");
      A.rr(x-52,348,104,16,8,"#8a5527");
      peg.forEach((d,j)=>{const w=44+d*26;
       A.rr(x-w/2,318-j*34,w,30,15,this.cols[d%8])})});
     if(fly){const f=fly.t,x=pegX(fly.from)+(pegX(fly.to)-pegX(fly.from))*f,
       y=300-Math.sin(f*3.14)*150,w=44+fly.disk*26;
      A.rr(x-w/2,y,w,30,15,this.cols[fly.disk%8])}}};
  }
  /* --- چار لائن میں --- */
  if(k===143){let colsArr=[[],[],[],[],[],[]],falling=null;const need=8;
   return{down(x,y){if(won||falling)return;const c=Math.floor((x-24)/52);
     if(c<0||c>5||colsArr[c].length>=6)return;
     falling={c,y:76,vy:0,e:score%2?"🔵":"🔴"};A.beep(600)},
    step(dt){if(falling){falling.vy+=1250*dt;falling.y+=falling.vy*dt;
      const ty=356-colsArr[falling.c].length*46;
      if(falling.y>=ty){colsArr[falling.c].push(falling.e);falling=null;score++;
       A.beep(820);fx.burst(180,ty,12,["⭐","✨"]);
       this.sayGood(A,score,need);winAt(need)}}},
    draw(t){this.hud(ctx,A,score,need);
     A.rr(18,92,324,292,20,"#3b82f6");
     for(let r=0;r<6;r++)for(let c=0;c<6;c++){
      const x=50+c*52,y=126+r*46;A.circ(x,y,21,"#ffffff");
      const v=colsArr[c][5-r];if(v)A.emo(v,x,y,38)}
     if(falling)A.emo(falling.e,50+falling.c*52,falling.y,42)}};
  }
  /* --- تحفہ پہیہ --- */
  if(k===146){let angle=0,vel=0,spins=0,lastA=null;const need=5;
   const prizes=["⭐","🎈","🌸","🍎","🧸","🪁","🎁","🍓"];
   return{down(x,y){lastA=Math.atan2(y-222,x-180)},
    move(x,y,d){if(!d||lastA==null)return;const a=Math.atan2(y-222,x-180);
     let da=a-lastA;if(da>3.14)da-=6.28;if(da<-3.14)da+=6.28;
     angle+=da;vel=da*22;lastA=a},
    up(){lastA=null;if(Math.abs(vel)<6)vel=vel<0?-9:9;A.beep(700)},
    step(dt){if(lastA==null&&Math.abs(vel)>.02){angle+=vel*dt;vel*=Math.pow(.16,dt);
      if(Math.abs(vel)<.4&&Math.abs(vel)>0){vel=0;spins++;score=spins;
       const p=prizes[Math.floor(((angle%6.28)+6.28)%6.28/6.28*8)%8];
       A.say(KG.L("🎁 تحفہ: ","🎁 Prize: ")+p+" ("+spins+" / "+need+")");
       fx.burst(180,222,24,["🎉","⭐","🎁"]);winAt(need)}}},
    draw(t){this.hud(ctx,A,score,need);
     ctx.save();ctx.translate(180,222);ctx.rotate(angle);
     prizes.forEach((p,i)=>{const a=i/8*6.28;
      ctx.fillStyle=this.cols[i];ctx.beginPath();ctx.moveTo(0,0);
      ctx.arc(0,0,132,a,a+6.28/8);ctx.closePath();ctx.fill();
      A.emo(p,Math.cos(a+.39)*88,Math.sin(a+.39)*88,42)});
     ctx.restore();A.circ(180,222,30,"#fff");A.emo("⭐",180,222,38);
     A.emo("⬇️",180,72+Math.sin(t*5)*5,42)}};
  }
  /* --- پیالہ کہاں ہے --- */
  if(k===103){let cups=[0,1,2],pos=[70,180,290],target=[70,180,290],
    ballCup=0,phase="show",timer=1.1,rounds=0;const need=5;
   const shuffleCups=()=>{let n=0;const iv=setInterval(()=>{
      const a=Math.floor(Math.random()*3);let b=Math.floor(Math.random()*3);
      if(a===b)b=(b+1)%3;[target[a],target[b]]=[target[b],target[a]];
      if(++n>=5){clearInterval(iv);phase="guess"}},430)};
   return{down(x,y){if(phase!=="guess"||won)return;
     const i=pos.findIndex(px=>Math.abs(x-px)<52&&y>170&&y<350);
     if(i<0)return;phase="reveal";timer=1.15;
     if(cups[i]===ballCup){rounds++;score=rounds;A.beep(920);
      fx.burst(pos[i],250,20,["⭐","🎉"]);this.sayGood(A,score,need);winAt(need)}
     else{A.beep(430);this.sayTry(A)}},
    step(dt){pos=pos.map((p,i)=>p+(target[i]-p)*Math.min(1,dt*7));
     if(phase==="show"||phase==="reveal"){timer-=dt;
      if(timer<=0){if(won)return;ballCup=Math.floor(Math.random()*3);
       phase="shuffle";shuffleCups()}}},
    draw(t){this.hud(ctx,A,score,need);
     cups.forEach((cup,i)=>{const lift=(phase!=="shuffle"&&cup===ballCup)?-58:0;
      if(phase!=="shuffle"&&cup===ballCup)A.emo("⚽",pos[i],292,46);
      ctx.save();ctx.translate(pos[i],252+lift+Math.sin(t*3+i)*3);
      ctx.fillStyle=this.cols[cup*2%8];ctx.beginPath();
      ctx.moveTo(-42,42);ctx.lineTo(-30,-46);ctx.quadraticCurveTo(0,-60,30,-46);
      ctx.lineTo(42,42);ctx.closePath();ctx.fill();
      A.emo("🥤",0,-8,44);ctx.restore()});
     this.pill(ctx,A,phase==="guess"?KG.L("گیند کس پیالے میں ہے؟","Which cup has the ball?")
      :KG.L("دیکھو…","Watch…"),180,104,18,"#f6c453")}};
  }
  /* --- سانپ اور سیڑھی --- */
  if(k===85){let pos=0,token={x:42,y:356},dice=1,rolling=0,hopping=null;const need=20;
   const xy=p=>{const r=Math.floor(p/5),c=r%2?4-p%5:p%5;
    return[42+c*69,356-r*62]};
   return{down(x,y){if(won||hopping||rolling>0)return;rolling=.65;A.beep(620)},
    step(dt){if(rolling>0){rolling-=dt;dice=1+Math.floor(Math.random()*6);
      if(rolling<=0){const from=pos;pos=Math.min(19,pos+dice);
       hopping={from,to:pos,t:0};A.beep(820)}}
     if(hopping){hopping.t+=dt*2.2;const f=Math.min(1,hopping.t);
      const[a,b]=[xy(hopping.from),xy(hopping.to)];
      token.x=a[0]+(b[0]-a[0])*f;token.y=a[1]+(b[1]-a[1])*f-Math.abs(Math.sin(f*9.4))*22;
      if(f>=1){hopping=null;score=pos+1;
       if(pos===7){pos=15;A.say("🪜 "+KG.L("سیڑھی! اوپر گئے","Ladder! Up you go"))}
       if(pos===16){pos=5;A.say("🐍 "+KG.L("سانپ! نیچے آئے","Snake! Down you go"))}
       const q=xy(pos);token={x:q[0],y:q[1]};score=pos+1;
       this.sayGood(A,score,need);winAt(need)}}},
    draw(t){this.hud(ctx,A,score,need);
     for(let p=0;p<20;p++){const[x,y]=xy(p);
      A.rr(x-31,y-27,62,54,12,this.cols[p%8]+"bb");
      A.txt(String(p+1),x-18,y-12,14,"#fff")}
     A.emo("🪜",180,232,58);A.emo("🐍",248,108+Math.sin(t*4)*4,58);
     A.emo("🎁",318,108,44);
     A.rr(292,352,56,56,14,"#fff");A.txt(String(dice),320,390,36,"#173b3f");
     A.emo("🧒",token.x,token.y-8,48)}};
  }
  /* --- پتھر کاغذ قینچی --- */
  if(k===107){let round=0,cpu="✊",mine=null,shake=0;const need=8;
   const hands=["✊","✋","✌️"];
   return{down(x,y){if(won||shake>0)return;
     const i=hands.findIndex((h,j)=>this.dist(x,y,66+j*114,352)<54);
     if(i<0)return;mine=hands[i];shake=.85;A.beep(660)},
    step(dt){if(shake>0){shake-=dt;
      if(shake<=0){cpu=this.pick(hands);round++;score=round;A.beep(880);
       fx.burst(180,190,18,["⭐","✨"]);this.sayGood(A,score,need);winAt(need)}}},
    draw(t){this.hud(ctx,A,score,need);
     const bob=shake>0?Math.abs(Math.sin(t*22))*26:Math.sin(t*3)*6;
     A.emo("🤖",180,112,58);
     A.emo(shake>0?"✊":cpu,180,196-bob,96);
     if(mine&&shake<=0)A.emo(mine,180,292,64);
     hands.forEach((h,i)=>{const x=66+i*114;
      this.orb(ctx,A,x,352+Math.sin(t*3.6+i)*4,46,this.cols[i*2],null);
      A.emo(h,x,353,52)})}};
  }
  /* --- پھل بڑا کرو (مرج فزکس) --- */
  if(k===108){let fruits=[],spawner=180,level=0;const need=10;
   const sizes=[20,27,36,47,60],emojis=["🍓","🍒","🍊","🍎","🍉"];
   return{down(x){spawner=this.clamp(x,50,310)},
    move(x,y,d){if(d)spawner=this.clamp(x,50,310)},
    up(x){if(won)return;fruits.push({x:spawner,y:96,vx:0,vy:40,lv:level});
     level=Math.floor(Math.random()*3);A.beep(620)},
    step(dt){fruits.forEach(f=>{f.vy+=980*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;
      const floor=404-sizes[f.lv];if(f.y>floor){f.y=floor;f.vy*=-.28;f.vx*=.82}
      if(f.x<sizes[f.lv]+14){f.x=sizes[f.lv]+14;f.vx*=-.5}
      if(f.x>346-sizes[f.lv]){f.x=346-sizes[f.lv];f.vx*=-.5}});
     for(let i=0;i<fruits.length;i++)for(let j=i+1;j<fruits.length;j++){
      const a=fruits[i],b=fruits[j],d=this.dist(a.x,a.y,b.x,b.y),
       min=sizes[a.lv]+sizes[b.lv];
      if(d<min&&d>0){if(a.lv===b.lv&&a.lv<4){
        const nx=(a.x+b.x)/2,ny=(a.y+b.y)/2;
        fruits.splice(j,1);fruits.splice(i,1);
        fruits.push({x:nx,y:ny,vx:0,vy:-90,lv:a.lv+1});
        score+=a.lv+2;A.beep(820+score*24);
        fx.burst(nx,ny,20,["⭐","✨",emojis[a.lv+1]]);
        this.sayGood(A,Math.min(score,need),need);winAt(need);return}
       const push=(min-d)/2,ux=(b.x-a.x)/d,uy=(b.y-a.y)/d;
       a.x-=ux*push;a.y-=uy*push;b.x+=ux*push;b.y+=uy*push;
       a.vx-=ux*36;b.vx+=ux*36}}},
    draw(t){this.hud(ctx,A,Math.min(score,need),need);
     A.rr(14,86,332,330,20,"#ffffff55");
     ctx.strokeStyle="#fff";ctx.lineWidth=5;ctx.strokeRect(14,86,332,330);
     A.emo(emojis[level],spawner+Math.sin(t*3)*4,96,sizes[level]*1.7);
     A.emo("⬇️",spawner,58,28);
     fruits.forEach(f=>A.emo(emojis[f.lv],f.x,f.y,sizes[f.lv]*1.75))}};
  }
  /* --- قبلہ / گھڑی سوئی --- */
  if(k===18||k===19||k===76){let ang=-1.2,vel=0,dragging=false;
   const target=k===18?-.62:(k===19?2.2:1.05);const need=3;let hold=0;
   return{down(x,y){dragging=true;ang=Math.atan2(y-226,x-180)},
    move(x,y,d){if(d&&dragging){const na=Math.atan2(y-226,x-180);
      vel=(na-ang)*18;ang=na}},
    up(){dragging=false;A.beep(660)},
    step(dt){if(!dragging){ang+=vel*dt;vel*=Math.pow(.18,dt)}
     let diff=Math.atan2(Math.sin(ang-target),Math.cos(ang-target));
     if(Math.abs(diff)<.16){hold+=dt;
      if(hold>.75&&!won){score++;hold=0;A.beep(940);
       fx.burst(180,226,26,["⭐","✨","🎉"]);this.sayGood(A,score,need);
       if(score>=need)winAt(need);
       else A.say(KG.L("ماشاء اللہ! پھر گھماؤ","MashaAllah! Turn it again"))}}
     else hold=0},
    draw(t){this.hud(ctx,A,score,need);
     A.circ(180,226,128,"#ffffff");A.circ(180,226,112,k===18?"#eafff2":"#fff7d6");
     for(let i=0;i<12;i++){const a=i/12*6.28;
      A.txt(k===18?["ش","ق","ج","غ"][i%4]:String(i===0?12:i),
       180+Math.cos(a-1.57)*92,232+Math.sin(a-1.57)*92,20,"#173b3f")}
     const tx=180+Math.cos(target)*112,ty=226+Math.sin(target)*112;
     A.emo(k===18?"🕋":"⭐",tx,ty,44);
     ctx.strokeStyle="#d97706";ctx.lineWidth=9;ctx.lineCap="round";
     ctx.beginPath();ctx.moveTo(180,226);
     ctx.lineTo(180+Math.cos(ang)*96,226+Math.sin(ang)*96);ctx.stroke();
     ctx.strokeStyle="#173b3f";ctx.lineWidth=6;ctx.beginPath();
     ctx.moveTo(180,226);ctx.lineTo(180+Math.cos(ang+2.6)*58,226+Math.sin(ang+2.6)*58);
     ctx.stroke();A.circ(180,226,15,"#f6c453");
     if(k!==18)this.pill(ctx,A,k===19?KG.L("نماز کا وقت ملاؤ","Match the prayer time")
       :KG.L("ستارے والا وقت ملاؤ","Match the star time"),180,96,17,"#f6c453")}};
  }
  /* --- مقناطیس --- */
  if(k===98){let mx=180,my=330;const need=8;
   let items=["🔩","✂️","🔑","📌","🪙","🧷","🔧","⚙️","🍎","🧸","🎈","🪵"]
    .map((e,i)=>({e,x:52+(i%4)*86,y:110+Math.floor(i/4)*72,vx:0,vy:0,
     metal:i<8,got:false,ph:i}));
   return{down(x,y){mx=x;my=y},move(x,y,d){if(d){mx=x;my=y}},
    step(dt,t){items.forEach(it=>{if(it.got)return;
      const d=this.dist(mx,my,it.x,it.y);
      if(it.metal&&d<190){const f=(190-d)*7*dt;
       it.vx+=(mx-it.x)/Math.max(1,d)*f*8;it.vy+=(my-it.y)/Math.max(1,d)*f*8}
      it.vx*=.9;it.vy*=.9;it.x+=it.vx*dt;it.y+=it.vy*dt;
      if(it.metal&&d<48){it.got=true;score++;A.beep(880+score*36);
       fx.burst(mx,my,14,["⭐","✨"]);this.sayGood(A,score,need);winAt(need)}})},
    draw(t){this.hud(ctx,A,score,need);
     items.forEach(it=>{if(!it.got)
      A.emo(it.e,it.x,it.y+Math.sin(t*3+it.ph)*3,42)});
     ctx.globalAlpha=.28;A.circ(mx,my,86,"#ef4444");ctx.globalAlpha=1;
     A.emo("🧲",mx,my,72)}};
  }
  /* --- مچھلی پکڑو --- */
  if(k===112){let hookY=150,dropping=0;const need=6;
   let fish=Array.from({length:6},(_,i)=>({x:40+i*56,y:286+(i%3)*38,
    vx:(i%2?-1:1)*this.rnd(42,84)*A.spd,e:this.pick(["🐠","🐟","🐡"]),got:false,ph:i}));
   return{down(){if(!dropping&&!won){dropping=1;A.beep(620)}},
    step(dt,t){const hx=180+Math.sin(t*1.7*A.spd)*104;
     if(dropping===1){hookY+=330*dt;if(hookY>392)dropping=2}
     else if(dropping===2){hookY-=330*dt;if(hookY<150){hookY=150;dropping=0}}
     fish.forEach(f=>{if(f.got)return;f.x+=f.vx*dt;
      if(f.x<34||f.x>326)f.vx*=-1;
      if(dropping&&this.dist(hx,hookY,f.x,f.y)<42){f.got=true;score++;
       A.beep(900+score*40);fx.burst(f.x,f.y,18,["🐠","💦","⭐"]);
       this.sayGood(A,score,need);dropping=2;winAt(need);
       setTimeout(()=>{f.got=false;f.x=this.rnd(50,310)},1600)}})},
    draw(t){this.hud(ctx,A,score,need);
     ctx.fillStyle="#38bdf8";ctx.fillRect(0,238,360,202);
     for(let i=0;i<8;i++)A.emo("🌊",((i*67-t*52)%400+400)%400-20,258+(i%3)*52,38);
     const hx=180+Math.sin(t*1.7*A.spd)*104;
     A.emo("🎣",180,96,58);
     ctx.strokeStyle="#173b3f";ctx.lineWidth=3;ctx.beginPath();
     ctx.moveTo(196,82);ctx.lineTo(hx,hookY);ctx.stroke();
     A.emo("🪝",hx,hookY,36);
     fish.forEach(f=>{if(!f.got){ctx.save();ctx.translate(f.x,
       f.y+Math.sin(t*4+f.ph)*4);if(f.vx<0)ctx.scale(-1,1);
      A.emo(f.e,0,0,46);ctx.restore()}})}};
  }
  /* باقی: اڑتی چیزیں */
  return null;
 });
};

/* ---------- راستہ: کون سی گیم کس چلتی شکل میں ---------- */
KG2.route=function(k){
 const keepCanvas=[115,116,117,118,119,120,121,123,126,127,128,129,130,131,132,133,134,135];
 if(keepCanvas.includes(k))return "keep";
 const M={
  float:[5,8,13,15,23,33,40,41,42,44,66,68,78,83,86,87,95,136,145,147],
  catch:[3,6,20,25,30,32,35,43,49,52,53,67,77,113],
  drag:[1,2,39,51,54,58,61,62,71,72,89,104],
  seq:[10,14,16,17,28,29,55,56,81,93,96,100,109,150],
  choice:[11,21,24,36,79,82,88,90,92,99,101,114],
  paint:[4,34,37,45,46,47,57,63,64,65,70],
  memory:[9,69,94,144,148],
  fly:[26,80,97,102,105,106,149],
  runner:[22,27,31,38,48,60,75,91,110],
  maze:[12],trace:[7,59],slice:[74],whack:[73],piano:[84,111],stack:[50],
  board:[18,19,76,85,98,103,107,108,112,122,124,125,137,138,139,140,141,142,143,146],
 };
 for(const name in M)if(M[name].includes(k))return name;
 return "float";
};
KG2.play=function(k){
 const cfg={k},r=this.route(k);
 if(r==="keep")return false;
 if(k===0){KG.launchGame({title:KG.L("⚽ گیند کو گول میں مارو!","⚽ Kick the ball into the goal!"),
   decor:["⚽","🏟️","⭐","🎈"],launcher:"🧒",proj:"⚽",power:610,need:8,
   moveTarget:true,target:[286,168],hitR:52,
   bg:KG.skyBg("#69c7ff","#c9f2ff","#57b368"),targetEmoji:"🥅"});return true}
 const fn={float:"floatGame",catch:"catchGame",drag:"dragGame",seq:"seqGame",
  choice:"choiceGame",paint:"paintGame",memory:"memoryGame",fly:"flyGame",
  runner:"runnerGame",maze:"mazeGame",trace:"traceGame",slice:"sliceGame",
  whack:"whackGame",piano:"pianoGame",stack:"stackBlocksGame",board:"boardGame"}[r];
 this[fn](cfg);return true;
};
/* اصل start محفوظ رکھ کر نیا start: ساری 151 چلتی کینوس گیمیں */
KG._start199=KG.start;
KG.start=function(i){
 const box=this.box=document.getElementById("kgame");if(!box)return;
 const k=((i%151)+151)%151;
 if(KG2.route(k)==="keep"&&k!==0){KG._start199.call(this,i);return}
 this.i=i;this.done=false;this.token=(this.token||0)+1;
 try{this.soundOff=localStorage.getItem("kgSound")==="off"}catch(e){this.soundOff=false}
 box.onpointerdown=e=>{const b=e.target.closest&&e.target.closest("button");
  if(b&&!b.disabled){b.classList.remove("kg-pressed");void b.offsetWidth;
   b.classList.add("kg-pressed")}
  const w=box.querySelector(".kg-wrap");
  if(w&&e.clientX){const r=w.getBoundingClientRect(),sp=document.createElement("span");
   sp.className="kg-spark";sp.textContent=["✨","⭐","🌸","🎈"][Math.floor(Math.random()*4)];
   sp.style.left=(e.clientX-r.left)+"px";sp.style.top=(e.clientY-r.top)+"px";
   w.appendChild(sp);setTimeout(()=>sp.remove(),850);
   if(!b)this.beep(520+Math.random()*160)}};
 this.seed=Math.floor(Math.abs(i)/151);
 this.level=(Math.abs(i)%3)+1;
 KG2.play(k);
};
