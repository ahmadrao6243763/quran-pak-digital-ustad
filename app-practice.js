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

const QAIDA=[
{id:1,ur:"حروفِ تہجی",en:"Alphabets",med:"ا",col:"#0E7C86",items:LETTERS.map(x=>({g:x[0],name:x[1],clip:x[2],makh:x[3],ex:x[0]+" ـ "+x[1]}))},
{id:2,ur:"حروف کی شکلیں",en:"Letter shapes",med:"بـ",col:"#19B8C9",items:LETTERS.slice(0,18).map(x=>({g:x[0]+"ـ",name:x[1],clip:x[2],makh:x[3],ex:x[0]}))},
{id:3,ur:"حرکات — زبر زیر پیش",en:"Harakat",med:"بَ",col:"#D4A94E",items:[["بَ","ba-fatha"],["بِ","ba-kasra"],["بُ","ba-damma"],["مَ","meem-fatha"],["مِ","meem-kasra"],["مُ","meem-damma"],["رَ","ra-fatha"],["رِ","ra-kasra"],["رُ","ra-damma"],["سَ","seen-fatha"]].map(x=>({g:x[0],name:x[0],clip:x[1],makh:"حرکت کے ساتھ",ex:x[0]}))},
{id:4,ur:"لمبی آوازیں",en:"Long voices",med:"بَا",col:"#12836F",items:[["بَا","baa"],["بِي","bee"],["بُو","boo"],["مَا","maa"],["مِي","mee"],["مُو","moo"],["نَا","naa"],["نِي","nee"],["نُو","noo"]].map(x=>({g:x[0],name:x[0],clip:x[1],makh:"مد کے ساتھ",ex:x[0]}))},
{id:5,ur:"تنوین",en:"Tanween",med:"بً",col:"#B98A2E",items:[["بً","ba-tanween-fath"],["بٍ","ba-tanween-kasr"],["بٌ","ba-tanween-damm"],["مً","meem-tanween-fath"],["مٍ","meem-tanween-kasr"],["مٌ","meem-tanween-damm"],["رً","ra-tanween-fath"],["نً","noon-tanween-fath"]].map(x=>({g:x[0],name:x[0],clip:x[1],makh:"دو زبر، دو زیر، دو پیش",ex:x[0]}))},
{id:6,ur:"سکون / جزم",en:"Sukoon",med:"اَبْ",col:"#0E7C86",items:[["اَبْ","ab-sukoon"],["بْ","ba"],["مْ","meem"],["نْ","noon"],["رْ","ra"],["سْ","seen"]].map(x=>({g:x[0],name:x[0],clip:x[1],makh:"ٹھہر کر",ex:x[0]}))},
{id:7,ur:"شدہ",en:"Shaddah",med:"رَبِّ",col:"#C0392B",items:[["اَبَّ","abba"],["اِبِّ","ibba"],["اُبُّ","ubba"],["رَبِّ","ra"]].map(x=>({g:x[0],name:x[0],clip:x[1],makh:"زور سے",ex:x[0]}))},
{id:8,ur:"الف لام اور را",en:"Alif Laam Ra",med:"ال",col:"#19B8C9",items:[["ال","alif"],["ل","lam"],["ر","ra"],["را","raa" in{}?"ra":"ra"]].map(x=>({g:x[0],name:x[0],clip:x[1],makh:"قواعد کے ساتھ",ex:x[0]}))},
{id:9,ur:"غنہ و اخفاء",en:"Ghunnah",med:"نّ",col:"#12836F",items:[["ن","noon"],["م","meem"],["نّ","noon"],["مّ","meem"]].map(x=>({g:x[0],name:x[0],clip:x[1],makh:"ناک سے آواز",ex:x[0]}))},
{id:10,ur:"مد",en:"Madd",med:"مَا",col:"#D4A94E",items:[["مَا","maa"],["بَا","baa"],["نَا","naa"]].map(x=>({g:x[0],name:x[0],clip:x[1],makh:"کھینچ کر",ex:x[0]}))},
{id:11,ur:"وقف",en:"Waqf",med:"۝",col:"#0E7C86",items:[["ب","ba"],["م","meem"],["ر","ra"],["ن","noon"]].map(x=>({g:x[0],name:x[0],clip:x[1],makh:"ٹھہرنے کی جگہ",ex:x[0]}))},
{id:12,ur:"الفاظ کی مشق",en:"Word practice",med:"بَاب",col:"#B98A2E",items:[["بَاب","baa"],["مَا","maa"],["نُور","noor" in{}?"noo":"noo"],["رَبّ","ra"]].map(x=>({g:x[0],name:x[0],clip:x[1],makh:"ملا کر پڑھیں",ex:x[0]}))}];
const qaidaAudio=new Audio();
function playClip(clip){if(!clip){toast(S.lang==="ur"?"اس حرف کی ریکارڈ شدہ آواز ابھی شامل نہیں ہے":"Recorded voice not included yet");return}qaidaAudio.src="assets/qaida/"+clip+".mp3";qaidaAudio.play().catch(()=>toast(t("offline")))}
function qaidaPct(){const tot=QAIDA.reduce((a,l)=>a+l.items.length,0);return Math.round(Object.keys(S.qaidaDone).length/tot*100)}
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
/* اصل ریکارڈنگ کی جانچ — Whisper (Transformers.js) براؤزر کے اندر۔
   Browser SpeechRecognition Android پر ناقابلِ اعتماد تھا (0% نتیجہ)،
   اس لیے بھیجی گئی آواز خود transcribe ہوتی ہے؛ ماڈل پہلی بار
   ڈاؤن لوڈ ہو کر browser cache میں محفوظ رہتا ہے۔ */
const WhisperASR={pipe:null,loading:null,failed:false,files:{},lastError:"",
/* transformers.web.min.js میں bare imports (onnxruntime-web) ہیں جو browser
   بغیر importmap کے resolve نہیں کر سکتا — import فوراً fail ہو جاتا تھا۔
   transformers.min.js خود مکمل bundle ہے، یہی CDN کے لیے درست فائل ہے۔ */
CDN:"https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.2/dist/transformers.min.js",
WASM_PATHS:"https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.2/dist/",
MODEL:"Xenova/whisper-tiny",
status(txt,pct){const el=document.getElementById("procStatus");if(el)el.textContent=txt;const bar=document.getElementById("procBarFill");if(bar&&pct!=null)bar.style.width=Math.max(2,Math.min(100,pct))+"%"},
loadMsg(pct){return S.lang==="ur"?`پہلی بار آواز پہچاننے والا نظام ڈاؤن لوڈ ہو رہا ہے… ${pct}% (صرف پہلی بار، پھر موبائل میں محفوظ رہے گا)`:`Downloading the voice-check system… ${pct}% (first time only, then saved on this phone)`},
preload(){this.load().catch(()=>{})},
stage:"",err(stage,e){this.lastError=stage+": "+String((e&&e.message)||e||"failed");return e},
load(){if(this.pipe)return Promise.resolve(this.pipe);if(this.loading)return this.loading;
 this.loading=(async()=>{
  this.stage="import";
  const mod=await import(/* @vite-ignore */this.CDN).catch(e=>{throw this.err("import",e)});
  if(mod.env){mod.env.allowLocalModels=false;mod.env.useBrowserCache=true;
   /* GitHub Pages پر COOP/COEP headers نہیں، اس لیے SharedArrayBuffer
      دستیاب نہیں — threaded WASM fail ہوتا ہے۔ Single thread لازمی ہے۔ */
   try{const w=mod.env.backends&&mod.env.backends.onnx&&mod.env.backends.onnx.wasm;
    if(w){w.numThreads=1;w.proxy=false;w.simd=true;w.wasmPaths=this.WASM_PATHS}}catch(e){}}
  this.stage="model";
  const prog=p=>{
    if(p&&p.file&&(p.status==="progress"||p.status==="done")){
     this.files[p.file]={loaded:p.loaded||0,total:p.total||0};
     let loaded=0,total=0;for(const f of Object.values(this.files)){loaded+=f.loaded;total+=f.total}
     if(total>0)this.status(this.loadMsg(Math.round(loaded/total*100)),loaded/total*100);
    }};
  /* WebGPU ملے تو بہت تیز؛ نہ ملے تو وہی q8 WASM جو پہلے سے cache میں ہے */
  let gpu=false;
  try{if(navigator.gpu){const ad=await navigator.gpu.requestAdapter();gpu=!!ad}}catch(e){gpu=false}
  let pipe=null;
  if(gpu){
   try{pipe=await mod.pipeline("automatic-speech-recognition",this.MODEL,{dtype:{encoder_model:"fp32",decoder_model_merged:"q4"},device:"webgpu",progress_callback:prog});this.device="webgpu"}
   catch(e){pipe=null;this.files={}}
  }
  if(!pipe){
   pipe=await mod.pipeline("automatic-speech-recognition",this.MODEL,{dtype:{encoder_model:"q8",decoder_model_merged:"q8"},device:"wasm",
    progress_callback:prog}).catch(e=>{throw this.err("model",e)});
   this.device="wasm";
  }
  this.pipe=pipe;this.failed=false;
  /* پہلی جانچ کی تیاری (compile) سبق کے دوران ہی ہو جائے، Send کے بعد نہیں */
  if(!this.warmed){this.warmed=true;setTimeout(()=>{if(!this.busy)pipe(new Float32Array(8000),{language:"arabic",task:"transcribe",max_new_tokens:1,do_sample:false,num_beams:1,return_timestamps:false}).catch(()=>{})},50)}
  return pipe;
 })().catch(e=>{this.loading=null;this.failed=true;if(!/^(import|model):/.test(this.lastError))this.err(this.stage||"load",e);throw e});
 return this.loading},
async decode16k(blob){
 const buf=await blob.arrayBuffer();
 const AC=window.AudioContext||window.webkitAudioContext;
 const ctx=new AC();
 let audio;try{audio=await ctx.decodeAudioData(buf.slice(0))}finally{try{ctx.close()}catch(e){}}
 const dur=audio.duration,len=Math.max(1,Math.ceil(dur*16000));
 let mono;
 try{
  const off=new OfflineAudioContext(1,len,16000);
  const src=off.createBufferSource();src.buffer=audio;src.connect(off.destination);src.start();
  mono=(await off.startRendering()).getChannelData(0);
 }catch(e){ // linear resample fallback
  const ch0=audio.getChannelData(0),ch1=audio.numberOfChannels>1?audio.getChannelData(1):ch0;
  mono=new Float32Array(len);const ratio=audio.sampleRate/16000;
  for(let i=0;i<len;i++){const j=Math.min(ch0.length-1,Math.floor(i*ratio));mono[i]=(ch0[j]+ch1[j])/2}
 }
 return this.trimNormalize(mono)},
trimNormalize(x){
 let peak=0;for(let i=0;i<x.length;i++){const a=Math.abs(x[i]);if(a>peak)peak=a}
 if(peak<0.01)return x; // خاموشی — جیسا ہے ویسا
 const thr=Math.max(0.02,peak*0.08);let a=0,b=x.length-1;
 while(a<b&&Math.abs(x[a])<thr)a++;while(b>a&&Math.abs(x[b])<thr)b--;
 const pad=3200; // 0.2s
 a=Math.max(0,a-pad);b=Math.min(x.length-1,b+pad);
 const out=new Float32Array(b-a+1),gain=Math.min(12,0.9/peak);
 for(let i=0;i<out.length;i++)out[i]=Math.max(-1,Math.min(1,x[a+i]*gain));
 return out},
async transcribe(blob,cur){
 const pipe=await this.load();
 this.status(S.lang==="ur"?"آپ کی آواز سنی جا رہی ہے…":"Listening to your voice…",100);
 let audio=await this.decode16k(blob).catch(e=>{throw this.err("decode",e)});
 /* حرف کے لیے زیادہ سے زیادہ 6 سیکنڈ، آیت کے لیے 30 — خاموشی پہلے ہی کٹی ہوئی ہے */
 const cap=(cur.kind==="qaida"?6:30)*16000;
 if(audio.length>cap)audio=audio.slice(0,cap);
 const words=(cur.scanText||cur.target||"").split(/\s+/).filter(Boolean).length;
 /* ایک ہی جانچ (دوسری اردو جانچ ختم — وہی دیر کی بڑی وجہ تھی)،
    greedy، timestamps نہیں، حرف پر صرف 6 tokens */
 const opts={language:"arabic",task:"transcribe",do_sample:false,num_beams:1,return_timestamps:false,
  repetition_penalty:1.3,no_repeat_ngram_size:3,
  max_new_tokens:cur.kind==="qaida"?6:Math.min(96,words*5+10)};
 this.busy=true;
 try{
  const out=await pipe(audio,opts).catch(e=>{throw this.err("transcribe",e)});
  const ar=(out&&out.text?out.text:"").trim();
  return ar?[ar]:[];
 }finally{this.busy=false}}};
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
 WhisperASR.preload();
 // Android پر SpeechRecognition اور MediaRecorder ایک ساتھ نہ چلائیں —
 // دونوں مائیک کے لیے لڑتے ہیں اور transcript خالی آتا ہے۔ جانچ صرف
 // Whisper سے ہوگی؛ SR صرف تب جب ریکارڈنگ ممکن ہی نہ ہو۔
 let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){cur.recording=false;cur.stopping=true;try{cur.sr?.stop()}catch(_){}if(ui)ui.innerHTML=`<div class="recwait">${S.lang==="ur"?"مائیک کی اجازت نہیں ملی۔ براؤزر میں اجازت دے کر دوبارہ کوشش کریں۔":"Microphone permission denied. Allow it and try again."}</div><button class="btn bigmic" onclick="Recorder.start(Recorder.curCfg)">${icon("mic")}</button>`;return}
 if(this.cur!==cur){stream.getTracks().forEach(t=>t.stop());return}
 cur.stream=stream;
 try{const mr=new MediaRecorder(stream);cur.mr=mr;mr.ondataavailable=e=>{if(e.data.size)cur.chunks.push(e.data)};mr.start(200)}
 catch(e){cur.mr=null;cur.noRecording=true;this.startSR(cur)}
 cur.t0=Date.now();cur.timer=setInterval(()=>{if(this.cur!==cur||cur.paused)return;cur.secs=Math.floor((Date.now()-cur.t0)/1000);const left=Math.max(0,15-cur.secs);const t=document.getElementById("recTime");if(t)t.textContent="00:"+String(left).padStart(2,"0");if(left<=0&&!cur.sending){cur.sending=true;this.send()}},250);
 try{const ctx=new AudioContext(),an=ctx.createAnalyser();ctx.createMediaStreamSource(stream).connect(an);cur.ctx=ctx;const data=new Uint8Array(an.frequencyBinCount);const draw=()=>{if(this.cur!==cur||!cur.mr)return;an.getByteFrequencyData(data);const bars=document.querySelectorAll("#recWave i");bars.forEach((b,i)=>{const v=data[Math.floor(i/bars.length*data.length*.7)]/255;b.style.height=(6+v*34)+"px"});requestAnimationFrame(draw)};draw()}catch(e){}
 if(ui)ui.innerHTML=`<div class="recbar"><span class="recdot"></span><b class="num" id="recTime">00:15</b><div class="recwave" id="recWave">${"<i></i>".repeat(28)}</div></div>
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
 // اصل جانچ: بھیجی گئی ریکارڈنگ Whisper سے transcribe ہوتی ہے۔
 let whisperOk=false;
 if(blob&&blob.size)try{
  const texts=await Promise.race([WhisperASR.transcribe(blob,cur),
   new Promise((_,rej)=>setTimeout(()=>rej(new Error("whisper-timeout")),180000))]);
  for(const t of texts)if(t&&!cur.candidates.includes(t))cur.candidates.unshift(t);
  whisperOk=texts.length>0;
  if(!whisperOk)cur.asrError=WhisperASR.lastError||"empty transcript";
 }catch(e){whisperOk=false;cur.asrError=WhisperASR.lastError||String((e&&e.message)||e||"whisper failed")}
 if(!whisperOk&&cur.noRecording&&cur.sr&&!cur.srBlocked){
  // Fallback صرف جب ریکارڈنگ نہ ہو سکی ہو: SpeechRecognition final result کا انتظار
  await new Promise(res=>{
   let settled=false;const finish=()=>{if(!settled){settled=true;cur.finalResolve=null;res()}};
   cur.finalResolve=finish;
   setTimeout(()=>{try{cur.sr.stop()}catch(e){}},700);
   setTimeout(finish,2200);
  });
 }
 this.stopStream();
 const ur=S.lang==="ur";const{words,marks,heard}=this.bestMarks(cur);
 const sc=words.length?Math.round(marks.filter(Boolean).length/words.length*100):0;
 // Inline processing like reference: screen stays, words/letter scan in place
 const spans=[...document.querySelectorAll(".quran-screen .ayahword")];
 const big=document.querySelector(".qaida-screen .learnbig");
 if(big)big.classList.add("scanning-letter");
 const step=Math.max(60,Math.min(160,1200/Math.max(1,spans.length||1)));
 for(let k=0;k<spans.length;k++){spans[k].classList.add("scan-now");await new Promise(r=>setTimeout(r,step));spans[k].classList.remove("scan-now");spans[k].classList.add(marks[k]?"ok":"bad")}
 await new Promise(r=>setTimeout(r,spans.length?200:500));
 if(big){big.classList.remove("scanning-letter");big.classList.add(sc>=60?"ok":"bad")}
 this.cur=null;
 const ok=sc>=60;document.querySelectorAll(".resultpill").forEach(e=>{e.classList.remove("checking");e.classList.add(ok?"ok":"bad")});
 if(cur.kind==="qaida"){const k=cur.lid+":"+cur.idx;if(ok){if(!S.qaidaDone[k])addPoints(2);S.qaidaDone[k]=1;delete S.qaidaWrong[k]}else{S.qaidaWrong[k]=1}save()}
 else{const k=cur.n+":"+cur.a;if(ok){if(!S.quranDone[k])addPoints(5);S.quranDone[k]=1;delete S.quranWrong[k]}else{S.quranWrong[k]=1}save()}
 const next=cur.kind==="qaida"?`closeSheet();Practice.nextQaida(${cur.lid},${cur.idx})`:`closeSheet();go('learn','quranAyah',[${cur.n},${Math.min(SURAHS[cur.n-1][3],cur.a+1)}])`;
 const good=marks.filter(Boolean).length;
 const speaker=cur.kind==="qaida"?`playClip('${cur.clip||""}')`:`Player.play(${cur.n},${cur.a})`;
 const bar=`<div class="scorebar ${ok?"":"low"}" dir="ltr"><div class="scorefill"><i style="width:${sc}%"></i></div><span class="num" style="left:clamp(26px,${sc}%,calc(100% - 26px))">${sc}%</span></div>`;
 if(ok){
 document.getElementById("sheet").innerHTML=`<div class="sheetbg" onclick="if(event.target===this){closeSheet();render()}"><div class="sheet resultSheet successSheet">${this.scanWords(words,marks,"done"+(cur.kind==="qaida"?" single":""))}${bar}
 <h2>Good Job!</h2><p class="mut">You're mastering this quickly!</p>
 <div class="resultbtns"><button class="btn ghost" onclick="Recorder.myVoice('${cur.key}')">🔊 My voice</button><button class="btn" onclick="${next}">Continue</button></div>
 <div id="myVoiceBar" class="myvoicebar"></div></div></div>`;
 }else{
 document.getElementById("sheet").innerHTML=`<div class="sheetbg" onclick="if(event.target===this){closeSheet();render()}"><div class="sheet resultSheet failSheet"><div class="failtop"><button class="skipbtn" onclick="${next}">Skip</button></div>${this.scanWords(words,marks,"done"+(cur.kind==="qaida"?" single":""))}<button class="failspeaker" aria-label="listen correct" onclick="${speaker}">${icon("speaker")}</button>${bar}
 <h2>Keep Trying!</h2><p class="mut">${!heard?"Not there yet — voice not recognised. Listen and repeat.":"Not there yet — "+good+"/"+words.length+" correct. Listen to the red "+(cur.kind==="qaida"?"letter":"words")+" and repeat."}</p>
 <div class="resultbtns"><button class="btn ghost" onclick="Recorder.myVoice('${cur.key}')">🔊 My voice</button><button class="btn" onclick="closeSheet();render()">Try Again</button></div>
 <button class="forcetrue" onclick="Recorder.forceTrue()">Mark it as Forcefully True</button>
 ${cur.asrError?`<div class="mut small" dir="ltr" style="word-break:break-word">voice-check: ${esc(String(cur.asrError).slice(0,180))}</div>`:""}
 <div id="myVoiceBar" class="myvoicebar"></div></div></div>`;
 }
 document.querySelectorAll(".resultSheet .scanword").forEach(el=>el.classList.add(el.dataset.ok==="1"?"ok":"bad"));
 if(ui)ui.innerHTML=Recorder.idle(this.curCfg)},
forceTrue(){const cur=this.last;if(!cur)return;if(cur.kind==="qaida"){const k=cur.lid+":"+cur.idx;if(!S.qaidaDone[k])addPoints(2);S.qaidaDone[k]=1;delete S.qaidaWrong[k];save();closeSheet();Practice.nextQaida(cur.lid,cur.idx)}else{const k=cur.n+":"+cur.a;if(!S.quranDone[k])addPoints(5);S.quranDone[k]=1;delete S.quranWrong[k];save();closeSheet();go('learn','quranAyah',[cur.n,Math.min(SURAHS[cur.n-1][3],cur.a+1)])}}
};

const Practice={
langSheet(){const lg=tipLang();document.getElementById("sheet").innerHTML=`<div class="sheetbg langbg" onclick="if(event.target===this)closeSheet()"><div class="sheet langSheet" dir="ltr"><div class="row"><h3 class="grow">Select Language</h3><button class="mvclose" onclick="closeSheet()" aria-label="close">×</button></div>${TIP_LANGS.map(([code,label])=>`<button class="langrow ${code===lg?"sel":""}" onclick="Practice.setTipLang('${code}')"><span>${label}</span><span class="langcheck">${code===lg?"✓":"○"}</span></button>`).join("")}</div></div>`},
setTipLang(code){S.tipLang=code;save();closeSheet();render()},
attemptInfo(){toast("Attempts decrease on every Send and refill daily. Learning stays free.")},
qaidaHome(){const wrong=Object.keys(S.qaidaWrong).length,done=Object.keys(S.qaidaDone).length;
 return `<main><div class="row"><button class="btn ghost sm" onclick="go('learn')">${icon("back")}</button><h2 class="grow">${t("qaida")}</h2><span class="pill num pct">${qaidaPct()}%</span></div>
  <div class="arch arch-hero"><div class="arch-hero-art">${bookOpen()}</div><div class="big">ب</div><h2>${t("qaida")}</h2><p>${S.lang==="ur"?"حروف، مخرج اور قواعد — ریکارڈ شدہ آواز کے ساتھ":"Letters, makhraj and rules with recorded voice"}</p></div>
 <div class="card"><div class="bar"><i style="width:${qaidaPct()}%"></i></div><div class="row" style="justify-content:space-around;text-align:center;margin-top:10px"><div><b class="num">${done}</b><div class="mut small">${S.lang==="ur"?"سیکھے الفاظ":"Words learned"}</div></div><div><b class="num">${wrong}</b><div class="mut small">${S.lang==="ur"?"غلطیاں":"Mistakes"}</div></div><div><b class="num">${S.points}</b><div class="mut small">${t("points")}</div></div></div></div>
 ${wrong?`<div class="card row"><div class="grow"><b>${S.lang==="ur"?"غلطی ابھی ٹھیک کریں":"Fix Now"}</b></div><button class="btn sm" onclick="Practice.fixNow()">${S.lang==="ur"?"ٹھیک کریں":"Fix"}</button></div>`:""}
 ${S.qaidaLast?`<div class="card row"><div class="grow"><b>${t("resume")}</b><div class="mut small">${esc(QAIDA[S.qaidaLast[0]-1][S.lang==="ur"?"ur":"en"])}</div></div><button class="btn sm" onclick="go('learn','qaidaLesson',[${S.qaidaLast[0]},${S.qaidaLast[1]}])">${S.lang==="ur"?"شروع":"Start"}</button></div>`:""}
 ${QAIDA.map(l=>{const d=l.items.filter((_,i)=>S.qaidaDone[l.id+":"+i]).length;const p=Math.round(d/l.items.length*100);return `<div class="card lesson"><span class="lessonthumb lessonart" style="background:linear-gradient(145deg,${l.col},#06283D)"><span class="lessonmed">${l.med}</span><span class="thumbmed num">${l.id}</span></span><div class="grow"><b><span class="num">${String(l.id).padStart(2,"0")}</span> · ${S.lang==="ur"?l.ur:l.en}</b><div class="mut small"><span class="num">${d}/${l.items.length}</span> · <span class="num pct">${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div></div><button class="btn sm" onclick="go('learn','qaidaIntro',${l.id})">${d?S.lang==="ur"?"جاری":"Continue":S.lang==="ur"?"شروع":"Start"}</button></div>`}).join("")}</main>`},
fixNow(){const k=Object.keys(S.qaidaWrong)[0];if(!k)return;const[a,b]=k.split(":").map(Number);go("learn","qaidaLesson",[a,b])},
qaidaIntro(id){const l=QAIDA[id-1];return `<main class="immersive qaida-intro"><div class="row"><button class="btn ghost sm" onclick="go('learn','qaida')">${icon("back")}</button><h2 class="grow">${t("qaida")}</h2></div><div class="arch arch-entry"><div class="big" style="font-size:${l.med.length>2?"3.6rem":"5rem"}">${l.med}</div><div class="pill">${S.lang==="ur"?"سبق":"Lesson"} <span class="num">${id}</span></div><h2>${S.lang==="ur"?l.ur:l.en}</h2><p>${S.lang==="ur"?"سن کر دہرائیں، خانہ دباتے ہی ریکارڈ شدہ آواز چلے گی":"Listen and repeat; tapping a box plays the recorded voice"}</p><div class="introgrid">${l.items.slice(0,8).map(x=>`<span><b>${x.g}</b><small>${x.name}</small></span>`).join("")}</div><div class="mut">${S.lang==="ur"?"کل":"Total"} <span class="num">${l.items.length}</span> ${S.lang==="ur"?"خانے":"items"} · ${esc(l.items[0].makh)}</div></div><p class="qaida-start"><button class="btn big" onclick="go('learn','qaidaLesson',[${id},0])">${S.lang==="ur"?"شروع کریں":"Start"}</button></p></main>`},
qaidaLesson(arg){const[lid,idx]=arg,l=QAIDA[lid-1],it=l.items[idx];S.qaidaLast=[lid,idx];save();WhisperASR.preload();
 const info=letterInfo(it),ur=S.lang==="ur",done=!!S.qaidaDone[lid+":"+idx];
 let choiceIdx=[idx-1,idx,idx+1];if(idx===0)choiceIdx=[0,1,2];if(idx===l.items.length-1)choiceIdx=[idx-2,idx-1,idx];
 choiceIdx=choiceIdx.filter(i=>i>=0&&i<l.items.length);
 return `<main class="immersive learn-screen qaida-screen" dir="ltr"><div class="learnhead"><button class="backbtn" onclick="go('learn','qaida')" aria-label="back">${icon("back")}</button><h2>${ur?l.ur:l.en}</h2>${attemptPill()}</div>
 <div class="learnprogress"><i style="width:${(idx+1)/l.items.length*100}%"></i></div>
 <div class="learncard qaida-card"><span class="resultpill ${done?"ok":S.qaidaWrong[lid+":"+idx]?"bad":"ok"}"><i></i>Result</span>
 <div class="qaida-main"><div class="learnbig ${done?"ok":""}">${it.g}</div><div class="makhraj">${makhrajSVG(it)}</div></div>
 <div class="learnfoot"><span class="num">${idx+1}/${l.items.length}</span><b>${ur?it.name:info[0]}</b><button class="speakerbtn" aria-label="listen" onclick="playClip('${it.clip||""}')">${icon("speaker")}</button></div></div>
 ${tipCard(tipText(it))}
 <div class="choiceRow" dir="rtl">${choiceIdx.map(i=>`<button class="choice ${i===idx?"sel":""} ${S.qaidaDone[lid+":"+i]?"done":""}" onclick="Practice.tapQaida(${lid},${i})">${l.items[i].g}${(i===idx||S.qaidaDone[lid+":"+i])?'<span class="greendot"></span>':""}</button>`).join("")}</div>
 <div id="recUI" class="recUI">${Recorder.idle({kind:"qaida",lid,idx,key:"qaida:"+lid+":"+idx,target:it.name,scanText:it.g,clip:it.clip||"",alts:[it.g,it.name,info[0],it.ex,(it.g||"").replace(/[ً-ٰٟـ]/g,"")[0]],label:it.g})}</div></main>`},
tapQaida(lid,i){const it=QAIDA[lid-1].items[i];playClip(it.clip);go("learn","qaidaLesson",[lid,i])},
nextQaida(lid,idx){const l=QAIDA[lid-1];if(idx+1<l.items.length)go("learn","qaidaLesson",[lid,idx+1]);else if(lid<QAIDA.length)go("learn","qaidaIntro",lid+1);else go("learn","qaida")},
markQaida(lid,idx,ok){const k=lid+":"+idx;if(ok){S.qaidaDone[k]=1;delete S.qaidaWrong[k];addPoints(2);save();celebrate(`()=>Practice.nextQaida(${lid},${idx})`,QAIDA[lid-1].items[idx].g)}else{S.qaidaWrong[k]=1;save();playClip(QAIDA[lid-1].items[idx].clip);render()}},
micQaida(lid,idx){const it=QAIDA[lid-1].items[idx];micCheck(it.g,()=>this.markQaida(lid,idx,true),()=>this.markQaida(lid,idx,false))},
quranHome(){return `<main><div class="row"><button class="btn ghost sm" onclick="go('learn')">${icon("back")}</button><h2 class="grow">${S.lang==="ur"?"قرآن سیکھیں":"Learn Quran"}</h2></div>
 ${S.quranLast?`<div class="card row"><div class="grow"><b>${t("resume")}</b></div><button class="btn sm" onclick="go('learn','quranAyah',[${S.quranLast[0]},${S.quranLast[1]}])">${S.lang==="ur"?"شروع":"Start"}</button></div>`:""}
 ${SURAHS.map(s=>Views.surahCard(s,"learn")).join("")}</main>`},
quranAyah(arg){const[n,a]=arg,s=SURAHS[n-1];S.quranLast=[n,a];save();WhisperASR.preload();
 return `<main class="immersive learn-screen quran-screen" dir="ltr"><div class="learnhead"><button class="backbtn" onclick="go('learn','quran')" aria-label="back">${icon("back")}</button><button class="surahname" onclick="Practice.rukuList(${n})">${S.lang==="ur"?"سورۃ "+s[2]:s[1]} <span>⌄</span></button>${attemptPill()}</div>
 <div class="learnprogress"><i style="width:${a/s[3]*100}%"></i></div>
 <div class="card" id="ayahBox"><p class="mut">${t("loading")}</p></div>
 <div class="ayatnav"><button onclick="go('learn','quranAyah',[${n},${Math.max(1,a-1)}])" aria-label="previous">«</button><span>${S.lang==="ur"?"آیت":"Ayat"} <b class="num">${a}/${s[3]}</b></span><button onclick="go('learn','quranAyah',[${n},${Math.min(s[3],a+1)}])" aria-label="next">»</button></div>
 ${tipCard(quranTip())}
 <div id="recUI" class="recUI"></div></main>`},
async loadAyah(n,a){const box=document.getElementById("ayahBox");if(!box)return;try{const[v,tr]=await Promise.all([surahText(n),translation(n)]);const ay=v[a-1];const txt=S.script==="uthmani"?ay.text_uthmani:ay.text_indopak;box.classList.add("learncard","ayahlearn");
 const clean=String(txt).replace(/[\uE000-\uF8FF\u200E\u200F\u061C]/g,"").replace(/\u00a0/g," ");
 const wl=[];for(const tok of clean.split(/\s+/).filter(Boolean)){if(/^[\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]+$/.test(tok)&&wl.length)wl[wl.length-1]+=tok;else wl.push(tok)}
 const words=wl.map(w=>`<span class="ayahword">${waqf(esc(w))}</span>`).join(" ");
 box.innerHTML=`<span class="resultpill ${S.quranDone[n+":"+a]?"ok":S.quranWrong[n+":"+a]?"bad":"ok"}"><i></i>Result</span><div class="quran" dir="rtl">${words} <span class="med">${a}</span></div><p class="ayah-trans" dir="rtl">${esc(tr[a-1]?.text||"")}</p><div class="ayah-bottom"><button class="myvoicepill" onclick="Recorder.myVoice('quran:${n}:${a}')">🔊 My voice</button><button class="speakerbtn" aria-label="qari" onclick="Player.play(${n},${a})">${icon("speaker")}</button></div><div id="myVoiceBar" class="myvoicebar"></div>`;
 box.dataset.txt=wl.join(" ");const ru=document.getElementById("recUI");if(ru)ru.innerHTML=Recorder.idle({kind:"quran",n,a,key:"quran:"+n+":"+a,target:wl.join(" "),scanText:wl.join(" "),label:wl.join(" ")})}catch(e){box.innerHTML=`<p>${t("offline")}</p><button class="btn sm" onclick="Practice.loadAyah(${n},${a})">${S.lang==="ur"?"دوبارہ":"Retry"}</button>`}},
markAyah(n,a,ok){const k=n+":"+a;if(ok){S.quranDone[k]=1;delete S.quranWrong[k];addPoints(5);save();const s=SURAHS[n-1];celebrate(`()=>go('learn','quranAyah',[${n},${Math.min(s[3],a+1)}])`,S.lang==="ur"?"آیت "+a:"Ayah "+a)}else{S.quranWrong[k]=1;save();Player.play(n,a);toast(S.lang==="ur"?"غلط نشان لگ گیا، قاری سنیں":"Marked wrong, listen to qari")}},
micAyah(n,a){const box=document.getElementById("ayahBox");const txt=box?.dataset.txt||"";micCheck(txt.split(" ").slice(0,4).join(" "),()=>this.markAyah(n,a,true),()=>this.markAyah(n,a,false))},
async rukuList(n){document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet"><h3>${S.lang==="ur"?"رکوع":"Ruku"}</h3><p>${t("loading")}</p></div></div>`;try{const v=await surahText(n);const rukus={};v.forEach(x=>{(rukus[x.ruku_number]=rukus[x.ruku_number]||[]).push(x.verse_number)});document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet"><h3>${S.lang==="ur"?"رکوع کی فہرست":"Ruku list"}</h3>${Object.entries(rukus).map(([r,ays])=>`<div class="card" style="text-align:start"><b>${S.lang==="ur"?"رکوع":"Ruku"} <span class="num">${r}</span></b><div class="chips">${ays.map(a=>`<button class="chip num" onclick="closeSheet();go('learn','quranAyah',[${n},${a}])">${a}</button>`).join("")}</div></div>`).join("")}<button class="btn ghost" onclick="closeSheet()">${S.lang==="ur"?"بند کریں":"Close"}</button></div></div>`}catch(e){toast(t("offline"));closeSheet()}}
};
