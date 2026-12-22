/* app-views.js — five sections: سیکھیں / پڑھیں / عبادات / پیش رفت / ترتیبات.
   Approved preview design, small buttons, Makki/Madani pictures, thin
   player, ornate mushaf border. Everything free. */
const COLOURS = ["#0E7C86", "#19B8C9", "#0b6e5d", "#c9a227", "#0E7C86", "#12879b", "#a8842a", "#0d9488"];
const colourFor = n => COLOURS[(n - 1) % COLOURS.length];
function render() {
  applyTheme();
  document.body.classList.toggle("immersive", route.view === "mushaf" || route.view === "qaidaLesson" || route.view === "qaidaIntro" || route.view === "ayah");
  $("bottomNav").innerHTML = NAV.map(([id, ic, ur, en]) =>
    `<button class="${route.tab === id ? "on" : ""}" onclick="go('${id}','home')"><span class="ic">${icon(ic,22)}</span>${t(ur, en)}</button>`).join("");
  const views = {
    home: route.tab === "learn" ? homeHtml : route.tab === "read" ? readingListHtml
      : route.tab === "ibadaat" ? ibadaatHtml : route.tab === "progress" ? progressHtml : settingsHtml,
    qaidaHome: qaidaHomeHtml,
    qaidaIntro: () => qaidaIntroHtml(QAIDA_LESSONS.find(l => l.id === route.arg)),
    qaidaLesson: () => qaidaLessonHtml(QAIDA_LESSONS.find(l => l.id === route.arg)),
    quranList: quranListHtml, ayah: ayahHtml, mushaf: mushafHtml,
    teachers: teachersHtml, account: accountHtml, admin: adminHtml,
    prayer: prayerHtml, qibla: qiblaHtml, tasbih: tasbihHtml, dua: duaHtml, calendar: calendarHtml
  };
  $("app").innerHTML = (views[route.view] || views.home)();
  if (route.view === "mushaf") loadMushaf();
  if (route.view === "ayah") loadAyah();
  if (route.view === "prayer") loadPrayer();
  if (route.view === "qibla") initQibla();
  if (route.view === "home" && route.tab === "ibadaat") loadVerse();
  if (route.view === "home" && route.tab === "learn") { loadVerse(); loadHomePrayer(); }
}
function surahCard(s, buttons) {
  return `<div class="card surah" style="--c:${colourFor(s.num)}">
    <img class="place" src="assets/${s.madani ? "madinah" : "makkah"}.webp" alt="">
    <div class="badge"><span>${s.num}</span></div>
    <div class="grow surah-meta"><b class="surah-name" style="color:${colourFor(s.num)}">${esc(s.name)}</b>
      <span class="muted surah-sub"><span class="en">${esc(s.en)}</span> · <span class="num">${s.ayahs}</span> ${t("آیات", "Ayahs")} · ${s.madani ? t("مدنی", "Madani") : t("مکی", "Makki")}</span></div>
    <div class="surah-btns">${buttons}</div></div>`;
}
function verseCardHtml() {
  return `<div class="card verse-card"><span class="vc vc-tl"></span><span class="vc vc-tr"></span><span class="vc vc-bl"></span><span class="vc vc-br"></span>
    <div class="center"><span class="pill gold">${icon("star",14)} ${t("آیتِ روز", "Verse of the Day")} ${icon("star",14)}</span></div>
    <div id="verseBody" class="center"><p class="muted">${t("لوڈ ہو رہی ہے…", "Loading…")}</p></div></div>`;
}
async function loadVerse() {
  const el = $("verseBody"); if (!el) return;
  try {
    const [txt, tr] = await Promise.all([surahText(2, "uthmani"), surahTranslation(2)]);
    el.innerHTML = `<p class="quran" style="font-size:1.5rem">${esc(txt[5].text)}</p>
      <p>${esc(tr[5] || "")}</p>
      <p class="muted">${t("سورۃ البقرہ، آیت 6 · آسان ترجمۂ قرآن — مفتی محمد تقی عثمانی", "Al-Baqara 6 · Asan Tarjuma — Mufti Muhammad Taqi Usmani")}</p>
      <button class="small" onclick="go('learn','ayah',{surah:2,ayah:6})">${t("یہ آیت سیکھیں", "Learn Ayat")}</button>`;
  } catch (e) { el.innerHTML = `<p class="muted">${t("آیت کے لیے انٹرنیٹ آن کریں", "Turn on internet for the verse")}</p>`; }
}

/* Large original book artwork for home tiles (upper zone, title below):
   open book on a rehal for Qaida, closed green Quran for Quran Majeed. */
function bookArt(kind) {
  if (kind === "open") return `<svg class="book-art" viewBox="0 0 160 110" aria-hidden="true">
    <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF2"/><stop offset="1" stop-color="#F3E3B8"/></linearGradient>
    <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B07A2E"/><stop offset="1" stop-color="#7A4E16"/></linearGradient></defs>
    <ellipse cx="80" cy="30" rx="58" ry="24" fill="rgba(239,208,138,.35)"/>
    <path d="M80 26C64 14 42 11 24 16v52c18-5 40-2 56 10 16-12 38-15 56-10V16c-18-5-40-2-56 10Z" fill="url(#pg)" stroke="#D4A94E" stroke-width="2.5"/>
    <path d="M80 26v52" stroke="#D4A94E" stroke-width="2"/>
    <g stroke="#0E7C86" stroke-width="2.2" stroke-linecap="round" opacity=".75">
      <path d="M34 28c12-3 24-2 36 4M34 40c12-3 24-2 36 4M34 52c12-3 24-2 36 4"/>
      <path d="M126 28c-12-3-24-2-36 4M126 40c-12-3-24-2-36 4M126 52c-12-3-24-2-36 4"/></g>
    <path d="M38 104 74 76h12l36 28M122 104 86 76H74L38 104" fill="none" stroke="url(#wd)" stroke-width="7" stroke-linecap="round"/>
    <path d="M30 82h100" stroke="url(#wd)" stroke-width="6" stroke-linecap="round"/></svg>`;
  return `<svg class="book-art" viewBox="0 0 160 110" aria-hidden="true">
    <defs><linearGradient id="cv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0E7C5B"/><stop offset="1" stop-color="#064E3B"/></linearGradient></defs>
    <ellipse cx="80" cy="34" rx="56" ry="26" fill="rgba(25,184,201,.30)"/>
    <g transform="rotate(-7 80 55)">
      <rect x="42" y="12" width="78" height="88" rx="8" fill="#FFF6DC"/>
      <rect x="36" y="8" width="80" height="90" rx="9" fill="url(#cv)" stroke="#D4A94E" stroke-width="3"/>
      <rect x="44" y="16" width="64" height="74" rx="6" fill="none" stroke="#EFD08A" stroke-width="1.8"/>
      <circle cx="76" cy="45" r="17" fill="none" stroke="#EFD08A" stroke-width="2.4"/>
      <path d="M84 34a13 13 0 1 0 6 16 10.5 10.5 0 1 1-6-16Z" fill="#EFD08A"/>
      <path d="M58 74h36M64 82h24" stroke="#EFD08A" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M104 98v-24l6 6 6-6v24" fill="#C0392B"/></g></svg>`;
}
function homeSearch(q) {
  q = String(q || "").trim().toLowerCase(); if (!q) return;
  const s = SURAHS.find(x => x.en.toLowerCase().includes(q) || x.name.includes(q) || String(x.num) === q);
  if (s) go("read", "mushaf", { surah: s.num, ayah: 1 });
  else toast(t("سورت نہیں ملی", "Surah not found"));
}
async function loadHomePrayer() {
  const el = $("homePrayer"); if (!el) return;
  try {
    const j = await fetchJson(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(S.city)}&country=Pakistan&method=1`);
    const tm = j.data.timings;
    const rows = [["Fajr","فجر"],["Sunrise","طلوعِ آفتاب"],["Dhuhr","ظہر"],["Asr","عصر"],["Maghrib","مغرب"],["Isha","عشاء"]];
    const toMin = v => { const [h,m] = String(v).split(":").map(Number); return h*60+m; };
    const now = new Date(), mins = now.getHours()*60+now.getMinutes();
    let next = rows[0], nextIn = toMin(tm.Fajr)+1440-mins, prevMin = toMin(tm.Isha)-1440;
    for (const r of rows) { if (toMin(tm[r[0]]) <= mins) prevMin = toMin(tm[r[0]]); }
    for (const r of rows) { if (toMin(tm[r[0]]) > mins) { next = r; nextIn = toMin(tm[r[0]])-mins; break; } }
    const span = Math.max(1, (mins+nextIn)-prevMin), pct = Math.min(100, Math.max(0, Math.round(100*(mins-prevMin)/span)));
    const hh = Math.floor(nextIn/60), mm = nextIn%60;
    const left = isUr() ? `${hh?hh+" گھنٹے ":""}${mm} منٹ باقی` : `${hh?hh+"h ":""}${mm}m left`;
    el.innerHTML = `<span class="np-mosque">${icon("mosque",40)}</span>
      <span class="np-main"><small>${t("اگلی نماز","Next prayer")}</small><b>${t(next[1],next[0])}</b>
      <span class="np-left">${esc(left)}</span>
      <span class="progress np-bar"><i style="width:${pct}%"></i></span></span>
      <span class="np-time num">${esc(tm[next[0]])}</span>`;
  } catch (e) { el.innerHTML = `<span class="np-mosque">${icon("mosque",40)}</span>
    <span class="np-main"><small>${t("اگلی نماز","Next prayer")}</small><b>${t("انٹرنیٹ آن کریں","Turn on internet")}</b></span>`; }
}
function homeHtml() {
  const name = me ? me.name : t("مہمان طالب علم", "Guest student");
  const hijri = hijriDate();
  const qaidaPct = Math.round(100 * Object.values(S.qaidaDone).reduce((a, d) => a + Object.keys(d).length, 0) /
    QAIDA_LESSONS.reduce((a, l) => a + l.items.length, 0));
  return `
  <div class="home-head"><span class="home-avatar">${icon("teacher",26)}</span>
    <div class="grow home-name"><h2>${esc(name)}</h2>
    <div class="muted">${esc(gregDate())} · ${esc(hijri)}</div></div>
    <span class="pill gold">${icon("star",14)} <span class="num">${S.points}</span></span>
    <span class="pill flame">${icon("flame",15)} <span class="num">${S.streak}</span></span></div>
  <div class="home-search"><input id="homeSearchInput" placeholder="${t("تلاوت، سورت یا سبق تلاش کریں…","Search recitation, surah or lesson…")}"
    onkeydown="if(event.key==='Enter')homeSearch(this.value)">
    <button class="small" onclick="homeSearch(document.getElementById('homeSearchInput').value)" aria-label="Search">${icon("compass",16)}</button></div>
  <div class="hero"><div class="hero-flex"><svg class="hero-scene" viewBox="0 0 360 120" aria-hidden="true">
      <defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8c877"/><stop offset="1" stop-color="#c9a227"/></linearGradient></defs>
      <circle cx="52" cy="26" r="2" fill="#fff" opacity=".8"/><circle cx="310" cy="20" r="2" fill="#fff" opacity=".7"/><circle cx="262" cy="42" r="1.6" fill="#fff" opacity=".6"/><circle cx="104" cy="16" r="1.6" fill="#fff" opacity=".6"/>
      <path d="M196 18a30 30 0 1 0 18 44 24 24 0 1 1-18-44Z" fill="url(#hg)"/>
      <g stroke="url(#hg)" fill="none" stroke-width="2.4"><path d="M292 14v10"/><path d="M280 34c0-6 5-10 12-10s12 4 12 10l-3 26h-18l-3-26Z"/><path d="M283 60h18M286 66h12"/></g>
      <circle cx="292" cy="44" r="6" fill="#ffe9a8" opacity=".9"/>
      <g fill="#0a2c44"><path d="M0 120v-26h34V74h10v-14l7-10 7 10v14h26v-8c10-14 24-20 40-20s30 6 40 20v8h30V60l7-10 7 10v34h30v-16h16v16h34v26Z"/></g>
      <g fill="#ffd97a"><rect x="116" y="88" width="7" height="12" rx="3"/><rect x="140" y="88" width="7" height="12" rx="3"/><rect x="164" y="88" width="7" height="12" rx="3"/><rect x="48" y="66" width="5" height="9" rx="2"/><rect x="198" y="66" width="5" height="9" rx="2"/></g>
      <path d="M124 46c6-8 14-12 24-12" stroke="url(#hg)" stroke-width="2.4" fill="none"/>
    </svg>
    <div class="hero-text"><h1>${t("قرآن پاک ڈیجیٹل استاد", "Quran Pak Digital Ustad")}</h1>
    <div class="tag">${t("سیکھیں • یاد کریں • عبادات کریں", "Learn • Memorise • Worship")}</div></div></div></div>
  <div class="card next-prayer" id="homePrayer" onclick="go('ibadaat','prayer')">
    <span class="np-mosque">${icon("mosque",40)}</span>
    <span class="np-main"><small>${t("اگلی نماز","Next prayer")}</small><b>${t("لوڈ ہو رہی ہے…","Loading…")}</b></span></div>
  <div class="grid2" style="margin-top:12px">
    <div class="tile book-tile" onclick="go('learn','qaidaHome')"><div class="art tile-qaida">${bookArt("open")}</div>
      <b>${t("نورانی قاعدہ", "Noorani Qaida")}</b><small class="muted">${t("حروف اور مخارج", "Letters & makhraj")} · <span class="num">${qaidaPct}%</span></small></div>
    <div class="tile book-tile" onclick="go('learn','quranList')"><div class="art tile-quran">${bookArt("closed")}</div>
      <b>${t("قرآن مجید", "Quran Majeed")}</b><small class="muted">${t("سنیں اور پڑھیں", "Listen & read")}</small></div>
  </div>
  ${S.resume ? `<div class="card row"><div class="grow"><b>${t("جاری رکھیں", "Resume")}</b><br>
    <span class="muted">${esc(surahByNum(S.resume.surah).name)} · ${t("آیت", "Ayah")} ${S.resume.ayah}</span></div>
    <button class="small" onclick="go('learn','ayah',{surah:${S.resume.surah},ayah:${S.resume.ayah}})">${t("جاری", "Continue")}</button></div>` : ""}
  ${verseCardHtml()}
  <div class="card row"><div class="grow"><b>${t("تصدیق شدہ استاد تلاش کریں", "Find a verified teacher")}</b><br>
    <span class="muted">${t("سب کچھ مفت ہے", "Everything is free")}</span></div>
    <button class="small" onclick="go('learn','teachers')">${t("استاد", "Teachers")}</button></div>
  <div class="card row"><div class="lesson-medal" style="--c:#0E7C86">ا</div>
    <div class="grow"><b>${t("نورانی قاعدہ","Noorani Qaida")}</b><br>
    <span class="muted">${t("مجموعی پیش رفت","Overall progress")} <span class="num">${qaidaPct}%</span> · ${t("غلطیاں","Mistakes")} <span class="num">${qaidaMistakeList().length}</span></span>
    <div class="progress lesson-bar"><i style="width:${qaidaPct}%"></i></div></div>
    <button class="small" onclick="go('learn','qaidaHome')">${t("کھولیں","Open")}</button></div>`;
}
function quranListHtml() {
  return `<button class="ghost small" onclick="go('learn','home')">← ${t("واپس", "Back")}</button>
  <h2>${t("قرآن سیکھیں", "Learn Quran")}</h2>
  <input id="surahSearch" placeholder="${t("سورت تلاش کریں، نام یا نمبر", "Search surah, name or number")}" oninput="filterSurahs(this.value)">
  <div id="surahList">${SURAHS.map(s => surahCard(s,
    `<button class="small" onclick="go('learn','ayah',{surah:${s.num},ayah:1})">${t("شروع", "Start")}</button>`)).join("")}</div>`;
}
function filterSurahs(q) {
  q = q.trim().toLowerCase();
  $("surahList").innerHTML = SURAHS.filter(s => !q || s.en.toLowerCase().includes(q) || s.name.includes(q) || String(s.num) === q)
    .map(s => surahCard(s, `<button class="small" onclick="go('learn','ayah',{surah:${s.num},ayah:1})">${t("شروع", "Start")}</button>`)).join("");
}
let ayahState = { surah: 1, ayah: 1, text: "", translation: "", marks: null };
function ayahHtml() {
  ayahState.surah = route.arg.surah; ayahState.ayah = route.arg.ayah; ayahState.marks = null;
  const s = surahByNum(ayahState.surah);
  return `<button class="ghost small" onclick="go('learn','quranList')">← ${t("واپس", "Back")}</button>
  <div class="card center">
    <h2>${esc(s.name)}</h2>
    <div class="muted">${t("آیت", "Ayah")} <span class="num">${ayahState.ayah}/${s.ayahs}</span></div>
    <div id="ayahBody"><p class="muted">${t("لوڈ ہو رہی ہے…", "Loading…")}</p></div>
    <div class="row" style="justify-content:center;margin:10px 0">
      <button class="small ghost" onclick="Player.play(${ayahState.surah},${ayahState.ayah})">${icon("play",15)} ${t("قاری سنیں", "Listen")}</button>
      <button class="small ghost" onclick="stepAyah(-1)">${icon("prev",15)} ${t("پچھلی", "Previous")}</button>
      <button class="small ghost" onclick="stepAyah(1)">${t("اگلی", "Next")} ${icon("next",15)}</button>
    </div>
    <button class="mic" onclick="practiceMic()" aria-label="Microphone">${icon("mic",34)}</button>
    <p class="muted">${t("مائیک دبا کر آیت پڑھیں", "Tap the mic and recite the ayah")}</p>
    <div id="practiceResult"></div>
    <button class="ghost small" onclick="manualMark()">${t("خود نشان لگائیں", "Mark manually")}</button>
  </div>`;
}
async function loadAyah() {
  try {
    const [txt, tr] = await Promise.all([surahText(ayahState.surah, "uthmani"), surahTranslation(ayahState.surah)]);
    ayahState.text = txt[ayahState.ayah - 1].text;
    ayahState.translation = tr[ayahState.ayah - 1] || "";
    S.resume = { surah: ayahState.surah, ayah: ayahState.ayah }; save();
    drawAyah();
  } catch (e) { $("ayahBody").innerHTML = `<p class="muted">${t("قرآن متن کے لیے انٹرنیٹ آن کریں", "Turn on internet for Quran text")}</p>`; }
}
function drawAyah() {
  const words = ayahState.text.split(/\s+/).filter(Boolean);
  $("ayahBody").innerHTML = `<p class="quran center">${words.map((w, i) =>
    `<span class="word ${ayahState.marks ? ayahState.marks[i] || "" : ""}" onclick="Player.play(${ayahState.surah},${ayahState.ayah})">${esc(w)}</span>`).join(" ")}</p>
    <p>${esc(ayahState.translation)}</p>
    <p class="muted">${t("آسان ترجمۂ قرآن — مفتی محمد تقی عثمانی", "Asan Tarjuma — Mufti Muhammad Taqi Usmani")}</p>`;
}
function stepAyah(d) {
  let a = ayahState.ayah + d, s = ayahState.surah;
  if (a < 1) { s = Math.max(1, s - 1); a = surahByNum(s).ayahs; }
  if (a > surahByNum(s).ayahs) { s = Math.min(114, s + 1); a = 1; }
  go("learn", "ayah", { surah: s, ayah: a });
}
function practiceMic() {
  $("practiceResult").innerHTML = `<p class="muted">${t("سن رہا ہوں… پڑھیں", "Listening… recite")}</p>`;
  listenOnce(heard => {
    ayahState.marks = markWords(ayahState.text, heard);
    drawAyah();
    const allGood = ayahState.marks.every(m => m === "good");
    if (allGood) {
      S.ayahDone[`${ayahState.surah}:${ayahState.ayah}`] = true; addPoints(10); save();
      celebration(t("اگلی آیت", "Next ayah"), "stepAyah(1)");
    } else {
      $("practiceResult").innerHTML = `<p><span class="pill" style="background:rgba(34,197,94,.3)">${t("درست", "Correct")}</span>
        <span class="pill" style="background:rgba(245,158,11,.3)">${t("درمیانہ", "Medium")}</span>
        <span class="pill" style="background:rgba(220,38,38,.25)">${t("غلط — دبا کر مشق کریں", "Wrong — tap to practise")}</span>
        <span class="pill" style="background:rgba(139,92,246,.25)">${t("چھوٹ گیا", "Skipped")}</span></p>`;
    }
  }, err => { $("practiceResult").innerHTML = `<p class="muted">${esc(err)}</p>`; });
}
function manualMark() {
  sheet(`<h3>${t("خود نشان لگائیں", "Mark manually")}</h3>
    <p>${t("کیا آیت درست پڑھی گئی؟", "Was the ayah read correctly?")}</p>
    <button style="width:100%;padding:13px" onclick="closeSheet();manualDone(true)">${t("درست پڑھی", "Read correctly")}</button>
    <p><button class="ghost" style="width:100%" onclick="closeSheet();manualDone(false)">${t("ابھی مشق باقی ہے", "Still needs practice")}</button></p>`);
}
function manualDone(ok) {
  if (ok) {
    ayahState.marks = ayahState.text.split(/\s+/).filter(Boolean).map(() => "good");
    S.ayahDone[`${ayahState.surah}:${ayahState.ayah}`] = true; addPoints(10); save(); drawAyah();
    celebration(t("اگلی آیت", "Next ayah"), "stepAyah(1)");
  }
}

/* --- Reading --- */
function readingListHtml() {
  return `<h2>${t("قرآن پڑھیں", "Read Quran")}</h2>
  <div class="chips">
    <button onclick="qariSheet()">${icon("mic",15)} ${esc(isUr() ? qari().name : qari().en)}</button>
    <button class="${S.script === "indopak" ? "on" : ""}" onclick="S.script='indopak';save();render()">${t("انڈو پاک", "Indo-Pak")}</button>
    <button class="${S.script === "uthmani" ? "on" : ""}" onclick="S.script='uthmani';save();render()">${t("عثمانی", "Uthmani")}</button>
    <button class="${S.script === "tajweed" ? "on" : ""}" onclick="S.script='tajweed';save();render()">${t("تجویدی", "Tajweedi")}</button>
    <button onclick="readingSettings()" aria-label="Settings">${icon("gear",17)}</button>
  </div>
  <input placeholder="${t("سورت تلاش کریں", "Search surah")}" oninput="filterReading(this.value)">
  <div id="readList">${readingCards(SURAHS)}</div>`;
}
function readingCards(list) {
  return list.map(s => surahCard(s, `
    <button class="small play-btn" onclick="Player.play(${s.num},1)">${icon("play",14)} ${t("سنیں", "Play")}</button>
    <button class="small ghost" onclick="go('read','mushaf',{surah:${s.num},ayah:1})">${icon("read",14)} ${t("پڑھیں", "Read")}</button>
    <button class="small ghost fav-btn ${S.favourites.includes(s.num) ? "fav-on" : ""}" onclick="toggleFav(${s.num})" aria-label="Favourite">${icon("heart",15)}</button>`)).join("");
}
function filterReading(q) {
  q = q.trim().toLowerCase();
  $("readList").innerHTML = readingCards(SURAHS.filter(s => !q || s.en.toLowerCase().includes(q) || s.name.includes(q) || String(s.num) === q));
}
function toggleFav(n) {
  S.favourites = S.favourites.includes(n) ? S.favourites.filter(x => x !== n) : [...S.favourites, n];
  save(); render();
}
function qariSheet() {
  sheet(`<h3>${t("قاری منتخب کریں", "Select reciter")}</h3>` + QARIS.map(q =>
    `<p><button class="${S.qari === q.id ? "" : "ghost"}" style="width:100%" onclick="S.qari='${q.id}';save();closeSheet();render()">${S.qari === q.id ? "" : ""}${esc(isUr() ? q.name : q.en)}</button></p>`).join(""));
}
function readingSettings() {
  sheet(`<h3>${t("پڑھنے کی ترتیبات", "Reading settings")}</h3>
  <p>${t("رسم الخط", "Script")}: بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
  ${[["indopak", "انڈو پاک", "Indo-Pak"], ["uthmani", "عثمانی", "Uthmani"], ["tajweed", "تجویدی", "Tajweedi"]].map(([id, ur, en]) =>
    `<p><label><input type="radio" name="script" style="width:auto" ${S.script === id ? "checked" : ""} onchange="S.script='${id}';save()"> ${t(ur, en)}</label></p>`).join("")}
  <p><label><input type="checkbox" style="width:auto" ${S.translation ? "checked" : ""} onchange="S.translation=this.checked;save()"> ${t("ترجمہ دکھائیں — آسان ترجمۂ قرآن، مفتی محمد تقی عثمانی", "Show translation — Asan Tarjuma, Mufti Muhammad Taqi Usmani")}</label></p>
  <label>${t("حروف کا سائز", "Font size")} <span class="num">${S.fontSize}%</span></label>
  <input type="range" min="80" max="140" value="${S.fontSize}" oninput="S.fontSize=+this.value;save()">
  <label>${t("روشنی", "Brightness")} <span class="num">${S.brightness}%</span></label>
  <input type="range" min="65" max="110" value="${S.brightness}" oninput="S.brightness=+this.value;save()">
  <button style="width:100%" onclick="closeSheet();render()">${t("محفوظ کریں", "Save")}</button>`);
}
let mushafState = { surah: 1, list: false };
function mushafHtml() {
  mushafState.surah = route.arg.surah;
  const s = surahByNum(mushafState.surah);
  return `<div class="row"><button class="ghost small" onclick="go('read','home')">← ${t("واپس", "Back")}</button>
    <span class="pill gold">${esc(s.name)} · ${s.madani ? t("مدنی", "Madani") : t("مکی", "Makki")} · <span class="num">${s.ayahs}</span> ${t("آیات", "Ayahs")}</span>
    <button class="ghost small" onclick="readingSettings()" aria-label="Settings">${icon("gear",16)}</button>
    <button class="ghost small" onclick="mushafState.list=!mushafState.list;loadMushaf()">${mushafState.list ? t("صفحہ", "Page") : t("فہرست + ترجمہ", "List + Translation")}</button></div>
  <div id="mushafBody" style="margin-top:12px"><p class="muted center">${t("لوڈ ہو رہا ہے…", "Loading…")}</p></div>`;
}
async function loadMushaf() {
  const el = $("mushafBody"); if (!el) return;
  const num = mushafState.surah, s = surahByNum(num);
  try {
    const [txt, tr] = await Promise.all([surahText(num, S.script), S.translation ? surahTranslation(num) : Promise.resolve([])]);
    const dim = S.brightness < 100 ? `box-shadow:inset 0 0 0 999px rgba(0,0,0,${(100 - S.brightness) / 160});` : "";
    if (mushafState.list) {
      el.innerHTML = txt.map((a, i) => `<div class="card">
        <p class="quran" style="font-size:${1.5 * S.fontSize / 100}rem">${S.script === "tajweed" ? tajweedHtml(a.text) : esc(a.text)}
        <span class="medallion">${a.n}</span></p>
        ${tr[i] ? `<p>${esc(tr[i])}</p>` : ""}
        <button class="small ghost" onclick="Player.play(${num},${a.n})">${icon("play",14)} ${t("سنیں", "Play")}</button></div>`).join("");
    } else {
      let lastPage = null, html = "";
      txt.forEach(a => {
        if (a.page && a.page !== lastPage) {
          if (lastPage !== null) html += `</div>`;
          html += `<div class="mushaf" style="${dim}margin-bottom:16px">
            <div class="center"><span class="pill gold">${t("صفحہ", "Page")} <span class="num">${a.page}</span></span></div>
            ${a.juz ? `<div class="banner juz">${t("پارہ", "Juz")} <span class="num">${a.juz}</span></div>` : ""}
            ${a.n === 1 ? `<div class="banner surahb surah-banner"><span class="sb-dot"></span>
              <span class="sb-main"><b>${esc(s.name)}</b><small>${s.madani ? t("مدنی","Madani") : t("مکی","Makki")} · <span class="num">${s.ayahs}</span> ${t("آیات","Ayahs")}</small></span>
              <span class="pill gold">${t("آیت","Ayah")} <span class="num">1</span> ${t("تا","to")} <span class="num">${s.ayahs}</span></span><span class="sb-dot"></span></div>
              ${num !== 1 && num !== 9 ? `<p class="quran bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>` : ""}` : ""}
            <p class="quran" style="font-size:${1.9 * S.fontSize / 100}rem">`;
          lastPage = a.page;
        }
        html += `<span class="ayah" id="ayah-${a.n}" onclick="Player.play(${num},${a.n})">${S.script === "tajweed" ? tajweedHtml(a.text) : esc(a.text)} <span class="medallion">${a.n}</span></span> `;
      });
      html += `</p></div>`;
      el.innerHTML = html;
      Player.onAyah = (surah, ayah) => {
        document.querySelectorAll(".quran .ayah").forEach(x => x.classList.remove("playing"));
        const node = $("ayah-" + ayah);
        if (node && surah === num) { node.classList.add("playing"); node.scrollIntoView({ block: "center", behavior: "smooth" }); }
      };
    }
    S.lastRead = { surah: num, ayah: 1 }; save();
  } catch (e) {
    el.innerHTML = `<div class="card center"><p>${t("قرآن متن کے لیے انٹرنیٹ آن کریں", "Turn on internet for Quran text")}</p>
      <button class="small" onclick="loadMushaf()">${t("دوبارہ کوشش", "Retry")}</button></div>`;
  }
}

/* --- Ibadaat --- */
function ibadaatHtml() {
  const tiles = [
    ["prayer", "mosque", "نماز اوقات", "Prayer Times"], ["qibla", "compass", "قبلہ", "Qibla"],
    ["tasbih", "tasbih", "تسبیح", "Tasbih"], ["dua", "dua", "دعائیں و اذکار", "Duas & Azkar"],
    ["calendar", "calendar", "اسلامی کیلنڈر", "Islamic Calendar"], ["teachers", "teacher", "استاد", "Teachers"]
  ];
  return `<h2 class="page-title">${t("عبادات", "Ibadaat")}</h2>${verseCardHtml()}
  <div class="grid2">${tiles.map(([v, ic, ur, en]) =>
    `<div class="tile ib-tile" onclick="go('ibadaat','${v}')"><div class="art">${icon(ic,46)}</div><b>${t(ur, en)}</b></div>`).join("")}</div>`;
}
function prayerHtml() {
  return `<button class="ghost small" onclick="go('ibadaat','home')">← ${t("واپس", "Back")}</button>
  <h2>${t("نماز اوقات", "Prayer Times")}</h2>
  <div class="row"><input id="cityInput" value="${esc(S.city)}" placeholder="${t("شہر", "City")}" style="flex:1">
  <button class="small" onclick="S.city=document.getElementById('cityInput').value;save();loadPrayer()">${t("بدلیں", "Change")}</button></div>
  <div id="prayerBody"><p class="muted">${t("لوڈ ہو رہے ہیں…", "Loading…")}</p></div>`;
}
async function loadPrayer() {
  const el = $("prayerBody"); if (!el) return;
  try {
    const j = await fetchJson(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(S.city)}&country=Pakistan&method=1`);
    const tm = j.data.timings, hijri = j.data.date.hijri;
    const rows = [["Fajr", "فجر"], ["Sunrise", "طلوعِ آفتاب"], ["Dhuhr", "ظہر"], ["Asr", "عصر"], ["Maghrib", "مغرب"], ["Isha", "عشاء"]];
    const toMin = v => { const [h, m] = String(v).split(":").map(Number); return h * 60 + m; };
    const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
    let current = "Isha", next = rows[0], nextIn = toMin(tm.Fajr) + 1440 - mins;
    rows.forEach(r => { if (toMin(tm[r[0]]) <= mins) current = r[0]; });
    for (const r of rows) { if (toMin(tm[r[0]]) > mins) { next = r; nextIn = toMin(tm[r[0]]) - mins; break; } }
    const hh = Math.floor(nextIn / 60), mm = nextIn % 60;
    const countdown = isUr() ? `${hh ? hh + " گھنٹے " : ""}${mm} منٹ باقی` : `${hh ? hh + "h " : ""}${mm}m left`;
    el.innerHTML = `<div class="hero prayer-hero"><div>${esc(S.city)} · ${esc(hijriDate())}</div>
      <div class="tag">${t("اگلی نماز", "Next prayer")}: ${t(next[1], next[0])}</div>
      <h1 class="num">${esc(tm[next[0]])}</h1>
      <div class="pill gold">${esc(countdown)}</div></div>
      ${rows.map(([en, ur]) => `<div class="card row prayer-row ${en === current ? "prayer-now" : ""}">
        <b class="grow">${t(ur, en)}${en === current ? ` <span class="pill gold">${t("ابھی", "Now")}</span>` : ""}</b>
        <span class="num prayer-time">${esc(tm[en])}</span></div>`).join("")}`;
  } catch (e) { el.innerHTML = `<p class="muted">${t("نماز اوقات کے لیے انٹرنیٹ آن کریں", "Turn on internet for prayer times")}</p>`; }
}
function qiblaHtml() {
  return `<button class="ghost small" onclick="go('ibadaat','home')">← ${t("واپس", "Back")}</button>
  <h2>${t("قبلہ رخ", "Qibla")}</h2>
  <div class="card center">
    <div id="qiblaInfo"><p class="muted">${t("مقام معلوم کیا جا رہا ہے…", "Finding location…")}</p></div>
    <div id="dial" class="qibla-dial">
      <span class="tick" style="transform:rotate(0deg)"></span><span class="tick" style="transform:rotate(15deg)"></span><span class="tick" style="transform:rotate(30deg)"></span><span class="tick" style="transform:rotate(45deg)"></span><span class="tick" style="transform:rotate(60deg)"></span><span class="tick" style="transform:rotate(75deg)"></span><span class="tick" style="transform:rotate(90deg)"></span><span class="tick" style="transform:rotate(105deg)"></span><span class="tick" style="transform:rotate(120deg)"></span><span class="tick" style="transform:rotate(135deg)"></span><span class="tick" style="transform:rotate(150deg)"></span><span class="tick" style="transform:rotate(165deg)"></span><span class="tick" style="transform:rotate(180deg)"></span><span class="tick" style="transform:rotate(195deg)"></span><span class="tick" style="transform:rotate(210deg)"></span><span class="tick" style="transform:rotate(225deg)"></span><span class="tick" style="transform:rotate(240deg)"></span><span class="tick" style="transform:rotate(255deg)"></span><span class="tick" style="transform:rotate(270deg)"></span><span class="tick" style="transform:rotate(285deg)"></span><span class="tick" style="transform:rotate(300deg)"></span><span class="tick" style="transform:rotate(315deg)"></span><span class="tick" style="transform:rotate(330deg)"></span><span class="tick" style="transform:rotate(345deg)"></span>
      <span class="cardinal n">N</span><span class="cardinal s">S</span><span class="cardinal w">W</span><span class="cardinal e">E</span>
      <div id="needle" class="needle"></div>
      <span id="kaabaMark" class="kaaba-mark">${icon("kaaba",30)}</span>
      <div class="dial-centre">${icon("kaaba",40)}</div>
    </div>
    <p id="qiblaTurn" style="font-weight:700"></p>
    <div class="row" style="justify-content:center">
      <button class="small" onclick="initQibla(true)">${t("میرا مقام", "My location")}</button>
      <button class="small ghost" onclick="qiblaCity()">${t("شہر بدلیں", "Change city")}</button>
      <button class="small ghost" onclick="enableCompass()">${t("کمپاس چلائیں", "Enable compass")}</button>
    </div>
    <div style="text-align:start;margin-top:14px">
      <b>${t("قبلہ چیک کرنے کا طریقہ", "How to check the Qibla")}</b>
      <ol>
        <li>${t("موبائل سیدھا (چپٹا) پکڑیں۔", "Hold the phone flat.")}</li>
        <li>${t("لوہے، مقناطیس اور بجلی کی چیزوں سے دور رہیں۔", "Stay away from metal, magnets and electronics.")}</li>
        <li>${t("کمپاس درست کرنے کے لیے موبائل کو آٹھ (8) کی شکل میں گھمائیں۔", "Move the phone in a figure-8 to calibrate.")}</li>
        <li>${t("آہستہ گھومیں یہاں تک کہ کعبے کا نشان اوپر آ جائے۔", "Turn slowly until the Kaaba marker is at the top.")}</li>
      </ol>
    </div>
  </div>`;
}
let qiblaBearing = null, heading = null;
function bearingToKaaba(lat, lon) {
  const kLat = 21.4225 * Math.PI / 180, kLon = 39.8262 * Math.PI / 180;
  const p = lat * Math.PI / 180, dL = kLon - lon * Math.PI / 180;
  const y = Math.sin(dL), x = Math.cos(p) * Math.tan(kLat) - Math.sin(p) * Math.cos(dL);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
function drawQibla(place) {
  if (qiblaBearing === null) return;
  const info = $("qiblaInfo"), mark = $("kaabaMark"), turn = $("qiblaTurn");
  if (!info) return;
  info.innerHTML = `<div>${t("موجودہ مقام", "Current place")}: <b>${esc(place || S.city)}</b></div>
    <div style="font-size:1.3rem;color:var(--teal);font-weight:700">${t("قبلے کی سمت", "Qibla direction")}: <span class="num">${Math.round(qiblaBearing)}°</span></div>`;
  const rel = heading === null ? qiblaBearing : (qiblaBearing - heading + 360) % 360;
  const rad = (rel - 90) * Math.PI / 180;
  mark.style.left = `calc(50% + ${Math.cos(rad) * 104}px - 15px)`;
  mark.style.top = `calc(50% + ${Math.sin(rad) * 104}px - 15px)`;
  const needle = $("needle"); if (needle) needle.style.transform = `rotate(${rel}deg)`;
  if (heading === null) turn.textContent = t("کمپاس چلائیں تو ڈائل لائیو گھومے گا۔", "Enable the compass for a live dial.");
  else {
    const diff = ((qiblaBearing - heading + 540) % 360) - 180;
    turn.textContent = Math.abs(diff) <= 3 ? t("ماشاءاللہ! آپ قبلے کی طرف ہیں۔", "MashAllah! You are facing the Qibla.")
      : diff > 0 ? t(`دائیں طرف ${Math.round(diff)} درجے مڑیں`, `Turn right ${Math.round(diff)}°`)
      : t(`بائیں طرف ${Math.round(-diff)} درجے مڑیں`, `Turn left ${Math.round(-diff)}°`);
  }
}
function initQibla(force) {
  const fallback = () => { qiblaBearing = bearingToKaaba(30.1575, 71.5249); drawQibla(S.city); };
  if (!navigator.geolocation) return fallback();
  navigator.geolocation.getCurrentPosition(
    pos => { qiblaBearing = bearingToKaaba(pos.coords.latitude, pos.coords.longitude); drawQibla(t("میرا مقام", "My location")); },
    fallback, { timeout: 6000 });
}
function qiblaCity() {
  const cities = { "Multan": [30.1575, 71.5249], "Karachi": [24.8608, 67.0011], "Lahore": [31.5204, 74.3587], "Islamabad": [33.7294, 73.0931], "Bahawalpur": [29.3544, 71.6911] };
  sheet(`<h3>${t("شہر منتخب کریں", "Select city")}</h3>` + Object.keys(cities).map(c =>
    `<p><button class="ghost" style="width:100%" onclick="S.city='${c}';save();closeSheet();qiblaBearing=bearingToKaaba(${cities[c][0]},${cities[c][1]});drawQibla('${c}')">${c}</button></p>`).join(""));
}
async function enableCompass() {
  try {
    if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission)
      await DeviceOrientationEvent.requestPermission();
    window.addEventListener("deviceorientationabsolute", onOrient, true);
    window.addEventListener("deviceorientation", onOrient, true);
    toast(t("موبائل سیدھا پکڑ کر آہستہ گھمائیں", "Hold the phone flat and turn slowly"));
  } catch (e) { toast(t("اس موبائل پر کمپاس دستیاب نہیں", "Compass is not available on this phone")); }
}
function onOrient(e) {
  if (e.webkitCompassHeading !== undefined) heading = e.webkitCompassHeading;
  else if (e.alpha !== null) heading = (360 - e.alpha) % 360;
  drawQibla();
}
const ADHKAR = ["لَا إِلَٰهَ إِلَّا ٱللَّٰهُ", "أَسْتَغْفِرُ ٱللَّٰهَ", "سُبْحَانَ ٱللَّٰهِ", "ٱلْحَمْدُ لِلَّٰهِ", "ٱللَّٰهُ أَكْبَرُ", "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ",
  "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ", "حَسْبُنَا ٱللَّٰهُ وَنِعْمَ ٱلْوَكِيلُ", "ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ",
  "سُبْحَانَ ٱللَّٰهِ ٱلْعَظِيمِ", "يَا حَيُّ يَا قَيُّومُ", "أَسْتَغْفِرُ ٱللَّٰهَ ٱلْعَظِيمَ"];
let tasbihIdx = 0, tasbihTarget = 33;
function tasbihHtml() {
  const dhikr = ADHKAR[tasbihIdx];
  const count = S.tasbih[dhikr] || 0;
  const pct = Math.min(100, count % (tasbihTarget + 1) / tasbihTarget * 100);
  return `<button class="ghost small" onclick="go('ibadaat','home')">← ${t("واپس", "Back")}</button>
  <h2>${t("تسبیح", "Tasbih")}</h2>
  <div class="card center">
    <div class="chips wrap-chips">${ADHKAR.map((d, i) =>
      `<button class="${i === tasbihIdx ? "on" : ""}" onclick="tasbihIdx=${i};render()">${esc(d)}</button>`).join("")}</div>
    <div class="ring" style="--p:${pct}"><div><div><b>${count}</b><br><span class="muted num">/ ${tasbihTarget}</span></div></div></div>
    <div style="font-size:1.6rem">${esc(dhikr)}</div>
    <div class="row" style="justify-content:center;margin-top:10px">
      <button class="ghost" onclick="tasbihStep(-1)">−</button>
      <button class="mic tasbih-btn" onclick="tasbihStep(1)" aria-label="+1">+</button>
      <button class="ghost" onclick="S.tasbih[ADHKAR[tasbihIdx]]=0;save();render()">↺</button>
    </div>
    <div class="chips wrap-chips">
      ${[33, 100, 500, 1000].map(n => `<button class="${tasbihTarget === n ? "on" : ""}" onclick="tasbihTarget=${n};render()"><span class="num">${n}</span></button>`).join("")}
      <button onclick="tasbihIdx=(tasbihIdx+1)%ADHKAR.length;render()">${t("سنت 33×3: اگلا ذکر", "Sunnah 33×3: next")}</button>
    </div>
    <p class="muted">${t("ایک دباؤ پر صرف ایک گنتی بڑھتی ہے۔ سب مفت ہے۔", "One press adds exactly one. Everything is free.")}</p>
  </div>`;
}
function tasbihStep(d) {
  const dhikr = ADHKAR[tasbihIdx];
  S.tasbih[dhikr] = Math.max(0, (S.tasbih[dhikr] || 0) + d);
  if (d > 0 && navigator.vibrate) navigator.vibrate(15);
  if (d > 0 && S.tasbih[dhikr] % tasbihTarget === 0 && S.tasbih[dhikr] > 0) addPoints(5);
  save(); render();
}
const DUAS = [
  ["صبح و شام", "Morning & Evening", "أَصْبَحْنَا وَأَصْبَحَ ٱلْمُلْكُ لِلَّٰهِ", "ہم نے صبح کی اور ساری بادشاہی اللہ کی ہے۔"],
  ["صبح و شام", "Morning & Evening", "ٱللَّٰهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا", "اے اللہ! تیری قدرت سے ہم نے صبح کی اور تیری قدرت سے شام کی۔"],
  ["گھر اور خاندان", "Home & Family", "بِسْمِ ٱللَّٰهِ وَلَجْنَا وَبِسْمِ ٱللَّٰهِ خَرَجْنَا", "اللہ کے نام سے ہم داخل ہوئے اور اللہ کے نام سے نکلے۔"],
  ["گھر اور خاندان", "Home & Family", "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ", "اے ہمارے رب! ہمیں ہماری بیویوں اور اولاد سے آنکھوں کی ٹھنڈک عطا فرما۔"],
  ["کھانا پینا", "Food & Drink", "بِسْمِ ٱللَّٰهِ وَعَلَىٰ بَرَكَةِ ٱللَّٰهِ", "اللہ کے نام سے اور اللہ کی برکت پر۔"],
  ["کھانا پینا", "Food & Drink", "ٱلْحَمْدُ لِلَّٰهِ ٱلَّذِي أَطْعَمَنَا وَسَقَانَا", "تمام تعریفیں اللہ کے لیے جس نے ہمیں کھلایا اور پلایا۔"],
  ["خوشی و غم", "Joy & Distress", "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ ٱلظَّالِمِينَ", "تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ظالموں میں سے تھا۔"],
  ["خوشی و غم", "Joy & Distress", "حَسْبُنَا ٱللَّٰهُ وَنِعْمَ ٱلْوَكِيلُ", "ہمیں اللہ کافی ہے اور وہ بہترین کارساز ہے۔"],
  ["سفر", "Travel", "سُبْحَانَ ٱلَّذِي سَخَّرَ لَنَا هَٰذَا", "پاک ہے وہ جس نے اسے ہمارے لیے مسخر کیا۔"],
  ["سفر", "Travel", "ٱللَّٰهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا ٱلْبِرَّ وَٱلتَّقْوَىٰ", "اے اللہ! ہم اس سفر میں تجھ سے نیکی اور تقویٰ مانگتے ہیں۔"],
  ["نماز", "Prayer", "ٱللَّٰهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ", "اے اللہ! اپنے ذکر، شکر اور اچھی عبادت پر میری مدد فرما۔"],
  ["نماز", "Prayer", "رَبِّ ٱجْعَلْنِي مُقِيمَ ٱلصَّلَاةِ وَمِنْ ذُرِّيَّتِي", "اے میرے رب! مجھے اور میری اولاد کو نماز قائم کرنے والا بنا۔"],
  ["حمد و ثنا", "Praise of Allah", "ٱلْحَمْدُ لِلَّٰهِ رَبِّ ٱلْعَالَمِينَ", "تمام تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا رب ہے۔"],
  ["حج و عمرہ", "Hajj & Umrah", "لَبَّيْكَ ٱللَّٰهُمَّ لَبَّيْكَ", "حاضر ہوں اے اللہ! حاضر ہوں۔"],
  ["اچھے اخلاق", "Good Manners", "ٱللَّٰهُمَّ ٱهْدِنِي لِأَحْسَنِ ٱلْأَخْلَاقِ", "اے اللہ! مجھے بہترین اخلاق کی ہدایت فرما۔"],
  ["بیماری و موت", "Illness & Death", "أَسْأَلُ ٱللَّٰهَ ٱلْعَظِيمَ رَبَّ ٱلْعَرْشِ ٱلْعَظِيمِ أَنْ يَشْفِيَكَ", "میں عظیم اللہ، عرشِ عظیم کے رب سے دعا کرتا ہوں کہ وہ تمہیں شفا دے۔"]
];
function duaHtml() {
  return `<button class="ghost small" onclick="go('ibadaat','home')">← ${t("واپس", "Back")}</button>
  <h2>${t("دعائیں و اذکار", "Duas & Azkar")}</h2>
  ${DUAS.map(([ur, en, ar, meaning], i) => `<div class="card" style="--c:${colourFor(i + 1)}">
    <b style="color:${colourFor(i + 1)}">${t(ur, en)}</b>
    <p class="quran" style="font-size:1.5rem">${esc(ar)}</p><p>${esc(meaning)}</p></div>`).join("")}`;
}
function calendarHtml() {
  const events = [
    ["1 محرم", "اسلامی نیا سال", "Islamic New Year"], ["10 محرم", "یومِ عاشورہ", "Ashura"],
    ["12 ربیع الاول", "میلاد النبی ﷺ", "Mawlid"], ["27 رجب", "شبِ معراج", "Shab-e-Miraj"],
    ["15 شعبان", "شبِ برأت", "Shab-e-Bara'at"], ["1 رمضان", "رمضان کا آغاز", "Ramadan begins"],
    ["17 رمضان", "یومِ بدر", "Day of Badr"], ["27 رمضان", "لیلۃ القدر", "Laylatul Qadr"],
    ["1 شوال", "عید الفطر", "Eid al-Fitr"], ["9 ذوالحجہ", "یومِ عرفہ", "Day of Arafah"],
    ["10 ذوالحجہ", "عید الاضحیٰ", "Eid al-Adha"]
  ];
  return `<button class="ghost small" onclick="go('ibadaat','home')">${t("واپس", "Back")}</button>
  <h2 class="page-title">${t("اسلامی کیلنڈر", "Islamic Calendar")}</h2>
  <div class="hero"><h1>${esc(hijriDate())}</h1><div class="tag">${esc(gregDate())}</div></div>
  ${events.map(([d, ur, en]) => `<div class="card row event-row"><span class="pill gold">${esc(d)}</span><b class="grow">${t(ur, en)}</b></div>`).join("")}`;
}

/* --- Progress / Settings --- */
function progressHtml() {
  const qaidaTotal = QAIDA_LESSONS.reduce((a, l) => a + l.items.length, 0);
  const qaidaDone = Object.values(S.qaidaDone).reduce((a, d) => a + Object.keys(d).length, 0);
  const ayahs = Object.keys(S.ayahDone).length;
  const bar = (label, done, total) => `<div class="card"><div class="row"><b class="grow">${label}</b>
    <span class="num">${total ? Math.round(done / total * 100) : 0}%</span></div>
    <div class="progress"><i style="width:${total ? done / total * 100 : 0}%"></i></div>
    <small class="muted num">${done}/${total}</small></div>`;
  const badges = [
    ["پہلا قدم", "First step", qaidaDone >= 1], ["قاعدہ شروع", "Qaida started", qaidaDone >= 10],
    ["آدھا قاعدہ", "Half Qaida", qaidaDone >= qaidaTotal / 2], ["قاعدہ مکمل", "Qaida complete", qaidaDone >= qaidaTotal],
    ["پہلی آیت", "First ayah", ayahs >= 1], ["دس آیات", "Ten ayahs", ayahs >= 10],
    ["سو نمبر", "100 points", S.points >= 100], ["سات دن مسلسل", "7-day streak", S.streak >= 7]
  ];
  const hist = Object.entries(S.history || {}).sort().slice(-7);
  return `<h2 class="page-title">${t("پیش رفت", "Progress")}</h2>
  <div class="grid2">
    <div class="tile"><div class="art gold-ic">${icon("star",44)}</div><b class="num">${S.points}</b><small class="muted">${t("نمبر", "Points")}</small></div>
    <div class="tile"><div class="art flame-ic">${icon("flame",44)}</div><b class="num">${S.streak}</b><small class="muted">${t("دن مسلسل", "Day streak")}</small></div>
  </div>
  ${bar(t("نورانی قاعدہ", "Noorani Qaida"), qaidaDone, qaidaTotal)}
  ${bar(t("قرآن آیات", "Quran ayahs"), ayahs, 6236)}
  <h3>${t("تمغے", "Badges")}</h3>
  <div class="badge-grid">${badges.map(([ur, en, got]) =>
    `<div class="badge-tile ${got ? "got" : ""}">${icon(got ? "star" : "moon",30)}<small>${t(ur, en)}</small></div>`).join("")}</div>
  <h3>${t("سیکھنے کی تاریخ", "Learning history")}</h3>
  ${hist.length ? hist.reverse().map(([d, n]) => `<div class="card row event-row"><b class="grow num">${esc(d)}</b><span class="pill gold">+<span class="num">${n}</span></span></div>`).join("")
    : `<p class="muted center">${t("ابھی کوئی تاریخ نہیں، سیکھنا شروع کریں۔", "No history yet, start learning.")}</p>`}
  <p class="muted center">${t("سب کچھ صفر سے شروع ہوتا ہے اور اصل استعمال سے بڑھتا ہے۔", "Everything starts from zero and grows through real use.")}</p>`;
}
function settingsHtml() {
  return `<h2>${t("ترتیبات", "Settings")}</h2>
  <div class="card row"><div class="grow"><b>${me ? esc(me.name) : t("مہمان طالب علم", "Guest student")}</b><br>
    <span class="muted">${me ? esc(me.role) : t("حساب بنائیں یا داخل ہوں", "Create an account or sign in")}</span></div>
    <button class="small" onclick="go('settings','account')">${t("حساب", "Account")}</button></div>
  <div class="card"><label>${t("زبان", "Language")}</label>
    <div class="row">
      <button class="${S.lang === "ur" ? "" : "ghost"}" onclick="S.lang='ur';save();render()">اردو</button>
      <button class="${S.lang === "en" ? "" : "ghost"}" onclick="S.lang='en';save();render()">English</button>
    </div>
    <label>${t("رنگ", "Appearance")}</label>
    <div class="row">
      ${[["system", "نظام", "System"], ["light", "دن", "Day"], ["dark", "رات", "Night"]].map(([id, ur, en]) =>
        `<button class="${S.theme === id ? "" : "ghost"}" onclick="S.theme='${id}';save();render()">${t(ur, en)}</button>`).join("")}
    </div>
    <label>${t("قاری", "Reciter")}</label>
    <select onchange="S.qari=this.value;save()">${QARIS.map(q =>
      `<option value="${q.id}" ${S.qari === q.id ? "selected" : ""}>${esc(isUr() ? q.name : q.en)}</option>`).join("")}</select>
    <label>${t("قرآن کا ترجمہ", "Quran translation")}</label>
    <p><span class="pill gold">${t("آسان ترجمۂ قرآن — مفتی محمد تقی عثمانی", "Asan Tarjuma — Mufti Muhammad Taqi Usmani")}</span></p>
    <label>${t("شہر (نماز اوقات)", "City (prayer times)")}</label>
    <input value="${esc(S.city)}" onchange="S.city=this.value;save()">
  </div>
  <div class="card">
    <p><button class="ghost" style="width:100%" onclick="go('settings','teachers')">${t("استاد تلاش کریں", "Find a teacher")}</button></p>
    <p><button class="ghost" style="width:100%" onclick="adminGate()">${t("ایڈمن پینل", "Admin panel")}</button></p>
    <p><button class="ghost" style="width:100%" onclick="if(confirm('${t("پیش رفت حذف کریں؟", "Delete progress?")}')){localStorage.removeItem('qpdu_state');location.reload()}">${t("پیش رفت حذف کریں", "Delete progress")}</button></p>
    <p class="muted center">${t("سب کچھ مفت ہے۔ کوئی اشتہار نہیں۔", "Everything is free. No ads.")}</p>
  </div>`;
}

/* --- Teachers --- */
function teacherCard(teacher) {
  const showPhoto = teacher.photo && teacher.photoPermission && teacher.photoApproved;
  return `<div class="teacher">
    <div class="head">
      <div class="photo">${showPhoto ? `<img src="${teacher.photo}" alt="">` : `<div class="ph">${icon("teacher",46)}</div>`}
        ${teacher.verification === "approved" ? `<span class="tick">${icon("check",15)}</span>` : ""}</div>
      <div class="rows">
        <div><b>${esc(teacher.name)}</b>${teacher.sample ? ` <span class="pill">${t("نمونہ", "Sample")}</span>` : ""}</div>
        <div>${esc(teacher.education)}</div>
        <div>${t("تجربہ", "Experience")}: ${esc(teacher.experience)}</div>
        <div>${esc(teacher.className)}</div>
      </div>
    </div>
    <button class="req" onclick="requestTeacher('${teacher.id}')">${t("درخواست بھیجیں", "Send request")}</button>
  </div>`;
}
function teachersHtml() {
  const child = activeChild();
  const list = visibleTeachers();
  return `<button class="ghost small" onclick="go('learn','home')">← ${t("واپس", "Back")}</button>
  <h2>${t("ڈیجیٹل استاد", "Digital Ustad")}</h2>
  ${child ? `<p><span class="pill gold">${esc(child.name)} · ${t("عمر", "Age")} <span class="num">${ageFromDob(child.dob)}</span></span></p>` : ""}
  <p class="muted">${t("دس سال یا اس سے بڑے لڑکے کو صرف مرد استاد، لڑکی کو صرف خاتون استاد نظر آتی ہیں۔ دس سال سے کم بچے دونوں دیکھ سکتے ہیں۔",
                       "Boys aged 10+ see only male teachers, girls 10+ only female teachers. Under 10 can see both.")}</p>
  ${list.length ? list.map(teacherCard).join("") : `<div class="card center">${t("ابھی کوئی منظور شدہ استاد دستیاب نہیں", "No approved teacher available yet")}</div>`}`;
}
async function requestTeacher(id) {
  const msg = prompt(t("استاد کے لیے پیغام (اختیاری)", "Message for the teacher (optional)"), "");
  if (msg === null) return;
  try { await sendRequest(id, msg); toast(t("درخواست بھیج دی گئی", "Request sent")); }
  catch (e) { toast(e.message); }
}

/* --- Account --- */
function accountHtml() {
  if (me) {
    const acc = DB.accounts.find(a => a.id === me.id);
    const child = activeChild();
    return `<button class="ghost small" onclick="go('settings','home')">← ${t("واپس", "Back")}</button>
    <div class="card"><h2>${esc(me.name)}</h2>
      <p class="muted">${esc(me.role)}${acc ? " · " + esc(acc.phone) + " · " + esc(acc.email) : ""}</p>
      ${child ? `<p><span class="pill gold">${esc(child.name)} · ${t("عمر", "Age")} <span class="num">${ageFromDob(child.dob)}</span></span></p>` : ""}
      ${acc && acc.children && acc.children.length > 1 ? `<label>${t("بچہ منتخب کریں", "Select child")}</label>
        <select onchange="setActiveChild(this.value)">${acc.children.map(c =>
          `<option value="${c.id}" ${child && c.id === child.id ? "selected" : ""}>${esc(c.name)} (${ageFromDob(c.dob)})</option>`).join("")}</select>` : ""}
      <p><button class="ghost" onclick="addChildForm()">${t("بچے کا پروفائل شامل کریں", "Add child profile")}</button></p>
      <p><button onclick="logout()">${t("باہر نکلیں", "Sign out")}</button></p>
    </div>${membershipCard()}
    <div class="card"><h3>${t("میری درخواستیں", "My requests")}</h3>
      ${DB.requests.filter(r => r.studentId === me.id).map(r =>
        `<p>${esc(r.teacherName)} — <b>${esc(r.status)}</b></p>`).join("") || `<p class="muted">${t("کوئی درخواست نہیں", "No requests")}</p>`}
    </div>`;
  }
  return `<button class="ghost small" onclick="go('settings','home')">← ${t("واپس", "Back")}</button>
  <div class="card"><h2>${t("داخل ہوں", "Sign in")}</h2>
    <label>${t("موبائل نمبر یا ای میل", "Mobile number or email")}</label><input id="loginId" autocomplete="username">
    <label>${t("پاس ورڈ", "Password")}</label><input id="loginPw" type="password" autocomplete="current-password">
    <button style="width:100%" onclick="doLogin()">${t("داخل ہوں", "Sign in")}</button>
    <p class="muted">${t("پانچ غلط کوششوں پر 12 گھنٹے کا تالا لگ جائے گا۔", "Five wrong attempts lock for 12 hours.")}</p>
  </div>
  <div class="card"><h2>${t("حساب بنائیں", "Create account")}</h2>
    <label>${t("میں ہوں", "I am a")}</label>
    <select id="regRole" onchange="document.getElementById('teacherFields').hidden=this.value!=='teacher';document.getElementById('childFields').hidden=this.value!=='student'">
      <option value="student">${t("طالب علم / سرپرست", "Student / Guardian")}</option>
      <option value="teacher">${t("استاد", "Teacher")}</option></select>
    <label>${t("پورا نام", "Full name")}</label><input id="regName">
    <label>${t("جنس", "Gender")}</label>
    <select id="regGender"><option value="male">${t("مرد", "Male")}</option><option value="female">${t("خاتون", "Female")}</option></select>
    <label>${t("موبائل نمبر", "Mobile number")}</label><input id="regPhone" inputmode="tel" placeholder="03xxxxxxxxx">
    <label>${t("ای میل", "Email")}</label><input id="regEmail" type="email">
    <label>${t("شناختی کارڈ نمبر (محفوظ کوڈ میں محفوظ ہوگا، نظر نہیں آئے گا)", "CNIC (stored only as a secure code, never shown)")}</label>
    <input id="regCnic" inputmode="numeric">
    <label>${t("پاس ورڈ", "Password")}</label><input id="regPw" type="password">
    <div id="childFields">
      <h3>${t("بچے کا پروفائل", "Child profile")}</h3>
      <label>${t("بچے کا نام", "Child's name")}</label><input id="childName">
      <label>${t("بچے کی جنس", "Child's gender")}</label>
      <select id="childGender"><option value="male">${t("لڑکا", "Boy")}</option><option value="female">${t("لڑکی", "Girl")}</option></select>
      <label>${t("تاریخِ پیدائش", "Date of birth")}</label><input id="childDob" type="date">
      <label><input type="checkbox" id="guardian" style="width:auto"> ${t("میں سرپرست ہوں اور اجازت دیتا/دیتی ہوں", "I am the guardian and I confirm")}</label>
    </div>
    <div id="teacherFields" hidden>
      <h3>${t("استاد کی تفصیل", "Teacher details")}</h3>
      <label>${t("تعلیم", "Education")}</label><input id="tEducation">
      <label>${t("تجربہ", "Experience")}</label><input id="tExperience">
      <label>${t("کلاس", "Class")}</label><input id="tClass" value="آن لائن قرآن">
      <label>${t("سند", "Certificate")}</label><input id="tCertificate">
      <label>${t("تصویر", "Photo")}</label><input id="tPhoto" type="file" accept="image/jpeg,image/png,image/webp">
      <label><input type="checkbox" id="tPhotoPerm" style="width:auto"> ${t("میری تصویر طلبہ کو دکھانے کی اجازت ہے", "I allow my photo to be shown to students")}</label>
    </div>
    <p><button style="width:100%;padding:13px" onclick="doRegister()">${t("حساب بنائیں", "Create account")}</button></p>
    <p class="muted">${t("ایک نمبر، ایک ای میل اور ایک شناختی کارڈ سے صرف ایک حساب بن سکتا ہے۔", "One account per number, email and CNIC.")}</p>
  </div>`;
}
async function doLogin() {
  try { await loginAccount($("loginId").value, $("loginPw").value); toast(t("خوش آمدید", "Welcome")); go("learn", "home"); }
  catch (e) { toast(e.message); }
}
async function doRegister() {
  try {
    let photo = "";
    const file = $("tPhoto") && $("tPhoto").files[0];
    if (file) photo = await compressPhoto(file);
    await registerAccount({
      role: $("regRole").value, name: $("regName").value, gender: $("regGender").value,
      phone: $("regPhone").value, email: $("regEmail").value, cnic: $("regCnic").value,
      password: $("regPw").value,
      childName: $("childName").value, childGender: $("childGender").value,
      childDob: $("childDob").value, guardian: $("guardian").checked,
      education: $("tEducation").value, experience: $("tExperience").value,
      className: $("tClass").value, certificate: $("tCertificate").value,
      photo, photoPermission: $("tPhotoPerm").checked
    });
    toast(t("حساب بن گیا", "Account created"));
    go("learn", "home");
  } catch (e) { toast(e.message); }
}
function setActiveChild(id) {
  const accounts = DB.accounts;
  const acc = accounts.find(a => a.id === me.id);
  if (acc) { acc.activeChildId = id; DB.accounts = accounts; }
  render();
}
function addChildForm() {
  sheet(`<h3>${t("بچے کا پروفائل", "Child profile")}</h3>
    <label>${t("نام", "Name")}</label><input id="ncName">
    <label>${t("جنس", "Gender")}</label>
    <select id="ncGender"><option value="male">${t("لڑکا", "Boy")}</option><option value="female">${t("لڑکی", "Girl")}</option></select>
    <label>${t("تاریخِ پیدائش", "Date of birth")}</label><input id="ncDob" type="date">
    <label><input type="checkbox" id="ncGuardian" style="width:auto"> ${t("سرپرست کی تصدیق", "Guardian confirmation")}</label>
    <p><button style="width:100%" onclick="saveChild()">${t("محفوظ کریں", "Save")}</button></p>`);
}
function saveChild() {
  const dob = $("ncDob").value;
  if (!dob) return toast(t("تاریخِ پیدائش لکھیں", "Enter date of birth"));
  if (ageFromDob(dob) < 18 && !$("ncGuardian").checked)
    return toast(t("سرپرست کی تصدیق ضروری ہے", "Guardian confirmation required"));
  const accounts = DB.accounts;
  const acc = accounts.find(a => a.id === me.id);
  const child = { id: "c" + Date.now().toString(36), name: $("ncName").value.trim(), gender: $("ncGender").value, dob, guardianConfirmed: $("ncGuardian").checked };
  acc.children = acc.children || []; acc.children.push(child); acc.activeChildId = child.id;
  DB.accounts = accounts; closeSheet(); render();
}

/* --- Admin --- */
let adminOk = sessionStorage.getItem("qpdu_admin") === "1";
async function adminGate() {
  if (adminOk) return go("settings", "admin");
  const code = prompt(t("ایڈمن کوڈ لکھیں", "Enter admin code"));
  if (!code) return;
  let stored = store.get("adminHash", CONFIG.ADMIN_CODE_HASH || "");
  const hash = await sha256("admin:" + code);
  if (!stored) { store.set("adminHash", hash); stored = hash; toast(t("ایڈمن کوڈ مقرر ہو گیا، اسے یاد رکھیں", "Admin code set; remember it")); }
  if (hash === stored) { adminOk = true; sessionStorage.setItem("qpdu_admin", "1"); go("settings", "admin"); }
  else toast(t("ایڈمن کوڈ درست نہیں", "Wrong admin code"));
}
function adminHtml() {
  if (!adminOk) return `<div class="card center"><button onclick="adminGate()">${t("ایڈمن کوڈ لکھیں", "Enter admin code")}</button></div>`;
  const teachers = DB.teachers, accounts = DB.accounts, reqs = DB.requests;
  return `<button class="ghost small" onclick="go('settings','home')">← ${t("واپس", "Back")}</button>
  <h2>${t("ایڈمن پینل", "Admin panel")}</h2>
  <div class="card"><button class="small" onclick="adminUnlockAll();toast('${t("تالے کھل گئے", "Locks cleared")}')">${t("تمام تالے کھولیں", "Unlock all attempts")}</button></div>
  <h3>${t("استاد", "Teachers")} (<span class="num">${teachers.length}</span>)</h3>
  ${teachers.map(x => `<div class="card">
    <b>${esc(x.name)}</b> · ${esc(x.gender)} · ${esc(x.education)}<br>
    <span class="muted">${t("تصدیق", "Verification")}: ${esc(x.verification)} · ${t("رکنیت", "Membership")}: ${esc(membershipLabel(x.membership))} ·
    ${t("تصویر اجازت", "Photo permission")}: ${x.photoPermission ? "✓" : "—"} · ${t("تصویر منظور", "Photo approved")}: ${x.photoApproved ? "✓" : "—"}</span>
    ${x.photo ? `<p><img src="${x.photo}" style="width:80px;height:80px;border-radius:50%;object-fit:cover"></p>` : ""}
    <div class="row">
      <button class="small" onclick="adminSetTeacher('${x.id}',{verification:'approved',membership:'active'});render()">${t("منظور کریں", "Approve")}</button>
      <button class="small ghost" onclick="adminSetTeacher('${x.id}',{verification:'rejected',membership:'rejected'});render()">${t("مسترد", "Reject")}</button>
      <button class="small ghost" onclick="adminSetTeacher('${x.id}',{photoApproved:true});render()">${t("تصویر منظور", "Approve photo")}</button>
      <button class="small ghost" onclick="adminDeletePhoto('${x.id}');render()">${t("تصویر حذف", "Delete photo")}</button>
    </div></div>`).join("")}
  <h3>${t("صارفین اور بچے", "Users & children")} (<span class="num">${accounts.length}</span>)</h3>
  ${accounts.map(a => `<div class="card"><b>${esc(a.name)}</b> · ${esc(a.role)} · ${esc(a.phone)} · ${esc(a.email)}<br>
    <span class="muted">${(a.children || []).map(c => `${esc(c.name)} (${ageFromDob(c.dob)})`).join("، ")}</span>
    <div class="row">
      <button class="small ghost" onclick="adminDeleteId('${a.id}');render()">${t("شناختی کارڈ حذف", "Delete ID")}</button>
      <button class="small ghost" onclick="toggleBlock('${a.id}')">${a.status === "active" ? t("بند کریں", "Block") : t("کھولیں", "Unblock")}</button>
    </div></div>`).join("") || `<p class="muted">${t("کوئی صارف نہیں", "No users")}</p>`}
  <h3>${t("درخواستیں", "Requests")} (<span class="num">${reqs.length}</span>)</h3>
  ${reqs.map(r => `<div class="card">${esc(r.studentName)}${r.childName ? " (" + esc(r.childName) + ")" : ""} → ${esc(r.teacherName)} — <b>${esc(r.status)}</b>
    <div class="row"><button class="small" onclick="setRequest('${r.id}','accepted')">${t("قبول", "Accept")}</button>
    <button class="small ghost" onclick="setRequest('${r.id}','rejected')">${t("مسترد", "Reject")}</button></div></div>`).join("") || `<p class="muted">${t("کوئی درخواست نہیں", "No requests")}</p>`}`;
}
function toggleBlock(id) {
  const accounts = DB.accounts;
  const acc = accounts.find(a => a.id === id);
  if (acc) { acc.status = acc.status === "active" ? "blocked" : "active"; DB.accounts = accounts; }
  render();
}
function setRequest(id, status) {
  const reqs = DB.requests;
  const r = reqs.find(x => x.id === id);
  if (r) { r.status = status; DB.requests = reqs; }
  render();
}
