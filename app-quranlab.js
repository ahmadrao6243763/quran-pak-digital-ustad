/* ===== KIDS MIC LOCK — DO NOT CHANGE / بچوں کا مائک نظام بند ہے =====
   Ali's settled rule (2026-12-27): children's checking is SOFT forever.
   Pass = 40%, only a wrong LETTER is caught (cons_sub), harakat/tajweed
   strictness NEVER applies to children, recording 60s, silence = wrong,
   no Skip / no Forcefully True for children. This broke repeatedly
   (v166-v175, strict 100% in v174, letters judged as duas marking a
   correct Alif wrong) because the rule was copied in many places.
   Now it lives ONLY here. Every recorder config passes through micCfg()
   in Recorder.idle() AND Recorder.start(), so a new page that forgets
   kids:1 still gets the soft check while S.audience==="kids".
   Do not edit these values, do not re-add per-page copies. Adults: 60%. */
const KIDS_MIC=Object.freeze({passMark:40,maxSecs:60,classes:Object.freeze(["cons_sub"])});
function micCfg(cfg){cfg={...(cfg||{})};
 const kids=!!cfg.kids||(typeof S!=="undefined"&&S.audience==="kids"&&["qaida","quran","dua"].includes(cfg.kind));
 if(kids){cfg.kids=1;cfg.passMark=KIDS_MIC.passMark;cfg.maxSecs=KIDS_MIC.maxSecs}
 else{delete cfg.kids;cfg.passMark=60;cfg.maxSecs=cfg.maxSecs||60}
 return cfg}
/* Quran Lab TajweedFormer SDK 4.1.2 — feedback engine per
   https://sdk.quranlab.ai/skills/quranlab-sdk/ref/engine.md
   The SDK hears and reports what it heard; feedback below is this app's
   own work on the model's heads + signed calibration (strict set,
   site classes opted in by the developer, shown as not validated yet).
   No madd/qalqalah/shadda table yet: those checks are left out. */
const QLabEngine={
lse(a,b){if(a===-Infinity)return b;if(b===-Infinity)return a;const m=a>b?a:b,d=Math.abs(a-b);return d>20?m:m+Math.log1p(Math.exp(-d))},
ll(head,S){const T=head.frames,C=head.classes,V=head.values;const seq=[0];for(const u of S){seq.push(u,0)}const L=seq.length;
 let prev=new Float64Array(L).fill(-Infinity),cur=new Float64Array(L).fill(-Infinity);
 prev[0]=V[0];if(L>1)prev[1]=V[seq[1]];
 for(let t=1;t<T;t++){cur.fill(-Infinity);const o=t*C;
  for(let s=0;s<L;s++){let v=prev[s];if(s>0)v=this.lse(v,prev[s-1]);
   if(s>1&&seq[s]!==0&&seq[s]!==seq[s-2])v=this.lse(v,prev[s-2]);
   cur[s]=v===-Infinity?-Infinity:v+V[o+seq[s]]}
  [prev,cur]=[cur,prev]}
 return L>1?this.lse(prev[L-1],prev[L-2]):prev[0]},
tables(head,P){const T=head.frames,C=head.classes,V=head.values,seq=[0];for(const u of P){seq.push(u,0)}const L=seq.length;
 const A=new Float64Array(T*L).fill(-Infinity),B=new Float64Array(T*L).fill(-Infinity);
 A[0]=V[0];if(L>1)A[1]=V[seq[1]];
 for(let t=1;t<T;t++){const o=t*C,po=(t-1)*C,ao=t*L,ap=(t-1)*L;
  for(let s2=0;s2<L;s2++){let v=A[ap+s2];if(s2>0)v=this.lse(v,A[ap+s2-1]);
   if(s2>1&&seq[s2]!==0&&seq[s2]!==seq[s2-2])v=this.lse(v,A[ap+s2-2]);
   A[ao+s2]=v===-Infinity?-Infinity:v+V[o+seq[s2]]}}
 // B[t][s] = log prob of frames after t given state s at frame t
 const last=(T-1)*L;B[last+L-1]=0;if(L>1)B[last+L-2]=0;
 for(let t=T-2;t>=0;t--){const o=(t+1)*C,bo=t*L,bn=(t+1)*L;
  for(let s2=L-1;s2>=0;s2--){let v=B[bn+s2]===-Infinity?-Infinity:V[o+seq[s2]]+B[bn+s2];
   if(s2+1<L&&B[bn+s2+1]!==-Infinity)v=this.lse(v,V[o+seq[s2+1]]+B[bn+s2+1]);
   if(s2+2<L&&seq[s2+2]!==0&&seq[s2+2]!==seq[s2]&&B[bn+s2+2]!==-Infinity)v=this.lse(v,V[o+seq[s2+2]]+B[bn+s2+2]);
   B[bo+s2]=v}}
 const ll=L>1?this.lse(A[last+L-1],A[last+L-2]):A[last];
 return{T,C,V,seq,L,A,B,ll}},
altLl(tab,i,winLen,altWin){const{T,C,V,seq,L,A,B}=tab;const p=2*i,q=2*i+2*winLen;
 const altSeq=[];for(const u of altWin){altSeq.push(u,0)}const w=altSeq.length,q2=p+w;
 // local DP over states p..q2; entry into q2 counted only on first arrival
 let prev=new Float64Array(w+1).fill(-Infinity),cur=new Float64Array(w+1).fill(-Infinity);
 let total=-Infinity;
 for(let t=0;t<T;t++){const o=t*C,ao=t*L;cur.fill(-Infinity);
  // state p: original alpha (prefix identical)
  cur[0]=A[ao+p];
  for(let s2=1;s2<=w;s2++){const val=altSeq[s2-1];let v;
   if(t===0){v=(p+s2<=1)?V[val]:-Infinity}
   else{v=prev[s2];v=this.lse(v,prev[s2-1]);
    if(s2>1&&val!==0&&val!==altSeq[s2-3])v=this.lse(v,prev[s2-2]);
    v=v===-Infinity?-Infinity:v+V[o+val]}
   cur[s2]=v;
   // paths that jump over the blank p straight into the first alt unit
   if(s2===1&&t>0&&p>0&&altWin[0]!==seq[p-1]&&A[(t-1)*L+p-1]!==-Infinity)
    cur[1]=this.lse(cur[1],A[(t-1)*L+p-1]+V[o+altWin[0]])}
  // first arrival at q2 this frame
  let first;
  if(w===0){ // deletion: first arrival at blank p
   if(t===0)first=(p===0?A[0]:-Infinity);
   else{let v=-Infinity;if(p>0)v=this.lse(v,A[(t-1)*L+p-1]);if(p>1&&seq[p]!==0)v=this.lse(v,A[(t-1)*L+p-2]);first=v===-Infinity?-Infinity:v+V[o+0]}
  }else if(t===0){first=cur[w]}
  else{let v=prev[w-1];if(w>1&&altSeq[w-1]!==0)v=this.lse(v,prev[w-2]);first=v===-Infinity?-Infinity:v+V[o+0]}
  if(first!==-Infinity&&B[ao+q]!==-Infinity)total=this.lse(total,first+B[ao+q]);
  // paths that jump over the blank q2 straight to the suffix unit
  const before=w===0?(p>0?A[ao+p-1]:-Infinity):cur[w-1];
  const beforeUnit=w===0?(p>0?seq[p-1]:0):altWin[altWin.length-1];
  if(t<T-1&&q+1<L&&seq[q+1]!==0&&seq[q+1]!==beforeUnit&&before!==-Infinity&&B[(t+1)*L+q+1]!==-Infinity)
   total=this.lse(total,before+V[(t+1)*C+seq[q+1]]+B[(t+1)*L+q+1]);
  // paths ending on the last unit when the window reaches the end
  if(t===T-1&&q===L-1&&before!==-Infinity)total=this.lse(total,before);
  // deletion at the very start: paths beginning on the suffix unit
  if(t===0&&w===0&&p===0&&q+1<L&&B[q+1]!==-Infinity)total=this.lse(total,V[seq[q+1]]+B[q+1]);
  [prev,cur]=[cur,prev]}
 return total},
prepB(head){const V=Float64Array.from(head.values),C=head.classes;
 for(let t=0;t<head.frames;t++){const o=t*C;V[o]=this.lse(V[o],V[o+1]);V[o+1]=-Infinity}
 return{frames:head.frames,classes:C,values:V}},
alts(win){const out=[];const grp=u=>u>=31&&u<=36?[31,32,33,34,35,36]:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
 for(let i=0;i<win.length;i++){const u=win[i];
  for(const r of grp(u))if(r!==u){const w=[...win];w[i]=r;
   let cls;if(u>=31&&r>=31)cls=(u+3===r)?"short_to_long":(r+3===u)?"long_to_short":"vowel_sub";else cls="cons_sub";
   out.push({win:w,cls})}
  out.push({win:win.filter((_,j)=>j!==i),cls:u>=31?"vowel_del":"cons_del"});
  if(!(u>=31)&&i===win.length-1&&win.length===1)for(const r of[31,32,33,34,35,36])out.push({win:[...win,r],cls:"vowel_ins"});
 }return out},
run(headsA,headsB,cal,context,units,wordsOf,optIn){
 const ctx=cal.contexts[context]||cal.contexts[cal.default_context];
 const P=[],W=[];units.forEach((u,i)=>{if(u!==1){P.push(u);W.push(wordsOf?wordsOf[i]:0)}});
 const B=this.prepB(headsB);
 const tabA=this.tables(headsA,P),tabB=this.tables(B,P);
 const llAP=tabA.ll,llBP=tabB.ll;
 const fusion=ctx.fusion||{},clip=(fusion.clip||[-30,30]);
 const sites=[];
 for(let i=0;i<P.length;i++){const u=P[i];if(u<2||u>29)continue;
  const win=(i+1<P.length&&P[i+1]>=31&&P[i+1]<=36)?[u,P[i+1]]:[u];
  const best={};
  for(const alt of this.alts(win)){
   const llrA=this.altLl(tabA,i,win.length,alt.win)-llAP,llrB=this.altLl(tabB,i,win.length,alt.win)-llBP;
   const a=(fusion.a&&fusion.a[alt.cls]!=null)?fusion.a[alt.cls]:((fusion.a&&fusion.a.default)!=null?fusion.a.default:0.8);
   let fused=a*llrA+(1-a)*llrB;if(!Number.isFinite(fused))fused=-30;
   fused=Math.max(clip[0],Math.min(clip[1],fused));
   if(!best[alt.cls]||fused>best[alt.cls].fused)best[alt.cls]={fused,alternative:alt.win,llrA,llrB};
  }
  const flagged=[];
  for(const cls of cal.classes){const b=best[cls];if(!b)continue;
   const st=ctx.sites&&ctx.sites[cls];if(!st||st.status==="off")continue;if(optIn&&!optIn.includes(cls))continue;
   const th=st.thresholds&&st.thresholds.strict;
   if(th!=null&&b.fused>th)flagged.push(cls)}
  let siteClass=null,bestF=-Infinity;
  for(const cls of cal.classes)if(flagged.includes(cls)&&best[cls].fused>bestF){bestF=best[cls].fused;siteClass=cls}
  sites.push({i,window:win,word:W[i],classes:best,flagged,siteClass});
 }
 return{sites,path:P,pathWord:W};
}};

function duaUnits(model,text,pause=true){
 const norm=String(text||"")
  .replace(/([ً-ٟ])(ّ)/g,"$2$1");
 const words=norm.replace(/[()\[\]{}«»"“”]/g," ").split(/\s+/).filter(Boolean);
 const units=[],wordsOf=[];let wi=-1;
 const sun="تثدذرزسشصضطظنل";
 const push=(u)=>{if(u!=null&&u>=2){units.push(u);wordsOf.push(wi)}};
 const cid=(ch)=>{const map={"ة":"ت","ى":"ا","ؤ":"ء","ئ":"ء","آ":"ء","أ":"ء","إ":"ء","ٱ":"ا","ک":"ك","ی":"ي","ہ":"ه","ھ":"ه","ے":"ي","ۀ":"ه","ؤ":"ء","ئ":"ء","ء":"ء","آ":"ء"};try{return model.tokens.id(map[ch]||ch)}catch(e){return null}};
 for(const w of words){
  let clean=w.replace(/[ـٕٓٔۖ-ۭ.,،؛:!?؟﴾﴿]/g,"");
  if(!clean)continue;wi++;
  // Allah / Allahumma, with or without a prefix (bi-, wa-, li-...):
  // in connected reading there is no hamza or opening vowel before it,
  // so encoding one flags a correct reading (kids Bismillah 25% bug).
  const base=clean.replace(/[ً-ٰٟ]/g,"");
  const allahM=base.match(/^(ب|و|ف|ل|ت)?(الله|لله)(م)?$/);
  if(allahM&&!(allahM[1]==="ل"&&allahM[2]==="الله")){
   const pre=allahM[1]||(base==="لله"?"ل":null),isHumma=!!allahM[3];
   if(pre){push(cid(pre));push(pre==="ل"||pre==="ب"?32:31)}
   else if(wi===0){push(cid("ء"));push(31)}
   push(cid("ل"));push(cid("ل"));push(34);push(cid("ه"));
   if(isHumma){push(33);push(cid("م"));push(cid("م"));push(31)}
   else{const fv=[...clean].reverse().find(c=>"َُِ".includes(c));if(fv)push(fv==="َ"?31:fv==="ِ"?32:33)}
   continue;
  }
  // Hamzat wasl of the definite article: connected, the alif drops;
  // before a sun letter the lam drops too and the sun letter doubles
  // (ar-rahman, ash-shaytan). At the start it is pronounced "a-".
  if(clean[0]==="ا"&&clean[1]==="ل"&&clean.length>2){
   if(sun.includes(clean[2]))clean=wi===0?"اَ"+clean.slice(2):clean.slice(2);
   else if(wi===0)clean="اَ"+clean.slice(1);
   else clean=clean.slice(1);
  }else if(wi>0&&clean[0]==="ا"&&"َُِ".includes(clean[1]||"")&&clean[3]==="ْ"){
   clean=clean.slice(2); // wasl alif of e.g. ihdina drops when connected
  }
  const chars=[...clean];let prevCons=null;
  for(let i=0;i<chars.length;i++){
   const ch=chars[i],next=chars[i+1]||"";
   if(ch==="ً"){push(31);push(cid("ن"));continue}
   if(ch==="ٌ"){push(33);push(cid("ن"));continue}
   if(ch==="ٍ"){push(32);push(cid("ن"));continue}
   if(ch==="َ"){push(31);continue}
   if(ch==="ِ"){push(32);continue}
   if(ch==="ُ"){push(33);continue}
   if(ch==="ّ"){if(prevCons!=null)push(prevCons);continue}
   if(ch==="ْ"||ch==="ٰ"){if(ch==="ٰ"){if(units.length&&units[units.length-1]===31){units[units.length-1]=34}else push(34)}continue}
   if(ch==="ٖ"){push(35);continue}
   if(ch==="ٗ"){push(36);continue}
   if(/[ً-ٟ]/.test(ch))continue;
   if(ch==="ا"||ch==="ى"){
     if(ch==="ا"&&i>0&&chars[i+2]==="ْ"){prevCons=null;continue}
     if(units.length&&wordsOf[wordsOf.length-1]===wi&&units[units.length-1]===31){units[units.length-1]=34;prevCons=null;continue}
     if(i===0){prevCons=cid("ء");push(prevCons);continue}
     push(34);prevCons=null;continue}
   if(ch==="و"&&units.length&&wordsOf[wordsOf.length-1]===wi&&units[units.length-1]===33){units[units.length-1]=36;prevCons=null;continue}
   if(ch==="ي"&&units.length&&wordsOf[wordsOf.length-1]===wi&&units[units.length-1]===32){units[units.length-1]=35;prevCons=null;continue}
   if(ch==="ل"&&i===1&&chars[0]==="ا"&&sun.includes(next))continue;
   if(ch==="ٱ")continue;
   const id=cid(ch);if(id!=null){push(id);prevCons=id}
   if(ch==="آ")push(34);
  }
 }
 // Pause at the end (and at ، ؛ :) drops the final short vowel/tanween,
 // so a correctly paused ending is not flagged as a deleted vowel.
 const pauseWord=(w)=>{
   for(let i=units.length-1;i>=0;i--){
     if(wordsOf[i]!==w)continue;
     const u=units[i];
     if(u===31||u===32||u===33){units.splice(i,1);wordsOf.splice(i,1);continue}
     break;
   }
 };
 if(pause)words.forEach((w,i)=>{if(/[،؛:]$/.test(w))pauseWord(i)});
 if(pause&&wi>=0){
   const last=words[words.length-1]||"";
   if(/[ٌٍ]$/.test(last)){ // tanween vowel + noon both drop in pause
     for(let n=0;n<2&&units.length;n++){units.pop();wordsOf.pop()}
   }else if(/ًا$/.test(last)){
     // encoded as short-a + noon + long-aa; pause keeps only long-aa
     if(units.length>2&&units[units.length-1]===34){units.splice(units.length-3,2);wordsOf.splice(wordsOf.length-3,2)}
   }else pauseWord(wi);
 }
 return{units,wordsOf,wordCount:wi+1};
}

const QLab={client:null,model:null,loading:null,lastError:"",timing:{},pct:-1,ready:false,
preload(){setTimeout(()=>this.paint(),50);this.load().catch(()=>{})},
retry(){this.loading=null;this.lastError="";this.pct=-1;this.preload()},
paint(){const ur=typeof S!=="undefined"&&S.lang==="ur";
 const txt=this.ready?(ur?"جانچ تیار ہے ✓":"Checker ready ✓"):this.lastError?(ur?"ڈاؤن لوڈ رک گیا — انٹرنیٹ دیکھ کر دوبارہ کوشش کریں":"Download stopped — check internet and retry"):this.pct>=100?(ur?"جانچ تیار ہو رہی ہے…":"Checker finishing…"):this.pct>=0?(ur?`جانچنے والا نظام ڈاؤن لوڈ ہو رہا ہے… ${this.pct}% (صرف پہلی بار)`:`Downloading checker… ${this.pct}% (first time only)`):(ur?"جانچنے والا نظام تیار ہو رہا ہے…":"Preparing checker…");
 document.querySelectorAll("#qlStatus,#procStatus").forEach(el=>{el.innerHTML=txt+(this.lastError&&!this.ready?` <button class="btn sm" onclick="QLab.retry()">${ur?"دوبارہ کوشش":"Retry"}</button>`:"")});
 const bar=document.getElementById("procBarFill");if(bar)bar.style.width=(this.ready?100:Math.max(2,this.pct))+"%";
 const bar2=document.getElementById("qlBarFill");if(bar2)bar2.style.width=(this.ready?100:Math.max(2,this.pct))+"%";
 if(this.ready&&!this._hideT){this._hideT=setTimeout(()=>{document.querySelectorAll("#qlStatus").forEach(el=>{el.style.display="none";const pb=el.nextElementSibling;if(pb&&pb.classList.contains("procbar"))pb.style.display="none"})},1800)}},
load(){if(this.model)return Promise.resolve(this.model);if(this.loading)return this.loading;
 this.loading=(async()=>{
  if(!window.QuranLab)throw new Error("Quran Lab loader not loaded");
  const key=(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&window.QURANLAB_DEV_KEY?window.QURANLAB_DEV_KEY:window.QURANLAB_KEY;
  if(!this.client)this.client=await QuranLab.TajweedClient.create({key});
  this.paint();
  let lastProgress=Date.now();
  const stall=new Promise((_,rej)=>{const iv=setInterval(()=>{if(this.ready){clearInterval(iv);return}
    if(Date.now()-lastProgress>60000){clearInterval(iv);rej(new Error("download stalled: no progress for 60s"))}},5000)});
  const work=(async()=>{
   try{await this.client.prefetch({onProgress:p=>{lastProgress=Date.now();
     if(p&&p.bytesTotal>0){this.pct=Math.min(100,Math.round(p.bytesDone/p.bytesTotal*100));this.paint()}}})}catch(e){/* model() below surfaces the real error */}
   this.pct=Math.max(this.pct,99);this.paint();
   this.model=await this.client.model();this.ready=true;this.pct=100;this.lastError="";this.paint();
   return this.model})();
  return Promise.race([work,stall])})().catch(e=>{this.loading=null;this.lastError=(e&&e.code?e.code+": ":"")+String((e&&e.message)||e);this.paint();throw e});
 return this.loading},
status(txt){const el=document.getElementById("procStatus");if(el&&this.ready)el.textContent=txt;else this.paint()},
async decode16k(blob){const buf=await blob.arrayBuffer();const AC=window.AudioContext||window.webkitAudioContext;const ctx=new AC();
 let audio;try{audio=await ctx.decodeAudioData(buf.slice(0))}finally{try{ctx.close()}catch(e){}}
 const len=Math.max(1,Math.ceil(audio.duration*16000));
 const off=new OfflineAudioContext(1,len,16000);const src=off.createBufferSource();src.buffer=audio;src.connect(off.destination);src.start();
 const s=(await off.startRendering()).getChannelData(0);
 let a=0,b=s.length;while(a<b&&Math.abs(s[a])<0.01)a++;while(b>a&&Math.abs(s[b-1])<0.01)b--;
 a=Math.max(0,a-1600);b=Math.min(s.length,b+1600);
 return b-a>1600?s.slice(a,b):s},
async check(blob,cur){
 const t0=performance.now();
 this.status(S.lang==="ur"?"تجوید جانچنے والا نظام تیار ہو رہا ہے… پہلی بار ڈاؤن لوڈ ہوگا":"Preparing the tajweed checker… first time downloads once");
 const model=await this.load();
 this.status(S.lang==="ur"?"آپ کی آواز سنی جا رہی ہے…":"Listening to your voice…");
 const samples=await this.decode16k(blob);
 const session=model.session({heads:["log_probs","inter1_log_probs"]});
 let heardText="";
 const reading=(async()=>{try{for await(const chunk of session.chunks){if(chunk.decoded&&chunk.decoded.text)heardText=chunk.decoded.text}}catch(e){}})();
 session.push(samples);
 const heads=await session.finish();await reading;
 return this.checkHeads(heads,session,cur,heardText,samples.length/16000,model);
},
async checkHeads(heads,session,cur,heardText,secs,model){
 const t0=performance.now();
 model=model||await this.load();
 const headA=heads.get("log_probs"),headB=heads.get("inter1_log_probs");
 if(!model.calibration)throw new Error("calibration unavailable");
 const cal=model.calibration.json;
 let units,wordsOf,wordCount,readCount=null,remainCount=null,startOffset=0;
 const optIn=cur.kids?[...KIDS_MIC.classes]:undefined; // KIDS MIC LOCK: soft, letter only
 if(cur.kind==="quran"){
  this.refCache=this.refCache||{};const rk=cur.n+":"+cur.a;
  if(!this.refCache[rk])this.refCache[rk]=await model.reference.units(cur.n,cur.a);
  const ref=this.refCache[rk];
  const start=cur.partStart||0;
  // Judge at most the next 24 words: one breath/take cannot pass them,
  // and words not read yet must never be marked wrong.
  const windowEnd=Math.min(ref.wordCount,start+24);
  const keep=[];ref.units.forEach((u,i)=>{const w=ref.words[i];if(w>=start&&w<windowEnd)keep.push(i)});
  units=keep.map(i=>ref.units[i]);wordsOf=keep.map(i=>ref.words[i]-start);
  wordCount=windowEnd-start;remainCount=ref.wordCount-start;
 }else if(cur.kind==="dua"){const enc=duaUnits(model,cur.scanText||cur.target||"");if(!enc.units.length)throw new Error("dua text not recognised");units=enc.units;wordsOf=enc.wordsOf;wordCount=enc.wordCount;remainCount=cur.totalWords?cur.totalWords-(cur.partStart||0):wordCount;
 }else{
  // Qaida: judge the whole spoken item, not only its first letter.
  // Accept the glyph reading, the full spelling phrase, or its final
  // sound (e.g. بَ, "با زبر بَ") — whichever the learner actually said.
  const variants=[...new Set([cur.scanText,cur.target,cur.checkText,
    String(cur.target||"").trim().split(/\s+/).pop()].filter(Boolean))];
  let best=null;
  for(const v of variants){
   const enc=duaUnits(model,v,false);if(!enc.units.length)continue;
   const r=QLabEngine.run(headA,headB,cal,model.defaultContext,enc.units,enc.wordsOf,optIn);
   const fw=r.sites.filter(s=>s.siteClass).length;
   if(!best||fw<best.fw)best={fw,r,enc};
   if(fw===0)break;
  }
  if(!best)throw new Error("qaida text not recognised");
  units=best.enc.units;wordsOf=best.enc.wordsOf;wordCount=1;
  const flagged0=new Set(best.r.sites.filter(s=>s.siteClass).map(s=>s.word));
  this.timing.totalMs=Math.round(performance.now()-t0);
  return{words:[cur.scanText||cur.target||""],marks:[flagged0.size===0],readCount:1,startOffset:0,remainCount:1,heard:heardText.trim().length>0||secs>0.5,heardText,flags:best.r.sites.filter(s=>s.siteClass)};
 }
 const context=model.defaultContext;
 let res=null;
 if((cur.kind==="quran"||cur.kind==="dua")&&wordCount>2){
  // Judge ONLY the words actually read. Judging a longer window than
  // the take forces the alignment to squeeze unread words into the
  // audio, which flags every word red (the v129 0% bug). Estimate the
  // read count from how much the model heard, then refine +-2 words
  // by which prefix length the engine flags least.
  const heardWords=heardText.trim()?heardText.trim().split(/\s+/).length:0;
  const byTime=Math.max(1,Math.floor(secs/0.35));
  const guess=Math.max(1,Math.min(wordCount,Math.max(heardWords,Math.min(wordCount,byTime))));
  const cand=[...new Set([guess-2,guess-1,guess,guess+1,guess+2].filter(k=>k>=1&&k<=wordCount))];
  const runs=[];
  for(const off of [0,1])for(const k of cand){if(off+k>wordCount)continue;
   const keep=[];units.forEach((u,i)=>{if(wordsOf[i]>=off&&wordsOf[i]<off+k)keep.push(i)});
   if(!keep.length)continue;
   const r=QLabEngine.run(headA,headB,cal,context,keep.map(i=>units[i]),keep.map(i=>wordsOf[i]-off),optIn);
   const fw=new Set(r.sites.filter(x=>x.siteClass).map(x=>x.word)).size;
   runs.push({k,off,r,fw,ratio:fw/k,dist:Math.abs(k-guess)+off*0.5});
  }
  runs.sort((a,b)=>a.ratio-b.ratio||(cur.kids?b.k-a.k:0)||a.dist-b.dist||a.fw-b.fw);
  const chosen=runs[0];
  readCount=chosen.k;startOffset=chosen.off;res=chosen.r;wordCount=readCount;
 }else{
  res=QLabEngine.run(headA,headB,cal,context,units,wordsOf,optIn);
  if(cur.kind==="quran"){readCount=wordCount;
   const fw0=new Set(res.sites.filter(x=>x.siteClass).map(x=>x.word)).size;
   if(fw0>=Math.ceil(wordCount/2)&&wordCount>2){ // possible start offset: learner began a word later
    for(const off of [1,2]){const keep=[];units.forEach((u,i)=>{if(wordsOf[i]>=off)keep.push(i)});
     const r=QLabEngine.run(headA,headB,cal,context,keep.map(i=>units[i]),keep.map(i=>wordsOf[i]-off),optIn);
     const fw=new Set(r.sites.filter(x=>x.siteClass).map(x=>x.word)).size;
     if(fw<fw0-off){res=r;startOffset=off;readCount=wordCount-off;wordCount=readCount;break}}
   }
  }
 }
 const flaggedWords=new Set(res.sites.filter(s=>s.siteClass).map(s=>s.word));
 let displayWords=(cur.scanText||cur.target||"").split(/\s+/).filter(Boolean);
 if(cur.kind==="quran"||cur.kind==="dua")displayWords=displayWords.slice(startOffset,startOffset+Math.max(1,readCount));
 let marks;
 if(cur.kind==="qaida")marks=displayWords.map(()=>flaggedWords.size===0);
 else if(wordCount===displayWords.length)marks=displayWords.map((_,i)=>!flaggedWords.has(i));
 else marks=displayWords.map((_,i)=>{const a=Math.floor(i*wordCount/displayWords.length),b=Math.max(a+1,Math.floor((i+1)*wordCount/displayWords.length));for(let w=a;w<b;w++)if(flaggedWords.has(w))return false;return true});
 const outcome={correct:flaggedWords.size===0,mistakes:res.sites.filter(s=>s.siteClass).length,rules:[...new Set(res.sites.filter(s=>s.siteClass).map(s=>s.siteClass))]};
 try{if(cur.kind==="quran")session.reportRecited(cur.n,cur.a,cur.a,{outcome})}catch(e){}
 this.timing.totalMs=Math.round(performance.now()-t0);
 if((cur.kind==="quran"||cur.kind==="dua")&&readCount>0){marks=marks.slice(0,readCount)}
 if((cur.kind==="quran"||cur.kind==="dua")&&readCount===0){marks=displayWords.map(()=>false)}
 return{words:displayWords,marks,readCount,startOffset,remainCount,heard:heardText.trim().length>0||secs>0.5,heardText,flags:res.sites.filter(s=>s.siteClass)};
},
// Live place-following (engine.md: following the learner's place may use
// the decoded layer; it never flags a mistake). Only SETTLED tokens are
// read. A word lights green when the settled sounds have passed its last
// unit; wrong/extra sounds simply do not advance the pointer, and no red
// is ever shown live. The judgement itself still happens after the take
// ends, in checkHeads(), on the whole take's heads + calibration.
makeFollower(E,noonId){
 const eq=(a,b)=>a===b||(a===31&&b===34)||(a===34&&b===31)||(a===32&&b===35)||(a===35&&b===32)||(a===33&&b===36)||(a===36&&b===33)||(noonId!=null&&((a===30&&b===noonId)||(a===noonId&&b===30)));
 const lastOf={};E.forEach((e,i)=>lastOf[e.w]=i);
 const firstOf={};E.forEach((e,i)=>{if(!(e.w in firstOf))firstOf[e.w]=i});
 return{ptr:0,settled:[],green:new Set(),anchored:false,skipBefore:-1,
  feed(id){
   if(id==null||id===0)return[];
   this.settled.push(id);
   if(id===1)return[]; // word bar: position only, never advances alone
   // Re-anchor once if the learner began a word or two later and the
   // pointer has not moved: pick the word start whose units match the
   // settled sounds best. Skipped words are NOT lit.
   if(!this.anchored&&this.ptr===0&&this.settled.filter(x=>x>1).length>=5){
    this.anchored=true;
    const toks=this.settled.filter(x=>x>1);
    const scoreFrom=(st)=>{let q=st,m=0;for(const t of toks){if(q<E.length&&eq(E[q].u,t)){q++;m++}else if(q+1<E.length&&E[q+1].w===E[q].w&&eq(E[q+1].u,t)){q+=2;m++}}return{m,q}};
    const base=scoreFrom(0);let best=null;
    const words=[...new Set(E.map(e=>e.w))];
    for(const w of words.slice(1,3)){const r=scoreFrom(firstOf[w]);if(r.m>=4&&r.m>base.m+1&&(!best||r.m>best.m))best={...r,w}}
    if(best){this.ptr=best.q;this.skipBefore=best.w}
   }
   if(this.ptr<E.length){
    if(eq(E[this.ptr].u,id))this.ptr++;
    else if(this.ptr+1<E.length&&E[this.ptr+1].w===E[this.ptr].w&&eq(E[this.ptr+1].u,id))this.ptr+=2;
    else if(this.ptr+1<E.length&&E[this.ptr+1].w!==E[this.ptr].w){
     // learner already on the next word's first sound and at most two
     // units of this word remain unheard: move on with them
     const remain=lastOf[E[this.ptr].w]-this.ptr+1;
     const nw=E[this.ptr].w+1;
     if(remain<=2&&nw in firstOf&&eq(E[firstOf[nw]].u,id))this.ptr=firstOf[nw]+1;
    }
   }
   const lit=[];
   for(const w in lastOf){const wi=+w;if(wi>=this.skipBefore&&lastOf[w]<this.ptr&&!this.green.has(wi)){this.green.add(wi);lit.push(wi)}}
   return lit.sort((a,b)=>a-b);
  }};
},
liveAttach(cur,stream,onWord){
 const h={dead:false,paused:false,failed:false,session:null,buffer:[],buffered:0,pushed:0,heardText:"",green:new Set(),follower:null,script:null,gain:null,reading:null};
 cur.live=h;
 h.ready=(async()=>{
  try{
   const model=await this.load();if(h.dead)return;
   this.refCache=this.refCache||{};const rk=cur.n+":"+cur.a;
   if(!this.refCache[rk])this.refCache[rk]=await model.reference.units(cur.n,cur.a);
   const ref=this.refCache[rk],start=cur.partStart||0;
   const E=[];ref.units.forEach((u,i)=>{const w=ref.words[i];if(u!==1&&w>=start)E.push({u,w})});
   let noonId=null;try{noonId=model.tokens.id("ن")}catch(e){}
   h.follower=this.makeFollower(E,noonId);
   const session=model.session({heads:["log_probs","inter1_log_probs"]});h.session=session;h.model=model;
   let done=0;
   h.reading=(async()=>{try{for await(const chunk of session.chunks){
     const d=chunk.decoded;if(!d)continue;
     if(d.text)h.heardText=d.text;
     const toks=d.tokens||[],settled=Math.min(d.settled||0,toks.length);
     for(let i=done;i<settled;i++){const t=toks[i];const id=(t&&typeof t==="object")?t.id:t;
       for(const w of h.follower.feed(id)){h.green.add(w);try{onWord(w)}catch(e){}}}
     if(settled>done)done=settled;
    }}catch(e){}})();
   for(const b of h.buffer){session.push(b);h.pushed+=b.length}
   h.buffer=[];h.buffered=0;
  }catch(e){h.failed=true;h.error=e}
 })();
 try{
  const ctx=cur.ctx||new (window.AudioContext||window.webkitAudioContext)();
  if(ctx.state==="suspended")ctx.resume().catch(()=>{});
  const src=cur.srcNode||ctx.createMediaStreamSource(stream);
  const script=ctx.createScriptProcessor(4096,1,1);
  const gain=ctx.createGain();gain.gain.value=0;
  script.onaudioprocess=e=>{
   if(h.dead||h.paused)return;
   const inp=e.inputBuffer.getChannelData(0),ratio=ctx.sampleRate/16000;
   const n=Math.floor(inp.length/ratio),out=new Float32Array(n);
   for(let i=0;i<n;i++){const a=Math.floor(i*ratio),b=Math.min(inp.length,Math.max(a+1,Math.floor((i+1)*ratio)));let sum=0;for(let j=a;j<b;j++)sum+=inp[j];out[i]=sum/(b-a)}
   if(h.session&&!h.failed){try{h.session.push(out);h.pushed+=out.length}catch(err){h.failed=true}}
   else if(h.buffered<16000*35){h.buffer.push(out);h.buffered+=out.length}
  };
  src.connect(script);script.connect(gain);gain.connect(ctx.destination);
  h.script=script;h.gain=gain;
 }catch(e){h.failed=true;h.error=e}
 h.kill=()=>{h.dead=true;try{h.script&&(h.script.onaudioprocess=null,h.script.disconnect())}catch(e){}try{h.gain&&h.gain.disconnect()}catch(e){}};
 h.finish=async()=>{
  h.paused=true;h.kill();
  await h.ready;
  if(h.failed||!h.session)throw h.error||new Error("live session unavailable");
  const heads=await h.session.finish();await h.reading;
  return{heads,session:h.session,heardText:h.heardText,secs:h.pushed/16000,green:[...h.green],model:h.model};
 };
 return h;
},
async checkLive(cur){
 const t0=performance.now();
 const r=await cur.live.finish();
 const res=await this.checkHeads(r.heads,r.session,cur,r.heardText,r.secs,r.model);
 res.liveGreen=r.green;
 this.timing.totalMs=Math.round(performance.now()-t0);
 return res;
}
};
