/* app-practice.js — Noorani Qaida (recorded human voice, never TTS) and
   Quran recitation practice with colour marks. Tap a Qaida box: voice plays
   at once. Correct ayah: ماشاءاللہ celebration sheet. */
const QAIDA_LESSONS = [
  { id: 1, ur: "حروفِ تہجی", en: "Alphabets", mark: "ا", items: [
    ["ا","alif"],["ب","ba"],["ت","ta"],["ث","tha"],["ج","jeem"],["ح","ha"],["خ","kha"],
    ["د","dal"],["ذ","dhal"],["ر","ra"],["ز","zay"],["س","seen"],["ش","sheen"],["ص","sad"],
    ["ض","dad"],["ط","taa"],["ع","ayn"],["غ","ghayn"],["ف","fa"],["ق","qaf"],["ک","kaf"],
    ["ل","lam"],["م","meem"],["ن","noon"],["و","waw"],["ہ","haa"],["ی","ya"]] },
  { id: 2, ur: "زبر، زیر، پیش", en: "Harakat", mark: "بَ", items: [
    ["بَ","ba-fatha"],["بِ","ba-kasra"],["بُ","ba-damma"],["تَ","ta-fatha"],["تِ","ta-kasra"],["تُ","ta-damma"],
    ["مَ","meem-fatha"],["مِ","meem-kasra"],["مُ","meem-damma"],["سَ","seen-fatha"],["سِ","seen-kasra"],["سُ","seen-damma"],["رَ","ra-fatha"],["رِ","ra-kasra"],["رُ","ra-damma"],["نَ","noon-fatha"],["نِ","noon-kasra"],["نُ","noon-damma"]] },
  { id: 3, ur: "لمبی آوازیں", en: "Long voices", mark: "بَا", items: [
    ["بَا","baa"],["بِی","bee"],["بُو","boo"],["مَا","maa"],["مِی","mee"],["مُو","moo"],
    ["نَا","naa"],["نِی","nee"],["نُو","noo"],["زَا","zaa"]] },
  { id: 4, ur: "تنوین", en: "Tanween", mark: "بًا", items: [
    ["بًا","ba-tanween-fath"],["بٍ","ba-tanween-kasr"],["بٌ","ba-tanween-damm"],
    ["مًا","meem-tanween-fath"],["مٍ","meem-tanween-kasr"],["مٌ","meem-tanween-damm"],
    ["نًا","noon-tanween-fath"],["نٍ","noon-tanween-kasr"],["نٌ","noon-tanween-damm"],["رًا","ra-tanween-fath"],["رٍ","ra-tanween-kasr"],["رٌ","ra-tanween-damm"]] },
  { id: 5, ur: "سکون و شدّہ", en: "Sukoon & Shaddah", mark: "رَبِّ", items: [
    ["اَبْ","ab-sukoon"],["اَبَّا","abba"],["اِبَّا","ibba"],["اُبَّا","ubba"]] },
  { id: 6, ur: "حروف کی شکلیں", en: "Letter shapes", mark: "بـ", items: [
    ["بـ","ba"],["ـبـ","ba"],["ـب","ba"],["مـ","meem"],["ـمـ","meem"],["ـم","meem"],
    ["سـ","seen"],["ـسـ","seen"],["ـس","seen"]] },
  { id: 7, ur: "قلقلہ، مد، غنہ", en: "Qalqalah, Madd, Ghunnah", mark: "قْ", items: [
    ["قْ","qaf"],["طْ","taa"],["بْ","ab-sukoon"],["جْ","jeem"],["دْ","dal"]] }  ,
  { id: 8, ur: "الف، لام، را", en: "Alif, Laam, Ra", mark: "ال", items: [["اَلْ","alif"],["لَ","lam"],["رَ","ra-fatha"],["رِ","ra-kasra"],["رُ","ra-damma"],["رًا","ra-tanween-fath"]] },
  { id: 9, ur: "غنہ اور اخفاء", en: "Ghunnah & Ikhfa", mark: "نّ", items: [["نَّ","noon"],["مَّ","meem"],["نْ","noon"],["مْ","meem"]] },
  { id: 10, ur: "مد کی مشق", en: "Madd practice", mark: "آ", items: [["بَا","baa"],["مَا","maa"],["نَا","naa"],["زَا","zaa"],["بِی","bee"],["بُو","boo"]] },
  { id: 11, ur: "وقف کی علامات", en: "Waqf signs", mark: "ۚ", items: [["بْ","ab-sukoon"],["مْ","meem"],["نْ","noon"],["قْ","qaf"]] },
  { id: 12, ur: "الفاظ کی مشق", en: "Word practice", mark: "رَبِّ", items: [["اَبَّا","abba"],["اِبَّا","ibba"],["اُبَّا","ubba"],["بَا","baa"],["مَا","maa"],["نَا","naa"]] }
];
const qaidaAudio = new Audio();
function playQaida(file) {
  qaidaAudio.src = `assets/qaida/${file}.mp3`;
  qaidaAudio.play().catch(() => toast(t("آواز نہیں چلی", "Audio did not play")));
}
/* Preview Qaida system: home (progress/words/mistakes/resume/lessons),
   lesson intro, compact one-screen arch letter screen, tap box auto-plays
   recorded voice, mic practice with colour marks, ماشاءاللہ sheet. */
const QAIDA_META = {
  1:["ہر حرف کا نام اور صحیح آواز سیکھیں","Learn each letter name and sound","حلق اور منہ کے صحیح مقام سے آواز نکالیں","Sound each letter from its correct place"],
  2:["زبر، زیر اور پیش کی آوازیں","Fatha, kasra and damma sounds","زبر اوپر، زیر نیچے، پیش گول ہونٹوں سے","Fatha up, kasra down, damma with rounded lips"],
  3:["کھینچ کر پڑھی جانے والی آوازیں","Stretched long sounds","آواز کو دو حرکت کے برابر کھینچیں","Stretch the sound for two counts"],
  4:["دو زبر، دو زیر، دو پیش","Double fatha, kasra and damma","آخر میں ہلکی نون کی آواز آتی ہے","Ends with a light noon sound"],
  5:["جزْم اور شدّہ کی پہچان","Sukoon and shaddah","شدّہ والے حرف کو دبا کر پڑھیں","Press the shaddah letter firmly"],
  6:["شروع، درمیان اور آخر کی شکلیں","Beginning, middle and end shapes","حرف کی شکل بدلتی ہے، آواز وہی رہتی ہے","Shape changes, sound stays the same"],
  7:["قلقلہ، مد اور غنہ کے اصول","Qalqalah, madd and ghunnah rules","قلقلہ میں آواز اچھلتی ہے","Qalqalah letters bounce"],
  8:["الف، لام اور را کے اصول","Alif, laam and ra rules","را پر زبر/پیش ہو تو پُر، زیر ہو تو باریک","Ra is heavy with fatha/damma, light with kasra"],
  9:["ناک سے نکلنے والی آواز","Nasal ghunnah sound","غنہ ناک سے دو حرکت کے برابر","Ghunnah from the nose, two counts"],
  10:["مد کی مشق کریں","Practise madd","کھینچنے کی مقدار برابر رکھیں","Keep the stretch even"],
  11:["ٹھہرنے کی علامات","Stopping signs","وقف پر آواز روک کر سانس لیں","Stop and breathe at waqf signs"],
  12:["الفاظ ملا کر پڑھیں","Read joined words","حروف کو جوڑ کر روانی سے پڑھیں","Join letters and read smoothly"]
};
const LETTER_NAMES = {"ا":"الف","ب":"با","ت":"تا","ث":"ثا","ج":"جیم","ح":"حا","خ":"خا","د":"دال","ذ":"ذال","ر":"را","ز":"زا","س":"سین","ش":"شین","ص":"صاد","ض":"ضاد","ط":"طا","ع":"عین","غ":"غین","ف":"فا","ق":"قاف","ک":"کاف","ل":"لام","م":"میم","ن":"نون","و":"واو","ہ":"ہا","ی":"یا"};
const qaidaTotalItems = () => QAIDA_LESSONS.reduce((a,l)=>a+l.items.length,0);
const qaidaDoneCount = () => Object.values(S.qaidaDone).reduce((a,d)=>a+Object.keys(d).length,0);
const qaidaMistakeList = () => Object.entries(S.qaidaMistakes||{}).flatMap(([lid,m]) =>
  Object.keys(m).map(i => ({ lesson:+lid, idx:+i })));
let qaidaState = { lesson:1, idx:0 };
function qaidaHomeHtml() {
  const total = qaidaTotalItems(), done = qaidaDoneCount();
  const pct = total ? Math.round(100*done/total) : 0;
  const mistakes = qaidaMistakeList();
  const last = S.qaidaLast && QAIDA_LESSONS.find(l=>l.id===S.qaidaLast.lesson);
  return `<div class="qaida-hero"><h2>${t("نورانی قاعدہ","Noorani Qaida")}</h2>
    <div class="muted">${t("حروف، مخارج اور تجوید کی بنیاد","Letters, makhraj and tajweed basics")}</div>
    <div class="progress" style="margin:12px 0 6px"><i style="width:${pct}%"></i></div>
    <span class="pill gold">${t("مجموعی پیش رفت","Overall progress")} <span class="num">${pct}%</span></span></div>
  <div class="qaida-stats">
    <div class="qaida-stat"><b>${done}</b><small>${t("الفاظ سیکھے","Words learned")}</small></div>
    <div class="qaida-stat"><b>${mistakes.length}</b><small>${t("غلطیاں","Mistakes")}</small></div>
    <div class="qaida-stat"><b>${S.points}</b><small>${t("پوائنٹس","Points")}</small></div>
  </div>
  ${mistakes.length ? `<div class="card row fixnow"><div class="grow"><b>${t("غلطیاں درست کریں","Fix your mistakes")}</b><br>
    <span class="muted">${t("مشکل حروف دوبارہ سنیں اور پڑھیں","Listen and read the hard letters again")}</span></div>
    <button class="small" onclick="qaidaFixNow()">${t("ابھی درست کریں","Fix Now")}</button></div>` : ""}
  ${last ? `<div class="card row"><div class="grow"><b>${t("جاری رکھیں","Resume")}</b><br>
    <span class="muted">${t(last.ur,last.en)} · <span class="num">${(S.qaidaLast.idx||0)+1}/${last.items.length}</span></span></div>
    <button class="small" onclick="qaidaOpen(${last.id},${S.qaidaLast.idx||0})">${t("جاری","Continue")}</button></div>` : ""}
  ${QAIDA_LESSONS.map(l => {
    const d = Object.keys(S.qaidaDone[l.id]||{}).length;
    const p = l.items.length ? Math.round(100*d/l.items.length) : 0;
    return `<div class="card lesson-card" style="--c:${colourFor(l.id)}">
      <div class="lesson-medal">${esc(l.mark)}</div>
      <div class="grow"><span class="lesson-num">${String(l.id).padStart(2,"0")}</span>
        <b>${t(l.ur,l.en)}</b>
        <span class="muted num">${d}/${l.items.length} · ${p}%</span>
        <div class="progress lesson-bar"><i style="width:${p}%"></i></div></div>
      <button class="small" onclick="go('learn','qaidaIntro',${l.id})">${d?t("جاری","Continue"):t("شروع","Start")}</button></div>`;
  }).join("")}`;
}
function qaidaFixNow() {
  const m = qaidaMistakeList()[0];
  if (m) qaidaOpen(m.lesson, m.idx);
}
function qaidaIntroHtml(lesson) {
  if (!lesson) return qaidaHomeHtml();
  const meta = QAIDA_META[lesson.id] || ["","","",""];
  const d = Object.keys(S.qaidaDone[lesson.id]||{}).length;
  return `<button class="ghost small" onclick="go('learn','qaidaHome')">← ${t("واپس","Back")}</button>
  <div class="card center">
    <div class="lesson-medal" style="--c:${colourFor(lesson.id)};width:84px;height:84px;font-size:2.6rem;margin:6px auto">${esc(lesson.mark)}</div>
    <span class="lesson-num">${t("سبق","Lesson")} <span class="num">${String(lesson.id).padStart(2,"0")}</span></span>
    <h2>${t(lesson.ur,lesson.en)}</h2>
    <p>${t(meta[0],meta[1])}</p>
    <p class="muted">${t(meta[2],meta[3])}</p>
    <p><span class="pill gold"><span class="num">${d}/${lesson.items.length}</span> ${t("مکمل","done")}</span></p>
    <button style="width:100%;padding:13px" onclick="qaidaOpen(${lesson.id},0)">${d?t("جاری رکھیں","Continue"):t("سبق شروع کریں","Start lesson")}</button>
  </div>`;
}
function qaidaOpen(lessonId, idx) {
  qaidaState = { lesson: lessonId, idx: idx || 0 };
  S.qaidaLast = { lesson: lessonId, idx: qaidaState.idx }; save();
  go('learn','qaidaLesson',lessonId);
}
function qaidaLessonHtml(lesson) {
  if (!lesson) return qaidaHomeHtml();
  if (qaidaState.lesson !== lesson.id) qaidaState = { lesson: lesson.id, idx: 0 };
  const idx = Math.min(qaidaState.idx, lesson.items.length-1);
  const [ch, file] = lesson.items[idx];
  const done = S.qaidaDone[lesson.id] || {};
  const wrong = (S.qaidaMistakes||{})[lesson.id] || {};
  const meta = QAIDA_META[lesson.id] || ["","","",""];
  const name = LETTER_NAMES[ch] || t(lesson.ur, lesson.en);
  const cls = i => i===idx ? "on" : wrong[i] ? "wrong" : done[i] ? "done" : "";
  const example = lesson.items.slice(0,3).map(x=>x[0]).join("، ");
  return `<div class="qaida-screen">
  <div class="qaida-top">
    <button class="ghost small" onclick="go('learn','qaidaHome')">← ${t("واپس","Back")}</button>
    <div class="grow center"><h2>${t("نورانی قاعدہ","Noorani Qaida")}</h2>
      <small class="muted">${t("سبق","Lesson")} <span class="num">${lesson.id}</span> · ${t(lesson.ur,lesson.en)}</small></div>
    <span class="pill gold num">${idx+1}/${lesson.items.length}</span>
  </div>
  <div class="qaida-tabs">
    <button class="on">${t("حروف کی پہچان","Letter recognition")}</button>
    <button onclick="go('learn','qaidaHome')">${t("دروس","Lessons")}</button>
  </div>
  <div class="progress" style="margin:8px 0"><i style="width:${Math.round(100*Object.keys(done).length/lesson.items.length)}%"></i></div>
  <div class="arch arch-wide"><div class="big" id="qaidaBig">${esc(ch)}</div>
    <div class="lname"><small>${t("حرف","Letter")}</small><span id="qaidaName">${esc(name)}</span></div>
    <button class="arch-speaker" onclick="playQaida('${file}')" aria-label="Listen">${icon("play",20)}</button></div>
  <div class="grid2 makhraj-row">
    <div class="card mini-card"><span class="mini-ic gold-ic">${icon("mosque",22)}</span>
      <span><b>${t("مخرج","Makhraj")}</b><br><small class="muted">${t(meta[2],meta[3])}</small></span></div>
    <div class="card mini-card"><span class="mini-ic gold-ic">${icon("star",22)}</span>
      <span><b>${t("مثال","Example")}</b><br><small class="muted example-txt">${esc(example)}</small></span></div>
  </div>
  <b class="grid-label">${t("حروف","Letters")}</b>
  <div class="lettergrid lettergrid4" id="qaidaGrid">${lesson.items.map(([c,f],i) =>
    `<button class="${cls(i)}" data-i="${i}" onclick="qaidaTap(${lesson.id},${i})">${esc(c)}</button>`).join("")}</div>
  <div class="card mic-card center">
    <button class="mic" onclick="qaidaMic()" aria-label="Microphone">${icon("mic",30)}</button>
    <b>${t("آواز ریکارڈ کریں","Record your voice")}</b>
    <p class="muted" id="qaidaHint">${t("خانے کو دبائیں، آواز خود چلے گی۔ مائیک دبا کر خود پڑھیں۔","Tap a box, the voice plays. Tap the mic and read it yourself.")}</p>
    <div class="mark-btns">
      <button class="ghost small" onclick="qaidaMark(true)">${icon("check",15)} ${t("درست پڑھا","Read correctly")}</button>
      <button class="ghost small" onclick="qaidaMark(false)">${icon("close",15)} ${t("غلط ہوا","Got it wrong")}</button>
    </div>
  </div>
  <button class="next-lesson" onclick="qaidaNext()">${t("اگلا سبق","Next lesson")} ${icon("next",17)}</button>
  <div class="center"><button class="ghost small" onclick="qaidaStep(-1)">${icon("prev",15)} ${t("پچھلا حرف","Previous letter")}</button></div>
  </div>`;
}
function qaidaNext() {
  const lesson = QAIDA_LESSONS.find(l=>l.id===qaidaState.lesson);
  if (qaidaState.idx < lesson.items.length-1) { qaidaStep(1); return; }
  const next = QAIDA_LESSONS.find(l=>l.id===lesson.id+1);
  if (next) go('learn','qaidaIntro',next.id);
  else go('learn','qaidaHome');
}
function qaidaTap(lessonId, idx) {
  const lesson = QAIDA_LESSONS.find(l=>l.id===lessonId);
  const [ch, file] = lesson.items[idx];
  qaidaState = { lesson: lessonId, idx };
  S.qaidaLast = { lesson: lessonId, idx };
  S.qaidaDone[lessonId] = S.qaidaDone[lessonId] || {};
  if (!S.qaidaDone[lessonId][idx]) { S.qaidaDone[lessonId][idx] = true; addPoints(1); }
  save();
  playQaida(file);
  const big = $("qaidaBig"); if (big) big.textContent = ch;
  const nm = $("qaidaName"); if (nm) nm.textContent = LETTER_NAMES[ch] || t(lesson.ur, lesson.en);
  document.querySelectorAll("#qaidaGrid button").forEach(b =>
    b.classList.toggle("on", +b.dataset.i === idx));
}
function qaidaStep(d) {
  const lesson = QAIDA_LESSONS.find(l=>l.id===qaidaState.lesson);
  const idx = Math.max(0, Math.min(lesson.items.length-1, qaidaState.idx + d));
  qaidaState.idx = idx; S.qaidaLast = { lesson: lesson.id, idx }; save();
  render();
  playQaida(lesson.items[idx][1]);
}
function qaidaMark(correct) {
  const { lesson: lid, idx } = qaidaState;
  S.qaidaMistakes = S.qaidaMistakes || {};
  if (correct) {
    if (S.qaidaMistakes[lid]) delete S.qaidaMistakes[lid][idx];
    S.qaidaDone[lid] = S.qaidaDone[lid] || {};
    if (!S.qaidaDone[lid][idx]) { S.qaidaDone[lid][idx] = true; addPoints(2); }
    save(); render();
    celebration(t("اگلا حرف","Next letter"), "qaidaStep(1)");
  } else {
    S.qaidaMistakes[lid] = S.qaidaMistakes[lid] || {};
    S.qaidaMistakes[lid][idx] = true; save(); render();
    toast(t("غلطی درج ہو گئی، آواز سن کر دوبارہ پڑھیں","Marked as mistake; listen and read again"));
    const lesson = QAIDA_LESSONS.find(l=>l.id===lid);
    playQaida(lesson.items[idx][1]);
  }
}
function qaidaMic() {
  const lesson = QAIDA_LESSONS.find(l=>l.id===qaidaState.lesson);
  const target = lesson.items[qaidaState.idx][0];
  const hint = $("qaidaHint");
  if (hint) hint.textContent = t("سن رہا ہوں… حرف پڑھیں","Listening… read the letter");
  listenOnce(heard => {
    const ok = normArabic(heard).includes(normArabic(target)) && normArabic(target);
    qaidaMark(!!ok);
  }, msg => { if (hint) hint.textContent = msg; });
}

/* --- recitation practice --- */
const normArabic = s => String(s || "")
  .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
  .replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
  .replace(/[^\u0621-\u064A\s]/g, " ").replace(/\s+/g, " ").trim();
function markWords(target, heard) {
  const tw = normArabic(target).split(" ").filter(Boolean);
  const hw = normArabic(heard).split(" ").filter(Boolean);
  const used = new Array(hw.length).fill(false);
  return tw.map(w => {
    let i = hw.findIndex((h, j) => !used[j] && h === w);
    if (i >= 0) { used[i] = true; return "good"; }
    i = hw.findIndex((h, j) => !used[j] && (h.includes(w) || w.includes(h)));
    if (i >= 0) { used[i] = true; return "mid"; }
    return hw.length ? "bad" : "skip";
  });
}
let recognition = null;
function listenOnce(onText, onError) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { onError(t("اس موبائل پر آواز جانچ دستیاب نہیں، خود نشان لگائیں", "Voice check is not available here; mark manually")); return; }
  recognition = new SR();
  recognition.lang = "ar-SA";
  recognition.interimResults = false;
  recognition.onresult = e => onText([...e.results].map(r => r[0].transcript).join(" "));
  recognition.onerror = () => onError(t("آواز سمجھ نہیں آئی، دوبارہ کوشش کریں یا خود نشان لگائیں", "Could not hear clearly; retry or mark manually"));
  try { recognition.start(); } catch (e) { onError(String(e)); }
}
function celebration(nextLabel, nextAction) {
  sheet(`<div class="center">
    <div class="celebrate-art">${icon("openbook",72)}</div>
    <div class="pill gold" style="font-size:1.3rem;padding:6px 26px">مَا شَاءَ ٱللَّٰهُ</div>
    <h2>${t("بہترین تلاوت!", "Beautiful recitation!")}</h2>
    <p class="muted">${t("ہر لفظ خوبصورتی سے پڑھا گیا۔", "Every word was read beautifully.")}</p>
    <button style="width:100%;padding:14px" onclick="closeSheet();${nextAction}">${esc(nextLabel)}</button>
    <p><button class="ghost small" onclick="closeSheet()">${t("بند کریں", "Close")}</button></p>
  </div>`);
}
