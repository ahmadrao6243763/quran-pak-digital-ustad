/* بچوں کے تحفے: اصلی چھوٹے کھیل */
const KG={i:0,fails:{},
fail(k){const n=this.fails[k]=(this.fails[k]||0)+1;return n>=3?`<p class="kids-pace">🤲 کوئی بات نہیں! استاد یا امی ابو کے ساتھ دوبارہ سنیں، پھر پڑھیں۔</p>`:""},
mix(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1])},
btn(label,attr,style){return `<button type="button" class="btn ghost" ${attr} style="font-size:1.6rem;min-width:72px;min-height:64px;margin:5px;${style||""}">${label}</button>`},
win(){S.kidsGift=S.kidsGift||{};if((S.kidsGift[this.i]||0)<5){S.kidsGift[this.i]=5;addPoints(3);save()}this.say("🌟 ماشاء اللہ! کھیل مکمل ہو گیا")},
say(t){const e=document.getElementById("kgMsg");if(e)e.textContent=t},
q(title,show,opts,right){this.box.innerHTML=`<p>${title}</p><div style="font-size:2.4rem" dir="rtl">${show}</div><div>${opts.map((o,n)=>this.btn(o,`data-n="${n}"`)).join("")}</div>`;
 this.box.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(opts[+b.dataset.n]===right)this.win();else this.say("اچھی کوشش! دوبارہ دیکھیں")})},
pairs(faces){let open=[],left=faces.length;const d=this.mix(faces.concat(faces));
 this.box.innerHTML=`<p>ایک جیسے دو کارڈ ملاؤ</p><div dir="rtl">${d.map((f,n)=>this.btn("؟",`data-n="${n}"`)).join("")}</div>`;
 this.box.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(open.length>1||open.includes(b)||b.disabled)return;b.textContent=d[+b.dataset.n];open.push(b);if(open.length<2)return;
  const[x,y]=open;if(x.textContent===y.textContent){x.disabled=y.disabled=true;open=[];if(--left===0)this.win()}else setTimeout(()=>{x.textContent=y.textContent="؟";open=[]},800)})},
start(i){const box=this.box=document.getElementById("kgame");if(!box)return;this.i=i;
 const all=QAIDA[0].items.map(x=>x.g),target=all[Math.max(0,i-2)%all.length];
 const others=this.mix(all.filter(x=>x!==target)).slice(0,3),r=a=>a[Math.floor(Math.random()*a.length)],n=r([3,4,5,6]);
 const k=i%8;
 if(k===0)this.q("یہی حرف تلاش کرو",target,this.mix([target,...others]),target);
 else if(k===1)this.pairs([target,...others.slice(0,2)]);
 else if(k===2)this.q("ستارے گنو","⭐".repeat(n),[n-1,n,n+1],n);
 else if(k===3){const h=r([["سلام کرنا","جھوٹ بولنا"],["سچ بولنا","چیزیں بکھیرنا"],["ہاتھ دھونا","کسی کو تنگ کرنا"],["بڑوں کی عزت کرنا","غصے میں چیخنا"]]);this.q("اچھی عادت چنو","💚",this.mix(h),h[0])}
 else if(k===4)this.pairs(["🔴","🔵","🟢"]);
 else if(k===5)this.q("کتنی پتیاں (پھول) ہیں؟","🌸".repeat(n),[n-1,n,n+1],n);
 else if(k===6){const s=r([["مثلث","🔺"],["چوکور","🟦"],["دائرہ","⚪"]]);this.q(`${s[0]} کہاں ہے؟`,"",this.mix(["🔺","🟦","⚪"]),s[1])}
 else this.trace()},
trace(){const P=[[40,150],[110,50],[190,150],[280,50]];let next=0,down=false;
 this.box.innerHTML=`<p>پہلے نقطے سے انگلی چلا کر سب نقطے ملاؤ</p><canvas width="320" height="200" style="max-width:100%;background:#fff;border-radius:16px;touch-action:none"></canvas>`;
 const c=this.box.querySelector("canvas"),x=c.getContext("2d");
 P.forEach((p,n)=>{x.beginPath();x.arc(p[0],p[1],12,0,7);x.fillStyle=n?"#0b8290":"#ef5d5d";x.fill()});
 const at=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height]};
 const hit=p=>{if(next<P.length&&Math.hypot(p[0]-P[next][0],p[1]-P[next][1])<24){next++;if(next===P.length)this.win()}};
 c.onpointerdown=e=>{down=true;const p=at(e);x.beginPath();x.moveTo(...p);hit(p)};
 c.onpointermove=e=>{if(!down)return;const p=at(e);x.lineTo(...p);x.strokeStyle="#d2a02c";x.lineWidth=5;x.stroke();hit(p)};
 c.onpointerup=c.onpointercancel=()=>{down=false}}
};
Practice.kidsGift=function(i){i=+i||0;if(!(S.kidsDone||{})[i])return Views.kidsHome();const act=KIDS_ACTS[i%8];
 setTimeout(()=>KG.start(i),0);
 return `<main class="kids-home"><div class="row"><button class="btn ghost sm" onclick="go('learn','kids')">${icon("back")}</button><h2 class="grow">🎁 ${S.lang==="ur"?act[1]:act[2]}</h2></div>
 <section class="card" style="text-align:center"><div id="kgame"></div><p id="kgMsg" class="kids-pace" aria-live="polite"></p></section></main>`};
