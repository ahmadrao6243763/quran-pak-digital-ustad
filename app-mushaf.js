/* v243: Ali - bottom line cut on some pages only. Height cap used rows*2.15 but each row also has a 1px rule, so on some viewport ratios the 16 rows overflowed the frame by those pixels and the last line sat under the golden border. Cap now subtracts the rules, and after sizing the last line is measured against the frame and shrunk until fully inside (both scripts, zoom>100% untouched). */
/* v242: Ali - coloured ghunnah/qalqalah letters were disconnecting from the word (e.g. inna, an-naas, aamannaa, marrad) on the website while his own 16-line file was correct. Cause: website paint added U+200D joiners around the colour span; this Indo-Pak font shapes wrongly with them. Removed all joiners - colour span now exactly as in Ali file. Text/data unchanged. */
/* v241: page full width, no side empty space (outer margins/padding removed, fit uses inner width). v240: Ali approved frame installed - full ornate design only where a surah starts (surah name in plaque in Quran Arabic font, para centred in top box), continuation pages only golden lines all four sides + page number bottom centre, seamless corners. Outer page box keeps the same size as the clean page (flex fills same area); writing fits inside frame, nothing cut. v237: Ali - tajweed colour legend in top middle, qari picture in player strip opens reciter list, play circle fixed inside strip with site colours. v236: Ali - font-size slider had no visible effect: fit() capped size to page width*1.02 + height and the final shrink-back cancelled any increase, while page-stretch hid decreases. Now base fit is at 100% and slider % multiplies it for real: >100% zooms (lines wrap naturally, page taller, scrolls, nothing cut), <100% shrinks glyphs and page height. 100% unchanged. v235: Ali - green highlight follows the audio ayah across pages/surahs (was stuck on the previous ayah: onAyah closure only accepted the surah first opened, page never turned with audio, settings reload reset Player.ayah). v234: Ali - page fills screen height (no empty bottom), translation shows ayah cards (in app-views), simple/tajweed buttons beside surah/para. v233: Ali - preview clean page in reading (cream page, double border, line rules, no frame/plaques/simple-tajweed tabs on page; settings stay in gear), small prev/next + player strip between. v232: Ali - thin top strip, small nav, duplicate surah name removed, page fits no cut. v231: Ali - only Previous/Next, read button + slider removed, page bigger, nothing cut. v230: live fix - MushafPage is const (not on window) so live never opened mushaf; one-screen fit. v227: live fix - full-height frame, simple/tajweed always on top, SW auto-reload. v225: Ali 16-line Indo-Pak page inside Ali frame, simple/tajweed two options, extra buttons removed. v224: tajweed colours forced visible (fill colour + no auto-dark), ruku/sajdah marker also inline after ayah end so frame can never hide it. v219 Mushaf page reading: existing Ali frame/design, one full 15-line page,
   large inner text, tajweed colours toggle, side markers (ruku/waqf in text,
   sajdah, juz, hizb, rub, manzil in margin). Data: app-mushaf-data.js */
const MushafPage={
 D:null,page:1,surah:1,
 init(){if(this.D)return this.D;const d=window.MUSHAF_DATA;if(!d)return null;
  d.wI=d.wordsI.split("\n");d.wU=d.wordsU.split("\n");
  d.tjI=d.tjI.split("|");d.tjU=d.tjU.split("|");
  d.pages=d.pages.split(";").map(p=>p.split(",").map(l=>{
   if(l[0]==="s"||l[0]==="b")return[l[0],+l.slice(1)];
   const[a,b]=l.split("-");return[+a,+b]}));
  // word -> surah/ayah from ayah-end markers + SURAHS counts
  d.meta=new Array(d.wI.length+1);let s=1,a=1;
  for(let wid=1;wid<=d.wI.length;wid++){
   d.meta[wid]=[s,a];
   if(d.wI[wid-1].startsWith("۝")){a++;if(a>SURAHS[s-1][3]){s++;a=1}}}
  // juz per page from side J markers
  d.juzOfPage=new Array(611).fill(1);let juz=1;
  const widPage={};
  d.pages.forEach((p,pi)=>p.forEach(l=>{if(typeof l[0]==="number")for(let w=l[0];w<=l[1];w++)widPage[w]=pi+1}));
  const jstarts=Object.entries(d.side).filter(([,v])=>/(^|,)J\d+/.test(v))
   .map(([w,v])=>[+w,+v.match(/J(\d+)/)[1]]).sort((x,y)=>x[0]-y[0]);
  for(let p=1;p<=610;p++){jstarts.forEach(([w,j])=>{if(widPage[w]===p)juz=j});d.juzOfPage[p]=juz}
  this.D=d;return d},
 seg(w){const out=[];for(const ch of w){
   const cp=ch.codePointAt(0);
   const mark=(cp>=0x64b&&cp<=0x65f)||cp===0x670||(cp>=0x6d6&&cp<=0x6ed)||cp===0x640;
   if(!mark||!out.length)out.push(ch);else out[out.length-1]+=ch}return out},
 wordHTML(wid){
  const d=this.D,uth=qScript()==="uthmani",w=uth?d.wU[wid-1]:d.wI[wid-1];
  const[s,a]=d.meta[wid];
  if(d.wI[wid-1].startsWith("۝")){
   const mark=d.wI[wid-1].replace(/^۝[٠-٩]*/,"");
   const side=(d.side[wid]||"").split(",");
   const rk=side.find(c=>c[0]==="R"), sj=side.includes("S");
   const extra=(rk?`<span class="mruku-inline" title="رکوع">ع<small>${arabicNum(rk.slice(1))}</small></span>`:"")+(sj?`<span class="mruku-inline sajdah" title="سجدہ">۩</span>`:"");
   return `<span class="mword mend mend-d${String(a).length}" data-s="${s}" data-a="${a}" onclick="MushafPage.tap(${s},${a})">${ayahEnd(a,mark)}${extra}</span>`}
  let inner=esc(w);
  if(S.tajweed===true){
   const code=(uth?d.tjU:d.tjI)[wid-1];
   if(code){const map={};code.replace(/(\d+)([rpgb])/g,(m,i,c)=>map[+i]=c);
    inner=this.seg(w).map((sg,i)=>map[i]?`<span class="tj-${map[i]}">${esc(sg)}</span>`:esc(sg)).join("")}}
  return `<span class="mword" data-s="${s}" data-a="${a}" onclick="MushafPage.tap(${s},${a})">${inner}</span>`},
 sideHTML(a,b){
  const d=this.D,out=[];
  for(let wid=a;wid<=b;wid++){const v=d.side[wid];if(!v)continue;
   v.split(",").forEach(c=>{
    if(c==="S"||c[0]==="R")return; /* v224: ruku/sajdah inline after ayah end */
    else if(c[0]==="J")out.push(`<span class="mside juz" title="جزء">جزء<small>${arabicNum(c.slice(1))}</small></span>`);
    else if(c[0]==="H")out.push(`<span class="mside hizb" title="حزب">حزب<small>${arabicNum(c.slice(1))}</small></span>`);
    else if(c[0]==="Q")out.push(`<span class="mside rub" title="ربع الحزب">ربع<small>${arabicNum(c.slice(1))}</small></span>`);
    else if(c[0]==="M")out.push(`<span class="mside manzil" title="منزل">منزل<small>${arabicNum(c.slice(1))}</small></span>`)})}
  return out.join("")},
 pageHTML(p){
  const d=this.D,ur=S.lang==="ur",lines=d.pages[p-1];
  const surahsOnPage=[...new Set(lines.filter(l=>typeof l[0]==="number")
   .flatMap(l=>[d.meta[l[0]][0],d.meta[l[1]][0]]))];
  const sName=surahsOnPage.map(n=>SURAHS[n-1][2]).join(" • ");
  const juzNames=["الْأَوَّلُ","الثَّانِي","الثَّالِثُ","الرَّابِعُ","الْخَامِسُ","السَّادِسُ","السَّابِعُ","الثَّامِنُ","التَّاسِعُ","الْعَاشِرُ","الْحَادِي عَشَرَ","الثَّانِي عَشَرَ","الثَّالِثَ عَشَرَ","الرَّابِعَ عَشَرَ","الْخَامِسَ عَشَرَ","السَّادِسَ عَشَرَ","السَّابِعَ عَشَرَ","الثَّامِنَ عَشَرَ","التَّاسِعَ عَشَرَ","الْعِشْرُونَ","الْحَادِي وَالْعِشْرُونَ","الثَّانِي وَالْعِشْرُونَ","الثَّالِثُ وَالْعِشْرُونَ","الرَّابِعُ وَالْعِشْرُونَ","الْخَامِسُ وَالْعِشْرُونَ","السَّادِسُ وَالْعِشْرُونَ","السَّابِعُ وَالْعِشْرُونَ","الثَّامِنُ وَالْعِشْرُونَ","التَّاسِعُ وَالْعِشْرُونَ","الثَّلَاثُونَ"];
  const urNum=x=>String(x).replace(/\d/g,c=>"۰۱۲۳۴۵۶۷۸۹"[c]);
  let body="";const startSurah=(lines[0]&&lines[0][0]==="s")?lines[0][1]:0;let rowNo=0;
  lines.forEach((l,li)=>{
   if(l[0]==="s"){if(li===0)return;body+=`<div class="mline msurahbanner"><span>${esc(d.titles[l[1]-1])}</span></div>`;rowNo++;return}
   if(l[0]==="b"){body+=`<div class="mline mbasmala${startSurah&&rowNo<2?" framein":""}"><span>${esc(qScript()==="uthmani"?d.basmalaU:d.basmalaI)}</span></div>`;rowNo++;return}
   const[a,b]=l;let words="";
   for(let wid=a;wid<=b;wid++)words+=this.wordHTML(wid);
   body+=`<div class="mline${startSurah&&rowNo<2?" framein":""}">${words}</div>`;rowNo++});
  return `<div class="mushaf mushafpage mpage cleanpage aliframe ${startSurah?"afstart":"afcont"}" id="mpage" lang="ar">
   ${this.frameHTML(p,startSurah,d.juzOfPage[p]||1)}
   <div class="mpage-lines ${qScript()==="uthmani"?"script-uthmani":"script-indopak"}">${body}</div>
  </div>
  ${this.navHTML(p,610)}
  <div id="mpageTrans"></div>
`},
 fit(){
  /* v233: same clean-page fit as the preview - natural word spacing,
     font sized so the widest line fills the page width, height-capped
     so the whole page stays on one screen, nothing cut. */
  const pg=document.getElementById("mpage");if(!pg)return;
  const box=pg.querySelector(".mpage-lines");if(!box)return;
  const lines=[...box.querySelectorAll(".mline")];if(!lines.length)return;
  box.style.fontSize="30px";
  let max=0;lines.forEach(l=>{let w=0;[...l.children].forEach(c=>w+=c.offsetWidth+5);max=Math.max(max,w+24+(l.classList.contains('framein')?48:0))});
  const _cs=getComputedStyle(box),avail=box.clientWidth-parseFloat(_cs.paddingLeft)-parseFloat(_cs.paddingRight);if(!max||!avail)return;
  const z=(S.font||100)/100;
  let size=Math.min(34,30*avail/max);
  const rows=box.children.length;let availH=this.availH();
  {const cs=getComputedStyle(box),inner=box.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
   if(inner>0)availH=Math.min(availH,inner)}
  if(availH&&rows)size=Math.min(size,(availH-rows)/(rows*2.15));
  size*=z;pg.classList.toggle("fontzoom",z>1.001);pg.style.flex=z<0.999?"0 0 auto":"";
  box.style.flex=z<0.999?"0 0 auto":"";box.style.height=z<0.999&&availH?(availH*z)+"px":"";
  lines.forEach(l=>{let w=0;[...l.children].forEach(c=>w+=c.offsetWidth+5);
   l.classList.toggle("shortc",!l.classList.contains("mbasmala")&&!l.classList.contains("msurahbanner")&&w<avail*0.88)});
  box.style.fontSize=size+"px";
  if(z<=1.001){let max2=0;lines.forEach(l=>{let w=0;[...l.children].forEach(c=>w+=c.offsetWidth+5);max2=Math.max(max2,w+24+(l.classList.contains('framein')?48:0))});
  if(max2>avail+2){size*=avail/max2;box.style.fontSize=size+"px"}
  size=this.shrinkToFit(box,lines,size)}
  if(document.fonts&&document.fonts.load&&!this._uthFont){this._uthFont=1;
   document.fonts.load('30px "KFGQPC Uthmanic Script HAFS"').then(()=>{if(!this.mode16)this.fit()}).catch(()=>{})}
  if(!this._refit){this._refit=1;
   if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(!this.mode16)this.fit()});
   let t;addEventListener("resize",()=>{clearTimeout(t);t=setTimeout(()=>{if(!this.mode16)this.fit()},150)})}},
 async trans(p){
  const box=document.getElementById("mpageTrans");if(!box||!S.transOn)return;
  const pairs=new Map();
  if(this.mode16){(this.D16.pagePairs[p-1]||[]).forEach(([s,a])=>pairs.set(s+":"+a,[s,a]))}
  else{const d=this.D,lines=d.pages[p-1];
  lines.forEach(l=>{if(typeof l[0]==="number")for(let w=l[0];w<=l[1];w++){
   const[s,a]=d.meta[w];pairs.set(s+":"+a,[s,a])}})}
  try{
   const bySurah={};
   for(const s of [...new Set([...pairs.values()].map(x=>x[0]))]){
    let tr;
    if(S.transLang==="en"){const r=await fetch(`https://api.quran.com/api/v4/verses/by_chapter/${s}?translations=84&per_page=300`);
     const j=await r.json();tr=j.verses.map(v=>({verse:v.verse_number,text:(v.translations?.[0]?.text||"").replace(/<[^>]+>/g,"")}))}
    else tr=await translation(s);
    bySurah[s]={};tr.forEach(x=>bySurah[s][x.verse]=x.text)}
   box.innerHTML=`<div class="card translines pagetrans">${[...pairs.values()]
    .map(([s,a])=>bySurah[s]&&bySurah[s][a]?`<p dir="${S.transLang==="en"?"ltr":"rtl"}">${ayahEnd(a)} ${esc(bySurah[s][a])}</p>`:"").join("")}</div>`;
  }catch(e){}},
 show(box,n,startA){
  if(qScript()!=="uthmani"&&window.MUSHAF16&&this.init16()){
   this.mode16=true;this.surah=n;
   this.page=this.D16.ayahPage[n][Math.min(startA||1,SURAHS[n-1][3])-1]||this.D16.starts[n-1]||1;
   this.render(box);return true}
  this.mode16=false;
  if(!this.init())return false;
  this.surah=n;
  this.page=this.D.ayahStartPage[n][Math.min(startA||1,SURAHS[n-1][3])-1]||1;
  this.render(box);
  return true},
 render(box){
  box=box||document.getElementById("mushafBox");if(!box)return;
  box.innerHTML=this.mode16?this.page16HTML(this.page):this.pageHTML(this.page);
  if(this.mode16)this.fit16();else this.fit();this.trans(this.page);
  if(Player.surah&&this.contains(Player.surah,Player.ayah))Views.highlight(Player.ayah,false,Player.surah);
  const pg=document.getElementById("mpage");
  if(pg&&!pg._swipe){pg._swipe=1;let x0=null;
   pg.addEventListener("touchstart",e=>x0=e.touches[0].clientX,{passive:true});
   pg.addEventListener("touchend",e=>{if(x0==null)return;
    const dx=e.changedTouches[0].clientX-x0;x0=null;
    if(dx>60)this.go(this.page+1);else if(dx<-60)this.go(this.page-1)},{passive:true})}},
 go(p){const total=this.mode16?548:610;p=Math.max(1,Math.min(total,p));if(p===this.page)return;this.page=p;
  if(this.mode16){const m=this.D16.pageMeta[p-1];if(m)this.surah=m[0]}
  else{const d=this.D,first=d.pages[p-1].find(l=>typeof l[0]==="number");
  if(first)this.surah=d.meta[first[0]][0]}
  this.render();
  window.scrollTo(0,0)},
 toggleRead(p){const k=this.mode16?"mushafRead16":"mushafRead";S[k]=S[k]||{};S[k][p]=!S[k][p];save();this.render()},
 contains(s,a){if(this.mode16){return (this.D16.pagePairs[this.page-1]||[]).some(x=>x[0]===s&&x[1]===a)}
  if(!this.D)return false;return this.D.pages[this.page-1].some(l=>typeof l[0]==="number"&&(()=>{for(let w=l[0];w<=l[1];w++){const m=this.D.meta[w];if(m[0]===s&&m[1]===a)return true}return false})())},
 follow(s,a){if(this.contains(s,a))return false;
  const p=this.mode16?(this.D16.ayahPage[s]&&this.D16.ayahPage[s][a-1]):(this.D&&this.D.ayahStartPage[s]&&this.D.ayahStartPage[s][a-1]);
  if(p&&p!==this.page){this.page=p;this.surah=s;this.render();window.scrollTo(0,0);return true}return false},
 tap(s,a){if(Player.surah===s&&Player.ayah===a&&Player.playing){Player.audio.pause()}else if(Player.surah===s&&Player.ayah===a&&Player.audio.src&&!Player.audio.ended&&Player.audio.currentTime>0){Player.toggle();Views.highlight(a,false,s)}else{Player.play(s,a);Views.highlight(a,false,s)}},
 setTajweed(on){S.tajweed=!!on;save();this.render()},
 modeTabs(){const ur=S.lang==="ur";return `<div class="mmode" role="tablist"><button class="${S.tajweed===true?"":"on"}" onclick="MushafPage.setTajweed(false)">${ur?"سادہ":"Simple"}</button><button class="${S.tajweed===true?"on":""}" onclick="MushafPage.setTajweed(true)">${ur?"تجوید":"Tajweed"}</button></div>`},
 frameHTML(p,startSurah,juz){const urNum=x=>String(x).replace(/\d/g,c=>"۰۱۲۳۴۵۶۷۸۹"[c]);
  return (startSurah?`<div class="af-juz">پارہ ${urNum(juz)}</div><div class="af-surah">سورة ${esc(SURAHS[startSurah-1][2])}</div>`:"")
   +`<div class="af-page">${urNum(p)}</div>`},
 navHTML(p,total){const ur=S.lang==="ur";
  return `<div class="mnav cleanav">
   <button class="mnavbtn" ${p<=1?"disabled":""} onclick="MushafPage.go(${p-1})">${ur?"پچھلا":"Prev"} <span class="marr">‹</span></button>
   <div class="mplayerstrip" aria-label="${ur?"ریکارڈنگ پلیئر":"Recitation player"}">
    <button class="mqari" onclick="Views.qariSheet()" aria-label="${ur?"قاری منتخب کریں":"Select reciter"}"><img src="${Player.qariImg()}" alt=""></button>
    <button onclick="Player.step(-1)" aria-label="${ur?"پچھلی آیت":"Previous ayah"}">⏮</button>
    <button class="mplaybtn" onclick="Player.toggle()" aria-label="${Player.playing?(ur?"روکیں":"Pause"):(ur?"چلائیں":"Play")}">${Player.playing?"⏸":"▶"}</button>
    <button onclick="Player.step(1)" aria-label="${ur?"اگلی آیت":"Next ayah"}">⏭</button>
   </div>
   <button class="mnavbtn mnext" ${p>=total?"disabled":""} onclick="MushafPage.go(${p+1})"><span class="marr">›</span> ${ur?"اگلا":"Next"}</button>
  </div>`},
 /* ---- v225: Ali 16-line Indo-Pak (548 pages) ---- */
 D16:null,mode16:false,
 init16(){if(this.D16)return this.D16;const raw=window.MUSHAF16;if(!raw)return null;
  const[P,N,starts]=raw;
  const isEnd=x=>{for(const ch of x){const cp=ch.codePointAt(0);
   if(cp>=0xf500&&cp<=0xf61d)return true;
   if((cp>=0xf631&&cp<=0xf63d)||(cp>=0xf681&&cp<=0xf693&&cp!==0xf68f))return true}return false};
  // token meta + ayah start pages + page pairs
  const meta=P.map(()=>null),ayahPage={},pagePairs=[],pageMeta=[];
  let cur=1,ayah=1;
  P.forEach((pg,pi)=>{meta[pi]=[];const pairs=new Map();let first=null;
   pg.forEach((row,ri)=>{const[t,v]=row;meta[pi][ri]=null;
    if(t==="s"){cur=v;ayah=1;return}
    if(t==="b")return;
    meta[pi][ri]=v.map(x=>{const m=[cur,ayah];if(!first)first=m;
     pairs.set(cur+":"+ayah,m);
     if(!ayahPage[cur])ayahPage[cur]=[];
     if(!ayahPage[cur][ayah-1])ayahPage[cur][ayah-1]=pi+1;
     if(isEnd(x)&&ayah<SURAHS[cur-1][3])ayah++;
     return m})});
   pagePairs[pi]=[...pairs.values()];pageMeta[pi]=first});
  // ruku/sajdah + juz starts from the existing checked side data
  const sideByAyah={},juzStarts=[];
  if(this.init()){const d=this.D;
   Object.entries(d.side).forEach(([w,v])=>{const m=d.meta[+w];if(!m)return;
    v.split(",").forEach(c=>{if(c[0]==="R"||c==="S")sideByAyah[m[0]+":"+m[1]]=(sideByAyah[m[0]+":"+m[1]]||[]).concat(c);
     if(c[0]==="J")juzStarts.push([m[0],m[1],+c.slice(1)])})})}
  const juzOfPage=new Array(549).fill(1);let juz=1;
  const juzPage={};juzStarts.forEach(([s,a,j])=>{const pg=ayahPage[s]&&ayahPage[s][a-1];if(pg)juzPage[pg]=j});
  for(let p=1;p<=548;p++){if(juzPage[p])juz=juzPage[p];juzOfPage[p]=juz}
  this.D16={P,N,starts,meta,ayahPage,pagePairs,pageMeta,sideByAyah,juzOfPage,isEnd};
  return this.D16},
 paint16(x){
  if(S.tajweed!==true)return esc(x);
  return esc(x).replace(/([نم])([\u064b-\u065f\u0670\u06d6-\u06ed\u0615]*)/g,(m,l,k)=>k.includes("\u0651")?`<span class="tj-r">${m}</span>`:m)
   .replace(/([قطبجد])([\u064b-\u065f\u0670\u06d6-\u06ed\u0615]*)/g,(m,l,k)=>k.includes("\u0652")?`<span class="tj-b">${m}</span>`:m)},
 page16HTML(p){
  const d=this.D16,ur=S.lang==="ur",lines=d.P[p-1];
  const juzNames=["الْأَوَّلُ","الثَّانِي","الثَّالِثُ","الرَّابِعُ","الْخَامِسُ","السَّادِسُ","السَّابِعُ","الثَّامِنُ","التَّاسِعُ","الْعَاشِرُ","الْحَادِي عَشَرَ","الثَّانِي عَشَرَ","الثَّالِثَ عَشَرَ","الرَّابِعَ عَشَرَ","الْخَامِسَ عَشَرَ","السَّادِسَ عَشَرَ","السَّابِعَ عَشَرَ","الثَّامِنَ عَشَرَ","التَّاسِعَ عَشَرَ","الْعِشْرُونَ","الْحَادِي وَالْعِشْرُونَ","الثَّانِي وَالْعِشْرُونَ","الثَّالِثُ وَالْعِشْرُونَ","الرَّابِعُ وَالْعِشْرُونَ","الْخَامِسُ وَالْعِشْرُونَ","السَّادِسُ وَالْعِشْرُونَ","السَّابِعُ وَالْعِشْرُونَ","الثَّامِنُ وَالْعِشْرُونَ","التَّاسِعُ وَالْعِشْرُونَ","الْثَّلَاثُونَ".replace("الْث","الث")];
  const urNum=x=>String(x).replace(/\d/g,c=>"۰۱۲۳۴۵۶۷۸۹"[c]);
  const surahsOnPage=[...new Set((d.pagePairs[p-1]||[]).map(x=>x[0]))];
  const sName=(surahsOnPage.length>2?[surahsOnPage[0],surahsOnPage[surahsOnPage.length-1]]:surahsOnPage).map(n=>SURAHS[n-1][2]).join(" • ");
  let body="";const startSurah=(lines[0]&&lines[0][0]==="s")?lines[0][1]:0;let rowNo=0;
  lines.forEach((row,ri)=>{const[t,v]=row;
   if(t==="s"){if(ri===0)return;body+=`<div class="m16line msurahbanner m16banner"><span>سورۃ ${esc(d.N[v-1])}</span></div>`;rowNo++;return}
   if(t==="b"){body+=`<div class="m16line center mbasmala m16basmala${startSurah&&rowNo<2?" framein":""}"><span>${this.paint16(v)}</span></div>`;rowNo++;return}
   const metas=d.meta[p-1][ri]||[];
   const words=v.map((x,i)=>{const[s,a]=metas[i]||[this.surah,1];
    let extra="";
    if(d.isEnd(x)){const side=d.sideByAyah[s+":"+a]||[];
     const rk=side.find(c=>c[0]==="R");
     if(rk)extra=`<span class="mruku-inline" title="رکوع">ع<small>${arabicNum(rk.slice(1))}</small></span>`}
    return `<span class="mword" data-s="${s}" data-a="${a}" onclick="MushafPage.tap(${s},${a})">${this.paint16(x)}${extra}</span>`}).join("");
   body+=`<div class="m16line ${t==="c"?"center":""}${startSurah&&rowNo<2?" framein":""}">${words}</div>`;rowNo++});
  return `<div class="mushaf mushafpage mpage mpage16 cleanpage aliframe ${startSurah?"afstart":"afcont"}" id="mpage" lang="ar">
   ${this.frameHTML(p,startSurah,d.juzOfPage[p]||1)}
   <div class="mpage-lines m16lines" id="m16lines">${body}</div>
  </div>
  ${this.navHTML(p,548)}
  <div id="mpageTrans"></div>`},
 shrinkToFit(box,lines,size){
  /* v243: measure the real last line against the frame inner bottom;
     shrink until nothing is under the border. */
  for(let i=0;i<4;i++){
   const br=box.getBoundingClientRect(),cs=getComputedStyle(box);
   const target=br.bottom-parseFloat(cs.paddingBottom);
   const first=lines[0].getBoundingClientRect(),last=lines[lines.length-1].getBoundingClientRect();
   if(last.bottom<=target+0.5)break;
   const avail=target-first.top,used=last.bottom-first.top;
   if(avail<=0||used<=0)break;
   size*=avail/used*0.995;box.style.fontSize=size+"px"}
  return size},
 availH(){const bar=document.querySelector(".readscreen .readbar"),nav=document.querySelector(".cleanav");
  return Math.max(300,innerHeight-(bar?bar.offsetHeight:36)-(nav?nav.offsetHeight:44)-26)},
 fit16(){
  const box=document.getElementById("m16lines");if(!box)return;
  const lines=[...box.querySelectorAll(".m16line")];if(!lines.length)return;
  box.style.fontSize="30px";
  let max=0;lines.forEach(l=>{let w=0;[...l.children].forEach(c=>w+=c.offsetWidth+5);max=Math.max(max,w+24+(l.classList.contains('framein')?48:0))});
  const _cs=getComputedStyle(box),avail=box.clientWidth-parseFloat(_cs.paddingLeft)-parseFloat(_cs.paddingRight);if(!max||!avail)return;
  const z=(S.font||100)/100,pg=document.getElementById("mpage");
  let size=Math.min(36,30*avail/max);
  const rows=box.children.length;if(rows>16)size*=Math.pow(16/rows,0.7);
  let availH=this.availH();
  {const cs=getComputedStyle(box),inner=box.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
   if(inner>0)availH=Math.min(availH,inner)}
  if(availH&&rows)size=Math.min(size,(availH-rows)/(rows*2.15));
  size*=z;if(pg){pg.classList.toggle("fontzoom",z>1.001);pg.style.flex=z<0.999?"0 0 auto":""}
  box.style.flex=z<0.999?"0 0 auto":"";box.style.height=z<0.999&&availH?(availH*z)+"px":"";
  lines.forEach(l=>{let w=0;[...l.children].forEach(c=>w+=c.offsetWidth+5);
   l.classList.toggle("shortc",!l.classList.contains("center")&&w<avail*0.88)});
  box.style.fontSize=size+"px";
  if(z<=1.001){let max2=0;lines.forEach(l=>{let w=0;[...l.children].forEach(c=>w+=c.offsetWidth+5);max2=Math.max(max2,w+24+(l.classList.contains('framein')?48:0))});
  if(max2>avail+2){size*=avail/max2;box.style.fontSize=size+"px"}
  size=this.shrinkToFit(box,lines,size)}
  if(document.fonts&&document.fonts.load&&!this._ipFont){this._ipFont=1;
   document.fonts.load('30px IP16').then(()=>{if(this.mode16)this.fit16()}).catch(()=>{})}
  if(!this._refit16){this._refit16=1;
   if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(this.mode16)this.fit16()});
   let t;addEventListener("resize",()=>{clearTimeout(t);t=setTimeout(()=>{if(this.mode16)this.fit16()},150)})}}

};
