/* Quran Lab TajweedFormer SDK 4.1.2 — feedback engine per
   https://sdk.quranlab.ai/skills/quranlab-sdk/ref/engine.md
   The SDK hears and reports what it heard; feedback below is this app's
   own work on the model's heads + signed calibration (strict set,
   site classes opted in by the developer, shown as not validated yet).
   No madd/qalqalah/shadda table yet: those checks are left out. */
const QLabEngine={
lse(a,b){if(a===-Infinity)return b;if(b===-Infinity)return a;const m=Math.max(a,b);return m+Math.log(Math.exp(a-m)+Math.exp(b-m))},
ll(head,S){const T=head.frames,C=head.classes,V=head.values;const seq=[0];for(const u of S){seq.push(u,0)}const L=seq.length;
 let prev=new Float64Array(L).fill(-Infinity),cur=new Float64Array(L).fill(-Infinity);
 prev[0]=V[0];if(L>1)prev[1]=V[seq[1]];
 for(let t=1;t<T;t++){cur.fill(-Infinity);const o=t*C;
  for(let s=0;s<L;s++){let v=prev[s];if(s>0)v=this.lse(v,prev[s-1]);
   if(s>1&&seq[s]!==0&&seq[s]!==seq[s-2])v=this.lse(v,prev[s-2]);
   cur[s]=v===-Infinity?-Infinity:v+V[o+seq[s]]}
  [prev,cur]=[cur,prev]}
 return L>1?this.lse(prev[L-1],prev[L-2]):prev[0]},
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
 const llAP=this.ll(headsA,P),llBP=this.ll(B,P);
 const fusion=ctx.fusion||{},clip=(fusion.clip||[-30,30]);
 const sites=[];
 for(let i=0;i<P.length;i++){const u=P[i];if(u<2||u>29)continue;
  const win=(i+1<P.length&&P[i+1]>=31&&P[i+1]<=36)?[u,P[i+1]]:[u];
  const best={};
  for(const alt of this.alts(win)){
   const S=[...P.slice(0,i),...alt.win,...P.slice(i+win.length)];
   const llrA=this.ll(headsA,S)-llAP,llrB=this.ll(B,S)-llBP;
   const a=(fusion.a&&fusion.a[alt.cls]!=null)?fusion.a[alt.cls]:((fusion.a&&fusion.a.default)!=null?fusion.a.default:0.8);
   let fused=a*llrA+(1-a)*llrB;if(!Number.isFinite(fused))fused=-30;
   fused=Math.max(clip[0],Math.min(clip[1],fused));
   if(!best[alt.cls]||fused>best[alt.cls].fused)best[alt.cls]={fused,alternative:alt.win,llrA,llrB};
  }
  const flagged=[];
  for(const cls of cal.classes){const b=best[cls];if(!b)continue;
   const st=ctx.sites&&ctx.sites[cls];if(!st||st.status==="off")continue;if(st.status!=="validated"&&optIn&&!optIn.includes(cls))continue;
   const th=st.thresholds&&st.thresholds.strict;
   if(th!=null&&b.fused>th)flagged.push(cls)}
  let siteClass=null,bestF=-Infinity;
  for(const cls of cal.classes)if(flagged.includes(cls)&&best[cls].fused>bestF){bestF=best[cls].fused;siteClass=cls}
  sites.push({i,window:win,word:W[i],classes:best,flagged,siteClass});
 }
 return{sites,path:P,pathWord:W};
}};

function duaUnits(model,text){
 const words=String(text||"").replace(/[()\[\]{}«»"“”]/g," ").split(/\s+/).filter(Boolean);
 const units=[],wordsOf=[];let wi=-1;
 const sun="تثدذرزسشصضطظنل";
 const push=(u)=>{if(u!=null&&u>=2){units.push(u);wordsOf.push(wi)}};
 const cid=(ch)=>{const map={"ة":"ت","ى":"ا","ؤ":"ء","ئ":"ء","آ":"ء","أ":"ء","إ":"ء","ٱ":"ا"};try{return model.tokens.id(map[ch]||ch)}catch(e){return null}};
 for(const w of words){
  const clean=w.replace(/[ـٰٕٓٔۖ-ۭ.,،؛:!?؟﴾﴿]/g,"");
  if(!clean)continue;wi++;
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
   if(/[ً-ٟ]/.test(ch))continue;
   if(ch==="ا"||ch==="ى"){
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
 const headA=heads.get("log_probs"),headB=heads.get("inter1_log_probs");
 if(!model.calibration)throw new Error("calibration unavailable");
 const cal=model.calibration.json;
 let units,wordsOf,wordCount;
 if(cur.kind==="quran"){
  const ref=await model.reference.units(cur.n,cur.a);
  units=ref.units;wordsOf=ref.words;wordCount=ref.wordCount;
  if(cur.partTotal>1&&cur.partStart!=null){
   // Long ayah: judge only this part's words against this take.
   const keep=[];units.forEach((u,i)=>{const w=wordsOf[i];if(w>=cur.partStart&&w<cur.partEnd)keep.push(i)});
   units=keep.map(i=>ref.units[i]);wordsOf=keep.map(i=>ref.words[i]-cur.partStart);
   wordCount=cur.partEnd-cur.partStart;
  }
 }else if(cur.kind==="dua"){const enc=duaUnits(model,cur.scanText||cur.target||"");if(!enc.units.length)throw new Error("dua text not recognised");units=enc.units;wordsOf=enc.wordsOf;wordCount=enc.wordCount;
 }else{
  const base=(cur.scanText||"").replace(/[ً-ٰٟـ]/g,"")[0];
  let id=model.tokens.id(base);
  if(id==null)throw new Error("letter token not found: "+base);
  units=[id];wordsOf=[0];wordCount=1;
 }
 const context=model.defaultContext;
 const res=QLabEngine.run(headA,headB,cal,context,units,wordsOf);
 const flaggedWords=new Set(res.sites.filter(s=>s.siteClass).map(s=>s.word));
 const displayWords=(cur.scanText||cur.target||"").split(/\s+/).filter(Boolean);
 let marks;
 if(cur.kind==="qaida")marks=displayWords.map(()=>flaggedWords.size===0);
 else if(wordCount===displayWords.length)marks=displayWords.map((_,i)=>!flaggedWords.has(i));
 else marks=displayWords.map((_,i)=>{const a=Math.floor(i*wordCount/displayWords.length),b=Math.max(a+1,Math.floor((i+1)*wordCount/displayWords.length));for(let w=a;w<b;w++)if(flaggedWords.has(w))return false;return true});
 const outcome={correct:flaggedWords.size===0,mistakes:res.sites.filter(s=>s.siteClass).length,rules:[...new Set(res.sites.filter(s=>s.siteClass).map(s=>s.siteClass))]};
 try{if(cur.kind==="quran")session.reportRecited(cur.n,cur.a,cur.a,{outcome})}catch(e){}
 this.timing.totalMs=Math.round(performance.now()-t0);
 return{words:displayWords,marks,heard:heardText.trim().length>0||samples.length>8000,heardText,flags:res.sites.filter(s=>s.siteClass)};
}};
