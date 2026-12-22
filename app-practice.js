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
function qaidaLessonHtml(lesson) {
  const done = S.qaidaDone[lesson.id] || {};
  return `<button class="ghost small" onclick="go('learn','home')">← ${t("واپس", "Back")}</button>
  <div class="card center">
    <div class="qaida-letter" id="qaidaBig">${esc(lesson.mark)}</div>
    <h2>${t(lesson.ur, lesson.en)}</h2>
    <p class="muted">${t("نیچے والے خانے کو دبائیں، آواز خود چلے گی", "Tap a box below and the voice plays")}</p>
    <div class="lettergrid">
      ${lesson.items.map(([ch, file], i) =>
        `<button class="${done[i] ? "on" : ""}" onclick="qaidaTap(${lesson.id},${i},'${esc(ch)}','${file}')">${esc(ch)}</button>`).join("")}
    </div>
    <div class="progress" style="margin:10px 0"><i style="width:${lesson.items.length?Object.keys(done).length/lesson.items.length*100:0}%"></i></div>
    <p><span class="pill gold">${t("مکمل", "Done")} <span class="num">${Object.keys(done).length}/${lesson.items.length}</span></span></p>
  </div>`;
}
function qaidaTap(lessonId, idx, ch, file) {
  $("qaidaBig").textContent = ch;
  playQaida(file);
  S.qaidaDone[lessonId] = S.qaidaDone[lessonId] || {};
  if (!S.qaidaDone[lessonId][idx]) { S.qaidaDone[lessonId][idx] = true; addPoints(1); }
  save();
  setTimeout(render, 60);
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
