/* app-core.js — state, saved arrangement, language/appearance, data, audio.
   Design: preview day/night exactly. Config placeholders only:
   put Ali's own Supabase URL + publishable/anon key here when deploying.
   NEVER put a service-role key or any password in this file. */
const CONFIG = {
  SUPABASE_URL: "https://teredmyazlvxozjuiwuo.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_CihbJ_koKXTbxJJ5iwYhnQ_XT2_BksD",
  ADMIN_CODE_HASH: "" // optional: sha256 hex of admin code; empty = admin panel asks to set it locally
};
let SB = null;
try {
  if (window.supabase && !CONFIG.SUPABASE_URL.startsWith("PASTE_"))
    SB = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
} catch (e) { SB = null; }

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem("qpdu_" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("qpdu_" + k, JSON.stringify(v)); } catch {} }
};
let S = Object.assign({
  lang: "ur", theme: "system", qari: "ar.alafasy", script: "indopak",
  translation: true, fontSize: 100, brightness: 100, city: "Multan",
  points: 0, streak: 0, lastDay: "", qaidaDone: {}, qaidaMistakes: {}, qaidaLast: null, ayahDone: {},
  tasbih: {}, favourites: [], lastRead: null, resume: null
}, store.get("state", {}));
function save() { store.set("state", S); }
const isUr = () => S.lang === "ur";
const t = (ur, en) => isUr() ? ur : en;
function toast(msg) { const el = $("toast"); el.textContent = msg; el.hidden = false; clearTimeout(toast._h); toast._h = setTimeout(() => el.hidden = true, 3400); }
function sheet(html) { const el = $("sheet"); el.innerHTML = `<div class="box">${html}</div>`; el.hidden = false; el.onclick = e => { if (e.target === el) closeSheet(); }; }
function closeSheet() { $("sheet").hidden = true; $("sheet").innerHTML = ""; }
function applyTheme() {
  const dark = S.theme === "dark" || (S.theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.lang = S.lang;
  document.documentElement.dir = isUr() ? "rtl" : "ltr";
  $("appTitle").textContent = t("قرآن پاک ڈیجیٹل استاد", "Quran Pak Digital Ustad");
  $("appTag").textContent = t("سیکھیں • یاد کریں • عبادات کریں", "Learn • Memorise • Worship");
  $("themeBtn").innerHTML = icon(dark ? "sun" : "moon", 20);
}
$("themeBtn").onclick = () => { S.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; save(); applyTheme(); render(); };

const MADANI = new Set([2,3,4,5,8,9,13,22,24,33,47,48,49,55,57,58,59,60,61,62,63,64,65,66,76,98,99,110]);
const SURAHS = [[1, "سُورَةُ ٱلْفَاتِحَةِ", "Al-Faatiha", 7], [2, "سُورَةُ البَقَرَةِ", "Al-Baqara", 286], [3, "سُورَةُ آلِ عِمۡرَانَ", "Aal-i-Imraan", 200], [4, "سُورَةُ النِّسَاءِ", "An-Nisaa", 176], [5, "سُورَةُ المَائـِدَةِ", "Al-Maaida", 120], [6, "سُورَةُ الأَنۡعَامِ", "Al-An'aam", 165], [7, "سُورَةُ الأَعۡرَافِ", "Al-A'raaf", 206], [8, "سُورَةُ الأَنفَالِ", "Al-Anfaal", 75], [9, "سُورَةُ التَّوۡبَةِ", "At-Tawba", 129], [10, "سُورَةُ يُونُسَ", "Yunus", 109], [11, "سُورَةُ هُودٍ", "Hud", 123], [12, "سُورَةُ يُوسُفَ", "Yusuf", 111], [13, "سُورَةُ الرَّعۡدِ", "Ar-Ra'd", 43], [14, "سُورَةُ إِبۡرَاهِيمَ", "Ibrahim", 52], [15, "سُورَةُ الحِجۡرِ", "Al-Hijr", 99], [16, "سُورَةُ النَّحۡلِ", "An-Nahl", 128], [17, "سُورَةُ الإِسۡرَاءِ", "Al-Israa", 111], [18, "سُورَةُ الكَهۡفِ", "Al-Kahf", 110], [19, "سُورَةُ مَرۡيَمَ", "Maryam", 98], [20, "سُورَةُ طه", "Taa-Haa", 135], [21, "سُورَةُ الأَنبِيَاءِ", "Al-Anbiyaa", 112], [22, "سُورَةُ الحَجِّ", "Al-Hajj", 78], [23, "سُورَةُ المُؤۡمِنُونَ", "Al-Muminoon", 118], [24, "سُورَةُ النُّورِ", "An-Noor", 64], [25, "سُورَةُ الفُرۡقَانِ", "Al-Furqaan", 77], [26, "سُورَةُ الشُّعَرَاءِ", "Ash-Shu'araa", 227], [27, "سُورَةُ النَّمۡلِ", "An-Naml", 93], [28, "سُورَةُ القَصَصِ", "Al-Qasas", 88], [29, "سُورَةُ العَنكَبُوتِ", "Al-Ankaboot", 69], [30, "سُورَةُ الرُّومِ", "Ar-Room", 60], [31, "سُورَةُ لُقۡمَانَ", "Luqman", 34], [32, "سُورَةُ السَّجۡدَةِ", "As-Sajda", 30], [33, "سُورَةُ الأَحۡزَابِ", "Al-Ahzaab", 73], [34, "سُورَةُ سَبَإٍ", "Saba", 54], [35, "سُورَةُ فَاطِرٍ", "Faatir", 45], [36, "سُورَةُ يسٓ", "Yaseen", 83], [37, "سُورَةُ الصَّافَّاتِ", "As-Saaffaat", 182], [38, "سُورَةُ صٓ", "Saad", 88], [39, "سُورَةُ الزُّمَرِ", "Az-Zumar", 75], [40, "سُورَةُ غَافِرٍ", "Ghafir", 85], [41, "سُورَةُ فُصِّلَتۡ", "Fussilat", 54], [42, "سُورَةُ الشُّورَىٰ", "Ash-Shura", 53], [43, "سُورَةُ الزُّخۡرُفِ", "Az-Zukhruf", 89], [44, "سُورَةُ الدُّخَانِ", "Ad-Dukhaan", 59], [45, "سُورَةُ الجَاثِيَةِ", "Al-Jaathiya", 37], [46, "سُورَةُ الأَحۡقَافِ", "Al-Ahqaf", 35], [47, "سُورَةُ مُحَمَّدٍ", "Muhammad", 38], [48, "سُورَةُ الفَتۡحِ", "Al-Fath", 29], [49, "سُورَةُ الحُجُرَاتِ", "Al-Hujuraat", 18], [50, "سُورَةُ قٓ", "Qaaf", 45], [51, "سُورَةُ الذَّارِيَاتِ", "Adh-Dhaariyat", 60], [52, "سُورَةُ الطُّورِ", "At-Tur", 49], [53, "سُورَةُ النَّجۡمِ", "An-Najm", 62], [54, "سُورَةُ القَمَرِ", "Al-Qamar", 55], [55, "سُورَةُ الرَّحۡمَٰن", "Ar-Rahmaan", 78], [56, "سُورَةُ الوَاقِعَةِ", "Al-Waaqia", 96], [57, "سُورَةُ الحَدِيدِ", "Al-Hadid", 29], [58, "سُورَةُ المُجَادلَةِ", "Al-Mujaadila", 22], [59, "سُورَةُ الحَشۡرِ", "Al-Hashr", 24], [60, "سُورَةُ المُمۡتَحنَةِ", "Al-Mumtahana", 13], [61, "سُورَةُ الصَّفِّ", "As-Saff", 14], [62, "سُورَةُ الجُمُعَةِ", "Al-Jumu'a", 11], [63, "سُورَةُ المُنَافِقُونَ", "Al-Munaafiqoon", 11], [64, "سُورَةُ التَّغَابُنِ", "At-Taghaabun", 18], [65, "سُورَةُ الطَّلَاقِ", "At-Talaaq", 12], [66, "سُورَةُ التَّحۡرِيمِ", "At-Tahrim", 12], [67, "سُورَةُ المُلۡكِ", "Al-Mulk", 30], [68, "سُورَةُ القَلَمِ", "Al-Qalam", 52], [69, "سُورَةُ الحَاقَّةِ", "Al-Haaqqa", 52], [70, "سُورَةُ المَعَارِجِ", "Al-Ma'aarij", 44], [71, "سُورَةُ نُوحٍ", "Nooh", 28], [72, "سُورَةُ الجِنِّ", "Al-Jinn", 28], [73, "سُورَةُ المُزَّمِّلِ", "Al-Muzzammil", 20], [74, "سُورَةُ المُدَّثِّرِ", "Al-Muddaththir", 56], [75, "سُورَةُ القِيَامَةِ", "Al-Qiyaama", 40], [76, "سُورَةُ الإِنسَانِ", "Al-Insaan", 31], [77, "سُورَةُ المُرۡسَلَاتِ", "Al-Mursalaat", 50], [78, "سُورَةُ النَّبَإِ", "An-Naba", 40], [79, "سُورَةُ النَّازِعَاتِ", "An-Naazi'aat", 46], [80, "سُورَةُ عَبَسَ", "Abasa", 42], [81, "سُورَةُ التَّكۡوِيرِ", "At-Takwir", 29], [82, "سُورَةُ الانفِطَارِ", "Al-Infitaar", 19], [83, "سُورَةُ المُطَفِّفِينَ", "Al-Mutaffifin", 36], [84, "سُورَةُ الانشِقَاقِ", "Al-Inshiqaaq", 25], [85, "سُورَةُ البُرُوجِ", "Al-Burooj", 22], [86, "سُورَةُ الطَّارِقِ", "At-Taariq", 17], [87, "سُورَةُ الأَعۡلَىٰ", "Al-A'laa", 19], [88, "سُورَةُ الغَاشِيَةِ", "Al-Ghaashiya", 26], [89, "سُورَةُ الفَجۡرِ", "Al-Fajr", 30], [90, "سُورَةُ البَلَدِ", "Al-Balad", 20], [91, "سُورَةُ الشَّمۡسِ", "Ash-Shams", 15], [92, "سُورَةُ اللَّيۡلِ", "Al-Lail", 21], [93, "سُورَةُ الضُّحَىٰ", "Ad-Dhuhaa", 11], [94, "سُورَةُ الشَّرۡحِ", "Ash-Sharh", 8], [95, "سُورَةُ التِّينِ", "At-Tin", 8], [96, "سُورَةُ العَلَقِ", "Al-Alaq", 19], [97, "سُورَةُ القَدۡرِ", "Al-Qadr", 5], [98, "سُورَةُ البَيِّنَةِ", "Al-Bayyina", 8], [99, "سُورَةُ الزَّلۡزَلَةِ", "Az-Zalzala", 8], [100, "سُورَةُ العَادِيَاتِ", "Al-Aadiyaat", 11], [101, "سُورَةُ القَارِعَةِ", "Al-Qaari'a", 11], [102, "سُورَةُ التَّكَاثُرِ", "At-Takaathur", 8], [103, "سُورَةُ العَصۡرِ", "Al-Asr", 3], [104, "سُورَةُ الهُمَزَةِ", "Al-Humaza", 9], [105, "سُورَةُ الفِيلِ", "Al-Fil", 5], [106, "سُورَةُ قُرَيۡشٍ", "Quraish", 4], [107, "سُورَةُ المَاعُونِ", "Al-Maa'un", 7], [108, "سُورَةُ الكَوۡثَرِ", "Al-Kawthar", 3], [109, "سُورَةُ الكَافِرُونَ", "Al-Kaafiroon", 6], [110, "سُورَةُ النَّصۡرِ", "An-Nasr", 3], [111, "سُورَةُ المَسَدِ", "Al-Masad", 5], [112, "سُورَةُ الإِخۡلَاصِ", "Al-Ikhlaas", 4], [113, "سُورَةُ الفَلَقِ", "Al-Falaq", 5], [114, "سُورَةُ النَّاسِ", "An-Naas", 6]].map(a => ({ num: a[0], name: a[1], en: a[2], ayahs: a[3], madani: MADANI.has(a[0]) }));
const surahByNum = n => SURAHS[n - 1];
const QARIS = [
  ["ar.alafasy","مشاری راشد العفاسی","Mishary Rashid Alafasy",128],
  ["ar.abdulbasitmurattal","عبد الباسط عبد الصمد","Abdul Basit Abdul Samad",64],
  ["ar.husary","محمود خلیل الحصری","Mahmoud Khalil Al-Husary",128],
  ["ar.minshawi","محمد صدیق المنشاوی","Mohamed Siddiq El-Minshawi",128],
  ["ar.abdurrahmaansudais","عبد الرحمن السدیس","Abdurrahman As-Sudais",64],
  ["ar.saoodshuraym","سعود الشریم","Saud Ash-Shuraim",64],
  ["ar.ahmedajamy","احمد بن علی العجمی","Ahmed ibn Ali Al-Ajamy",128],
  ["ar.hudhaify","علی الحذیفی","Ali Al-Hudhaify",128],
  ["ar.mahermuaiqly","ماہر المعیقلی","Maher Al-Muaiqly",128],
  ["ar.shaatree","ابو بکر الشاطری","Abu Bakr Ash-Shatri",128]
].map(a => ({ id: a[0], name: a[1], en: a[2], bitrate: a[3] }));
const qari = () => QARIS.find(q => q.id === S.qari) || QARIS[0];
function globalAyah(surah, ayah) { let g = ayah; for (const s of SURAHS) { if (s.num === surah) break; g += s.ayahs; } return g; }
const ayahAudio = (surah, ayah) => `https://cdn.islamic.network/quran/audio/${qari().bitrate}/${qari().id}/${globalAyah(surah, ayah)}.mp3`;

/* Quran text editions (verified sources used in preview):
   Indo-Pak: api.quran.com text_indopak_nastaleeq; Uthmani: text_uthmani;
   Tajweedi: AlQuran Cloud quran-tajweed. Urdu translation:
   آسان ترجمۂ قرآن — مفتی محمد تقی عثمانی (urd-muhammadtaqiusm edition). */
const cache = {};
async function fetchJson(url) {
  if (cache[url]) return cache[url];
  const r = await fetch(url); if (!r.ok) throw new Error("network " + r.status);
  const j = await r.json(); cache[url] = j; return j;
}
async function surahText(num, script) {
  if (script === "tajweed") {
    const j = await fetchJson(`https://api.alquran.cloud/v1/surah/${num}/quran-tajweed`);
    return j.data.ayahs.map(a => ({ n: a.numberInSurah, text: a.text, page: a.page, juz: a.juz }));
  }
  const field = script === "uthmani" ? "text_uthmani" : "text_indopak";
  const j = await fetchJson(`https://api.quran.com/api/v4/verses/by_chapter/${num}?per_page=300&fields=text_uthmani,text_indopak`);
  return j.verses.map(v => ({ n: v.verse_number, text: v[field] || v.text_uthmani || v.text_indopak || "", page: v.page_number, juz: v.juz_number, ruku: v.ruku_number }));
}
async function surahTranslation(num) {
  const j = await fetchJson(`https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/urd-muhammadtaqiusm/${num}.json`);
  const arr = j.chapter || j.verses || [];
  return arr.map(v => v.text || v.translation || "");
}
function tajweedHtml(text) {
  // AlQuran Cloud tajweed markup: [h:..[ [n[ etc. Colour the rule letters.
  const colours = { h: "#2563eb", n: "#ea580c", q: "#dc2626", p: "#9333ea", m: "#16a34a", l: "#0d9488", s: "#64748b" };
  return esc(text).replace(/\[([a-z])(?::\d+)?\[([^\]]*)\]/g, (m, r, inner) =>
    `<span style="color:${colours[r] || "inherit"};font-weight:700">${inner}</span>`);
}

/* Thin player strip (56px), no qari name, as approved. */
const Player = {
  audio: new Audio(), surah: 1, ayah: 1, playing: false, onAyah: null,
  play(surah, ayah) {
    this.surah = surah; this.ayah = ayah;
    this.audio.src = ayahAudio(surah, ayah);
    this.audio.play().then(() => { this.playing = true; this.draw(); }).catch(() => toast(t("آواز کے لیے انٹرنیٹ آن کریں", "Turn on internet for audio")));
    this.draw();
    S.lastRead = { surah, ayah }; save();
    if (this.onAyah) this.onAyah(surah, ayah);
  },
  toggle() { if (this.audio.paused) { this.audio.play().catch(()=>{}); this.playing = true; } else { this.audio.pause(); this.playing = false; } this.draw(); },
  step(d) { let a = this.ayah + d, s = this.surah;
    if (a < 1) { s = Math.max(1, s - 1); a = surahByNum(s).ayahs; }
    if (a > surahByNum(s).ayahs) { s = Math.min(114, s + 1); a = 1; }
    this.play(s, a); },
  draw() {
    const el = $("player"); el.hidden = false;
    const s = surahByNum(this.surah);
    el.innerHTML = `<span class="player-avatar">${icon("book",18)}</span><span class="ttl">${esc(isUr() ? s.name : s.en)} · ${t("آیت", "Ayah")} <span class="num">${this.ayah}</span></span>
      <button onclick="Player.step(-1)" aria-label="Previous">${icon("prev",18)}</button>
      <button class="main" onclick="Player.toggle()" aria-label="Play/Pause">${icon(this.playing && !this.audio.paused ? "pause" : "play",18)}</button>
      <button onclick="Player.step(1)" aria-label="Next">${icon("next",18)}</button>
      <button onclick="Player.close()" aria-label="Close">${icon("close",16)}</button>`;
  },
  close() { this.audio.pause(); this.playing = false; $("player").hidden = true; }
};
Player.audio.addEventListener("ended", () => Player.step(1));
Player.audio.addEventListener("pause", () => { Player.playing = false; if (!$("player").hidden) Player.draw(); });
Player.audio.addEventListener("play", () => { Player.playing = true; Player.draw(); });

function addPoints(n) {
  S.history = S.history || {}; const hk = new Date().toISOString().slice(0,10); S.history[hk] = (S.history[hk]||0) + n;
  S.points += n;
  const today = new Date().toDateString();
  if (S.lastDay !== today) { S.streak = (S.lastDay === new Date(Date.now() - 864e5).toDateString()) ? S.streak + 1 : 1; S.lastDay = today; }
  save();
}

/* Original SVG icons (no emoji) + Hijri date (Umm al-Qura, Urdu months). */
const ICON_PATHS = {
  learn:'<path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/>',
  read:'<path d="M12 6c-2-1.6-4.8-2-8-2v14c3.2 0 6 .4 8 2 2-1.6 4.8-2 8-2V4c-3.2 0-6 .4-8 2Z"/><path d="M12 6v14"/>',
  mosque:'<path d="M12 3c2.5 2 4 3.6 4 6H8c0-2.4 1.5-4 4-6Z"/><path d="M5 21v-8h14v8"/><path d="M3 21h18"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/><path d="M5 13V7M19 13V7"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  tasbih:'<circle cx="12" cy="12" r="7.5" stroke-dasharray="0.1 4.6" stroke-width="3.4"/><path d="M12 19.5V22"/>',
  dua:'<path d="M7 21c-1.8-3.4-2-7.5-.5-11 .4-1 1.8-.8 2.1.2l.8 2.6c.6-2.4 1.4-4.6 2.6-6.3.5-.8 1.7-.4 1.7.6V21"/><path d="M17 21c1.8-3.4 2-7.5.5-11-.4-1-1.8-.8-2.1.2l-.8 2.6c-.6-2.4-1.4-4.6-2.6-6.3-.5-.8-1.7-.4-1.7.6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M15.5 13.2a3.4 3.4 0 1 0 1.6 4.6 4.2 4.2 0 0 1-1.6-4.6Z"/>',
  teacher:'<circle cx="12" cy="8" r="3.6"/><path d="M5 21c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4"/>',
  book:'<path d="M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1Z"/><path d="M4 18a2 2 0 0 1 2-2h13"/><path d="M12 7l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2L8.8 9.3 11 9l1-2Z"/>',
  openbook:'<path d="M12 6c-2-1.6-4.8-2-8-2v14c3.2 0 6 .4 8 2 2-1.6 4.8-2 8-2V4c-3.2 0-6 .4-8 2Z"/><path d="M12 6v14M7 8.5c1.2-.1 2.3.1 3.2.6M7 12c1.2-.1 2.3.1 3.2.6M17 8.5c-1.2-.1-2.3.1-3.2.6M17 12c-1.2-.1-2.3.1-3.2.6"/>',
  play:'<path d="M7 4.5v15l13-7.5-13-7.5Z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M7 4h3.4v16H7zM13.6 4H17v16h-3.4z" fill="currentColor" stroke="none"/>',
  prev:'<path d="M6 5v14M19 5l-9 7 9 7V5Z" fill="currentColor" stroke="none"/>',
  next:'<path d="M18 5v14M5 5l9 7-9 7V5Z" fill="currentColor" stroke="none"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8 3.8c0 5.7-8 10.7-8 10.7Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>',
  flame:'<path d="M12 3c.6 3.2-.8 4.8-2.1 6.3C8.6 10.8 8 12 8 13.6A4.4 4.4 0 0 0 12.4 18 4.6 4.6 0 0 0 17 13.4c0-1.6-.7-3-1.6-4.2-.4 1-1 1.7-1.9 2.2.3-2.8-.3-5.7-1.5-8.4Z"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7l-5.4 2.9 1.1-6L3.2 9.4l6.1-.8L12 3Z"/>',
  check:'<path d="m4.5 12.5 5 5L19.5 7"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  kaaba:'<path d="M4 8 12 4l8 4v11H4V8Z"/><path d="M4 8l8 4 8-4M12 12v11"/><path d="M4 12.5l8 4 8-4" stroke-width="3"/>'
};
const icon = (name, size) => `<svg class="ic-svg" width="${size||22}" height="${size||22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]||""}</svg>`;
const HIJRI_MONTHS_UR = ["محرم","صفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب","شعبان","رمضان","شوال","ذوالقعدہ","ذوالحجہ"];
const HIJRI_MONTHS_EN = ["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Ula","Jumada al-Akhirah","Rajab","Sha'ban","Ramadan","Shawwal","Dhu al-Qa'dah","Dhu al-Hijjah"];
function hijriParts(date) {
  try {
    const p = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {day:"numeric",month:"numeric",year:"numeric"}).formatToParts(date||new Date());
    const g = k => +(p.find(x=>x.type===k)||{}).value;
    return {day:g("day"), month:g("month"), year:g("year")};
  } catch(e) { return null; }
}
function hijriDate(date) {
  const h = hijriParts(date); if (!h) return "";
  return isUr() ? `${h.day} ${HIJRI_MONTHS_UR[h.month-1]} ${h.year}ھ`
                : `${h.day} ${HIJRI_MONTHS_EN[h.month-1]} ${h.year} AH`;
}
function gregDate(date) {
  return (date||new Date()).toLocaleDateString(isUr()?"ur-PK":"en-GB",{day:"numeric",month:"long",year:"numeric"});
}
const NAV = [
  ["learn", "learn", "سیکھیں", "Learning"], ["read", "read", "پڑھیں", "Reading"],
  ["ibadaat", "mosque", "عبادات", "Ibadaat"], ["progress", "chart", "پیش رفت", "Progress"],
  ["settings", "gear", "ترتیبات", "Settings"]
];
let route = { tab: "learn", view: "home", arg: null };
function go(tab, view, arg) { route = { tab, view: view || "home", arg: arg ?? null }; render(); scrollTo(0, 0); }
function boot() { applyTheme(); render(); }
