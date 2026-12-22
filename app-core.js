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
  points: 0, streak: 0, lastDay: "", qaidaDone: {}, ayahDone: {},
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
  $("themeBtn").textContent = dark ? "☀" : "☾";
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
  const field = script === "uthmani" ? "text_uthmani" : "text_indopak_nastaleeq";
  const j = await fetchJson(`https://api.quran.com/api/v4/quran/verses/indopak?chapter_number=${num}&fields=${field}`);
  return j.verses.map((v, i) => ({ n: i + 1, text: v[field] || v.text_indopak_nastaleeq || "", page: v.page_number, juz: v.juz_number }));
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
    el.innerHTML = `<span class="ttl">${esc(isUr() ? s.name : s.en)} · ${t("آیت", "Ayah")} <span class="num">${this.ayah}</span></span>
      <button onclick="Player.step(-1)" aria-label="Previous">⏮</button>
      <button class="main" onclick="Player.toggle()" aria-label="Play/Pause">${this.playing && !this.audio.paused ? "⏸" : "▶"}</button>
      <button onclick="Player.step(1)" aria-label="Next">⏭</button>
      <button onclick="Player.close()" aria-label="Close">✕</button>`;
  },
  close() { this.audio.pause(); this.playing = false; $("player").hidden = true; }
};
Player.audio.addEventListener("ended", () => Player.step(1));
Player.audio.addEventListener("pause", () => { Player.playing = false; if (!$("player").hidden) Player.draw(); });
Player.audio.addEventListener("play", () => { Player.playing = true; Player.draw(); });

function addPoints(n) {
  S.points += n;
  const today = new Date().toDateString();
  if (S.lastDay !== today) { S.streak = (S.lastDay === new Date(Date.now() - 864e5).toDateString()) ? S.streak + 1 : 1; S.lastDay = today; }
  save();
}
const NAV = [
  ["learn", "🎓", "سیکھیں", "Learning"], ["read", "📖", "پڑھیں", "Reading"],
  ["ibadaat", "🕌", "عبادات", "Ibadaat"], ["progress", "📊", "پیش رفت", "Progress"],
  ["settings", "⚙️", "ترتیبات", "Settings"]
];
let route = { tab: "learn", view: "home", arg: null };
function go(tab, view, arg) { route = { tab, view: view || "home", arg: arg ?? null }; render(); scrollTo(0, 0); }
function boot() { applyTheme(); render(); }
