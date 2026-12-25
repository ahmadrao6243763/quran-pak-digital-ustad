/* قاعدہ و قرآن مشق — نئی فائل، ریکارڈ شدہ آواز */
const LETTERS=[["ا","الف","alif","حلق سے"],["ب","با","ba","دونوں ہونٹ"],["ت","تا","ta","زبان کی نوک"],["ث","ثا","tha","زبان کے کنارے"],["ج","جیم","jeem","زبان کا درمیان"],["ح","حا","ha","حلق کا درمیان"],["خ","خا","kha","حلق کا اوپر"],["د","دال","dal","زبان کی نوک"],["ذ","ذال","dhal","زبان کے کنارے"],["ر","را","ra","زبان کی نوک"],["ز","زا","zay","زبان کی نوک"],["س","سین","seen","زبان کی نوک"],["ش","شین","sheen","زبان کا درمیان"],["ص","صاد","sad","زبان کی نوک"],["ض","ضاد","dad","زبان کا کنارہ"],["ط","طا","taa","زبان کی نوک"],["ظ","ظا","zaa","زبان کے کنارے"],["ع","عین","ayn","حلق کا درمیان"],["غ","غین","ghayn","حلق کا اوپر"],["ف","فا","fa","ہونٹ اور دانت"],["ق","قاف","qaf","زبان کی جڑ"],["ک","کاف","kaf","زبان کی جڑ"],["ل","لام","lam","زبان کا کنارہ"],["م","میم","meem","دونوں ہونٹ"],["ن","نون","noon","زبان کی نوک"],["ہ","ہا","haa","حلق کا نیچے"],["و","واو","waw","دونوں ہونٹ"],["ی","یا","ya","زبان کا درمیان"],["ء","ہمزہ",null,"حلق سے"]];

const LETTER_INFO={
"ا":["Alif","throat-low","Open the mouth naturally and let the sound come from the lowest part of the throat, without pushing.","منہ قدرتی طور پر کھولیں اور آواز حلق کے سب سے نچلے حصے سے بغیر زور لگائے نکالیں۔"],
"ب":["Ba","lips","Close both lips together, then open them with a light burst of air.","دونوں ہونٹ آپس میں ملائیں، پھر ہلکی ہوا کے ساتھ کھول کر آواز نکالیں۔"],
"ت":["Ta","tip-teeth","Place the tip of the tongue at the roots of the upper front teeth and release with a light, thin sound.","زبان کی نوک اوپر کے سامنے والے دانتوں کی جڑ سے لگائیں اور ہلکی باریک آواز نکالیں۔"],
"ث":["Tha","teeth-edge","Place the tip of the tongue against the inner edges of the upper front teeth and let the air pass softly.","زبان کی نوک اوپر کے سامنے والے دانتوں کے اندرونی کنارے سے لگائیں اور ہوا نرمی سے گزار کر آواز نکالیں۔"],
"ج":["Jeem","tongue-mid","Raise the middle of the tongue to the roof of the mouth and release the sound clearly.","زبان کا درمیانی حصہ تالو سے لگائیں اور آواز صاف طور پر نکالیں۔"],
"ح":["Ha","throat-mid","Apply gentle pressure to the middle of the throat and pronounce with a soft, breathy sound.","حلق کے درمیانی حصے پر ہلکا دباؤ ڈالیں اور نرم سانس بھری آواز نکالیں۔"],
"خ":["Kha","throat-top","Raise the back of the tongue toward the upper throat and let the sound scrape softly.","زبان کا پچھلا حصہ حلق کے اوپر والے حصے کی طرف اٹھائیں اور آواز ہلکی رگڑ کے ساتھ نکالیں۔"],
"د":["Dal","tip-teeth","Place the tip of the tongue at the roots of the upper front teeth and release with a firm sound.","زبان کی نوک اوپر کے سامنے والے دانتوں کی جڑ سے لگائیں اور مضبوط آواز نکالیں۔"],
"ذ":["Dhal","teeth-edge","Place the tip of the tongue against the inner edges of the upper front teeth and pronounce with vibration.","زبان کی نوک اوپر کے سامنے والے دانتوں کے اندرونی کنارے سے لگائیں اور گونج کے ساتھ آواز نکالیں۔"],
"ر":["Ra","tongue-tip","Touch the tip of the tongue to the roof of the mouth just behind the front teeth, with a slight trill.","زبان کی نوک سامنے والے دانتوں کے پیچھے تالو سے لگائیں اور ہلکی لرزش کے ساتھ آواز نکالیں۔"],
"ز":["Zay","sibilant","Bring the tongue tip close to the lower front teeth and let a buzzing sound pass through.","زبان کی نوک نیچے کے سامنے والے دانتوں کے قریب لائیں اور بھنبھناہٹ والی آواز گزاریں۔"],
"س":["Seen","sibilant","Bring the tongue tip close to the lower front teeth and let a thin whistling sound pass through.","زبان کی نوک نیچے کے سامنے والے دانتوں کے قریب لائیں اور باریک سیٹی جیسی آواز گزاریں۔"],
"ش":["Sheen","tongue-mid","Raise the middle of the tongue toward the roof of the mouth and spread the air through the mouth.","زبان کا درمیانی حصہ تالو کی طرف اٹھائیں اور ہوا منہ میں پھیلا کر آواز نکالیں۔"],
"ص":["Sad","sibilant","Pronounce like Seen from the tongue tip, but fill the mouth and make the sound heavy.","سین کی طرح زبان کی نوک سے آواز نکالیں، مگر منہ بھر کر بھاری آواز پیدا کریں۔"],
"ض":["Dad","tongue-side","Press the side of the tongue against the upper back teeth and release a heavy sound.","زبان کا کنارہ اوپر کے پچھلے دانتوں سے لگائیں اور بھاری آواز نکالیں۔"],
"ط":["Ta","tip-teeth","Place the tip of the tongue at the roots of the upper front teeth, raise the middle and back of the tongue, and pronounce with a thick sound.","زبان کی نوک اوپر کے سامنے والے دانتوں کی جڑ سے لگائیں، زبان کا درمیان اور پچھلا حصہ اٹھائیں اور موٹی آواز نکالیں۔"],
"ظ":["Zha","teeth-edge","Gently place the tip of the tongue against the inner edges of the upper front teeth, raise the middle and back of the tongue, and pronounce with a thick sound.","زبان کی نوک نرمی سے اوپر کے سامنے والے دانتوں کے اندرونی کنارے سے لگائیں، زبان کا درمیان اور پچھلا حصہ اٹھائیں اور موٹی آواز نکالیں۔"],
"ع":["Ain","throat-mid","Apply pressure to the middle part of the throat and pronounce with a thin, pressured sound.","حلق کے درمیانی حصے پر دباؤ ڈالیں اور باریک دبی ہوئی آواز نکالیں۔"],
"غ":["Ghain","throat-top","Raise the back of the tongue toward the upper throat and pronounce with a gargling sound.","زبان کا پچھلا حصہ حلق کے اوپر والے حصے کی طرف اٹھائیں اور غرغرے جیسی آواز نکالیں۔"],
"ف":["Fa","lip-teeth","Touch the inner part of the lower lip to the edges of the upper front teeth and let the air pass.","نیچے والے ہونٹ کا اندرونی حصہ اوپر کے سامنے والے دانتوں کے کنارے سے لگائیں اور ہوا گزاریں۔"],
"ق":["Qaf","tongue-root","Raise the deepest part of the tongue root to the soft palate and release a heavy sound.","زبان کی جڑ کا سب سے گہرا حصہ نرم تالو سے لگائیں اور بھاری آواز نکالیں۔"],
"ک":["Kaf","tongue-root","Raise the back of the tongue to the soft palate, a little forward from Qaf, and release clearly.","زبان کا پچھلا حصہ نرم تالو سے لگائیں، قاف سے کچھ آگے، اور آواز صاف نکالیں۔"],
"ل":["Lam","tongue-side","Touch the tip and side of the tongue to the roof of the mouth behind the front teeth.","زبان کی نوک اور کنارہ سامنے والے دانتوں کے پیچھے تالو سے لگائیں۔"],
"م":["Meem","lips","Close both lips and let the sound resonate through the nose.","دونوں ہونٹ بند کریں اور آواز ناک میں گونجنے دیں۔"],
"ن":["Noon","tongue-tip","Touch the tip of the tongue to the roof of the mouth behind the front teeth and let the sound resonate through the nose.","زبان کی نوک سامنے والے دانتوں کے پیچھے تالو سے لگائیں اور آواز ناک میں گونجنے دیں۔"],
"ہ":["Ha","throat-low","Let the sound come gently from the lowest part of the throat with soft breath.","آواز حلق کے سب سے نچلے حصے سے نرم سانس کے ساتھ نرمی سے نکالیں۔"],
"و":["Waw","lips","Round both lips into a small circle and push the sound out gently.","دونوں ہونٹ گول کر کے چھوٹا دائرہ بنائیں اور آواز نرمی سے باہر نکالیں۔"],
"ی":["Ya","tongue-mid","Raise the middle of the tongue toward the roof of the mouth without touching it.","زبان کا درمیانی حصہ تالو کی طرف اٹھائیں مگر اسے چھوئیں نہیں۔"],
"ء":["Hamzah","throat-low","Close the lowest part of the throat briefly, then release the sound sharply.","حلق کا سب سے نچلا حصہ لمحہ بھر بند کر کے آواز تیزی سے نکالیں۔"]};
function letterInfo(it){const base=(it.g||"").replace(/[ً-ٰٟـ]/g,"")[0];return LETTER_INFO[base]||[it.name,"tongue-mid","Listen to the teacher, watch the highlighted place, then repeat slowly and clearly.","استاد کو سنیں، نمایاں جگہ دیکھیں، پھر آہستہ اور صاف دہرائیں۔"]}

const TIP_LANGS=[["ar","Arabic"],["en","English"],["id","Indonesian"],["ur","Urdu"]];
function tipLang(){if(!TIP_LANGS.some(x=>x[0]===S.tipLang))S.tipLang=S.lang==="ur"?"ur":"en";return S.tipLang}
function attemptsLeft(){const n=new Date(),d=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");if(S.attemptDay!==d||!Number.isFinite(+S.attempts)||+S.attempts<=0){S.attemptDay=d;S.attempts=6;save()}return Math.min(6,Math.max(1,+S.attempts))}
function attemptPill(){return `<span class="attemptpill" title="Attempts"><span class="attemptavatar">👤</span><b class="num attemptCount">${String(attemptsLeft()).padStart(2,"0")}</b></span><button class="infobtn" aria-label="attempts info" onclick="Practice.attemptInfo()">!</button>`}
const ZONE_TIP={
"lips":["أغلق الشفتين معاً ثم افتحهما واخرج الصوت بوضوح وهدوء.","Rapatkan kedua bibir, lalu buka dan keluarkan bunyi dengan jelas dan lembut."],
"lip-teeth":["لامس باطن الشفة السفلى أطراف الأسنان العليا ودع الهواء يمر بهدوء.","Sentuhkan bagian dalam bibir bawah ke ujung gigi atas dan biarkan udara keluar perlahan."],
"teeth-edge":["ضع طرف اللسان عند أطراف الأسنان العليا الأمامية واخرج الصوت بلطف.","Letakkan ujung lidah di ujung gigi depan atas dan keluarkan bunyi dengan lembut."],
"tip-teeth":["ضع طرف اللسان عند أصول الأسنان العليا الأمامية ثم حرره بوضوح.","Letakkan ujung lidah di pangkal gigi depan atas, lalu lepaskan dengan jelas."],
"sibilant":["قرّب طرف اللسان من الأسنان السفلى ودع الصفير يمر بثبات.","Dekatkan ujung lidah ke gigi bawah dan biarkan bunyi desis keluar dengan stabil."],
"tongue-tip":["المس بطرف اللسان سقف الفم خلف الأسنان الأمامية واخرج الصوت بوضوح.","Sentuhkan ujung lidah ke langit-langit mulut di belakang gigi depan dan keluarkan bunyi dengan jelas."],
"tongue-side":["اضغط جانب اللسان على الأضراس العليا ثم اخرج الصوت بثقل ووضوح.","Tekankan sisi lidah ke gigi geraham atas, lalu keluarkan bunyi dengan tebal dan jelas."],
"tongue-mid":["ارفع وسط اللسان نحو سقف الفم واخرج الصوت صافيا واضحا.","Angkat bagian tengah lidah ke langit-langit mulut dan keluarkan bunyi dengan jernih."],
"tongue-root":["ارفع أصل اللسان إلى الحنك الرخو واخرج الصوت ثقيلا واضحا.","Angkat pangkal lidah ke langit-langit lunak dan keluarkan bunyi tebal dengan jelas."],
"throat-top":["اخرج الصوت من أعلى الحلق مع رفع مؤخرة اللسان وهدوء النفس.","Keluarkan bunyi dari tenggorokan atas sambil mengangkat pangkal lidah dengan tenang."],
"throat-mid":["اضغط بلطف على وسط الحلق واخرج الصوت رقيقا واضحا.","Tekan lembut bagian tengah tenggorokan dan keluarkan bunyi tipis dengan jelas."],
"throat-low":["دع الصوت يخرج من أسفل الحلق بنفس هادئ دون إطالة زائدة.","Biarkan bunyi keluar dari tenggorokan bawah dengan napas tenang tanpa memanjangkannya berlebihan."]};
function tipText(it){const info=letterInfo(it),lg=tipLang();if(lg==="en")return info[2];if(lg==="ur")return info[3];const z=ZONE_TIP[info[1]]||ZONE_TIP["tongue-mid"];return lg==="ar"?z[0]:z[1]}
function quranTip(){const lg=tipLang();return {ar:"استمع إلى القارئ أولاً، ثم اقرأ الآية ببطء كلمة كلمة مع وضوح مخارج الحروف.",en:"Listen to the qari first, then read the ayat slowly, word by word, with clear makhraj.",id:"Dengarkan qari terlebih dahulu, lalu baca ayat perlahan kata demi kata dengan makhraj yang jelas.",ur:"پہلے قاری کو سنیں، پھر آیت آہستہ آہستہ لفظ بہ لفظ واضح مخارج کے ساتھ پڑھیں۔"}[lg]}
function tipCard(text){const lg=tipLang(),label=TIP_LANGS.find(x=>x[0]===lg)[1];return `<div class="tipcard" dir="ltr"><div class="row"><b class="grow">💡 Pronunciation Tip</b><button class="langpill" onclick="Practice.langSheet()">🌐 ${label}</button></div><p dir="${lg==="ar"||lg==="ur"?"rtl":"ltr"}">${esc(text)}</p></div>`}
const MAKHRAJ_IMG={"ا":"alif","ب":"ba","ت":"ta","ث":"tha","ج":"jeem","ح":"ha","خ":"kha","د":"dal","ذ":"dhal","ر":"ra","ز":"zay","س":"seen","ش":"sheen","ص":"sad","ض":"dad","ط":"taa","ظ":"zaa","ع":"ayn","غ":"ghayn","ف":"fa","ق":"qaf","ك":"kaf","ک":"kaf","ل":"lam","م":"meem","ن":"noon","ہ":"haa","ه":"haa","و":"waw","ی":"ya","ي":"ya","ء":"hamzah","ے":"ya"};
function makhrajImg(it){const base=(it.g||"").replace(/[ً-ٰٟـ]/g,"")[0];const n=MAKHRAJ_IMG[base];return n?`<span class="makhrajwrap"><img class="makhrajpic daypic" src="assets/art/makhraj-${n}-day.webp?v=105" alt="مخرج ${base}" loading="eager" onerror="this.parentElement.querySelectorAll('img').forEach(i=>i.style.display='none');this.parentElement.querySelector('.makhrajfallback').style.display='block'"><img class="makhrajpic nightpic" src="assets/art/makhraj-${n}.webp?v=105" alt="مخرج ${base}" loading="eager" onerror="this.parentElement.querySelectorAll('img').forEach(i=>i.style.display='none');this.parentElement.querySelector('.makhrajfallback').style.display='block'"><span class="makhrajfallback" style="display:none">${makhrajSVG(it)}</span></span>`:makhrajSVG(it)}
function makhrajSVG(it){const zone=letterInfo(it)[1];const Z={"lips":[40,108],"lip-teeth":[48,104],"teeth-edge":[58,104],"tip-teeth":[70,96],"sibilant":[74,108],"tongue-tip":[82,94],"tongue-side":[108,90],"tongue-mid":[108,80],"tongue-root":[140,84],"throat-top":[158,98],"throat-mid":[162,120],"throat-low":[164,146]};const[x,y]=Z[zone]||Z["tongue-mid"];
return `<svg viewBox="0 0 220 190" role="img" aria-label="makhraj ${zone}">
<path d="M62 178 L66 132 Q52 126 46 112 L34 104 L44 94 L36 84 Q30 62 46 42 Q70 12 116 10 Q168 12 184 52 Q194 84 178 112 L172 178 Z" fill="#f7ead2" stroke="#e3cf9f" stroke-width="2"/>
<path d="M46 42 Q70 12 116 10 Q150 11 170 34 Q132 24 96 34 Q62 44 50 70 Q40 56 46 42Z" fill="#efe0bd"/>
<path d="M52 92 Q92 70 132 78 Q158 84 164 104 L164 150 L146 150 L144 112 Q110 124 76 116 Q54 110 52 92Z" fill="#bfe6e8"/>
<path d="M58 112 Q92 96 126 104 Q104 124 72 122 Q58 120 58 112Z" fill="#e8a7a0"/>
<path d="M52 92 L70 90 L68 104 L54 104Z" fill="#fff" stroke="#d8c9a3"/>
<path d="M96 44 Q112 58 104 72 Q92 66 90 52Z" fill="#d9eef0"/>
<circle cx="112" cy="58" r="5" fill="#8a6d3b"/>
<path d="M144 112 L164 104 L164 150 L146 150Z" fill="#8fd0d4"/>
<circle cx="${x}" cy="${y}" r="27" fill="rgba(255,213,79,.28)" stroke="#37474f" stroke-width="2.5"/>
<circle cx="${x}" cy="${y}" r="6" fill="#ffb300" stroke="#fff" stroke-width="2"/>
</svg>`}


const QI=(g,name,clip)=>({g,name:name||g,clip:clip||"",makh:"",ex:g});
const QW=a=>a.split(" ").filter(Boolean).map(x=>QI(x));
const L28=LETTERS.slice(0,28);
const harakat=L28.flatMap(x=>["َ","ِ","ُ"].map(h=>QI(x[0]+h,x[0]+h,x[2])));
const tanween=L28.flatMap(x=>["ً","ٍ","ٌ"].map(h=>QI(x[0]+h,x[0]+h,x[2])));
const longV=L28.flatMap(x=>[QI(x[0]+"َا"),QI(x[0]+"ِي"),QI(x[0]+"ُو")]);
const QAIDA=[
{id:1,sec:0,ur:"مفردات",en:"Alphabets",med:"اب",items:[QI("ا","الف","t1-01-alif"),QI("ب","با","t1-02-ba"),QI("ت","تا","t1-03-ta"),QI("ث","ثا","t1-04-tha"),QI("ج","جیم","t1-05-jeem"),QI("ح","حا","t1-06-haa"),QI("خ","خا","t1-07-kha"),QI("د","دال","t1-08-dal"),QI("ذ","ذال","t1-09-dhal"),QI("ر","را","t1-10-ra"),QI("ز","زا","t1-11-zaa"),QI("س","سین","t1-12-seen"),QI("ش","شین","t1-13-sheen"),QI("ص","صاد","t1-14-sad"),QI("ض","ضاد","t1-15-dad"),QI("ط","طا","t1-16-taa"),QI("ظ","ظا","t1-17-zaa-heavy"),QI("ع","عین","t1-18-ayn"),QI("غ","غین","t1-19-ghayn"),QI("ف","فا","t1-20-fa"),QI("ق","قاف","t1-21-qaf"),QI("ک","کاف","t1-22-kaf"),QI("ل","لام","t1-23-lam"),QI("م","میم","t1-24-meem"),QI("ن","نون","t1-25-noon"),QI("و","واو","t1-26-waw"),QI("ہ","ہا","t1-27-ha"),QI("ء","ہمزہ","t1-28-hamzah"),QI("ی","یا","t1-29-ya"),QI("ے","بڑی یا","t1-30-bari-ya")]},
{id:2,sec:0,ur:"مرکبات",en:"Joined Letters",med:"لا",items:[QI("ا","ا","t2-001"),QI("لا","لا","t2-002"),QI("لا","لا","t2-003"),QI("با","با","t2-004"),QI("لا","لا","t2-005"),QI("ل","ل","t2-006"),QI("لا","لا","t2-007"),QI("لح","لح","t2-008"),QI("لا","لا","t2-009"),QI("بلب","بلب","t2-010"),QI("ك","ك","t2-011"),QI("ك","ك","t2-012"),QI("كب","كب","t2-013"),QI("ثب","ثب","t2-014"),QI("كا","كا","t2-015"),QI("كا","كا","t2-016"),QI("بكت","بكت","t2-017"),QI("تلث","تلث","t2-018"),QI("ب","ب","t2-019"),QI("ت","ت","t2-020"),QI("ث","ث","t2-021"),QI("ن","ن","t2-022"),QI("ي","ي","t2-023"),QI("با","با","t2-024"),QI("نا","نا","t2-025"),QI("تا","تا","t2-026"),QI("يا","يا","t2-027"),QI("ثا","ثا","t2-028"),QI("بس","بس","t2-029"),QI("يس","يس","t2-030"),QI("نس","نس","t2-031"),QI("تس","تس","t2-032"),QI("ثس","ثس","t2-033"),QI("ثج","ثج","t2-034"),QI("تح","تح","t2-035"),QI("نخ","نخ","t2-036"),QI("يح","يح","t2-037"),QI("بج","بج","t2-038"),QI("يم","يم","t2-039"),QI("بم","بم","t2-040"),QI("نم","نم","t2-041"),QI("تم","تم","t2-042"),QI("ثم","ثم","t2-043"),QI("بي","بي","t2-044"),QI("يي","يي","t2-045"),QI("ني","ني","t2-046"),QI("تي","تي","t2-047"),QI("ثي","ثي","t2-048"),QI("نبل","نبل","t2-049"),QI("تنل","تنل","t2-050"),QI("بيل","بيل","t2-051"),QI("يتل","يتل","t2-052"),QI("ثثل","ثثل","t2-053"),QI("نبن","نبن","t2-054"),QI("ببن","ببن","t2-055"),QI("تين","تين","t2-056"),QI("يتن","يتن","t2-057"),QI("ثثن","ثثن","t2-058"),QI("ج","ج","t2-059"),QI("ح","ح","t2-060"),QI("خ","خ","t2-061"),QI("حث","حث","t2-062"),QI("خب","خب","t2-063"),QI("جت","جت","t2-064"),QI("تحت","تحت","t2-065"),QI("يجب","يجب","t2-066"),QI("بخت","بخت","t2-067"),QI("ة","ة","t2-068"),QI("ه","ه","t2-069"),QI("بة","بة","t2-070"),QI("يه","يه","t2-071"),QI("ته","ته","t2-072"),QI("نة","نة","t2-073"),QI("ه","ه","t2-074"),QI("يهب","يهب","t2-075"),QI("بها","بها","t2-076"),QI("بهم","بهم","t2-077"),QI("د","د","t2-078"),QI("ذ","ذ","t2-079"),QI("جد","جد","t2-080"),QI("خذ","خذ","t2-081"),QI("سر","سر","t2-082"),QI("نر","نر","t2-083"),QI("جر","جر","t2-084"),QI("خز","خز","t2-085"),QI("ر","ر","t2-086"),QI("ز","ز","t2-087"),QI("ير","ير","t2-088"),QI("تز","تز","t2-089"),QI("س","س","t2-090"),QI("ش","ش","t2-091"),QI("سل","سل","t2-092"),QI("شل","شل","t2-093"),QI("ص","ص","t2-094"),QI("ض","ض","t2-095"),QI("ط","ط","t2-096"),QI("ظ","ظ","t2-097"),QI("صب","صب","t2-098"),QI("طب","طب","t2-099"),QI("ضا","ضا","t2-100"),QI("ظا","ظا","t2-101"),QI("ع","ع","t2-102"),QI("ع","ع","t2-103"),QI("ء","ء","t2-104"),QI("عز","عز","t2-105"),QI("غر","غر","t2-106"),QI("صح","صح","t2-107"),QI("ضغ","ضغ","t2-108"),QI("بعد","بعد","t2-109"),QI("تغذ","تغذ","t2-110"),QI("أ","أ","t2-111"),QI("ؤ","ؤ","t2-112"),QI("ئ","ئ","t2-113"),QI("ف","ف","t2-114"),QI("ق","ق","t2-115"),QI("و","و","t2-116"),QI("قو","قو","t2-117"),QI("فو","فو","t2-118"),QI("فقل","فقل","t2-119"),QI("قفل","قفل","t2-120"),QI("يف","يف","t2-121"),QI("م","م","t2-122"),QI("مر","مر","t2-123"),QI("حم","حم","t2-124"),QI("لم","لم","t2-125"),QI("تم","تم","t2-126"),QI("تمت","تمت","t2-127")]},
{id:3,sec:0,ur:"حروفِ مقطعات",en:"Huroof e Muqataat",med:"المٓ",items:[QI("المٓ","الف لام میم","t3-001"),QI("المصٓ","الف لام میم صاد","t3-002"),QI("الرٓ","الف لام را","t3-003"),QI("المرٓ","الف لام میم را","t3-004"),QI("كٓهيعٓصٓ","کاف ہا یا عین صاد","t3-005"),QI("طهٓ","طا ہا","t3-006"),QI("طسٓمٓ","طا سین میم","t3-007"),QI("طسٓ","طا سین","t3-008"),QI("يسٓ","یا سین","t3-009"),QI("صٓ","صاد","t3-010"),QI("حمٓ","حا میم","t3-011"),QI("حمٓ عسٓقٓ","حا میم عین سین قاف","t3-012"),QI("قٓ","قاف","t3-013"),QI("نٓ","نون","t3-014")]},
{id:4,sec:0,ur:"حرکات",en:"Harakat",med:"ءَ",multi:1,items:[QI("ءَ","ہمزہ زبر ءَ","t4-01-hamzah-zabar"),QI("ءِ","ہمزہ زیر ءِ","t4-02-hamzah-zer"),QI("ءُ","ہمزہ پیش ءُ","t4-03-hamzah-pesh"),QI("ہَ","ہا زبر ہَ","t4-04-ha-zabar"),QI("ہِ","ہا زیر ہِ","t4-05-ha-zer"),QI("ہُ","ہا پیش ہُ","t4-06-ha-pesh"),QI("عَ","عین زبر عَ","t4-07-ayn-zabar"),QI("عِ","عین زیر عِ","t4-08-ayn-zer"),QI("عُ","عین پیش عُ","t4-09-ayn-pesh"),QI("حَ","حا زبر حَ","t4-10-haa-zabar"),QI("حِ","حا زیر حِ","t4-11-haa-zer"),QI("حُ","حا پیش حُ","t4-12-haa-pesh"),QI("غَ","غین زبر غَ","t4-13-ghayn-zabar"),QI("غِ","غین زیر غِ","t4-14-ghayn-zer"),QI("غُ","غین پیش غُ","t4-15-ghayn-pesh"),QI("خَ","خا زبر خَ","t4-16-kha-zabar"),QI("خِ","خا زیر خِ","t4-17-kha-zer"),QI("خُ","خا پیش خُ","t4-18-kha-pesh"),QI("قَ","قاف زبر قَ","t4-19-qaf-zabar"),QI("قِ","قاف زیر قِ","t4-20-qaf-zer"),QI("قُ","قاف پیش قُ","t4-21-qaf-pesh"),QI("کَ","کاف زبر کَ","t4-22-kaf-zabar"),QI("کِ","کاف زیر کِ","t4-23-kaf-zer"),QI("کُ","کاف پیش کُ","t4-24-kaf-pesh"),QI("جَ","جیم زبر جَ","t4-25-jeem-zabar"),QI("جِ","جیم زیر جِ","t4-26-jeem-zer"),QI("جُ","جیم پیش جُ","t4-27-jeem-pesh"),QI("شَ","شین زبر شَ","t4-28-sheen-zabar"),QI("شِ","شین زیر شِ","t4-29-sheen-zer"),QI("شُ","شین پیش شُ","t4-30-sheen-pesh"),QI("یَ","یا زبر یَ","t4-31-ya-zabar"),QI("یِ","یا زیر یِ","t4-32-ya-zer"),QI("یُ","یا پیش یُ","t4-33-ya-pesh"),QI("ضَ","ضاد زبر ضَ","t4-34-dad-zabar"),QI("ضِ","ضاد زیر ضِ","t4-35-dad-zer"),QI("ضُ","ضاد پیش ضُ","t4-36-dad-pesh"),QI("لَ","لام زبر لَ","t4-37-lam-zabar"),QI("لِ","لام زیر لِ","t4-38-lam-zer"),QI("لُ","لام پیش لُ","t4-39-lam-pesh"),QI("نَ","نون زبر نَ","t4-40-noon-zabar"),QI("نِ","نون زیر نِ","t4-41-noon-zer"),QI("نُ","نون پیش نُ","t4-42-noon-pesh"),QI("رَ","را زبر رَ","t4-43-ra-zabar"),QI("رِ","را زیر رِ","t4-44-ra-zer"),QI("رُ","را پیش رُ","t4-45-ra-pesh"),QI("طَ","طا زبر طَ","t4-46-taa-zabar"),QI("طِ","طا زیر طِ","t4-47-taa-zer"),QI("طُ","طا پیش طُ","t4-48-taa-pesh"),QI("دَ","دال زبر دَ","t4-49-dal-zabar"),QI("دِ","دال زیر دِ","t4-50-dal-zer"),QI("دُ","دال پیش دُ","t4-51-dal-pesh"),QI("تَ","تا زبر تَ","t4-52-ta-zabar"),QI("تِ","تا زیر تِ","t4-53-ta-zer"),QI("تُ","تا پیش تُ","t4-54-ta-pesh"),QI("صَ","صاد زبر صَ","t4-55-sad-zabar"),QI("صِ","صاد زیر صِ","t4-56-sad-zer"),QI("صُ","صاد پیش صُ","t4-57-sad-pesh"),QI("زَ","زا زبر زَ","t4-58-zaa-zabar"),QI("زِ","زا زیر زِ","t4-59-zaa-zer"),QI("زُ","زا پیش زُ","t4-60-zaa-pesh"),QI("سَ","سین زبر سَ","t4-61-seen-zabar"),QI("سِ","سین زیر سِ","t4-62-seen-zer"),QI("سُ","سین پیش سُ","t4-63-seen-pesh"),QI("ظَ","ظا زبر ظَ","t4-64-zaa-heavy-zabar"),QI("ظِ","ظا زیر ظِ","t4-65-zaa-heavy-zer"),QI("ظُ","ظا پیش ظُ","t4-66-zaa-heavy-pesh"),QI("ذَ","ذال زبر ذَ","t4-67-dhal-zabar"),QI("ذِ","ذال زیر ذِ","t4-68-dhal-zer"),QI("ذُ","ذال پیش ذُ","t4-69-dhal-pesh"),QI("ثَ","ثا زبر ثَ","t4-70-tha-zabar"),QI("ثِ","ثا زیر ثِ","t4-71-tha-zer"),QI("ثُ","ثا پیش ثُ","t4-72-tha-pesh"),QI("فَ","فا زبر فَ","t4-73-fa-zabar"),QI("فِ","فا زیر فِ","t4-74-fa-zer"),QI("فُ","فا پیش فُ","t4-75-fa-pesh"),QI("وَ","واو زبر وَ","t4-76-waw-zabar"),QI("وِ","واو زیر وِ","t4-77-waw-zer"),QI("وُ","واو پیش وُ","t4-78-waw-pesh"),QI("بَ","با زبر بَ","t4-79-ba-zabar"),QI("بِ","با زیر بِ","t4-80-ba-zer"),QI("بُ","با پیش بُ","t4-81-ba-pesh"),QI("مَ","میم زبر مَ","t4-82-meem-zabar"),QI("مِ","میم زیر مِ","t4-83-meem-zer"),QI("مُ","میم پیش مُ","t4-84-meem-pesh")],ex:QW("دَرَسَ رَتَّ حَبَسَ عَدَلَ فَعَلَ قُتِلَ قَدَرَ قُرِئَ كَسَبَ وَجَدَ كَفَرَ وَسَقَ وَهَبَ وَلَدَ وَقَبَ خَلَقَ رَزَقَ صَدَقَ كَتَبَ ذَهَبَ جَلَسَ فَتَحَ نَصَرَ ضَرَبَ عَلِمَ حَفِظَ سَمِعَ")},
{id:5,sec:0,ur:"تنوین",en:"Tanween",med:"مًا",items:[QI("مًا","میم دو زبر مًا","t5-01-meem-do-zabar"),QI("مٍ","میم دو زیر مٍ","t5-02-meem-do-zer"),QI("مٌ","میم دو پیش مٌ","t5-03-meem-do-pesh"),QI("بًا","با دو زبر بًا","t5-04-ba-do-zabar"),QI("بٍ","با دو زیر بٍ","t5-05-ba-do-zer"),QI("بٌ","با دو پیش بٌ","t5-06-ba-do-pesh"),QI("وًا","واؤ دو زبر وًا","t5-07-waw-do-zabar"),QI("وٍ","واؤ دو زیر وٍ","t5-08-waw-do-zer"),QI("وٌ","واؤ دو پیش وٌ","t5-09-waw-do-pesh"),QI("فًا","فا دو زبر فًا","t5-10-fa-do-zabar"),QI("فٍ","فا دو زیر فٍ","t5-11-fa-do-zer"),QI("فٌ","فا دو پیش فٌ","t5-12-fa-do-pesh"),QI("ثًا","ثا دو زبر ثًا","t5-13-tha-do-zabar"),QI("ثٍ","ثا دو زیر ثٍ","t5-14-tha-do-zer"),QI("ثٌ","ثا دو پیش ثٌ","t5-15-tha-do-pesh"),QI("ذًا","ذال دو زبر ذًا","t5-16-dhal-do-zabar"),QI("ذٍ","ذال دو زیر ذٍ","t5-17-dhal-do-zer"),QI("ذٌ","ذال دو پیش ذٌ","t5-18-dhal-do-pesh"),QI("ظًا","ظا دو زبر ظًا","t5-19-zaa-heavy-do-zabar"),QI("ظٍ","ظا دو زیر ظٍ","t5-20-zaa-heavy-do-zer"),QI("ظٌ","ظا دو پیش ظٌ","t5-21-zaa-heavy-do-pesh"),QI("زًا","زا دو زبر زًا","t5-22-zaa-do-zabar"),QI("زٍ","زا دو زیر زٍ","t5-23-zaa-do-zer"),QI("زٌ","زا دو پیش زٌ","t5-24-zaa-do-pesh"),QI("سًا","سین دو زبر سًا","t5-25-seen-do-zabar"),QI("سٍ","سین دو زیر سٍ","t5-26-seen-do-zer"),QI("سٌ","سین دو پیش سٌ","t5-27-seen-do-pesh"),QI("صًا","صاد دو زبر صًا","t5-28-sad-do-zabar"),QI("صٍ","صاد دو زیر صٍ","t5-29-sad-do-zer"),QI("صٌ","صاد دو پیش صٌ","t5-30-sad-do-pesh"),QI("تًا","تا دو زبر تًا","t5-31-ta-do-zabar"),QI("تٍ","تا دو زیر تٍ","t5-32-ta-do-zer"),QI("تٌ","تا دو پیش تٌ","t5-33-ta-do-pesh"),QI("دًا","دال دو زبر دًا","t5-34-dal-do-zabar"),QI("دٍ","دال دو زیر دٍ","t5-35-dal-do-zer"),QI("دٌ","دال دو پیش دٌ","t5-36-dal-do-pesh"),QI("طًا","طا دو زبر طًا","t5-37-taa-do-zabar"),QI("طٍ","طا دو زیر طٍ","t5-38-taa-do-zer"),QI("طٌ","طا دو پیش طٌ","t5-39-taa-do-pesh"),QI("رًا","را دو زبر رًا","t5-40-ra-do-zabar"),QI("رٍ","را دو زیر رٍ","t5-41-ra-do-zer"),QI("رٌ","را دو پیش رٌ","t5-42-ra-do-pesh"),QI("نًا","نون دو زبر نًا","t5-43-noon-do-zabar"),QI("نٍ","نون دو زیر نٍ","t5-44-noon-do-zer"),QI("نٌ","نون دو پیش نٌ","t5-45-noon-do-pesh"),QI("لًا","لام دو زبر لًا","t5-46-lam-do-zabar"),QI("لٍ","لام دو زیر لٍ","t5-47-lam-do-zer"),QI("لٌ","لام دو پیش لٌ","t5-48-lam-do-pesh"),QI("ضًا","ضاد دو زبر ضًا","t5-49-dad-do-zabar"),QI("ضٍ","ضاد دو زیر ضٍ","t5-50-dad-do-zer"),QI("ضٌ","ضاد دو پیش ضٌ","t5-51-dad-do-pesh"),QI("یًا","یا دو زبر یًا","t5-52-ya-do-zabar"),QI("یٍ","یا دو زیر یٍ","t5-53-ya-do-zer"),QI("یٌ","یا دو پیش یٌ","t5-54-ya-do-pesh"),QI("شًا","شین دو زبر شًا","t5-55-sheen-do-zabar"),QI("شٍ","شین دو زیر شٍ","t5-56-sheen-do-zer"),QI("شٌ","شین دو پیش شٌ","t5-57-sheen-do-pesh"),QI("جًا","جیم دو زبر جًا","t5-58-jeem-do-zabar"),QI("جٍ","جیم دو زیر جٍ","t5-59-jeem-do-zer"),QI("جٌ","جیم دو پیش جٌ","t5-60-jeem-do-pesh"),QI("کًا","کاف دو زبر کًا","t5-61-kaf-do-zabar"),QI("کٍ","کاف دو زیر کٍ","t5-62-kaf-do-zer"),QI("کٌ","کاف دو پیش کٌ","t5-63-kaf-do-pesh"),QI("قًا","قاف دو زبر قًا","t5-64-qaf-do-zabar"),QI("قٍ","قاف دو زیر قٍ","t5-65-qaf-do-zer"),QI("قٌ","قاف دو پیش قٌ","t5-66-qaf-do-pesh"),QI("خًا","خا دو زبر خًا","t5-67-kha-do-zabar"),QI("خٍ","خا دو زیر خٍ","t5-68-kha-do-zer"),QI("خٌ","خا دو پیش خٌ","t5-69-kha-do-pesh"),QI("غًا","غین دو زبر غًا","t5-70-ghayn-do-zabar"),QI("غٍ","غین دو زیر غٍ","t5-71-ghayn-do-zer"),QI("غٌ","غین دو پیش غٌ","t5-72-ghayn-do-pesh"),QI("حًا","حا دو زبر حًا","t5-73-haa-do-zabar"),QI("حٍ","حا دو زیر حٍ","t5-74-haa-do-zer"),QI("حٌ","حا دو پیش حٌ","t5-75-haa-do-pesh"),QI("عًا","عین دو زبر عًا","t5-76-ayn-do-zabar"),QI("عٍ","عین دو زیر عٍ","t5-77-ayn-do-zer"),QI("عٌ","عین دو پیش عٌ","t5-78-ayn-do-pesh"),QI("ہًا","ہا دو زبر ہًا","t5-79-ha-do-zabar"),QI("ہٍ","ہا دو زیر ہٍ","t5-80-ha-do-zer"),QI("ہٌ","ہا دو پیش ہٌ","t5-81-ha-do-pesh"),QI("ءًا","ہمزہ دو زبر ءًا","t5-82-hamzah-do-zabar"),QI("ءٍ","ہمزہ دو زیر ءٍ"),QI("ءٌ","ہمزہ دو پیش ءٌ")]},
{id:6,sec:0,ur:"مشقِ حرکات و تنوین",en:"Harakat & Tanween Exercise",med:"أَبَدًا",items:[QI("أَبَدًا","أَبَدًا","t6-001"),QI("أَحَدٌ","أَحَدٌ","t6-002"),QI("أَخَذَ","أَخَذَ","t6-003"),QI("أَذِنَ","أَذِنَ","t6-004"),QI("أَمَرَ","أَمَرَ","t6-005"),QI("أَنَا","أَنَا","t6-006"),QI("بَخِلَ","بَخِلَ","t6-007"),QI("بَرَرَةٍ","بَرَرَةٍ","t6-008"),QI("جَعَلَ","جَعَلَ","t6-009"),QI("جَمَعَ","جَمَعَ","t6-010"),QI("حَسَدَ","حَسَدَ","t6-011"),QI("حَشَرَ","حَشَرَ","t6-012"),QI("خَشِيَ","خَشِيَ","t6-013"),QI("خَلَقَ","خَلَقَ","t6-014"),QI("خُلِقَ","خُلِقَ","t6-015"),QI("ذَكَرَ","ذَكَرَ","t6-016"),QI("رَفَعَ","رَفَعَ","t6-017"),QI("رَقَبَةٍ","رَقَبَةٍ","t6-018"),QI("سُرُرٌ","سُرُرٌ","t6-019"),QI("سَفَرَةٍ","سَفَرَةٍ","t6-020"),QI("صُحُفًا","صُحُفًا","t6-021"),QI("وَسَطًا","وَسَطًا","t6-022"),QI("طَبَقٍ","طَبَقٍ","t6-023"),QI("طَبَقًا","طَبَقًا","t6-024"),QI("طُوًى","طُوًى","t6-025"),QI("عَبَسَ","عَبَسَ","t6-026"),QI("عَدَلَ","عَدَلَ","t6-027"),QI("عَلَقٍ","عَلَقٍ","t6-028"),QI("عَمَدٍ","عَمَدٍ","t6-029"),QI("عِنَبًا","عِنَبًا","t6-030"),QI("غَبَرَةٌ","غَبَرَةٌ","t6-031"),QI("فَعَلَ","فَعَلَ","t6-032"),QI("قَتَرَةٌ","قَتَرَةٌ","t6-033"),QI("قُتِلَ","قُتِلَ","t6-034"),QI("قَدَرَ","قَدَرَ","t6-035"),QI("قُرِئَ","قُرِئَ","t6-036"),QI("قَسَمٌ","قَسَمٌ","t6-037"),QI("كَبِدٍ","كَبِدٍ","t6-038"),QI("كُتُبٌ","كُتُبٌ","t6-039"),QI("كَسَبَ","كَسَبَ","t6-040"),QI("كَفَرَ","كَفَرَ","t6-041"),QI("كُفُوًا","كُفُوًا","t6-042"),QI("لُبَدًا","لُبَدًا","t6-043"),QI("لُمَزَةٍ","لُمَزَةٍ","t6-044"),QI("لَهَبٍ","لَهَبٍ","t6-045"),QI("مَسَدٍ","مَسَدٍ","t6-046"),QI("نَخِرَةً","نَخِرَةً","t6-047"),QI("وَجَدَ","وَجَدَ","t6-048"),QI("وَسَقَ","وَسَقَ","t6-049"),QI("وَقَبَ","وَقَبَ","t6-050"),QI("وَلَدَ","وَلَدَ","t6-051"),QI("وَهَبَ","وَهَبَ","t6-052"),QI("هُمَزَةٍ","هُمَزَةٍ","t6-053"),QI("هُدًى","هُدًى","t6-054")]},
{id:7,sec:0,ur:"کھڑی زبر، کھڑی زیر، الٹا پیش",en:"Khari Zabar, Khari Zer, Ulta Pesh",med:"بٰ",items:[QI("بٰ","با کھڑی زبر با","t7-001"),QI("یٰ","یا کھڑی زبر یا","t7-002"),QI("رٰ","را کھڑی زبر را","t7-003"),QI("مٰ","میم کھڑی زبر ما","t7-004"),QI("لٰ","لام کھڑی زبر لا","t7-005"),QI("وٰ","واؤ کھڑی زبر وا","t7-006"),QI("نٰ","نون کھڑی زبر نا","t7-007"),QI("ءٰ","ہمزہ کھڑی زبر آ","t7-008"),QI("ہٰ","ہا کھڑی زبر ہا","t7-009"),QI("عٰ","عین کھڑی زبر عا","t7-010"),QI("حٰ","حا کھڑی زبر حا","t7-011"),QI("غٰ","غین کھڑی زبر غا","t7-012"),QI("خٰ","خا کھڑی زبر خا","t7-013"),QI("تٰ","تا کھڑی زبر تا","t7-014"),QI("ثٰ","ثا کھڑی زبر ثا","t7-015"),QI("جٰ","جیم کھڑی زبر جا","t7-016"),QI("دٰ","دال کھڑی زبر دا","t7-017"),QI("ذٰ","ذال کھڑی زبر ذا","t7-018"),QI("زٰ","زا کھڑی زبر زا","t7-019"),QI("سٰ","سین کھڑی زبر سا","t7-020"),QI("شٰ","شین کھڑی زبر شا","t7-021"),QI("صٰ","صاد کھڑی زبر صا","t7-022"),QI("ضٰ","ضاد کھڑی زبر ضا","t7-023"),QI("طٰ","طا کھڑی زبر طا","t7-024"),QI("ظٰ","ظا کھڑی زبر ظا","t7-025"),QI("فٰ","فا کھڑی زبر فا","t7-026"),QI("قٰ","قاف کھڑی زبر قا","t7-027"),QI("کٰ","کاف کھڑی زبر کا","t7-028"),QI("اٖ","الف کھڑی زیر ای","t7-029"),QI("ہٖ","ہا کھڑی زیر ہی","t7-030"),QI("وٗ","واؤ الٹا پیش وو","t7-031"),QI("ےٗ","بڑی یا الٹا پیش یو","t7-032"),QI("ءٗ","ہمزہ الٹا پیش او","t7-033")]},
{id:8,sec:0,ur:"مدہ و لین",en:"Maddah & Leen",med:"بَا",items:[QI("بَا","بَا","t8-001"),QI("بُوْا","بُوْا","t8-002"),QI("بِيْ","بِيْ","t8-003"),QI("تَا","تَا","t8-004"),QI("تُوْا","تُوْا","t8-005"),QI("تِيْ","تِيْ","t8-006"),QI("ثَا","ثَا","t8-007"),QI("ثُوْا","ثُوْا","t8-008"),QI("ثِيْ","ثِيْ","t8-009"),QI("حَا","حَا","t8-010"),QI("حُوْا","حُوْا","t8-011"),QI("حِيْ","حِيْ","t8-012"),QI("خَا","خَا","t8-013"),QI("خُوْا","خُوْا","t8-014"),QI("خِيْ","خِيْ","t8-015"),QI("رَا","رَا","t8-016"),QI("رُوْا","رُوْا","t8-017"),QI("رِيْ","رِيْ","t8-018"),QI("زَا","زَا","t8-019"),QI("زُوْا","زُوْا","t8-020"),QI("زِيْ","زِيْ","t8-021"),QI("طَا","طَا","t8-022"),QI("طُوْا","طُوْا","t8-023"),QI("طِيْ","طِيْ","t8-024"),QI("ظَا","ظَا","t8-025"),QI("ظُوْا","ظُوْا","t8-026"),QI("ظِيْ","ظِيْ","t8-027"),QI("فَا","فَا","t8-028"),QI("فُوْا","فُوْا","t8-029"),QI("فِيْ","فِيْ","t8-030"),QI("هَا","هَا","t8-031"),QI("هُوْا","هُوْا","t8-032"),QI("هِيْ","هِيْ","t8-033"),QI("يَا","يَا","t8-034"),QI("يُوْا","يُوْا","t8-035"),QI("يِيْ","يِيْ","t8-036"),QI("ءَا","ءَا","t8-037"),QI("أُوْا","أُوْا","t8-038"),QI("إِيْ","إِيْ","t8-039"),QI("جَا","جَا","t8-040"),QI("جُوْا","جُوْا","t8-041"),QI("جِيْ","جِيْ","t8-042"),QI("دَا","دَا","t8-043"),QI("دُوْا","دُوْا","t8-044"),QI("دِيْ","دِيْ","t8-045"),QI("ذَا","ذَا","t8-046"),QI("ذُوْا","ذُوْا","t8-047"),QI("ذِيْ","ذِيْ","t8-048"),QI("سَا","سَا","t8-049"),QI("سُوْا","سُوْا","t8-050"),QI("سِيْ","سِيْ","t8-051"),QI("شَا","شَا","t8-052"),QI("شُوْا","شُوْا","t8-053"),QI("شِيْ","شِيْ","t8-054"),QI("صَا","صَا","t8-055"),QI("صُوْا","صُوْا","t8-056"),QI("صِيْ","صِيْ","t8-057"),QI("ضَا","ضَا","t8-058"),QI("ضُوْا","ضُوْا","t8-059"),QI("ضِيْ","ضِيْ","t8-060"),QI("عَا","عَا","t8-061"),QI("عُوْا","عُوْا","t8-062"),QI("عِيْ","عِيْ","t8-063"),QI("غَا","غَا","t8-064"),QI("غُوْا","غُوْا","t8-065"),QI("غِيْ","غِيْ","t8-066"),QI("قَا","قَا","t8-067"),QI("قُوْا","قُوْا","t8-068"),QI("قِيْ","قِيْ","t8-069"),QI("كَا","كَا","t8-070"),QI("كُوْا","كُوْا","t8-071"),QI("كِيْ","كِيْ","t8-072"),QI("لَا","لَا","t8-073"),QI("لُوْا","لُوْا","t8-074"),QI("لِيْ","لِيْ","t8-075"),QI("مَا","مَا","t8-076"),QI("مُوْا","مُوْا","t8-077"),QI("مِيْ","مِيْ","t8-078"),QI("نَا","نَا","t8-079"),QI("نُوْا","نُوْا","t8-080"),QI("نِيْ","نِيْ","t8-081"),QI("وَا","وَا","t8-082"),QI("وُوْا","وُوْا","t8-083"),QI("وِيْ","وِيْ","t8-084"),QI("تَوْ","تَوْ","t8-085"),QI("تَيْ","تَيْ","t8-086"),QI("ثَوْ","ثَوْ","t8-087"),QI("ثَيْ","ثَيْ","t8-088"),QI("دَوْ","دَوْ","t8-089"),QI("دَيْ","دَيْ","t8-090"),QI("ذَوْ","ذَوْ","t8-091"),QI("ذَيْ","ذَيْ","t8-092"),QI("رَوْ","رَوْ","t8-093"),QI("رَيْ","رَيْ","t8-094"),QI("زَوْ","زَوْ","t8-095"),QI("زَيْ","زَيْ","t8-096"),QI("سَوْ","سَوْ","t8-097"),QI("سَيْ","سَيْ","t8-098"),QI("شَوْ","شَوْ","t8-099"),QI("شَيْ","شَيْ","t8-100"),QI("صَوْ","صَوْ","t8-101"),QI("صَيْ","صَيْ","t8-102"),QI("ضَوْ","ضَوْ","t8-103"),QI("ضَيْ","ضَيْ","t8-104"),QI("طَوْ","طَوْ","t8-105"),QI("طَيْ","طَيْ","t8-106"),QI("ظَوْ","ظَوْ","t8-107"),QI("ظَيْ","ظَيْ","t8-108"),QI("لَوْ","لَوْ","t8-109"),QI("لَيْ","لَيْ","t8-110"),QI("نَوْ","نَوْ","t8-111"),QI("نَيْ","نَيْ","t8-112"),QI("أَوْ","أَوْ","t8-113"),QI("أَيْ","أَيْ","t8-114"),QI("بَوْ","بَوْ","t8-115"),QI("بَيْ","بَيْ","t8-116"),QI("جَوْ","جَوْ","t8-117"),QI("جَيْ","جَيْ","t8-118"),QI("حَوْ","حَوْ","t8-119"),QI("حَيْ","حَيْ","t8-120"),QI("خَوْ","خَوْ","t8-121"),QI("خَيْ","خَيْ","t8-122"),QI("عَوْ","عَوْ","t8-123"),QI("عَيْ","عَيْ","t8-124"),QI("غَوْ","غَوْ","t8-125"),QI("غَيْ","غَيْ","t8-126"),QI("فَوْ","فَوْ","t8-127"),QI("فَيْ","فَيْ","t8-128"),QI("قَوْ","قَوْ","t8-129"),QI("قَيْ","قَيْ","t8-130"),QI("كَوْ","كَوْ","t8-131"),QI("كَيْ","كَيْ","t8-132"),QI("مَوْ","مَوْ","t8-133"),QI("مَيْ","مَيْ","t8-134"),QI("هَوْ","هَوْ","t8-135"),QI("هَيْ","هَيْ","t8-136"),QI("وَوْ","وَوْ","t8-137"),QI("وَيْ","وَيْ","t8-138"),QI("يَوْ","يَوْ","t8-139"),QI("يَيْ","يَيْ","t8-140")]},
{id:9,sec:1,ur:"مد",en:"Madd",med:"بَا",multi:1,items:longV.slice(0,42),ex:QW("مَا أَصَابَ مَا أَمَرَ كَمَا أَرْسَلَ إِلٰى أَجَلٍ دَابَّةٍ آيَاتٍ إِيَّاكَ يَشَاؤُا يَدْعُوْا يُغْنِى يَهْدِى حَاجَّةٌ جَاءَ أَوْلِيَاءَ قَالُوا كَانُوا آمَنُوا")},
{id:10,sec:1,ur:"حروفِ لین",en:"Leen Letters",med:"بَوْ",items:QW("بَوْ بَيْ خَوْفٌ قَوْلٌ يَوْمٌ لَيْلٌ عَيْنٌ بَيْتٌ زَيْتٌ صَيْفٌ مَوْتٌ فَوْقٌ حَوْلٌ شَيْءٌ غَيْبٌ طَيْرٌ خَيْرٌ لَيْسَ")},
{id:11,sec:1,ur:"بھاری حروف",en:"Heavy Letters",med:"طَبَقٍ",items:QW("طَبَقٍ خَصَّ ضَغْطٍ قِظْ صَدَقَ ضَرَبَ طَلَبَ ظَلَمَ غَلَبَ خَلَقَ قَدَرَ")},
{id:12,sec:1,ur:"بھاری اور ہلکا الف",en:"Heavy and Light Alif",med:"ثَجَّاجًا",items:QW("صَلَاةٍ صَّ قَّ ثَجَّاجًا تَوَّابًا إِيَّاكَ آيَاتٍ كِذَّابًا فَعَّالٌ مَا أَصَابَ غَسَّاقًا جَاءَ")},
{id:13,sec:1,ur:"بھاری اور ہلکا لام",en:"Heavy and Light Laam",med:"اللّٰهُ",items:QW("اللّٰهُ بِاللّٰهِ لِلّٰهِ وَاللّٰهُ تَاللّٰهِ فَاللّٰهُ الْحَمْدُ الْعِلْمُ الْقَمَرُ الشَّمْسُ النَّاسُ الْكِتَابُ")},
{id:14,sec:1,ur:"بھاری اور ہلکی را",en:"Heavy and Light Raa",med:"اَمَرَ",items:QW("اَمَرَ رَبِّ رِزْقٌ رَجُلٌ قُرْآنٌ فِرْعَوْنَ مَرْيَمَ إِبْرَاهِيمَ خَيْرٌ شَرٌّ بَرٌّ حُرٌّ")},
{id:15,sec:1,ur:"غنہ",en:"Ghunnah",med:"يَظُنُّ",items:QW("يَظُنُّ إِنَّ أَنَّ كَأَنَّ لَكِنَّ ثُمَّ عَمَّ مِمَّا إِمَّا أُمَّةٌ جَنَّةٌ سُنَّةٌ")},
{id:16,sec:2,ur:"حروفِ مقطعات",en:"Huroof e Muqataat",med:"يٰسٓ",items:QW("نٓ يٰسٓ طٰسٓ صٓ قٓ طٰهٰ الٓرٰ الٓمٓ طٰسٓمٓ حٰمٓ حٰمٓ عٓسٓقٓ كٓهٰيٰعٓصٓ الٓمٓصٓ")},
{id:17,sec:2,ur:"ملتی جلتی آوازیں",en:"Similar Voices",med:"تَاطَا",items:QW("تَاطَا ثَاسَا ذَازَا حَاهَا سَاصَا دَاضَا قَاكَا عَاأَا غَاخَا فَاوَا")},
{id:18,sec:2,ur:"وقف",en:"Waqf",med:"أَظْلَمُ",items:QW("أَظْلَمُ الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ الرَّحْمٰنِ الرَّحِيمِ مَالِكِ يَوْمِ الدِّينِ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ")},
{id:19,sec:2,ur:"حرکات اور لمبی آوازوں کی مشق",en:"Harakat & Long Voices Exercise",med:"إِبِلٍ",items:QW("إِبِلٍ كَرَةٍ شَرِبَ حَفِظَ عَلِمَ سَمِعَ رُبَعَ رُسُلٌ ثُلُثٌ نُذِرَ كُتُبٌ صُحُفٌ فِيهِ مِنْهُ لَكِنْ خَلَقَ رَزَقَ صَدَقَ كَتَبَ ذَهَبَ جَلَسَ فَتَحَ نَصَرَ ضَرَبَ عَدَلَ فَعَلَ قَدَرَ وَجَدَ كَفَرَ وَهَبَ وَلَدَ وَقَبَ قَالُوا كَانُوا آمَنُوا يَقُولُونَ يَعْلَمُونَ يَعْمَلُونَ كِتَابٌ سَلَامٌ كَلَامٌ نُورٌ بَابٌ دَارٌ مَاءٌ سَمَاءٌ أَرْضٌ شَمْسٌ قَمَرٌ نَجْمٌ بَحْرٌ نَهْرٌ جَبَلٌ شَجَرٌ حَجَرٌ مَطَرٌ رِيحٌ لَيْلٌ نَهَارٌ صَبَاحٌ مَسَاءٌ")},
{id:20,sec:2,ur:"قلقلہ کی مشق",en:"Qalqalah Exercise",med:"أَتٰى",items:QW("أَتٰى عَدْنٍ عَبْدًا سَبْقًا سَبْحًا حَبْلٌ اِقْرَأْ أَبْقٰى نَفْعًا قَدْحًا يَجْعَلُ يَدْخُلُ يَقْطَعُ يَطْبَعُ يَجْمَعُ")},
{id:21,sec:2,ur:"مد کی مشق",en:"Madd Exercise",med:"خَافَ",items:QW("خَافَ كَانَ بَارَكَ كُونُوا قُولُوا ذُوقُوا قُومُوا ثُوبُوا قِيلَ حِيلَ سِيقَ آخِى يَطِيرُ جَاءَ أَوْلِيَاءَ قَالُوا كَانُوا آمَنُوا يَقُولُونَ يَعْلَمُونَ صَالِحًا كِتَابًا سَلَامًا كَلَامًا نُورًا بَابًا دَارًا مَاءً سَمَاءً أَرْضًا شَمْسًا قَمَرًا نَجْمًا بَحْرًا نَهْرًا جَبَلًا شَجَرًا حَجَرًا مَطَرًا رِيحًا لَيْلًا نَهَارًا صَبَاحًا مَسَاءً كَبِيرًا صَغِيرًا جَمِيلًا قَرِيبًا بَعِيدًا سَرِيعًا بَطِيئًا قَوِيًّا ضَعِيفًا غَنِيًّا فَقِيرًا عَلِيمًا حَكِيمًا رَحِيمًا كَرِيمًا عَظِيمًا")},
{id:22,sec:2,ur:"لین کی مشق",en:"Leen Exercise",med:"حَوْلَ",items:QW("دَعَوْا عَتَوْا خَلَوْا طَغَوْا عَلَوْا خَيْرٌ لَيْسَ أَيْنَ إِلَيْهِ لَدَيْهِ عَلَيْهِ إِلَيْكَ عَلَيْكَ قَوْلٌ يَوْمٌ لَيْلٌ عَيْنٌ بَيْتٌ خَوْفٌ")},
{id:23,sec:2,ur:"بھاری اور ہلکی را کی مشق",en:"Heavy & Light Ra Exercise",med:"غَافِرِ",items:QW("غَافِرِ اَمَرَ رَبِّ رِزْقٌ رَجُلٌ قُرْآنٌ فِرْعَوْنَ مَرْيَمَ إِبْرَاهِيمَ خَيْرٌ شَرٌّ بَرٌّ حُرٌّ نُورٌ دَارٌ")},
{id:24,sec:2,ur:"غنہ اور غیر غنہ کی مشق",en:"Ghunnah & Non-Ghunnah Exercise",med:"مَنْ",items:QW("مِنْ نَبِيٍّ بُكْرَةً وَأَصِيلًا يَنْهَوْنَ الْأَنْعَامَ جَبَّارًا عَصِيًّا وَلَمْ يَكُنْ لَهُ مِنْ لَدُنْهُ صِنْوَانٌ فَانْصُرْنَا كُنْتُمْ خَيْرَ عَمَلًا صَالِحًا الدُّنْيَا قِنْوَانٌ بُنْيَانٌ هَلُمَّ رِزْقُهُنَّ بَيْنَهُمْ مَعِيشَتَهُمْ عَلَيْكُمْ مِسْكِينٌ بَشَرٌ مِثْلُكُمْ يَعْتَصِمْ بِاللّٰهِ فَاحْكُمْ بَيْنَهُمْ إِنَّ اللّٰهَ مَعَ الصَّابِرِينَ إِنَّ اللّٰهَ غَفُورٌ رَحِيمٌ وَاللّٰهُ عَلِيمٌ حَكِيمٌ إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ وَاتَّقُوا اللّٰهَ لَعَلَّكُمْ تُرْحَمُونَ")}];
const QSECS=[["Letter Recognition & Indications","حروف کی پہچان اور نشانیاں"],["Word Formations","الفاظ کی بناوٹ"],["Recitation Preparations","تلاوت کی تیاری"]];
function qItems(l,tab){return tab==="ex"&&l.ex?l.ex:l.items}
function qKey(lid,tab,i){return lid+":"+(tab==="ex"?"e":"")+i}
function qStatus(lid,tab,i){const k=qKey(lid,tab,i);if((S.qaidaForce||{})[k])return"force";if(S.qaidaDone[k])return"correct";if((S.qaidaMid||{})[k])return"mid";if(S.qaidaWrong[k])return"wrong";return""}

const qaidaAudio=new Audio();
/* استاد کی آواز: جہاں اصل ریکارڈنگ موجود ہے وہی چلے گی، باقی ہر حرف/لفظ
   عربی TTS سے بولا جائے گا — کوئی حرف بغیر آواز نہیں رہے گا۔ */
const QAIDA_EXACT_CLIPS={"اَبْ":"ab-sukoon","اَبَّ":"abba","اِبَّ":"ibba","اُبَّ":"ubba"};
const QAIDA_SAY={"نٓ":"نون","يٰسٓ":"يا سين","طٰسٓ":"طا سين","صٓ":"صاد","قٓ":"قاف","طٰهٰ":"طا ها","الٓرٰ":"ألف لام را","الٓمٓ":"ألف لام ميم","طٰسٓمٓ":"طا سين ميم","حٰمٓ":"حا ميم","حٰمٓ عٓسٓقٓ":"حا ميم عين سين قاف","كٓهٰيٰعٓصٓ":"كاف ها يا عين صاد","الٓمٓصٓ":"ألف لام ميم صاد","ء":"همزة"};
function qaidaNormText(s){return (s||"").trim().replace(/ـ/g,"").replace(/\s+/g," ")}
function qaidaLetterClip(ch){ch=(ch||"").replace(/[إأآٱ]/g,"ا").replace(/[ىی]/g,"ی").replace(/ك/g,"ک").replace(/ه/g,"ہ");const x=LETTERS.find(l=>l[0]===ch);return x&&x[2]?x[2]:""}
function qaidaExactClip(text){
 const s=qaidaNormText(text);if(!s)return "";
 if(QAIDA_EXACT_CLIPS[s])return QAIDA_EXACT_CLIPS[s];
 /* حرکات/تنوین کی اصل ریکارڈنگ صرف ان چھ حروف کی موجود ہے */
 const rec={"ب":"ba","ت":"ta","ر":"ra","س":"seen","م":"meem","ن":"noon"};
 const recTanween={"ب":"ba","ر":"ra","م":"meem","ن":"noon"};
 let m=s.match(/^(.)([َُِ])$/u);
 if(m&&rec[m[1]])return rec[m[1]]+"-"+{"َ":"fatha","ِ":"kasra","ُ":"damma"}[m[2]];
 m=s.match(/^(.)([ًٌٍ])$/u);
 if(m&&recTanween[m[1]])return recTanween[m[1]]+"-"+{"ً":"tanween-fath","ٍ":"tanween-kasr","ٌ":"tanween-damm"}[m[2]];
 /* لمبی آوازوں کی اصل ریکارڈنگ با/ما/نا کی موجود ہے */
 const longRec={"ب":["baa","bee","boo"],"م":["maa","mee","moo"],"ن":["naa","nee","noo"]};
 m=s.match(/^(.)َا$/u);if(m&&longRec[m[1]])return longRec[m[1]][0];
 m=s.match(/^(.)ِ[يی]$/u);if(m&&longRec[m[1]])return longRec[m[1]][1];
 m=s.match(/^(.)ُو$/u);if(m&&longRec[m[1]])return longRec[m[1]][2];
 if([...s].length===1&&LETTERS.some(l=>l[0]===s))return qaidaLetterClip(s);
 return ""}
/* قرآن کے الفاظ کی اصل قاری آواز (word-by-word, Quran.com / audio.qurancdn.com):
   لفظ -> wbw کلپ نمبر۔ جملے کے الفاظ ترتیب سے چلتے ہیں۔ */
const QAIDA_WBW={"ذ":"002_245_002","ص":"038_001_001","ق":"050_001_001","ل":"002_002_003","م":"002_017_008","ن":"068_001_001","ذَ":"002_245_002","ذِ":"002_245_002","ذُ":"002_245_002","صَ":"038_001_001","صِ":"038_001_001","صُ":"038_001_001","قَ":"050_001_001","قِ":"050_001_001","قُ":"050_001_001","لَ":"002_002_003","لِ":"002_002_003","لُ":"002_002_003","مَ":"002_017_008","مِ":"002_017_008","مُ":"002_017_008","نَ":"068_001_001","نِ":"068_001_001","نُ":"068_001_001","فَعَلَ":"007_155_022","قُتِلَ":"003_144_014","قَدَرَ":"074_019_003","قُرِئَ":"007_204_002","كَسَبَ":"002_081_003","وَجَدَ":"003_037_016","كَفَرَ":"002_102_010","وَسَقَ":"084_017_003","وَهَبَ":"014_039_004","وَلَدَ":"037_152_001","وَقَبَ":"113_003_005","خَلَقَ":"002_029_003","صَدَقَ":"003_095_002","كَتَبَ":"002_187_031","ذَهَبَ":"002_017_010","فَتَحَ":"002_076_015","ضَرَبَ":"014_024_004","عَلِمَ":"002_060_018","حَفِظَ":"004_034_021","سَمِعَ":"003_181_002","اِي":"010_053_007","بِي":"002_186_017","جُو":"016_079_007","ذَا":"002_245_002","ذِي":"004_036_016","ذُو":"002_105_025","شِي":"002_048_008","صَا":"038_001_001","غِي":"019_059_013","فِي":"002_010_001","قَا":"050_001_001","قُو":"066_006_004","كِي":"020_033_001","لَا":"002_002_003","لِي":"002_152_004","مَا":"002_017_008","نَا":"068_001_001","هِي":"002_068_008","هُو":"002_029_001","حَاجَةٌ":"012_068_016","مِنَ":"002_019_003","سُبحَانَكَ":"002_032_002","اللهُمَ":"003_026_002","قُلِ":"002_219_021","تَجَلي":"007_143_027","مَالِكِ":"001_004_001","يَومِ":"001_004_002","الدِينِ":"001_004_003","اِيَاكَ":"001_005_001","نَعبُدُ":"001_005_002","صِرَاطَ":"001_007_001","الَذِينَ":"001_007_002","اَنعَمتَ":"001_007_003","عَلَيهِم":"001_007_004","غَيرِ":"001_007_005","المَغضُوبِ":"001_007_006","وَلَا":"001_007_008","الضَالِينَ":"001_007_009","قَالُوا":"002_011_008","سَلَامًا":"011_069_007","نُوحُ":"004_163_008","اهبِط":"011_048_003","بِسَلَامٍ":"011_048_004","مِنَا":"002_127_010","وَبَرَكَاتٍ":"011_048_006","ذً":"002_245_002","ذٍ":"002_245_002","ذٌ":"002_245_002","صً":"038_001_001","صٍ":"038_001_001","صٌ":"038_001_001","قً":"050_001_001","قٍ":"050_001_001","قٌ":"050_001_001","لً":"002_002_003","لٍ":"002_002_003","لٌ":"002_002_003","مً":"002_017_008","مٍ":"002_017_008","مٌ":"002_017_008","نً":"068_001_001","نٍ":"068_001_001","نٌ":"068_001_001","اَخ":"004_012_065","اَد":"019_089_004","اَز":"019_083_009","اِخ":"004_012_065","اِد":"019_089_004","اِذ":"002_131_001","اِز":"019_083_009","اُخ":"004_012_065","اُد":"019_089_004","اُز":"019_083_009","اَم":"002_006_007","اُم":"003_007_010","اَن":"002_026_006","اِن":"002_023_018","رَبِ":"001_002_003","اِنَ":"002_006_001","اَنَ":"002_025_006","كُلَ":"002_276_010","حَقٌ":"003_086_011","شَرٌ":"002_216_021","مَدَ":"013_003_003","حَجَ":"002_158_010","تَوَلي":"002_205_002","عَدنٍ":"009_072_016","عَبدًا":"004_172_006","سَبقًا":"079_004_002","سَبحًا":"073_007_005","حَبلٌ":"111_005_003","اِقرَا":"017_014_001","نَفعًا":"004_011_071","قَدحًا":"100_002_002","اَصَابَ":"011_089_009","اَمَرَ":"002_027_010","كَمَا":"002_013_005","اَرسَلَ":"009_033_003","اِلاي":"033_004_013","اَجَلٍ":"002_282_008","دَابَةٍ":"002_164_033","يَدعُوا":"002_221_035","يُغنِي":"010_036_010","يَهدِي":"002_142_019","جَاءَ":"004_043_028","اَولِيَاءَ":"003_028_005","كَانُوا":"002_010_012","خَوفٌ":"002_038_014","قَولٌ":"002_263_002","يَومٌ":"002_254_011","عَينٌ":"088_012_002","بَيتٌ":"017_093_004","مَوتٌ":"025_003_018","فَوقٌ":"003_055_016","حَولٌ":"019_068_006","شَيءٌ":"002_178_022","غَيبٌ":"002_033_015","طَيرٌ":"056_021_002","خَيرٌ":"002_054_017","لَيسَ":"002_177_002","طَبَقٍ":"084_019_004","طَلَبَ":"018_041_008","ظَلَمَ":"002_231_021","غَلَبَ":"080_030_002","ثَجَاجًا":"078_014_005","تَوَابًا":"004_016_015","كِذَابًا":"078_028_003","فَعَالٌ":"011_107_014","بِاللهِ":"002_008_006","لِلهِ":"001_002_002","تَاللهِ":"012_073_002","فَاللهُ":"002_113_025","الحَمدُ":"001_002_001","العِلمُ":"003_019_017","القَمَرُ":"054_001_004","الشَمسُ":"036_040_002","النَاسُ":"002_013_007","الكِتَابُ":"002_002_002","رِزقٌ":"037_041_003","رَجُلٌ":"004_012_059","فِرعَونَ":"002_049_005","مَريَمَ":"002_087_013","اِبرَاهِيمَ":"003_033_008","حُرٌ":"009_081_025","يَظُنُ":"022_015_003","كَاَنَ":"031_007_010","لَكِنَ":"006_157_008","ثُمَ":"002_028_008","عَمَ":"078_001_001","مِمَا":"002_023_005","اِمَا":"007_035_003","اُمَةٌ":"002_134_002","جَنَةٌ":"002_266_006","سُنَةٌ":"015_013_007","الرا":"010_001_001","الم":"002_001_001","حام":"005_103_011","عسق":"042_002_001","المص":"007_001_001","فَاوَا":"018_016_007","اَظلَمُ":"002_114_002","العَالَمِينَ":"001_002_004","الرَحِيمِ":"001_001_004","وَاِيَاكَ":"001_005_003","نَستَعِينُ":"001_005_004","اهدِنَا":"001_006_001","الصِرَاطَ":"001_006_002","المُستَقِيمَ":"001_006_003","كَرَةٍ":"002_167_007","شَرِبَ":"002_249_011","رُسُلٌ":"003_183_019","ثُلُثٌ":"004_011_017","نُذِرَ":"002_270_008","كُتُبٌ":"098_003_002","صُحُفٌ":"053_036_006","فِيهِ":"002_002_006","مِنهُ":"002_060_012","لَكِن":"006_157_008","يَقُولُونَ":"002_079_007","يَعلَمُونَ":"002_013_020","يَعمَلُونَ":"002_096_027","كِتَابٌ":"002_089_003","سَلَامٌ":"006_054_007","كَلَامٌ":"002_075_011","نُورٌ":"005_015_022","بَابٌ":"057_013_020","دَارٌ":"006_127_003","مَاءٌ":"002_022_011","سَمَاءٌ":"041_012_009","اَرضٌ":"004_097_020","شَمسٌ":"076_013_009","بَحرٌ":"024_040_004","نَهرٌ":"018_033_012","جَبَلٌ":"002_260_031","شَجَرٌ":"016_010_012","مَطَرٌ":"004_102_050","رِيحٌ":"010_022_020","نَهَارٌ":"046_035_022","صَبَاحٌ":"037_177_005","يَجعَلُ":"006_124_018","يَدخُلُ":"002_111_003","يَطبَعُ":"007_101_021","يَجمَعُ":"005_109_003","خَافَ":"002_182_002","كَانَ":"002_075_007","كُونُوا":"002_065_010","قُولُوا":"002_136_001","ذُوقُوا":"003_181_021","قِيلَ":"002_011_002","اخِي":"005_031_023","يَطِيرُ":"006_038_008","صَالِحًا":"002_062_014","كِتَابًا":"003_145_009","كَلَامًا":"002_075_011","نُورًا":"004_174_010","بَابًا":"015_014_004","مَاءً":"002_022_011","سَمَاءً":"041_012_009","اَرضًا":"012_009_005","شَمسًا":"076_013_009","بَحرًا":"024_040_004","نَهرًا":"018_033_012","جَبَلًا":"036_062_004","حَجَرًا":"025_022_009","مَطَرًا":"007_084_003","رِيحًا":"030_051_003","لَيلًا":"010_024_030","نَهَارًا":"010_024_032","صَبَاحًا":"037_177_005","كَبِيرًا":"002_282_092","صَغِيرًا":"002_282_090","جَمِيلًا":"033_028_015","قَرِيبًا":"009_042_004","بَعِيدًا":"003_030_020","سَرِيعًا":"002_202_008","قَوِيًا":"033_025_017","ضَعِيفًا":"002_282_046","غَنِيًا":"004_006_024","فَقِيرًا":"004_006_029","عَلِيمًا":"004_011_080","حَكِيمًا":"004_011_081","رَحِيمًا":"004_016_016","كَرِيمًا":"004_031_012","عَظِيمًا":"004_027_013","دَعَوا":"019_091_002","عَتَوا":"007_166_002","خَلَوا":"002_014_008","طَغَوا":"089_011_002","عَلَوا":"017_007_024","اَينَ":"002_148_009","اِلَيهِ":"002_028_013","لَدَيهِ":"018_091_005","عَلَيهِ":"002_037_007","اِلَيكَ":"002_004_005","عَلَيكَ":"002_252_005","غَافِرِ":"040_003_001","مِن":"002_004_008","نَبِيٍ":"003_146_003","بُكرَةً":"019_011_010","وَاَصِيلًا":"025_005_009","يَنهَونَ":"006_026_002","الاَنعَامَ":"040_079_005","جَبَارًا":"019_014_005","عَصِيًا":"019_014_006","وَلَم":"002_247_022","يَكُن":"002_196_069","لَهُ":"002_102_068","لَدُنهُ":"004_040_014","صِنوَانٌ":"013_004_010","فَانصُرنَا":"002_286_052","كُنتُم":"002_023_002","خَيرَ":"002_197_027","عَمَلًا":"009_102_005","الدُنيَا":"002_085_040","قِنوَانٌ":"006_099_023","بُنيَانٌ":"061_004_010","هَلُمَ":"006_150_002","رِزقُهُنَ":"002_233_017","بَينَهُم":"002_113_027","مَعِيشَتَهُم":"043_032_009","عَلَيكُم":"002_040_007","مِسكِينٌ":"068_024_006","بَشَرٌ":"003_047_009","مِثلُكُم":"014_011_008","يَعتَصِم":"003_101_012","فَاحكُم":"005_042_008","مَعَ":"002_043_006","الصَابِرِينَ":"002_153_011","غَفُورٌ":"002_173_026","رَحِيمٌ":"002_143_049","عَلِيمٌ":"002_029_020","حَكِيمٌ":"002_209_012","اِنَمَا":"002_011_009","المُؤمِنُونَ":"003_028_003","اِخوَةٌ":"004_011_052","فَاَصلِحُوا":"049_009_006","بَينَ":"002_066_004","اَخَوَيكُم":"049_010_006","وَاتَقُوا":"002_048_001","لَعَلَكُم":"002_021_010","تُرحَمُونَ":"003_132_005"};
function qaidaVoc(s){return (s||"").trim().replace(/لّٰ/g,"لّ").replace(/ٰ/g,"ا").replace(/[ّْٓۖ-ۭـ]/g,"").replace(/[إأآٱ]/g,"ا").replace(/[ىی]/g,"ي").replace(/ک/g,"ك").replace(/[ہھ]/g,"ه")}
function qaidaWbwClips(text){const ws=qaidaNormText(text).split(/\s+/).filter(Boolean);if(!ws.length)return null;const clips=ws.map(w=>QAIDA_WBW[qaidaVoc(w)]);return clips.every(Boolean)?clips:null}
function qaidaPlayWbw(clips,text,clip,seq){
 let i=0;
 const next=()=>{if(seq!==qaidaSaySeq)return;
   if(i>=clips.length)return;
   qaidaAudio.pause();qaidaAudio.src="https://audio.qurancdn.com/wbw/"+clips[i++]+".mp3";
   qaidaAudio.onended=next;
   const p=qaidaAudio.play();
   if(p&&p.catch)p.catch(()=>{if(seq===qaidaSaySeq&&!qaidaSpeak(text,clip,seq))qaidaFallbackClip(text,clip)});};
 next();}
function qaidaSayText(text,clip){
 const s=qaidaNormText(text);
 if(QAIDA_SAY[s])return QAIDA_SAY[s];
 if(!s){const x=LETTERS.find(l=>l[2]&&l[2]===clip);return x?x[1].replace(/ی/g,"ي").replace(/ہ/g,"ه"):""}
 if([...s].length===1){const x=LETTERS.find(l=>l[0]===s);if(x)return x[1].replace(/ی/g,"ي").replace(/ہ/g,"ه").replace(/زہ$/,"زة")}
 return s.replace(/ی/g,"ي").replace(/ک/g,"ك").replace(/ہ/g,"ه").replace(/ھ/g,"ه")
  .replace(/بِاللّٰهِ/g,"بالله").replace(/لِلّٰهِ/g,"لله").replace(/لّٰ/g,"لّ")
  .replace(/ٰ/g,"ا").replace(/[ٓۖ-ۭ]/g,"").replace(/ٱ/g,"ا")}
let qaidaSaySeq=0;
function qaidaSpeak(text,clip,seq){
 const say=qaidaSayText(text,clip);if(!say)return false;
 try{
  if(!("speechSynthesis" in window)||typeof SpeechSynthesisUtterance==="undefined")return false;
  const u=new SpeechSynthesisUtterance(say);u.lang="ar-SA";u.rate=.72;u.pitch=1;
  const voices=speechSynthesis.getVoices?speechSynthesis.getVoices():[];
  const v=voices.find(x=>/^ar([-_]|$)/i.test(x.lang||""))||voices.find(x=>/arab/i.test(x.name||""));
  if(v)u.voice=v;
  const speak=()=>{if(seq===qaidaSaySeq)speechSynthesis.speak(u)};
  if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(speak,60)}else speak();
  return true;
 }catch(e){return false}}
function qaidaFallbackClip(text,clip){
 const bare=qaidaNormText(text).replace(/[ً-ٰٟٓ]/g,"");
 const c=qaidaLetterClip([...bare][0]||"")||clip||"";
 if(c){qaidaAudio.src="assets/qaida/"+c+".mp3";const p=qaidaAudio.play();if(p&&p.catch)p.catch(()=>{})}}
function playClip(clip,text){
 const seq=++qaidaSaySeq;
 const use=(clip&&/^t\d+-/.test(clip)?clip:"")||qaidaExactClip(text)||(!text?clip:"")||"";
 if(use){
  try{if("speechSynthesis" in window)speechSynthesis.cancel()}catch(e){}
  qaidaAudio.pause();qaidaAudio.onended=null;qaidaAudio.src="assets/qaida/"+use+".mp3";
  const p=qaidaAudio.play();
  if(p&&p.catch)p.catch(()=>{if(/^t\d+-/.test(use))return;if(seq===qaidaSaySeq&&!qaidaSpeak(text,clip,seq))qaidaFallbackClip(text,clip)});
  return}
 const wbw=qaidaWbwClips(text);
 if(wbw){try{if("speechSynthesis" in window)speechSynthesis.cancel()}catch(e){}qaidaPlayWbw(wbw,text,clip,seq);return}
 if(!qaidaSpeak(text,clip,seq))qaidaFallbackClip(text,clip)}
const duaAudio=new Audio();let duaPlayingId=null;
function duaAudioBtns(){document.querySelectorAll("[data-dua-audio]").forEach(b=>{const on=+b.dataset.duaAudio===duaPlayingId&&!duaAudio.paused;b.classList.toggle("playing",on);b.setAttribute("aria-pressed",on?"true":"false")})}
duaAudio.addEventListener("ended",()=>{duaPlayingId=null;duaAudioBtns()});
duaAudio.addEventListener("pause",duaAudioBtns);duaAudio.addEventListener("play",duaAudioBtns);
function playDua(id){id=+id;if(!id)return;if(duaPlayingId===id&&!duaAudio.paused){duaAudio.pause();return}if(duaPlayingId!==id){duaAudio.src="https://www.hisnmuslim.com/audio/ar/"+id+".mp3";duaPlayingId=id}duaAudio.play().then(duaAudioBtns).catch(()=>{duaPlayingId=null;duaAudioBtns();toast(S.lang==="ur"?"انٹرنیٹ درکار ہے، دوبارہ کوشش کریں":"Internet needed, try again")})}
function qaidaPct(){const tot=QAIDA.reduce((a,l)=>a+l.items.length+(l.ex?l.ex.length:0),0);return Math.round(Object.keys(S.qaidaDone).length/tot*100)}
function celebrate(nextFn,label){document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet">${bookClosed()}<div class="pill" style="font-size:1.3rem;padding:6px 26px">مَا شَاءَ ٱللَّٰهُ</div><h2>${S.lang==="ur"?"بہترین تلاوت!":"Beautiful recitation!"}</h2><p class="mut">${esc(label||"")}</p><button class="btn big" onclick="closeSheet();(${nextFn})()">${S.lang==="ur"?"اگلا":"Next"}</button><p><button class="btn ghost sm" onclick="closeSheet()">${S.lang==="ur"?"بند کریں":"Close"}</button></p></div></div>`}
function closeSheet(){document.getElementById("sheet").innerHTML=""}
function micCheck(target,onOk,onBad){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){toast(S.lang==="ur"?"اس آلے پر آواز کی جانچ نہیں چلتی، خود نشان لگائیں":"Voice check unavailable, mark manually");return}
 const r=new SR();r.lang="ar-SA";r.interimResults=false;toast(S.lang==="ur"?"بولیں…":"Speak…");
 r.onresult=e=>{const said=e.results[0][0].transcript.replace(/[ً-ٰٟ]/g,"").trim();const want=target.replace(/[ً-ٰٟ]/g,"").trim();if(said.includes(want)||want.includes(said))onOk();else onBad(said)};
 r.onerror=()=>toast(S.lang==="ur"?"آواز نہیں سنی گئی، دوبارہ کوشش کریں":"Could not hear, try again");
 try{r.start()}catch(e){toast(t("offline"))}}


const LETTER_ALIASES={
"ا":["ا","آ","أ","إ","الف","ألف","اليف","alif","alef","a","aa","ah"],
"ب":["ب","با","باء","بے","ba","baa","be","b"],
"ت":["ت","تا","تاء","تے","ta","taa","te","t"],
"ث":["ث","ثا","ثاء","سا","tha","thaa","sa","saa"],
"ج":["ج","جیم","جيم","jeem","jim","je","j"],
"ح":["ح","حا","حاء","حے","حي","هي","ha","haa","he","h"],
"خ":["خ","خا","خاء","خے","kha","khaa","khe","kh"],
"د":["د","دال","دے","dal","daal","de","d"],
"ذ":["ذ","ذال","ذے","dhal","zaal","zal","z"],
"ر":["ر","را","راء","رے","ra","raa","re","r"],
"ز":["ز","زا","زاء","زے","zay","zaa","ze","z"],
"س":["س","سین","سين","seen","sin","se","s"],
"ش":["ش","شین","شين","sheen","shin","she","sh"],
"ص":["ص","صاد","صے","ساد","سا","sad","saad","swad"],
"ض":["ض","ضاد","ضے","داد","زاد","dad","daad","dhad","zwad"],
"ط":["ط","طا","طاء","طے","taa","ta","toe","tay"],
"ظ":["ظ","ظا","ظاء","ظے","zaa","zha","zoe","zay"],
"ع":["ع","عین","عين","اين","ayn","ain","een","a"],
"غ":["غ","غین","غين","ghayn","ghain","gheen","gh"],
"ف":["ف","فا","فاء","فے","fa","faa","fe","f"],
"ق":["ق","قاف","قے","كاف","كا","qaf","qaaf","qe","q"],
"ک":["ک","ك","کاف","كاف","کے","kaf","kaaf","ke","k"],
"ل":["ل","لام","لے","lam","laam","le","l"],
"م":["م","میم","ميم","مي","meem","mim","me","m"],
"ن":["ن","نون","نو","noon","nun","ne","n"],
"ہ":["ہ","ه","ہا","ها","ہے","haa","ha","he","h"],
"و":["و","واو","وے","waw","wao","we","w","oo"],
"ی":["ی","ي","یا","يا","یے","ya","yaa","ye","y","ee"],
"ء":["ء","ہمزہ","همزة","hamzah","hamza","hamz"]};
const VoiceStore={db:null,open(){return new Promise((res,rej)=>{if(this.db)return res(this.db);const q=indexedDB.open("quran-voice",1);q.onupgradeneeded=()=>q.result.createObjectStore("rec");q.onsuccess=()=>{this.db=q.result;res(this.db)};q.onerror=()=>rej(q.error)})},
async put(k,b){try{const db=await this.open();db.transaction("rec","readwrite").objectStore("rec").put(b,k)}catch(e){}},
async get(k){try{const db=await this.open();return await new Promise(res=>{const q=db.transaction("rec").objectStore("rec").get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}catch(e){return null}}};
const Recorder={cur:null,urls:{},
key(){return this.cur?.key||""},
async myVoice(key){let u=this.urls[key];if(!u){const b=await VoiceStore.get(key);if(!b){toast(S.lang==="ur"?"ابھی آپ کی ریکارڈنگ نہیں ہے":"No recording yet");return}u=this.urls[key]=URL.createObjectURL(b)}
 const el=document.querySelector(".resultSheet #myVoiceBar")||document.getElementById("myVoiceBar");if(el){const bars=Array.from({length:34},(_,i)=>`<i style="height:${8+Math.abs(Math.sin(i*1.7))*24}px"></i>`).join("");el.innerHTML=`<button class="mvplay" id="mvPlay" aria-label="play pause">❚❚</button><div class="mvwave" id="mvWave">${bars}<input type="range" id="mvSeek" min="0" max="100" value="0" aria-label="seek"></div><span class="num mvtime" id="mvTime">0:00 / 0:00</span><button class="mvclose" onclick="Recorder.myAudio?.pause();this.parentElement.classList.remove('show');this.parentElement.innerHTML=''">×</button>`;el.classList.add("show")}
 const a=new Audio(u);this.myAudio=a;a.play().catch(()=>{});
 const seek=document.getElementById("mvSeek"),tm=document.getElementById("mvTime"),pb=document.getElementById("mvPlay");
 a.ontimeupdate=()=>{const pc=a.duration?a.currentTime/a.duration*100:0;if(seek)seek.value=pc;document.querySelectorAll("#mvWave i").forEach((b,i,all)=>b.classList.toggle("played",i/all.length*100<=pc));if(tm)tm.textContent=Recorder.fmt(a.currentTime)+" / "+Recorder.fmt(a.duration||0)};
 a.onended=()=>{if(pb)pb.textContent="▶"};
 if(seek)seek.oninput=()=>{if(a.duration)a.currentTime=seek.value/100*a.duration};
 if(pb)pb.onclick=()=>{if(a.paused){a.play();pb.textContent="❚❚"}else{a.pause();pb.textContent="▶"}}},
fmt(x){x=Math.max(0,Math.floor(x||0));return Math.floor(x/60)+":"+String(x%60).padStart(2,"0")},
norm(x){return (x||"").toLowerCase().replace(/[ً-ٰٟۖ-ۭـ]/g,"").replace(/[إأآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ی/g,"ي").replace(/ے/g,"ي").replace(/ة/g,"ه").replace(/ہ/g,"ه").replace(/ھ/g,"ه").replace(/ک/g,"ك").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[^؀-ۿa-z0-9 ]/gi," ").replace(/\s+/g," ").trim()},
score(said,want){said=this.norm(said);want=this.norm(want);if(!said||!want)return 0;const W=want.split(" "),S2=new Set(said.split(" "));let hit=W.filter(w=>S2.has(w)||said.includes(w)).length;let sc=Math.round(hit/W.length*100);if(said.includes(want)||want.includes(said))sc=Math.max(sc,92);return Math.min(100,sc)},
normWord(w){return this.norm(w).replace(/ء$/,"").replace(/(.)\1{2,}/g,"$1")},
commonPrefix(a,b){let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;return i},
similar(a,b){a=this.normWord(a);b=this.normWord(b);if(!a||!b)return false;if(a===b)return true;if(a.length>=3&&b.length>=3&&(a.includes(b)||b.includes(a)))return true;const m=a.length,n=b.length;if(Math.abs(m-n)>2)return false;if(this.commonPrefix(a,b)>=3)return true;const d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);for(let j=0;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return 1-d[m][n]/Math.max(m,n)>=.72},
marks(said,cur){const words=(cur.scanText||cur.target||"").split(/\s+/).filter(Boolean);const heard=this.norm(said).split(" ").filter(Boolean);
 if(cur.kind==="qaida"){const base=(cur.scanText||"").replace(/[ً-ٰٟـ]/g,"")[0];const alts=[...(cur.alts||[]),cur.target,...(LETTER_ALIASES[base]||[])].map(x=>this.normWord(x)).filter(Boolean);const toks=heard.map(h=>this.normWord(h)).filter(Boolean);
  // Whisper tiny حرف کے نام کو قریبی لفظ بنا دیتا ہے (جيم→جيب، دال→دار،
  // با→بااا) — اس لیے شروع کے دو حرف ملنا بھی درست مانا جاتا ہے۔
  const ok=toks.some(h=>alts.some(a=>h===a||this.similar(h,a)||(a.length>=2&&h.length>=2&&this.commonPrefix(h,a)>=2)||(a.length>=2&&h.startsWith(a))));
  return{words,marks:words.map(()=>ok),heard:heard.length>0}}
 // LCS-style alignment so each ayat word is judged in order
 const W=words.map(w=>this.normWord(w)),H=heard.map(h=>this.normWord(h));const m=W.length,n=H.length;
 const dp=Array.from({length:m+1},()=>Array(n+1).fill(0));
 for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)dp[i][j]=this.similar(W[i],H[j])?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
 const marks=Array(m).fill(false);let i=0,j=0;while(i<m&&j<n){if(this.similar(W[i],H[j])){marks[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
 return{words,marks,heard:heard.length>0}},
bestMarks(cur){const cands=[...(cur.candidates||[]),cur.said||""].map(x=>(x||"").trim()).filter(Boolean);const uniq=[...new Set(cands)];if(!uniq.length)return this.marks("",cur);let best=null;for(const c of uniq){const r=this.marks(c,cur);const sc=r.marks.filter(Boolean).length;if(!best||sc>best.sc)best={...r,sc}}return best},
scanWords(words,marks,cls){return `<div class="scanbox ${cls||""}" dir="rtl">${words.map((w,i)=>`<span class="scanword" data-i="${i}" data-ok="${marks[i]?1:0}">${waqf(esc(w))}</span>`).join(" ")}</div>`},
startSR(cur){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR||cur.srBlocked||cur.stopping||cur.paused)return;
 try{
  const r=new SR();r.lang="ar-SA";r.continuous=true;r.interimResults=true;r.maxAlternatives=5;
  r.onresult=e=>{
   for(let i=e.resultIndex;i<e.results.length;i++){
    const res=e.results[i];
    for(let j=0;j<res.length;j++){
     const t=(res[j].transcript||"").trim();if(!t)continue;
     if(!cur.candidates.includes(t))cur.candidates.push(t);
     if(res.isFinal&&!cur.finals.includes(t))cur.finals.push(t);
    }
   }
   cur.said=[...cur.finals,...cur.candidates].join(" ");
   if(cur.finalResolve&&cur.finals.length){const f=cur.finalResolve;cur.finalResolve=null;f()}
  };
  r.onerror=e=>{cur.srError=e.error||"";
   if(e.error==="not-allowed"||e.error==="service-not-allowed")cur.srBlocked=true;
   if(cur.finalResolve&&(e.error==="no-speech"||e.error==="aborted")){/* keep waiting for onend/restart */}
  };
  r.onend=()=>{
   cur.srOn=false;
   if(cur.finalResolve){const f=cur.finalResolve;cur.finalResolve=null;f()}
   if(this.cur===cur&&cur.recording&&!cur.stopping&&!cur.paused&&!cur.srBlocked){
    clearTimeout(cur.srRestart);
    cur.srRestart=setTimeout(()=>{if(this.cur===cur&&cur.recording&&!cur.stopping&&!cur.paused)this.startSR(cur)},250);
   }
  };
  r.start();cur.sr=r;cur.srOn=true;
 }catch(e){cur.srOn=false}
},
async start(cfg){this.stopStream();this.cur={...cfg,chunks:[],said:"",candidates:[],finals:[],secs:0,paused:false,recording:true,stopping:false,srBlocked:false};const cur=this.cur;
 const ui=document.getElementById("recUI");if(ui)ui.innerHTML=`<div class="recwait">${S.lang==="ur"?"سیکھنا شروع کرنے کے لیے اجازت دیں":"Allow permission to start learning"}</div>`;
 this.curCfg=cfg;
 // Whisper model download/load in parallel with recording (first time only)
 QLab.preload();
 // Android پر SpeechRecognition اور MediaRecorder ایک ساتھ نہ چلائیں —
 // دونوں مائیک کے لیے لڑتے ہیں اور transcript خالی آتا ہے۔ جانچ صرف
 // Whisper سے ہوگی؛ SR صرف تب جب ریکارڈنگ ممکن ہی نہ ہو۔
 let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){cur.recording=false;cur.stopping=true;try{cur.sr?.stop()}catch(_){}if(ui)ui.innerHTML=`<div class="recwait">${S.lang==="ur"?"مائیک کی اجازت نہیں ملی۔ براؤزر میں اجازت دے کر دوبارہ کوشش کریں۔":"Microphone permission denied. Allow it and try again."}</div><button class="btn bigmic" onclick="Recorder.start(Recorder.curCfg)">${icon("mic")}</button>`;return}
 if(this.cur!==cur){stream.getTracks().forEach(t=>t.stop());return}
 cur.stream=stream;
 try{const mr=new MediaRecorder(stream);cur.mr=mr;mr.ondataavailable=e=>{if(e.data.size)cur.chunks.push(e.data)};mr.start(200)}
 catch(e){cur.mr=null;cur.noRecording=true}
 cur.t0=Date.now();cur.timer=setInterval(()=>{if(this.cur!==cur||cur.paused)return;cur.secs=Math.floor((Date.now()-cur.t0)/1000);const left=Math.max(0,(cur.maxSecs||15)-cur.secs);const t=document.getElementById("recTime");if(t)t.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");if(left<=0&&!cur.sending){cur.sending=true;this.send()}},250);
 try{const ctx=new AudioContext(),an=ctx.createAnalyser();ctx.createMediaStreamSource(stream).connect(an);cur.ctx=ctx;const data=new Uint8Array(an.frequencyBinCount);const draw=()=>{if(this.cur!==cur||!cur.mr)return;an.getByteFrequencyData(data);const bars=document.querySelectorAll("#recWave i");bars.forEach((b,i)=>{const v=data[Math.floor(i/bars.length*data.length*.7)]/255;b.style.height=(6+v*34)+"px"});requestAnimationFrame(draw)};draw()}catch(e){}
 if(ui)ui.innerHTML=`<div class="recbar"><span class="recdot"></span><b class="num" id="recTime">${String(Math.floor((cur.maxSecs||15)/60)).padStart(2,"0")}:${String((cur.maxSecs||15)%60).padStart(2,"0")}</b><div class="recwave" id="recWave">${"<i></i>".repeat(28)}</div></div>
 <div class="recbtns"><button class="btn ghost sm recdiscard" onclick="Recorder.discard()">🗑 Discard</button><button class="btn ghost sm" id="recPause" onclick="Recorder.pause()">❚❚ Pause</button><button class="btn sm recsend" onclick="Recorder.send()">➤ Send</button></div>`},
pause(){if(!this.cur)return;const cur=this.cur,b=document.getElementById("recPause");if(cur.paused){cur.paused=false;try{cur.mr?.resume()}catch(e){}cur.t0=Date.now()-cur.secs*1000;if(cur.noRecording)this.startSR(cur);if(b)b.innerHTML="❚❚ Pause"}else{cur.paused=true;try{cur.mr?.pause()}catch(e){}clearTimeout(cur.srRestart);try{cur.sr?.stop()}catch(e){}if(b)b.innerHTML="▶ Resume"}},
stopStream(){if(this.cur){const cur=this.cur;cur.recording=false;cur.stopping=true;clearInterval(cur.timer);clearTimeout(cur.srRestart);try{cur.sr?.stop()}catch(e){}try{cur.stream?.getTracks().forEach(t=>t.stop())}catch(e){}try{cur.ctx?.close()}catch(e){}}},
discard(){const cfg=this.curCfg;try{this.cur?.mr?.stop()}catch(e){}this.stopStream();this.cur=null;const ui=document.getElementById("recUI");if(ui)ui.innerHTML=Recorder.idle(cfg)},
idle(cfg){return `<button class="btn bigmic" aria-label="record" onclick='Recorder.start(${JSON.stringify(cfg).replace(/'/g,"\\'")})'>${icon("mic")}</button><div class="mut small">Click to record voice!</div>`},
async send(){if(!this.cur||(!this.cur.mr&&!this.cur.noRecording)||this.cur.sending&&this.cur.sent)return;const cur=this.cur;cur.sent=true;this.last=cur;attemptsLeft();S.attempts=Math.max(1,(+S.attempts||6)-1);save();document.querySelectorAll(".attemptCount").forEach(e=>e.textContent=String(S.attempts).padStart(2,"0"));const ui=document.getElementById("recUI");
 if(ui)ui.innerHTML=`<div class="processing"><b>Processing</b><div class="mut small">Just a moment! Reviewing your pronunciation for accurate results...</div><div class="mut small" id="procStatus"></div><div class="procbar"><i id="procBarFill"></i></div></div>`;
 document.querySelectorAll(".resultpill").forEach(e=>{e.classList.remove("ok","bad");e.classList.add("checking")});
 clearInterval(cur.timer);
 let blob=null;
 if(cur.mr){const done=new Promise(res=>cur.mr.onstop=res);try{cur.mr.stop()}catch(e){}await done;
  blob=new Blob(cur.chunks,{type:cur.mr.mimeType||"audio/webm"});VoiceStore.put(cur.key,blob);if(this.urls[cur.key])URL.revokeObjectURL(this.urls[cur.key]);this.urls[cur.key]=URL.createObjectURL(blob)}
 let result=null;
 if(blob&&blob.size)try{
  result=await Promise.race([QLab.check(blob,cur),
   new Promise((_,rej)=>setTimeout(()=>rej(new Error("quranlab-timeout")),120000))]);
 }catch(e){cur.asrError=QLab.lastError||String((e&&e.message)||e||"quranlab failed")}
 this.stopStream();
 const ur=S.lang==="ur";const{words,marks,heard}=result||{words:(cur.scanText||cur.target||"").split(/\s+/).filter(Boolean),marks:(cur.scanText||cur.target||"").split(/\s+/).filter(Boolean).map(()=>false),heard:false};
 const sc=words.length?Math.round(marks.filter(Boolean).length/words.length*100):0;
 // Inline processing like reference: screen stays, words/letter scan in place
 const spans=[...document.querySelectorAll(".quran-screen .ayahword,.dua-screen .ayahword")];
 const big=document.querySelector(".qaida-screen .learnbig");
 if(big)big.classList.add("scanning-letter");
 const step=Math.max(60,Math.min(160,1200/Math.max(1,spans.length||1)));
 for(let k=0;k<spans.length;k++){spans[k].classList.add("scan-now");await new Promise(r=>setTimeout(r,step));spans[k].classList.remove("scan-now");spans[k].classList.add(marks[k]?"ok":"bad")}
 await new Promise(r=>setTimeout(r,spans.length?200:500));
 if(big){big.classList.remove("scanning-letter");big.classList.add(sc>=60?"ok":"bad")}
 this.cur=null;
 const ok=sc>=60;document.querySelectorAll(".resultpill").forEach(e=>{e.classList.remove("checking");e.classList.add(ok?"ok":"bad")});
 if(cur.kind==="qaida"){const k=qKey(cur.lid,cur.tab,cur.idx);S.qaidaMid=S.qaidaMid||{};if(ok){if(!S.qaidaDone[k])addPoints(2);S.qaidaDone[k]=1;delete S.qaidaWrong[k];delete S.qaidaMid[k]}else if(sc>0){S.qaidaMid[k]=1;S.qaidaWrong[k]=1}else{S.qaidaWrong[k]=1;delete S.qaidaMid[k]}save()}
 else if(cur.kind==="dua"){S.duaDone=S.duaDone||{};S.duaWrong=S.duaWrong||{};if(ok){if(!S.duaDone[cur.id])addPoints(3);S.duaDone[cur.id]=1;delete S.duaWrong[cur.id]}else{S.duaWrong[cur.id]=1}S.duaLast=[cur.ci,cur.si,cur.pos];save()}
 else{const k=cur.n+":"+cur.a;if(ok){if(!S.quranDone[k])addPoints(5);S.quranDone[k]=1;delete S.quranWrong[k]}else{S.quranWrong[k]=1}save()}
 const next=cur.kind==="qaida"?`closeSheet();Practice.nextQaida(${cur.lid},${cur.idx},'${cur.tab||"lesson"}')`:cur.kind==="dua"?`closeSheet();Practice.nextDua(${cur.ci},${cur.si},${cur.pos})`:`closeSheet();go('learn','quranAyah',[${cur.n},${Math.min(SURAHS[cur.n-1][3],cur.a+1)}])`;
 const good=marks.filter(Boolean).length;
 const speaker=cur.kind==="qaida"?`playClip('${cur.clip||""}','${(cur.scanText||cur.label||cur.target||"").replace(/\\/g,"\\\\").replace(/'/g,"\\'")}')`:cur.kind==="dua"?`playDua(${cur.id})`:`Player.play(${cur.n},${cur.a})`;
 const tlog=QLab.timing.totalMs?`<div class="mut small" dir="ltr">voice-check: Quran Lab · total ${QLab.timing.totalMs}ms · automatic tajweed feedback can be wrong, not a ruling</div>`:"";
 const bar=`<div class="scorebar ${ok?"":"low"}" dir="ltr"><div class="scorefill"><i style="width:${sc}%"></i></div><span class="num" style="left:clamp(26px,${sc}%,calc(100% - 26px))">${sc}%</span></div>`;
 if(ok){
 document.getElementById("sheet").innerHTML=`<div class="sheetbg" onclick="if(event.target===this){closeSheet();render()}"><div class="sheet resultSheet successSheet">${this.scanWords(words,marks,"done"+(cur.kind==="qaida"?" single":""))}${bar}
 <h2>${cur.kind==="quran"&&sc>=100?"Perfect Recitation!":"Good Job!"}</h2><p class="mut">${cur.kind==="quran"&&sc>=100?"مَا شَاءَ ٱللَّٰهُ · Each word is recited beautifully.":"You're mastering this quickly!"}</p>
 <div class="resultbtns"><button class="btn ghost" onclick="Recorder.myVoice('${cur.key}')">🔊 My voice</button><button class="btn" onclick="${next}">Continue</button></div>
 ${tlog}<div id="myVoiceBar" class="myvoicebar"></div></div></div>`;
 }else{
 document.getElementById("sheet").innerHTML=`<div class="sheetbg" onclick="if(event.target===this){closeSheet();render()}"><div class="sheet resultSheet failSheet"><div class="failtop"><button class="skipbtn" onclick="${next}">Skip</button></div>${this.scanWords(words,marks,"done"+(cur.kind==="qaida"?" single":""))}<button class="failspeaker" aria-label="listen correct" onclick="${speaker}">${icon("speaker")}</button>${bar}
 <h2>Keep Trying!</h2><p class="mut">${!heard?"Not there yet — voice not recognised. Listen and repeat.":"Not there yet — "+good+"/"+words.length+" correct. Listen to the red "+(cur.kind==="qaida"?"letter":"words")+" and repeat."}</p>
 <div class="resultbtns"><button class="btn ghost" onclick="Recorder.myVoice('${cur.key}')">🔊 My voice</button><button class="btn" onclick="closeSheet();render()">Try Again</button></div>
 <button class="forcetrue" onclick="Recorder.forceTrue()">Mark it as Forcefully True</button>
 ${cur.asrError?`<div class="mut small" dir="ltr" style="word-break:break-word">voice-check: ${esc(String(cur.asrError).slice(0,180))}</div>`:""}${tlog}
 <div id="myVoiceBar" class="myvoicebar"></div></div></div>`;
 }
 document.querySelectorAll(".resultSheet .scanword").forEach(el=>el.classList.add(el.dataset.ok==="1"?"ok":"bad"));
 if(ui)ui.innerHTML=Recorder.idle(this.curCfg)},
forceTrue(){const cur=this.last;if(!cur)return;if(cur.kind==="qaida"){const k=qKey(cur.lid,cur.tab,cur.idx);S.qaidaForce=S.qaidaForce||{};if(!S.qaidaDone[k])addPoints(2);S.qaidaDone[k]=1;S.qaidaForce[k]=1;delete S.qaidaWrong[k];save();closeSheet();Practice.nextQaida(cur.lid,cur.idx,cur.tab)}else if(cur.kind==="dua"){S.duaDone=S.duaDone||{};S.duaWrong=S.duaWrong||{};if(!S.duaDone[cur.id])addPoints(3);S.duaDone[cur.id]=1;delete S.duaWrong[cur.id];save();closeSheet();Practice.nextDua(cur.ci,cur.si,cur.pos)}else{const k=cur.n+":"+cur.a;if(!S.quranDone[k])addPoints(5);S.quranDone[k]=1;delete S.quranWrong[k];save();closeSheet();go('learn','quranAyah',[cur.n,Math.min(SURAHS[cur.n-1][3],cur.a+1)])}}
};


function duaAllIds(){const s=new Set();DUA_CATS.forEach(c=>c[3].forEach(sb=>sb[2].forEach(id=>s.add(id))));return[...s]}
function duaDoneN(){return duaAllIds().filter(id=>(S.duaDone||{})[id]).length}
function duaPct(){const ids=duaAllIds();return ids.length?Math.round(duaDoneN()/ids.length*100):0}
function duaLoc(id){for(let ci=0;ci<DUA_CATS.length;ci++)for(let si=0;si<DUA_CATS[ci][3].length;si++){const pos=DUA_CATS[ci][3][si][2].indexOf(id);if(pos>=0)return[ci,si,pos]}return[0,0,0]}
function duaCatIds(ci){const s=new Set();DUA_CATS[ci][3].forEach(sb=>sb[2].forEach(id=>s.add(id)));return[...s]}

const Practice={
duaHome(){const ur=S.lang==="ur",done=duaDoneN(),wrong=Object.keys(S.duaWrong||{}).length,tot=duaAllIds().length;
 const card=(c,ci)=>{const ids=duaCatIds(ci),d=ids.filter(id=>(S.duaDone||{})[id]).length,pc=ids.length?Math.round(d/ids.length*100):0;
  return `<div class="qcard" onclick="go('learn','duaCat',${ci})" role="button"><div class="qcard-top"><span class="duacatimg"><img src="assets/art/${c[2]}.webp" alt="" loading="lazy" decoding="async" onerror="this.src='assets/art/card-duas.webp'"></span><div class="grow"><h3>${ur?c[1]:c[0]}</h3><p><span class="num" dir="ltr">${ids.length}</span> ${ur?"دعائیں":"Duas"} · <span class="num" dir="ltr">${d}</span> ${ur?"سیکھی":"learned"}</p></div><span class="qnum" style="--pc:${pc}"><b class="num">${String(ci+1).padStart(2,"0")}</b></span></div><div class="qcard-bot">${pc?`<div class="qprog"><span>${ur?"پیش رفت":"Progress"}</span><div class="bar"><i style="width:${pc}%"></i></div><b class="num">${pc}%</b></div>`:`<span class="qstart">${ur?"شروع":"Start"}</span>`}</div></div>`};
 const last=S.duaLast?DUA_CATS[S.duaLast[0]]:null,lsb=last?last[3][S.duaLast[1]]:null;
 return `<main class="qhome" dir="ltr"><div class="qhead"><button class="backbtn" onclick="go('learn')" aria-label="back">${icon("back")}</button><h2 class="grow">${ur?"دعائیں سیکھیں":"Learn Duas"}</h2><span class="qstar">★</span></div>
 <div class="qoverall"><b>◎ ${ur?"مجموعی پیش رفت":"Overall Progress"}</b><span class="num">${duaPct()}%</span><div class="bar"><i style="width:${duaPct()}%"></i></div></div>
 <div class="qstats"><div class="qstat"><span>${ur?"سیکھی دعائیں":"Learned Duas"}</span><b class="num">${done}<small>/${tot}</small></b></div><div class="qstat"><span>${ur?"غلطیاں":"Mistakes"}</span><div class="row"><b class="num">${wrong||"--"}</b><button class="qfix" ${wrong?"":"disabled"} onclick="Practice.fixDua()">${ur?"ابھی ٹھیک کریں":"Fix Now"}</button></div></div></div>
 ${lsb?`<p class="qsec">${ur?"وہیں سے شروع کریں":"Resume Learning"}</p><div class="qresume" onclick="go('learn','duaPractice',[${S.duaLast[0]},${S.duaLast[1]},${S.duaLast[2]}])" role="button"><div class="row"><b class="grow">${ur?lsb[1]:lsb[0]}</b><span>›</span></div><div class="qprog"><span>${ur?"پیش رفت":"Progress"}</span><div class="bar"><i style="width:${duaPct()}%"></i></div><b class="num">${duaPct()}%</b></div></div>`:""}
 ${DUA_CATS.map(card).join("")}</main>`},
fixDua(){const id=Object.keys(S.duaWrong||{})[0];if(id==null)return;go("learn","duaPractice",duaLoc(+id))},
duaCat(ci){const ur=S.lang==="ur",c=DUA_CATS[ci];if(!c)return this.duaHome();
 const row=(sb,si)=>{const ids=[...new Set(sb[2])],d=ids.filter(id=>(S.duaDone||{})[id]).length,pc=ids.length?Math.round(d/ids.length*100):0;
  return `<div class="qcard" onclick="go('learn','duaList',[${ci},${si}])" role="button"><div class="qcard-top"><span class="qnum" style="--pc:${pc}"><b class="num" dir="ltr">${si+1}</b></span><div class="grow"><h3>${ur?sb[1]:sb[0]}</h3><p><span class="num" dir="ltr">${sb[2].length}</span> ${ur?"دعائیں":"Duas"}</p></div></div><div class="qcard-bot">${pc?`<div class="qprog"><span>${ur?"پیش رفت":"Progress"}</span><div class="bar"><i style="width:${pc}%"></i></div><b class="num">${pc}%</b></div>`:`<span class="qstart">${ur?"شروع":"Start"}</span>`}</div></div>`};
 return `<main class="qhome" dir="ltr"><div class="qhead"><button class="backbtn" onclick="go('learn','duaLearn')" aria-label="back">${icon("back")}</button><h2 class="grow">${ur?c[1]:c[0]}</h2></div>${c[3].map(row).join("")}</main>`},
duaList(arg){const[ci,si]=arg,ur=S.lang==="ur",c=DUA_CATS[ci],sb=c&&c[3][si];if(!sb)return this.duaHome();
 const row=(id,pos)=>{const d=DUA_DATA[id],done=(S.duaDone||{})[id],bad=(S.duaWrong||{})[id];
  return `<div class="qcard" onclick="go('learn','duaPractice',[${ci},${si},${pos}])" role="button"><div class="qcard-top"><span class="qnum" style="--pc:${done?100:0}"><b class="num" dir="ltr">${pos+1}</b></span><div class="grow"><h3 dir="rtl" style="text-align:start">${esc((d?d[0]:"").split(/\s+/).slice(0,5).join(" "))}…</h3><p>${done?(ur?"سیکھ لی ✓":"Learned ✓"):bad?(ur?"دوبارہ کوشش کریں":"Try again"):(ur?"مشق کریں":"Practice")}${d&&d[3]>1?` · <span class="num" dir="ltr">×${d[3]}</span>`:""}</p></div>${done?'<span class="greendot"></span>':""}</div></div>`};
 return `<main class="qhome" dir="ltr"><div class="qhead"><button class="backbtn" onclick="go('learn','duaCat',${ci})" aria-label="back">${icon("back")}</button><h2 class="grow">${ur?sb[1]:sb[0]}</h2></div>${sb[2].map(row).join("")}</main>`},
duaPractice(arg){const[ci,si,pos]=arg,ur=S.lang==="ur",c=DUA_CATS[ci],sb=c&&c[3][si],id=sb&&sb[2][pos],d=id!=null&&DUA_DATA[id];
 if(!d)return this.duaHome();
 S.duaLast=[ci,si,pos];save();QLab.preload();
 const dl=Views.duaLang(),mean=dl==="en"?d[1]:d[2],fs=(+S.duaFont||100)/100;
 const words=d[0].split(/\s+/).filter(Boolean).map(w=>`<span class="ayahword">${esc(w)}</span>`).join(" ");
 const done=(S.duaDone||{})[id],bad=(S.duaWrong||{})[id],fav=(S.duaFavs||[]).includes(id);
 return `<main class="immersive learn-screen dua-screen quran-big" dir="ltr"><div class="learnhead"><button class="backbtn" onclick="go('learn','duaList',[${ci},${si}])" aria-label="back">${icon("back")}</button><div class="grow"><h2>${ur?sb[1]:sb[0]}</h2><div class="learnprogress"><i style="width:${((pos+1)/sb[2].length)*100}%"></i></div></div>${attemptPill()}<button class="infobtn" aria-label="settings" onclick="Views.duaSettings()">⚙</button></div>
 <div class="card learncard ayahlearn" id="duaBox"><div class="row"><span class="duaref" dir="rtl">${esc(d[4])}</span><span class="grow"></span>${d[3]>1?`<span class="pill num" dir="ltr">×${d[3]}</span>`:""}</div>
 <div class="quran dua-ar" dir="rtl" style="font-size:${(1.55*fs).toFixed(2)}rem">${words}</div>
 ${mean?`<p class="ayah-trans" dir="${dl==="en"?"ltr":"rtl"}"${dl==="en"?' style="text-align:left"':""}>${esc(mean)}</p>`:""}
 <div class="ayah-bottom"><button class="myvoicepill" onclick="Recorder.myVoice('dua:${id}')">🔊 My voice</button><span class="resultpill ${done?"ok":bad?"bad":"ok"}"><i></i>Result</span><button class="speakerbtn duaaudio" data-dua-audio="${id}" aria-pressed="false" aria-label="${ur?"دعا سنیں":"Listen to dua"}" onclick="playDua(${id})">${icon("speaker")}</button><button class="speakerbtn duafav ${fav?"on":""}" aria-label="${ur?"پسندیدہ":"Favorite"}" onclick="Views.duaFav(${id})">${icon("heart")}</button></div><div id="myVoiceBar" class="myvoicebar"></div></div>
 <div class="ayatnav"><button onclick="Practice.nextDua(${ci},${si},${pos})" aria-label="next">«</button><span>${ur?"دعا":"Dua"} <b class="num">${pos+1}/${sb[2].length}</b></span><button onclick="go('learn','duaPractice',[${ci},${si},${Math.max(0,pos-1)}])" aria-label="previous">»</button></div>
 <div class="mut small" id="qlStatus" style="text-align:center"></div><div class="procbar"><i id="qlBarFill"></i></div>
 <div id="recUI" class="recUI">${Recorder.idle({kind:"dua",ci,si,pos,id,key:"dua:"+id,target:d[0],scanText:d[0],label:d[0],maxSecs:60})}</div></main>`},
nextDua(ci,si,pos){const sb=DUA_CATS[ci][3][si];
 if(pos+1<sb[2].length)go("learn","duaPractice",[ci,si,pos+1]);
 else if(si+1<DUA_CATS[ci][3].length)go("learn","duaList",[ci,si+1]);
 else go("learn","duaLearn")},

langSheet(){const lg=tipLang();document.getElementById("sheet").innerHTML=`<div class="sheetbg langbg" onclick="if(event.target===this)closeSheet()"><div class="sheet langSheet" dir="ltr"><div class="row"><h3 class="grow">Select Language</h3><button class="mvclose" onclick="closeSheet()" aria-label="close">×</button></div>${TIP_LANGS.map(([code,label])=>`<button class="langrow ${code===lg?"sel":""}" onclick="Practice.setTipLang('${code}')"><span>${label}</span><span class="langcheck">${code===lg?"✓":"○"}</span></button>`).join("")}</div></div>`},
setTipLang(code){S.tipLang=code;save();closeSheet();render()},
attemptInfo(){toast("Attempts decrease on every Send and refill daily. Learning stays free.")},
qaidaHome(){const ur=S.lang==="ur",wrong=Object.keys(S.qaidaWrong).length,done=Object.keys(S.qaidaDone).length;
 const card=l=>{const tot=l.items.length+(l.ex?l.ex.length:0);let d=0;l.items.forEach((_,i)=>{if(S.qaidaDone[qKey(l.id,"lesson",i)])d++});(l.ex||[]).forEach((_,i)=>{if(S.qaidaDone[qKey(l.id,"ex",i)])d++});const pc=tot?Math.round(d/tot*100):0;
 return `<div class="qcard" onclick="go('learn','qaidaGrid',[${l.id},'lesson','all'])" role="button"><div class="qcard-top"><span class="qnum" style="--pc:${pc}"><b class="num">${String(l.id).padStart(2,"0")}</b><small>LESSON</small></span><div class="grow"><h3>${ur?l.ur:l.en}</h3><p>${l.multi?(ur?"کئی اسباق":"Multiple Lessons"):(ur?"ایک سبق":"Single Lesson")}</p></div></div><div class="qcard-bot">${pc?`<div class="qprog"><span>${ur?"پیش رفت":"Progress"}</span><div class="bar"><i style="width:${pc}%"></i></div><b class="num">${pc}%</b></div>`:`<span class="qstart">${ur?"شروع":"Start"}</span>`}<span class="qmed">${l.med}</span></div></div>`};
 const last=S.qaidaLast?QAIDA[S.qaidaLast[0]-1]:null;const lp=last?Math.round(qItems(last,S.qaidaLast[2]).filter((_,i)=>S.qaidaDone[qKey(last.id,S.qaidaLast[2]||"lesson",i)]).length/Math.max(1,qItems(last,S.qaidaLast[2]).length)*100):0;
 return `<main class="qhome" dir="ltr"><div class="qhead"><button class="backbtn" onclick="go('learn')" aria-label="back">${icon("back")}</button><h2 class="grow">${ur?"قاعدہ سیکھیں":"Learn Qaida"}</h2><span class="qstar">★</span></div>
 <div class="qoverall"><b>◎ ${ur?"مجموعی پیش رفت":"Overall Progress"}</b><span class="num">${qaidaPct()}%</span><div class="bar"><i style="width:${qaidaPct()}%"></i></div></div>
 <div class="qstats"><div class="qstat"><span>${ur?"سیکھے الفاظ":"Learned Words"}</span><b class="num">${done}</b></div><div class="qstat"><span>${ur?"غلطیاں":"Mistakes"}</span><div class="row"><b class="num">${wrong||"--"}</b><button class="qfix" ${wrong?"":"disabled"} onclick="Practice.fixNow()">${ur?"ابھی ٹھیک کریں":"Fix Now"}</button></div></div></div>
 ${last?`<p class="qsec">${ur?"وہیں سے شروع کریں":"Resume Learning"}</p><div class="qresume" onclick="go('learn','qaidaLesson',[${S.qaidaLast[0]},${S.qaidaLast[1]},'${S.qaidaLast[2]||"lesson"}'])" role="button"><div class="row"><b class="grow">${ur?last.ur:last.en}</b><span>›</span></div><div class="qprog"><span>${ur?"پیش رفت":"Progress"}</span><div class="bar"><i style="width:${lp}%"></i></div><b class="num">${lp}%</b></div></div>`:""}
 ${QSECS.map((sec,si)=>`<p class="qsec">${ur?sec[1]:sec[0]}</p>`+QAIDA.filter(l=>l.sec===si).map(card).join("")).join("")}
 <div class="qcert"><b>${ur?"قاعدہ مکمل کرنے کا سرٹیفکیٹ":"Qaida Completion Certificate"}</b><p>${ur?"سرٹیفکیٹ کے لیے 80 فیصد مکمل کریں":"Score 80% to unlock this certificate"}</p><button class="qstart" ${qaidaPct()>=80?"":"disabled"} onclick="toast('${ur?"ماشاء اللہ! قاعدہ مکمل":"MashaAllah! Qaida complete"}')">${ur?"حاصل کریں":"Claim"}</button><span class="qmed">🏅</span></div></main>`},
fixNow(){const k=Object.keys(S.qaidaWrong)[0];if(!k)return;const m=k.match(/^(\d+):(e)?(\d+)$/);if(m)go("learn","qaidaLesson",[+m[1],+m[3],m[2]?"ex":"lesson"])},
qaidaIntro(id){return this.qaidaGrid([id,"lesson","all"])},
qaidaGrid(arg){const[lid,tab,filter]=arg,l=QAIDA[lid-1],ur=S.lang==="ur",items=qItems(l,tab);
 const counts={all:items.length,correct:0,mid:0,wrong:0,force:0};items.forEach((_,i)=>{const st=qStatus(lid,tab,i);if(st)counts[st]++});
 const chips=[["all","All","●"],["correct","Correct","●"],["mid","Intermediate","●"],["wrong","Incorrect","●"],["force","Force Correct","○"]];
 const shown=items.map((it,i)=>[it,i]).filter(([it,i])=>filter==="all"||qStatus(lid,tab,i)===filter);
 const prev=l.id>1?QAIDA[l.id-2]:null,next=l.id<24?QAIDA[l.id]:null;
 const botPrev=tab==="ex"?`<button class="qnav prev" onclick="go('learn','qaidaGrid',[${lid},'lesson','all'])"><span>←</span><small>${ur?"سبق پر واپس":"Back to Lesson"}</small></button>`:prev?`<button class="qnav prev" onclick="go('learn','qaidaGrid',[${prev.id},'lesson','all'])"><span>← <b>${prev.med}</b></span><small>${ur?"پچھلا سبق":"Previous lesson"}</small></button>`:`<span class="qnav empty"></span>`;
 const botNext=l.multi&&l.ex&&l.ex.length&&tab==="lesson"?`<button class="qnav next" onclick="go('learn','qaidaGrid',[${lid},'ex','all'])"><span><b>${l.ex[0].g}</b> →</span><small>${ur?"مشق شروع کریں":"Start Exercise"}</small></button>`:next?`<button class="qnav next" onclick="go('learn','qaidaGrid',[${next.id},'lesson','all'])"><span><b>${next.med}</b> →</span><small>${ur?"اگلا سبق":"Next lesson"}</small></button>`:`<span class="qnav empty"></span>`;
 return `<main class="qgridpage" dir="ltr"><div class="qhead"><button class="backbtn" onclick="go('learn','qaida')" aria-label="back">${icon("back")}</button><div class="grow"><h2>${ur?l.ur:l.en}</h2><div class="learnprogress"><i style="width:${items.length?counts.correct/items.length*100:0}%"></i></div></div><button class="infobtn" onclick="toast('${ur?"خانہ دبائیں، سنیں، بولیں اور نتیجہ دیکھیں":"Tap a tile, listen, recite and see your result"}')">?</button></div>
 ${l.multi&&l.ex&&l.ex.length?`<div class="qtabs"><button class="${tab==="lesson"?"sel":""}" onclick="go('learn','qaidaGrid',[${lid},'lesson','all'])">📖 ${ur?"سبق":"Lesson"}</button><button class="${tab==="ex"?"sel":""}" onclick="go('learn','qaidaGrid',[${lid},'ex','all'])">✎ ${ur?"مشق":"Exercise"}</button></div>`:""}
 <div class="qchips">${chips.map(([k,label,dot])=>`<button class="qchip ${k} ${filter===k?"sel":""}" onclick="go('learn','qaidaGrid',[${lid},'${tab}','${k}'])">${dot} ${label} (<span class="num">${counts[k]}</span>)</button>`).join("")}</div>
 <div class="qgrid" dir="rtl">${shown.map(([it,i])=>{const st=qStatus(lid,tab,i);return `<button class="qtile ${st}${lid===7?" qsigntile":""}" onclick="go('learn','qaidaLesson',[${lid},${i},'${tab}'])">${st==="correct"||st==="force"?'<span class="greendot"></span>':""}${it.g}</button>`}).join("")||`<p class="mut">${ur?"ابھی کوئی خانہ نہیں":"No items yet"}</p>`}</div>
 <div class="qbotnav">${botNext}${botPrev}</div></main>`},
qaidaLesson(arg){const[lid,idx,tab0]=arg,tab=tab0||"lesson",l=QAIDA[lid-1],items=qItems(l,tab),it=items[idx];S.qaidaLast=[lid,idx,tab];save();QLab.preload();
 const info=letterInfo(it),ur=S.lang==="ur",st=qStatus(lid,tab,idx),done=st==="correct"||st==="force";
 let choiceIdx=[idx-1,idx,idx+1];if(idx===0)choiceIdx=[0,1,2];if(idx===items.length-1)choiceIdx=[idx-2,idx-1,idx];
 choiceIdx=choiceIdx.filter(i=>i>=0&&i<items.length);
 return `<main class="immersive learn-screen qaida-screen" dir="ltr"><div class="learnhead"><button class="backbtn" onclick="go('learn','qaidaGrid',[${lid},'${tab}','all'])" aria-label="back">${icon("back")}</button><div class="grow"><h2>${ur?l.ur:l.en}</h2><div class="learnprogress"><i style="width:${(idx+1)/items.length*100}%"></i></div></div>${attemptPill()}</div>
 <div class="learncard qaida-card"><span class="resultpill ${done?"ok":st?"bad":"ok"}"><i></i>Result</span>
 <div class="qaida-main"><div class="learnbig ${done?"ok":""}${lid===7?" qsignbig":""}">${it.g}</div><div class="makhraj">${makhrajImg(it)}</div></div>
 <div class="learnfoot"><span class="num">${idx+1}/${items.length}</span><b>${lid===1?info[0].toLowerCase():(ur?it.name:it.g)}</b><button class="speakerbtn" aria-label="listen" onclick="playClip('${it.clip||""}','${it.g.replace(/\\/g,"\\\\").replace(/'/g,"\\'")}')">${icon("speaker")}</button></div></div>
 ${tipCard(tipText(it))}
 <div class="choiceRow" dir="rtl">${choiceIdx.map(i=>`<button class="choice ${i===idx?"sel":""} ${qStatus(lid,tab,i)==="correct"?"done":""}" onclick="Practice.tapQaida(${lid},${i},'${tab}')">${items[i].g}${(i===idx||qStatus(lid,tab,i)==="correct")?'<span class="greendot"></span>':""}</button>`).join("")}</div>
 <div class="mut small" id="qlStatus" style="text-align:center"></div><div class="procbar"><i id="qlBarFill"></i></div><div id="recUI" class="recUI">${Recorder.idle({kind:"qaida",lid,idx,tab,key:"qaida:"+qKey(lid,tab,idx),target:it.name,scanText:it.g,clip:it.clip||"",alts:[it.g,it.name,info[0],it.ex,(it.g||"").replace(/[ً-ٰٟـ]/g,"")[0]],label:it.g})}</div></main>`},
tapQaida(lid,i,tab){const it=qItems(QAIDA[lid-1],tab)[i];playClip(it.clip,it.g);go("learn","qaidaLesson",[lid,i,tab])},
nextQaida(lid,idx,tab){tab=tab||"lesson";const l=QAIDA[lid-1],items=qItems(l,tab);if(idx+1<items.length)go("learn","qaidaLesson",[lid,idx+1,tab]);else if(l.multi&&l.ex&&l.ex.length&&tab==="lesson")go("learn","qaidaGrid",[lid,"ex","all"]);else if(lid<QAIDA.length)go("learn","qaidaGrid",[lid+1,"lesson","all"]);else go("learn","qaida")},
quranHome(){const ur=S.lang==="ur",done=Object.keys(S.quranDone).length,wrong=Object.keys(S.quranWrong).length,tot=SURAHS.reduce((a,x)=>a+x[3],0),pct=tot?Math.round(done/tot*100):0;
 const surahDone=n=>Object.keys(S.quranDone).filter(k=>k.startsWith(n+":")).length;
 const cols=["#0e7c86","#b98a2e","#159947","#c0392b","#12836f"];
 const card=su=>{const d=surahDone(su[0]),pc=Math.round(d/su[3]*100);return `<div class="qcard" onclick="go('learn','quranAyah',[${su[0]},${S.quranLast&&S.quranLast[0]===su[0]?S.quranLast[1]:1}])" role="button"><div class="qcard-top"><span class="qnum" style="--pc:${pc}"><b class="num">${String(su[0]).padStart(2,"0")}</b></span><div class="grow"><h3>${su[1]}</h3><p><span class="num">${su[3]}</span> ${ur?"آیات":"Ayat"}</p></div><span class="qmed" style="color:${cols[su[0]%cols.length]}">${su[2]}</span></div><div class="qcard-bot">${pc?`<div class="qprog"><span>${ur?"پیش رفت":"Progress"}</span><div class="bar"><i style="width:${pc}%"></i></div><b class="num">${pc}%</b></div>`:`<span class="qstart">${ur?"شروع":"Start"}</span>`}</div></div>`};
 const last=S.quranLast?SURAHS[S.quranLast[0]-1]:null,lp=last?Math.round(surahDone(last[0])/last[3]*100):0;
 return `<main class="qhome" dir="ltr"><div class="qhead"><button class="backbtn" onclick="go('learn')" aria-label="back">${icon("back")}</button><h2 class="grow">${ur?"قرآن سیکھیں":"Learn Quran"}</h2><span class="qstar">★</span></div>
 <div class="qoverall"><b>◎ ${ur?"مجموعی پیش رفت":"Overall Progress"}</b><span class="num">${pct}%</span><div class="bar"><i style="width:${pct}%"></i></div></div>
 <div class="qstats"><div class="qstat"><span>${ur?"سیکھی آیات":"Learned Ayat"}</span><b class="num">${String(done).padStart(2,"0")}</b></div><div class="qstat"><span>${ur?"غلطیاں":"Mistakes"}</span><div class="row"><b class="num">${wrong||"--"}</b><button class="qfix" ${wrong?"":"disabled"} onclick="Practice.fixQuran()">${ur?"ابھی ٹھیک کریں":"Fix Now"}</button></div></div></div>
 ${last?`<p class="qsec">${ur?"وہیں سے شروع کریں":"Resume Learning"}</p><div class="qresume" onclick="go('learn','quranAyah',[${S.quranLast[0]},${S.quranLast[1]}])" role="button"><div class="row"><b class="grow">${last[1]}</b><span>›</span></div><div class="qprog"><span>${ur?"پیش رفت":"Progress"}</span><div class="bar"><i style="width:${lp}%"></i></div><b class="num">${lp}%</b></div></div>`:""}
 ${SURAHS.map(card).join("")}</main>`},
fixQuran(){const k=Object.keys(S.quranWrong)[0];if(!k)return;const[n,a]=k.split(":").map(Number);go("learn","quranAyah",[n,a])},
quranSettings(n,a){const ur=S.lang==="ur",q=QARIS[S.qari]||QARIS[0];document.getElementById("sheet").innerHTML=`<div class="sheetbg" onclick="if(event.target===this)closeSheet()"><div class="sheet" dir="ltr"><div class="row"><h3 class="grow">${ur?"ترتیبات":"Settings"}</h3><button class="mvclose" onclick="closeSheet()" aria-label="close">×</button></div>
 <p class="mut">Arabic Font</p>${scriptSheetHTML("S.script='KEY';save();closeSheet();render()")}
 <p class="mut">${ur?"قرآن کا ترجمہ":"Quran Translation"}</p>
 <div class="row setrow"><span class="grow"><b>${ur?"ترجمہ":"Translations"}</b></span><button class="switch ${S.practiceTrans!==false?"on":""}" aria-label="translations" onclick="S.practiceTrans=S.practiceTrans===false;save();Practice.quranSettings(${n},${a});render()"><i></i></button></div>
 <div class="row" style="gap:8px;justify-content:center;margin:8px 0">${[["ur","اردو"],["en","English"]].map(([k,l])=>`<button class="chip ${S.transLang===k?"on":""}" onclick="S.transLang='${k}';S.practiceTrans=true;save();Practice.quranSettings(${n},${a});render()">${l}</button>`).join("")}</div>
 <div class="row setrow"><span class="grow"><b>${ur?"آواز خود چلے":"Audio auto play"}</b><br><small class="mut">${ur?"اگلی آیت کی آواز خود چل جائے":"Play audio of next ayat automatically"}</small></span><button class="switch ${S.autoPlay?"on":""}" aria-label="auto play" onclick="S.autoPlay=!S.autoPlay;save();Practice.quranSettings(${n},${a})"><i></i></button></div>
 <p class="mut">${ur?"قاری منتخب کریں":"Select Reciter"}</p>
 <button class="card row" style="width:100%;text-align:start" onclick="Views.qariSheet()"><span class="avatar" style="overflow:hidden;padding:0"><img src="assets/art/qari-${q[4]}.webp" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></span><span class="grow"><b>${ur?q[1]:q[2]}</b></span><span>⌄</span></button>
 <button class="card row" style="width:100%;text-align:start" onclick="toast('${ur?"مائک دبائیں، آیت پڑھیں، بھیجیں، نتیجہ اور میری آواز آئے گی":"Tap mic, recite, send, get result and My voice"}')"><span class="grow"><b>${ur?"مائک کیسے کام کرتا ہے؟":"How mic works?"}</b><br><small class="mut">${ur?"ریکارڈنگ کا طریقہ جانیں":"Learn how mic recording works"}</small></span><span>›</span></button>
 <p class="mut">${ur?"حرف کا سائز":"Font size"} <b class="num">${S.font}%</b></p><input type="range" min="80" max="140" step="10" value="${S.font}" style="width:100%" onchange="S.font=+this.value;save();closeSheet();render()">
 <button class="btn ghost" onclick="closeSheet()">${ur?"بند کریں":"Close"}</button></div></div>`},
quranAyah(arg){const[n,a]=arg,s=SURAHS[n-1];S.quranLast=[n,a];save();QLab.preload();
 const prevS=n>1?`<button class="surahnav" onclick="go('learn','quranAyah',[${n-1},1])">${S.lang==="ur"?"پچھلی سورت":"PREV SURAH"} »</button>`:`<span class="surahnav empty"></span>`;
 const nextS=n<114?`<button class="surahnav" onclick="go('learn','quranAyah',[${n+1},1])">« ${S.lang==="ur"?"اگلی سورت":"NEXT SURAH"}</button>`:`<span class="surahnav empty"></span>`;
 return `<main class="immersive learn-screen quran-screen quran-big" dir="ltr"><div class="learnhead"><button class="backbtn" onclick="go('learn','quran')" aria-label="back">${icon("back")}</button><button class="surahname" onclick="Practice.rukuList(${n})">${S.lang==="ur"?"سورۃ "+s[2]:s[1]} <span>⌄</span></button>${attemptPill()}<button class="infobtn" aria-label="settings" onclick="Practice.quranSettings(${n},${a})">⚙</button></div>
 <div class="learnprogress"><i style="width:${a/s[3]*100}%"></i></div>
 <div class="card" id="ayahBox"><p class="mut">${t("loading")}</p></div>
 <div class="ayatnav"><button onclick="go('learn','quranAyah',[${n},${Math.min(s[3],a+1)}])" aria-label="next">«</button><span>${S.lang==="ur"?"آیت":"Ayat"} <b class="num">${a}/${s[3]}</b></span><button onclick="go('learn','quranAyah',[${n},${Math.max(1,a-1)}])" aria-label="previous">»</button></div>
 <div class="surahnavrow">${nextS}${prevS}</div>
 <div class="mut small" id="qlStatus" style="text-align:center"></div><div class="procbar"><i id="qlBarFill"></i></div><div id="recUI" class="recUI"></div></main>`},
async loadAyah(n,a){const box=document.getElementById("ayahBox");if(!box)return;try{const[v,tr]=await Promise.all([surahText(n),translationFor(n,S.transLang)]);const ay=v[a-1];const txt=qText(ay);box.classList.add("learncard","ayahlearn");
 const clean=String(txt).replace(/[\uE000-\uF8FF\u200E\u200F\u061C]/g,"").replace(/\u00a0/g," ");
 const wl=[];for(const tok of clean.split(/\s+/).filter(Boolean)){if(/^[\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]+$/.test(tok)&&wl.length)wl[wl.length-1]+=tok;else wl.push(tok)}
 const endMark=splitWaqfEnd(txt).mark;const disp=wl.map((w,i)=>i===wl.length-1&&endMark?w.slice(0,w.length-endMark.length):w);const words=disp.map(w=>`<span class="ayahword">${waqf(esc(w))}</span>`).join(" ");
 box.innerHTML=`<div class="quran" dir="rtl">${words} ${ayahEnd(a,endMark)}</div>${S.practiceTrans===false?"":`<p class="ayah-trans" dir="${S.transLang==="en"?"ltr":"rtl"}"${S.transLang==="en"?" style=\"text-align:left\"":""}>${esc(tr[a-1]?.text||"")}</p>`}<div class="ayah-bottom"><button class="myvoicepill" onclick="Recorder.myVoice('quran:${n}:${a}')">🔊 My voice</button><span class="resultpill ${S.quranDone[n+":"+a]?"ok":S.quranWrong[n+":"+a]?"bad":"ok"}"><i></i>Result</span><button class="speakerbtn" aria-label="qari" onclick="Player.play(${n},${a})">${icon("speaker")}</button></div><div id="myVoiceBar" class="myvoicebar"></div>`;
 box.dataset.txt=wl.join(" ");if(S.autoPlay)Player.play(n,a);const ru=document.getElementById("recUI");if(ru)ru.innerHTML=Recorder.idle({kind:"quran",n,a,key:"quran:"+n+":"+a,target:wl.join(" "),scanText:wl.join(" "),label:wl.join(" ")})}catch(e){box.innerHTML=`<p>${t("offline")}</p><button class="btn sm" onclick="Practice.loadAyah(${n},${a})">${S.lang==="ur"?"دوبارہ":"Retry"}</button>`}},
markAyah(n,a,ok){const k=n+":"+a;if(ok){S.quranDone[k]=1;delete S.quranWrong[k];addPoints(5);save();const s=SURAHS[n-1];celebrate(`()=>go('learn','quranAyah',[${n},${Math.min(s[3],a+1)}])`,S.lang==="ur"?"آیت "+a:"Ayah "+a)}else{S.quranWrong[k]=1;save();Player.play(n,a);toast(S.lang==="ur"?"غلط نشان لگ گیا، قاری سنیں":"Marked wrong, listen to qari")}},
micAyah(n,a){const box=document.getElementById("ayahBox");const txt=box?.dataset.txt||"";micCheck(txt.split(" ").slice(0,4).join(" "),()=>this.markAyah(n,a,true),()=>this.markAyah(n,a,false))},
async rukuList(n){document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet"><h3>${S.lang==="ur"?"رکوع":"Ruku"}</h3><p>${t("loading")}</p></div></div>`;try{const v=await surahText(n);const rukus={};v.forEach(x=>{(rukus[x.ruku_number]=rukus[x.ruku_number]||[]).push(x.verse_number)});document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet"><h3>${S.lang==="ur"?"رکوع کی فہرست":"Ruku list"}</h3>${Object.entries(rukus).map(([r,ays])=>`<div class="card" style="text-align:start"><b>${S.lang==="ur"?"رکوع":"Ruku"} <span class="num">${r}</span></b><div class="chips">${ays.map(a=>`<button class="chip num" onclick="closeSheet();go('learn','quranAyah',[${n},${a}])">${a}</button>`).join("")}</div></div>`).join("")}<button class="btn ghost" onclick="closeSheet()">${S.lang==="ur"?"بند کریں":"Close"}</button></div></div>`}catch(e){toast(t("offline"));closeSheet()}}
};
