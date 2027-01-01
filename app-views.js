/* مناظر — نئی فائل، پری ویو ہو بہو */
let installPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;document.querySelectorAll(".installBtn").forEach(b=>b.style.display="")});
window.addEventListener("appinstalled",()=>{installPrompt=null;toast(S.lang==="ur"?"ایپ موبائل پر لگ گئی ہے":"App installed")});
async function installApp(){if(matchMedia("(display-mode: standalone)").matches||navigator.standalone){toast(S.lang==="ur"?"ایپ پہلے سے موبائل پر لگی ہے":"App already installed");return}if(installPrompt){installPrompt.prompt();const r=await installPrompt.userChoice;if(r.outcome==="accepted")installPrompt=null;return}document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet installsheet"><img src="icon-192.png" width="84" height="84" alt="" style="border-radius:20px;border:2px solid var(--gold)"><h3>${S.lang==="ur"?"موبائل پر ایپ لگائیں":"Install app"}</h3><ol class="installsteps"><li>${S.lang==="ur"?"براؤزر کا مینو بٹن دبائیں":"Open the browser menu"}</li><li>${S.lang==="ur"?"«ایپ انسٹال کریں» یا «ہوم اسکرین پر شامل کریں» منتخب کریں":"Choose Install app / Add to Home screen"}</li><li>${S.lang==="ur"?"ایپ کا آئیکن موبائل کی ہوم اسکرین پر آ جائے گا":"The app icon will appear on your home screen"}</li></ol><button class="btn big" onclick="closeSheet()">${S.lang==="ur"?"سمجھ گیا":"Got it"}</button></div></div>`}
const ADHKAR=["سُبْحَانَ ٱللَّٰهِ","ٱلْحَمْدُ لِلَّٰهِ","ٱللَّٰهُ أَكْبَرُ","لَا إِلَٰهَ إِلَّا ٱللَّٰهُ","أَسْتَغْفِرُ ٱللَّٰهَ","سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ","ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ"];
const EVENTS=[
{m:1,d:1,img:"crescent",ur:"ہجری نیا سال",en:"Islamic New Year",du:"یکم محرم سے نیا ہجری سال شروع ہوتا ہے۔ ہجری تقویم کی بنیاد نبی کریم ﷺ کی مکہ مکرمہ سے مدینہ منورہ ہجرت ہے، اسی لیے یہ دن ہجرت کی قربانی، صبر اور اللہ پر توکل کی یاد تازہ کرتا ہے۔ نئے سال میں اپنے اعمال کا جائزہ لینا اور نیکی کا عزم کرنا چاہیے۔",de:"1 Muharram begins the new Hijri year. The Hijri calendar is based on the Prophet's ﷺ migration from Makkah to Madinah, so this day renews the memory of sacrifice, patience and trust in Allah. It is a time to review one's deeds and resolve upon goodness."},
{m:1,d:1,img:"mosque",ur:"مدینہ منورہ کی طرف ہجرت",en:"Migration to Madinah",du:"نبی کریم ﷺ نے حضرت ابو بکر صدیق رضی اللہ عنہ کے ساتھ مکہ مکرمہ سے مدینہ منورہ ہجرت فرمائی۔ اہلِ مدینہ نے مہاجرین کا گرم جوشی سے استقبال کیا اور وہاں بھائی چارے، عدل اور انصاف پر مبنی اسلامی معاشرہ قائم ہوا۔ ہجرت ہمیں اللہ کی رضا کے لیے قربانی اور ثابت قدمی کا درس دیتی ہے۔",de:"The Prophet ﷺ migrated from Makkah to Madinah with Abu Bakr as-Siddiq (may Allah be pleased with him). The people of Madinah warmly welcomed the migrants, and a society built on brotherhood, justice and fairness was established there. The Hijrah teaches sacrifice and steadfastness for Allah's pleasure."},
{m:1,d:9,img:"lantern",ur:"یومِ تاسوعہ",en:"Day of Tasu'a",du:"9 محرم کو یومِ تاسوعہ کہتے ہیں۔ نبی کریم ﷺ نے فرمایا تھا کہ اگر اگلا سال آیا تو 9 محرم کا روزہ بھی رکھیں گے، اس لیے عاشورہ کے ساتھ 9 محرم کا روزہ رکھنا مستحب ہے تاکہ یہود کی مشابہت نہ ہو۔",de:"9 Muharram is called the Day of Tasu'a. The Prophet ﷺ said that if he lived to the next year he would also fast on the 9th, so fasting on 9 Muharram along with Ashura is recommended, to differ from the Jews."},
{m:1,d:10,img:"kaaba",ur:"یومِ عاشورہ",en:"Day of Ashura",du:"10 محرم یومِ عاشورہ ہے۔ اس دن اللہ تعالیٰ نے حضرت موسیٰ علیہ السلام اور بنی اسرائیل کو فرعون سے نجات دی تھی، اس لیے نبی کریم ﷺ نے اس دن روزہ رکھا اور رکھنے کی ترغیب دی؛ فرمایا کہ اس سے پچھلے سال کے گناہ معاف ہو جاتے ہیں۔ اسی دن 61 ہجری میں کربلا میں حضرت حسین رضی اللہ عنہ اور ان کے ساتھی شہید ہوئے، اس لیے یہ دن صبر اور حق پر ثابت قدمی کی یاد بھی ہے۔",de:"10 Muharram is the Day of Ashura. On this day Allah saved Musa (peace be upon him) and the Children of Israel from Pharaoh, so the Prophet ﷺ fasted and encouraged fasting, saying it expiates the sins of the previous year. On this day in 61 AH, Husayn (may Allah be pleased with him) and his companions were martyred at Karbala, so it is also a day of patience and standing firm upon the truth."},
{m:2,d:27,img:"arch-door",ur:"ہجرت کے سفر کا آغاز",en:"Beginning of the Hijrah Journey",du:"مشہور قول کے مطابق صفر کے آخر میں نبی کریم ﷺ نے حضرت ابو بکر صدیق رضی اللہ عنہ کے ساتھ مکہ سے ہجرت کا سفر شروع فرمایا اور غارِ ثور میں قیام فرمایا۔ اللہ تعالیٰ نے قرآن میں فرمایا: «غم نہ کرو، بے شک اللہ ہمارے ساتھ ہے»۔ (تاریخ میں اختلاف ہے)",de:"According to the well-known view, at the end of Safar the Prophet ﷺ began the migration journey from Makkah with Abu Bakr (may Allah be pleased with him) and stayed in the cave of Thawr. Allah says in the Qur'an: 'Do not grieve; indeed Allah is with us.' (The exact date is disputed)"},
{m:3,d:12,img:"mosque-night",ur:"میلاد النبی ﷺ",en:"Birth of the Prophet (PBUH)",du:"ربیع الاول میں نبی کریم ﷺ کی ولادت باسعادت ہوئی؛ مشہور قول 12 ربیع الاول کا ہے۔ آپ ﷺ تمام جہانوں کے لیے رحمت بنا کر بھیجے گئے۔ اس مہینے میں آپ ﷺ کی سیرت پڑھنا، درود شریف کی کثرت کرنا اور آپ کی سنت پر عمل کا عزم کرنا چاہیے۔",de:"The Prophet ﷺ was born in Rabi al-Awwal; the well-known view is 12 Rabi al-Awwal. He ﷺ was sent as a mercy to all the worlds. In this month one should read his Seerah, send abundant blessings upon him, and resolve to follow his Sunnah."},
{m:7,d:15,img:"mosque",ur:"پہلی مسجد کی تعمیر (مسجدِ قبا)",en:"Construction of first Mosque (Masjid-e-Quba)",du:"ہجرت کے موقع پر مدینہ منورہ پہنچ کر نبی کریم ﷺ نے قبا میں قیام فرمایا اور وہاں اسلام کی پہلی مسجد، مسجدِ قبا، کی بنیاد رکھی۔ قرآن مجید میں اس مسجد کی تعریف آئی ہے کہ اس کی بنیاد پہلے دن سے تقویٰ پر رکھی گئی۔ اس میں دو رکعت نماز کا ثواب عمرے کے برابر بتایا گیا ہے۔",de:"Upon reaching Madinah during the Hijrah, the Prophet ﷺ stayed at Quba and founded the first mosque of Islam, Masjid Quba. The Qur'an praises this mosque, whose foundation was laid on piety from the first day. Two rak'ahs prayed there carry the reward of an Umrah."},
{m:7,d:27,img:"banner-night",ur:"شبِ معراج",en:"Shab-e-Miraj",du:"مشہور قول کے مطابق 27 رجب کی رات نبی کریم ﷺ کو مسجدِ حرام سے مسجدِ اقصیٰ اور پھر آسمانوں کی سیر کرائی گئی، جسے اسراء و معراج کہتے ہیں۔ اسی رات پانچ وقت کی نمازیں فرض ہوئیں۔ یہ واقعہ اللہ تعالیٰ کی قدرت اور نماز کی عظمت کی بڑی نشانی ہے۔",de:"According to the well-known view, on the night of 27 Rajab the Prophet ﷺ was taken from Masjid al-Haram to Masjid al-Aqsa and then through the heavens — the Isra and Mi'raj. On this night the five daily prayers were made obligatory. It is a great sign of Allah's power and the greatness of prayer."},
{m:8,d:15,img:"lantern",ur:"شبِ برات",en:"Shab-e-Bara'at",du:"15 شعبان کی رات کو شبِ برات کہتے ہیں۔ احادیث میں اس رات اللہ تعالیٰ کی رحمت اور مغفرت کا ذکر آیا ہے، اس لیے مسلمان اس رات عبادت، دعا اور استغفار کا اہتمام کرتے ہیں اور اگلے دن روزہ رکھتے ہیں۔",de:"The night of 15 Sha'ban is called Shab-e-Bara'at. Hadith mention Allah's mercy and forgiveness on this night, so Muslims devote it to worship, dua and seeking forgiveness, and fast the following day."},
{m:8,d:15,img:"qibla",ur:"تحویلِ قبلہ",en:"Change of the Qibla",du:"2 ہجری میں شعبان کے مہینے میں نماز کا قبلہ بیت المقدس سے بدل کر خانہ کعبہ کر دیا گیا۔ یہ حکم سورۃ البقرہ میں نازل ہوا اور صحابہ کرام رضی اللہ عنہم نے نماز کے دوران ہی رخ کعبہ کی طرف پھیر لیا۔ (دن میں اختلاف ہے)",de:"In Sha'ban of 2 AH, the direction of prayer was changed from Jerusalem to the Kaaba. This command was revealed in Surah al-Baqarah, and the Companions turned towards the Kaaba during the prayer itself. (The exact day is disputed)"},
{m:9,d:1,img:"crescent",ur:"رمضان کا آغاز",en:"Beginning of Ramadan",du:"رمضان المبارک برکتوں، رحمتوں اور مغفرت کا مہینہ ہے۔ اس میں روزے فرض ہیں، قرآن مجید نازل ہوا، جنت کے دروازے کھول دیے جاتے ہیں اور شیاطین قید کر دیے جاتے ہیں۔ اس مہینے میں تلاوت، صدقہ، تراویح اور دعا کا خاص اہتمام کرنا چاہیے۔",de:"Ramadan is the month of blessings, mercy and forgiveness. Fasting is obligatory in it, the Qur'an was revealed in it, the gates of Paradise are opened and the devils are chained. One should give special attention to recitation, charity, Taraweeh and dua in this month."},
{m:9,d:17,img:"kaaba",ur:"یومِ بدر",en:"Day of Badr",du:"17 رمضان 2 ہجری کو غزوۂ بدر پیش آیا، جس میں تقریباً 313 مسلمانوں کا مقابلہ قریش کے بڑے لشکر سے ہوا۔ نبی کریم ﷺ نے ساری رات دعا فرمائی اور اللہ تعالیٰ نے فرشتوں کے ذریعے مدد فرمائی اور مسلمانوں کو فتح عطا فرمائی۔ قرآن نے اس دن کو «یوم الفرقان» کہا ہے۔",de:"On 17 Ramadan 2 AH the Battle of Badr took place, in which about 313 Muslims faced a much larger Quraysh army. The Prophet ﷺ supplicated all night, Allah aided the Muslims with angels and granted them victory. The Qur'an calls this the Day of Criterion."},
{m:9,d:20,img:"qibla-makkah",ur:"فتحِ مکہ",en:"Conquest Day of Makkah",du:"20 رمضان 8 ہجری کو مکہ مکرمہ بغیر بڑی جنگ کے فتح ہوا۔ نبی کریم ﷺ نے عام معافی کا اعلان فرمایا اور خانہ کعبہ کو بتوں سے پاک کیا۔ یہ فتح صبر، معافی اور اللہ کی مدد کی عظیم مثال ہے۔",de:"On 20 Ramadan 8 AH, Makkah was conquered without a major battle. The Prophet ﷺ declared a general amnesty and purified the Kaaba of idols. This conquest is a great example of patience, forgiveness and Allah's help."},
{m:9,d:21,img:"quran-book",ur:"نزولِ وحی کا آغاز",en:"First Revelation of the Qur'an",du:"رمضان المبارک میں غارِ حرا میں نبی کریم ﷺ پر پہلی وحی نازل ہوئی: «اِقْرَأْ بِاسْمِ رَبِّكَ»۔ یہی وہ مبارک آغاز ہے جس سے قرآن مجید کا نزول شروع ہوا جو 23 سال میں مکمل ہوا۔ (دن میں اختلاف ہے، آخری عشرے کی طاق راتوں میں سے ایک)",de:"In Ramadan, in the cave of Hira, the first revelation came to the Prophet ﷺ: 'Read in the name of your Lord.' This was the blessed beginning of the Qur'an's revelation, completed over 23 years. (The exact day is disputed; one of the odd nights of the last ten)"},
{m:9,d:21,img:"banner-night",ur:"لیلۃ القدر (متوقع)",en:"Laylat al-Qadar (Probable)",du:"لیلۃ القدر ہزار مہینوں سے بہتر رات ہے، اسی رات قرآن مجید نازل ہوا۔ نبی کریم ﷺ نے فرمایا کہ اسے رمضان کے آخری عشرے کی طاق راتوں میں تلاش کرو۔ اس رات عبادت، تلاوت اور دعا کا خاص اہتمام کرنا چاہیے، خاص طور پر یہ دعا: «اَللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي»۔",de:"Laylat al-Qadar is better than a thousand months; the Qur'an was revealed on this night. The Prophet ﷺ said to seek it in the odd nights of the last ten of Ramadan. Devote it to worship, recitation and dua, especially: 'O Allah, You are Pardoning and love pardon, so pardon me.'"},
{m:9,d:23,img:"banner-night",ur:"لیلۃ القدر (متوقع)",en:"Laylat al-Qadar (Probable)",du:"لیلۃ القدر ہزار مہینوں سے بہتر رات ہے، اسی رات قرآن مجید نازل ہوا۔ نبی کریم ﷺ نے فرمایا کہ اسے رمضان کے آخری عشرے کی طاق راتوں میں تلاش کرو۔ اس رات عبادت، تلاوت اور دعا کا خاص اہتمام کرنا چاہیے، خاص طور پر یہ دعا: «اَللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي»۔",de:"Laylat al-Qadar is better than a thousand months; the Qur'an was revealed on this night. The Prophet ﷺ said to seek it in the odd nights of the last ten of Ramadan. Devote it to worship, recitation and dua, especially: 'O Allah, You are Pardoning and love pardon, so pardon me.'"},
{m:9,d:25,img:"banner-night",ur:"لیلۃ القدر (متوقع)",en:"Laylat al-Qadar (Probable)",du:"لیلۃ القدر ہزار مہینوں سے بہتر رات ہے، اسی رات قرآن مجید نازل ہوا۔ نبی کریم ﷺ نے فرمایا کہ اسے رمضان کے آخری عشرے کی طاق راتوں میں تلاش کرو۔ اس رات عبادت، تلاوت اور دعا کا خاص اہتمام کرنا چاہیے، خاص طور پر یہ دعا: «اَللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي»۔",de:"Laylat al-Qadar is better than a thousand months; the Qur'an was revealed on this night. The Prophet ﷺ said to seek it in the odd nights of the last ten of Ramadan. Devote it to worship, recitation and dua, especially: 'O Allah, You are Pardoning and love pardon, so pardon me.'"},
{m:9,d:27,img:"banner-night",ur:"لیلۃ القدر (متوقع)",en:"Laylat al-Qadar (Probable)",du:"لیلۃ القدر ہزار مہینوں سے بہتر رات ہے، اسی رات قرآن مجید نازل ہوا۔ نبی کریم ﷺ نے فرمایا کہ اسے رمضان کے آخری عشرے کی طاق راتوں میں تلاش کرو۔ اس رات عبادت، تلاوت اور دعا کا خاص اہتمام کرنا چاہیے، خاص طور پر یہ دعا: «اَللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي»۔",de:"Laylat al-Qadar is better than a thousand months; the Qur'an was revealed on this night. The Prophet ﷺ said to seek it in the odd nights of the last ten of Ramadan. Devote it to worship, recitation and dua, especially: 'O Allah, You are Pardoning and love pardon, so pardon me.'"},
{m:9,d:29,img:"banner-night",ur:"لیلۃ القدر (متوقع)",en:"Laylat al-Qadar (Probable)",du:"لیلۃ القدر ہزار مہینوں سے بہتر رات ہے، اسی رات قرآن مجید نازل ہوا۔ نبی کریم ﷺ نے فرمایا کہ اسے رمضان کے آخری عشرے کی طاق راتوں میں تلاش کرو۔ اس رات عبادت، تلاوت اور دعا کا خاص اہتمام کرنا چاہیے، خاص طور پر یہ دعا: «اَللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي»۔",de:"Laylat al-Qadar is better than a thousand months; the Qur'an was revealed on this night. The Prophet ﷺ said to seek it in the odd nights of the last ten of Ramadan. Devote it to worship, recitation and dua, especially: 'O Allah, You are Pardoning and love pardon, so pardon me.'"},
{m:10,d:1,img:"mosque",ur:"عید الفطر",en:"Eid ul Fitr",du:"یکم شوال کو عید الفطر منائی جاتی ہے، جو رمضان کے روزوں کے بعد اللہ تعالیٰ کی طرف سے انعام اور خوشی کا دن ہے۔ اس دن صدقۂ فطر ادا کرنا، عید کی نماز پڑھنا، تکبیریں کہنا اور رشتہ داروں سے ملنا سنت ہے۔",de:"Eid al-Fitr is celebrated on 1 Shawwal, a day of reward and joy from Allah after the fasts of Ramadan. Giving Sadaqat al-Fitr, praying the Eid prayer, reciting takbir and meeting relatives are Sunnah on this day."},
{m:10,d:5,img:"arch-door",ur:"غزوۂ خندق",en:"Battle of the Trench",du:"5 ہجری میں شوال کے مہینے میں مختلف قبائل نے مدینہ منورہ کا محاصرہ کیا۔ حضرت سلمان فارسی رضی اللہ عنہ کے مشورے سے شہر کے گرد خندق کھودی گئی، اللہ تعالیٰ نے تیز ہوا کے ذریعے دشمن کو پسپا کر دیا۔ یہ واقعہ مشورے اور صبر کی اہمیت سکھاتا ہے۔ (دن میں اختلاف ہے)",de:"In Shawwal 5 AH, various tribes besieged Madinah. On the advice of Salman al-Farsi (may Allah be pleased with him), a trench was dug around the city, and Allah drove the enemy back with a fierce wind. It teaches the importance of consultation and patience. (The exact day is disputed)"},
{m:10,d:7,img:"mosque-night",ur:"غزوۂ احد",en:"Battle of Uhud",du:"شوال 3 ہجری میں احد کے مقام پر قریش سے مقابلہ ہوا۔ ابتدائی کامیابی کے بعد تیر اندازوں کے اپنی جگہ چھوڑنے سے مسلمانوں کو نقصان اٹھانا پڑا اور حضرت حمزہ رضی اللہ عنہ سمیت کئی صحابہ شہید ہوئے۔ یہ واقعہ امیر کی اطاعت اور صبر کا بڑا درس ہے۔ (دن میں اختلاف ہے)",de:"In Shawwal 3 AH the Muslims met Quraysh at Uhud. After initial success, the archers leaving their post caused loss, and many Companions were martyred, including Hamzah (may Allah be pleased with him). It is a great lesson in obedience and patience. (The exact day is disputed)"},
{m:10,d:10,img:"kaaba",ur:"غزوۂ حنین",en:"Battle of Hunayn",du:"فتحِ مکہ کے بعد شوال 8 ہجری میں حنین کے مقام پر ہوازن اور ثقیف سے مقابلہ ہوا۔ ابتدا میں مسلمانوں کو مشکل پیش آئی مگر نبی کریم ﷺ کی ثابت قدمی سے اللہ تعالیٰ نے فتح عطا فرمائی۔ قرآن میں اس واقعے کا ذکر آیا ہے کہ کثرت پر بھروسا نہیں کرنا چاہیے۔ (دن میں اختلاف ہے)",de:"After the conquest of Makkah, in Shawwal 8 AH, the Muslims faced Hawazin and Thaqif at Hunayn. At first they faced difficulty, but through the Prophet's ﷺ steadfastness Allah granted victory. The Qur'an mentions this event, teaching not to rely on numbers. (The exact day is disputed)"},
{m:11,d:1,img:"arch-frame",ur:"صلحِ حدیبیہ",en:"Treaty of Hudaybiyyah",du:"ذوالقعدہ 6 ہجری میں نبی کریم ﷺ عمرے کے ارادے سے مکہ تشریف لے گئے اور حدیبیہ کے مقام پر قریش سے دس سالہ صلح ہوئی۔ بظاہر شرائط سخت تھیں مگر قرآن نے اسے «فتحِ مبین» کہا، اور اگلے سال مسلمانوں نے عمرۃ القضاء ادا کیا۔ (دن میں اختلاف ہے)",de:"In Dhul-Qadah 6 AH the Prophet ﷺ set out for Umrah and a ten-year treaty was made with Quraysh at Hudaybiyyah. Its terms seemed hard, yet the Qur'an called it a clear victory, and the next year the Muslims performed the compensatory Umrah. (The exact day is disputed)"},
{m:12,d:8,img:"kaaba",ur:"حج کا آغاز (یوم الترویہ)",en:"Beginning of Hajj",du:"8 ذوالحجہ کو یوم الترویہ کہتے ہیں، اس دن سے حج کے مناسک شروع ہوتے ہیں اور حاجی منیٰ کی طرف روانہ ہوتے ہیں۔ ذوالحجہ کے پہلے دس دن نیک اعمال کے لیے سال کے افضل ترین دن ہیں۔",de:"8 Dhul-Hijjah is the Day of Tarwiyah; the rites of Hajj begin and pilgrims proceed to Mina. The first ten days of Dhul-Hijjah are the best days of the year for righteous deeds."},
{m:12,d:9,img:"qibla-makkah",ur:"یومِ عرفہ",en:"Day of 'Arafah",du:"9 ذوالحجہ یومِ عرفہ ہے، حج کا سب سے بڑا رکن وقوفِ عرفہ اسی دن ہوتا ہے۔ اسی دن حجۃ الوداع میں نبی کریم ﷺ نے تاریخی خطبہ ارشاد فرمایا۔ غیر حاجی کے لیے اس دن کا روزہ دو سال کے گناہوں کا کفارہ بتایا گیا ہے۔",de:"9 Dhul-Hijjah is the Day of Arafah; the greatest rite of Hajj, the standing at Arafah, takes place on this day. During the Farewell Hajj the Prophet ﷺ delivered his historic sermon on this day. For non-pilgrims, fasting this day expiates two years of sins."},
{m:12,d:10,img:"kaaba",ur:"عید الاضحیٰ (یوم النحر)",en:"Eid al-Adha (Day of Nahr)",du:"10 ذوالحجہ کو عید الاضحیٰ منائی جاتی ہے، جو حضرت ابراہیم علیہ السلام کی قربانی کی یاد ہے۔ اس دن عید کی نماز، قربانی اور تکبیراتِ تشریق کا اہتمام کیا جاتا ہے۔",de:"Eid al-Adha is celebrated on 10 Dhul-Hijjah, in memory of the sacrifice of Ibrahim (peace be upon him). The Eid prayer, sacrifice and the takbirs of Tashreeq are observed on this day."},
{m:12,d:11,img:"lantern",ur:"ایامِ تشریق",en:"Days of Tashreeq",du:"11، 12 اور 13 ذوالحجہ کو ایامِ تشریق کہتے ہیں۔ یہ کھانے پینے اور اللہ کے ذکر کے دن ہیں، ان دنوں میں روزہ رکھنا منع ہے اور ہر فرض نماز کے بعد تکبیراتِ تشریق پڑھی جاتی ہیں۔ حاجی ان دنوں منیٰ میں قیام اور رمی کرتے ہیں۔",de:"11, 12 and 13 Dhul-Hijjah are the Days of Tashreeq — days of eating, drinking and remembering Allah. Fasting is prohibited on them, and the takbirs of Tashreeq are recited after every obligatory prayer. Pilgrims stay in Mina and stone the pillars on these days."}];
const EV_MONTHS_EN=["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Ula","Jumada al-Akhirah","Rajab","Sha'ban","Ramadan","Shawwal","Dhul-Qadah","Dhul-Hijjah"];
function evParts(d){const p=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"}).formatToParts(d);const g=n=>+p.find(x=>x.type===n).value;return{d:g("day"),m:g("month"),y:g("year")}}
function evGreg(e){if(e._g)return e._g;const now=new Date(),cur=evParts(now);let off=Math.round(((e.m-cur.m)*29.53+(e.d-cur.d)+354)%354);for(let o=Math.max(0,off-4);o<=off+6;o++){const dt=new Date(now.getFullYear(),now.getMonth(),now.getDate()+o),p=evParts(dt);if(p.m===e.m&&p.d===e.d){e._g=dt;e._y=p.y;return dt}}const dt=new Date(now.getFullYear(),now.getMonth(),now.getDate()+off);e._g=dt;e._y=cur.y;return dt}
function evUpcoming(){const now=new Date();return EVENTS.map((e,i)=>({e,i,g:evGreg(e)})).sort((a,b)=>a.g-b.g)}
function evDateLine(e){const ur=S.lang==="ur",g=evGreg(e),gs=g.toLocaleDateString("en-GB",{day:"numeric",month:"numeric",year:"numeric"});return ur?`${e.d}/${e.m}/${e._y} ھ • ${gs}`:`${e.d}/${e.m}/${e._y} AH • ${gs}`}
function evTitle(e){return S.lang==="ur"?e.ur:e.en}
const DUAS=[
["کھانے سے پہلے","بِسْمِ اللّٰهِ وَعَلٰى بَرَكَةِ اللّٰهِ","اللہ کے نام سے اور اللہ کی برکت پر (کھاتا ہوں)"],
["کھانے کے بعد","اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِيْنَ","تمام تعریفیں اللہ کے لیے جس نے ہمیں کھلایا پلایا اور مسلمان بنایا"],
["سونے سے پہلے","اَللّٰهُمَّ بِاسْمِكَ أَمُوْتُ وَأَحْيَا","اے اللہ! تیرے نام سے مرتا اور جیتا ہوں"],
["جاگنے پر","اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ","تمام تعریفیں اللہ کے لیے جس نے ہمیں موت کے بعد زندگی دی اور اسی کی طرف اٹھنا ہے"],
["گھر سے نکلتے وقت","بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ","اللہ کے نام سے، میں نے اللہ پر بھروسا کیا، گناہ سے بچنے اور نیکی کی طاقت اللہ ہی سے ہے"],
["گھر میں داخل ہوتے وقت","بِسْمِ اللّٰهِ وَلَجْنَا وَبِسْمِ اللّٰهِ خَرَجْنَا وَعَلٰى رَبِّنَا تَوَكَّلْنَا","اللہ کے نام سے ہم داخل ہوئے اور اللہ کے نام سے نکلے اور اپنے رب پر بھروسا کیا"],
["مسجد میں داخل ہوتے وقت","اَللّٰهُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ","اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے"],
["مسجد سے نکلتے وقت","اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ مِنْ فَضْلِكَ","اے اللہ! میں تجھ سے تیرے فضل کا سوال کرتا ہوں"],
["بیت الخلا جانے سے پہلے","اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ","اے اللہ! میں خبیث جنوں اور جنیوں سے تیری پناہ چاہتا ہوں"],
["بیت الخلا سے نکل کر","غُفْرَانَكَ","اے اللہ! میں تیری بخشش چاہتا ہوں"],
["چھینک آنے پر","اَلْحَمْدُ لِلّٰهِ","تمام تعریفیں اللہ کے لیے ہیں"],
["علم میں اضافے کی دعا","رَبِّ زِدْنِيْ عِلْمًا","اے میرے رب! میرے علم میں اضافہ فرما"],
["والدین کے لیے دعا","رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِيْ صَغِيْرًا","اے میرے رب! ان دونوں پر رحم فرما جیسا انہوں نے بچپن میں مجھے پالا"],
["سفر کی دعا","سُبْحَانَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهُ مُقْرِنِيْنَ","پاک ہے وہ ذات جس نے اسے ہمارے لیے مسخر کیا اور ہم اسے قابو میں لانے والے نہ تھے"]];
const Views={
dispatch(){const{tab,view,arg}=route;
 if(view==="qaida")return Practice.qaidaHome();
 if(view==="qaidaIntro")return Practice.qaidaIntro(arg);
 if(view==="qaidaGrid")return Practice.qaidaGrid(arg);
 if(view==="qaidaLesson")return Practice.qaidaLesson(arg);
 if(view==="quran")return Practice.quranHome();
 if(view==="quranAyah")return Practice.quranAyah(arg);
 if(view==="mushaf")return this.mushaf(arg);
 if(view==="teachers")return Profiles.listHTML();
 if(view==="myRequests")return Profiles.myRequestsHTML();
 if(view==="teacherDash")return Profiles.teacherDashHTML();
 if(view==="videoClass")return Profiles.classHTML(arg);
 if(view==="account")return this.account();
 if(view==="admin")return Profiles.adminHTML();
 if(view==="prayer")return this.prayer();
 if(view==="qibla")return this.qibla();
 if(view==="tasbih")return this.tasbih();
 if(view==="duas")return this.duas(arg);
 if(view==="duaLearn")return Practice.duaHome();
 if(view==="duaCat")return Practice.duaCat(arg);
 if(view==="duaList")return Practice.duaList(arg);
 if(view==="duaPractice")return Practice.duaPractice(arg);
 if(view==="calendar")return this.calendar(arg);
  if(view==="event")return this.eventDetail(arg);
 if(view==="streak")return this.streakScreen(arg||0);
 if(view==="reminder")return this.reminderScreen();
 if(view==="guide")return Guide.home();
 if(view==="guideTopic")return Guide.topicPage(arg);
 if(view==="kids")return this.kidsHome();
 if(view==="kidsQuran")return Practice.kidsQuran();
 if(view==="kidsAyah")return Practice.kidsAyah(arg);
 if(view==="kidsDuas")return Practice.kidsDuaHome();
 if(view==="kidsDuaPractice")return Practice.kidsDuaPractice(arg);
 if(view==="kidsLesson")return Practice.kidsLesson(arg);
 if(view==="kidsGift")return Practice.kidsGift(arg);
 if(view==="kidsProfile")return this.kidsProfile();
 if(view==="kidsParents")return this.kidsParents();
 if(view==="kidsJourney")return this.kidsJourney();
 if(view==="kidsGames")return this.kidsGames(arg);
 if(view==="kidsRewards")return this.kidsRewards();
 if(view==="kidsProgress")return this.kidsProgress();
 if(view==="kidsMore")return this.kidsMore();
 if(view==="kidsMoreTopic")return this.kidsMoreTopic(arg);
 return {learn:this.home,read:this.reading,ibadaat:this.ibadaat,progress:this.progress,settings:this.settings}[tab].call(this)},
after(){const{view,arg}=route;
 if(view==="home"||route.tab==="learn"&&view==="home"){this.loadNextPrayer()}
 if(view==="ibadaat"||route.tab==="ibadaat"&&view==="home"){this.loadVerse("verseBox2");this.loadPrayerStrip()}
 if(view==="mushaf")this.loadMushaf(Array.isArray(arg)?arg[0]:arg,Array.isArray(arg)?arg[1]:1);
 if(view==="quranAyah")Practice.loadAyah(arg[0],arg[1]);
 if(view==="kidsAyah")Practice.loadKidsAyah(arg[0],arg[1]);
 if(view==="prayer")this.loadPrayer();
 if(view==="qibla")this.startCompass();Profiles.after(view);if(view==="videoClass")Profiles.startClassTimer()},
name(){return S.user?S.user.name:t("guest")},
home(){const today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
 return `<main class="home"><div class="row homehead"><span class="avatar">${icon("user")}</span><div class="grow"><h2 style="font-size:1.25rem">${esc(this.name())}</h2><div class="mut small homedate"><bdi class="num" dir="ltr">${today}</bdi><span aria-hidden="true">·</span><bdi>${hijri()}</bdi></div></div><span class="pill">${icon("star","icon")} <span class="num">${S.points}</span></span><button class="btn ghost sm" style="border-radius:50%;width:42px;height:42px;padding:0" onclick="toast('${S.lang==="ur"?"کوئی اطلاع نہیں":"No notifications"}')">${icon("bell")}</button></div>
 <div class="searchwrap"><div class="search">${icon("search")}<input id="homeSearch" autocomplete="off" placeholder="${S.lang==="ur"?"سورت، پارہ، قاعدہ، تسبیح تلاش کریں…":"Search surah, juzz, qaida, tasbih…"}" oninput="Views.searchInput(this,'homeResults')" onfocus="Views.searchInput(this,'homeResults')" onkeydown="Views.searchKey(event,'homeResults')"><button type="button" class="micbtn" onclick="Views.voiceSearch('homeSearch','homeResults',this)" aria-label="${S.lang==="ur"?"بول کر تلاش کریں":"Voice search"}">${icon("mic")}</button><button class="btn sm" onclick="Views.doSearch()">${S.lang==="ur"?"تلاش":"Search"}</button></div><div id="homeResults" class="searchresults"></div></div>
 <div class="hero"><div class="art">${heroArt()}</div><div class="txt"><h1><span>${S.lang==="ur"?"قرآن پاک":"Quran Pak"}</span><span>${S.lang==="ur"?"ڈیجیٹل استاد":"Digital Ustad"}</span></h1><div class="tag">${t("tag")}</div></div></div>
 <div class="audience-switch" role="group" aria-label="${S.lang==="ur"?"بڑوں یا بچوں کے لیے":"Adults or children"}"><button type="button" class="audience-btn adults active" aria-current="page"><span class="audience-ring">${icon("user")}</span><b>${S.lang==="ur"?"بڑوں کے لیے":"For Adults"}</b><small>${S.lang==="ur"?"قاعدہ، قرآن اور عبادت":"Qaida, Quran & worship"}</small></button><button type="button" class="audience-btn kids" onclick="go('learn','kids')"><span class="audience-ring">${icon("star")}</span><b>${S.lang==="ur"?"بچوں کے لیے":"For Children"}</b><small>${S.lang==="ur"?"کھیل کر سیکھیں، تحفہ کھولیں":"Learn, play & unlock gifts"}</small></button></div>
 <div class="card row nextprayer" id="nextPrayer" onclick="go('ibadaat','prayer')" style="cursor:pointer"><span class="iconchip">${artTile("prayer")}</span><div class="grow"><div class="mut small">${t("nextPrayer")}</div><b id="npName">${t("loading")}</b><div class="bar"><i id="npBar" style="width:0%"></i></div><div class="mut small" id="npLeft"></div></div><b class="num" id="npTime" style="font-size:1.3rem"></b></div>
 <div class="tiles home-banners"><button class="tile home-banner qaida-banner" onclick="go('learn','qaida')" aria-label="${S.lang==="ur"?"نورانی قاعدہ":"Noorani Qaida"}"><img src="assets/art/home-qaida-button.png?v=161" alt="" loading="eager" decoding="async"><span class="home-banner-name">${S.lang==="ur"?"نورانی قاعدہ":"Noorani Qaida"}</span></button>
 <button class="tile home-banner quran-banner" onclick="go('learn','quran')" aria-label="${S.lang==="ur"?"قرآن پاک":"Quran Pak"}"><img src="assets/art/home-quran-button.png?v=161" alt="" loading="eager" decoding="async"><span class="home-banner-name">${S.lang==="ur"?"قرآن پاک":"Quran Pak"}</span></button></div>
 ${this.homeCards()}
 <button class="btn gold big installBtn" onclick="installApp()">${icon("download")}${S.lang==="ur"?"موبائل پر ایپ لگائیں":"Install app on mobile"}</button>
 ${typeof Guide!=="undefined"?Guide.strip():""}</main>`},
homeCards(){const ur=S.lang==="ur";const now=new Date();const monday=new Date(now);monday.setDate(now.getDate()-((now.getDay()+6)%7));
 const days=Array.from({length:7},(_,i)=>{const d=new Date(monday);d.setDate(monday.getDate()+i);const k=dayKey(d);const pc=dayPct(k);const done=pc>=100;const today=d.toDateString()===now.toDateString();
  return `<span class="streakday ${done?"active done":""} ${today?"today":""}" title="${pc}%"><i style="--p:${pc}"><b>${done?"✦":today?"●":"·"}</b></i><em>${ur?["پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ","اتوار"][i]:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</em></span>`}).join("");const todayPc=dayPct(dayKey(now));
 const correct=Object.keys(S.qaidaDone).length+Object.keys(S.quranDone).length+Object.keys(S.duaDone||{}).length;
 const wrong=Object.keys(S.qaidaWrong).length+Object.keys(S.quranWrong).length+Object.keys(S.duaWrong||{}).length;
 const attempts=correct+wrong;const daysActive=Object.keys(S.history).filter(k=>(S.history[k]||0)>0).length;
 return `<div class="card streakcard" onclick="go('learn','streak',0)" role="button"><div class="row"><h3 class="grow">${ur?"میرا سلسلہ":"My Streak"}</h3><span class="streakpill"><span class="num">${S.streak||0}</span> ${ur?"دن":"Day"}</span><span class="chev">›</span></div><div class="streakweek" dir="ltr">${days}</div><div class="mut small streakgoal">${ur?"آج کا حصہ":"Today's portion"}: <span class="num">${todayPc}%</span> ${todayPc>=100?(ur?"✓ مکمل":"✓ complete"):(ur?"— 5 آیات کے برابر پڑھنے سے دائرہ بھرے گا":"— fills as you complete 5 ayat worth")}</div></div>
 <div class="card remindcard" onclick="go('learn','reminder')" role="button"><span class="bellicon">${icon("bell")}</span><div class="grow"><h3>${ur?"روزانہ یاد دہانی":"Daily Reminders"}</h3><p class="mut">${ur?"اپنے دن کے مطابق یاد دہانی مقرر کریں۔":"Set reminders that suit your day."} <span class="num" dir="ltr">${S.reminder||"07:00"}</span> · ${S.notif&&S.notif.daily?(ur?"چالو":"On"):(ur?"بند":"Off")}</p></div><span class="chev">›</span></div>
 <div class="card historycard" onclick="go('progress')" role="button"><div class="row"><h3 class="grow">${ur?"سیکھنے کی تاریخ":"Learning History"}</h3><span class="histpills"><span title="${ur?"درست":"Correct"}"><i class="dot g"></i><b class="num">${correct}</b></span><span title="${ur?"غلط":"Wrong"}"><i class="dot o"></i><b class="num">${wrong}</b></span><span title="${ur?"پوائنٹس":"Points"}"><i class="dot r"></i><b class="num">${S.points||0}</b></span></span></div>
 <div class="histnums"><div><b class="num">${daysActive}</b><span>${ur?"فعال دن":"Days Active"}</span></div><div><b class="num">${attempts}</b><span>${ur?"کل کوششیں":"Total Attempts"}</span></div></div></div>`},
 kidsStats(){const ur=S.lang==="ur",prof=S.kidsProfile||{},done=S.kidsDone||{},gifts=S.kidsGift||{};
  const short=[1,103,108,109,110,112,113,114];
  const ayatTot=short.reduce((t,n)=>t+SURAHS[n-1][3],0);
  const ayatDone=short.reduce((t,n)=>t+Array.from({length:SURAHS[n-1][3]},(_,k)=>S.quranDone[n+":"+(k+1)]?1:0).reduce((a,b)=>a+b,0),0);
  const items=kidsItems(),next=items.findIndex((_,i)=>!done[i]);
  return{ur,prof,name:prof.name||(S.child&&S.child.name)||(ur?"ننھا دوست":"Little friend"),avatar:prof.avatar||"🧒",
   lessons:Object.keys(done).length,lessonsTot:items.length,next:next<0?items.length-1:next,allDone:next<0,
   gifts:Object.values(gifts).filter(v=>v>=5).length,giftStars:Object.values(gifts).reduce((t,v)=>t+Math.min(5,v||0),0),
   duas:kidsDuaDoneN(),duasTot:KIDS_DUAS.length,ayat:ayatDone,ayatTot,favs:S.kidsFav||[],items}},
 kidsHead(title,icon,fbView){const ur=S.lang==="ur";return `<div class="kw-top">${kidsNavBtns(fbView||"kids")}<span class="kw-topbtns"><button type="button" class="kw-navbtn home" onclick="go('learn','kids')" aria-label="${ur?"بچوں کی دنیا — ہوم":"Children's World — home"}">🏠 ${ur?"ہوم":"Home"}</button><button type="button" class="kw-round red" onclick="go('learn')">${ur?"باہر نکلیں":"Exit"} 🚪</button></span></div>
  <div class="kw-sign small"><span class="kw-leaf">🌿</span><div><h1>${icon} ${title}</h1><div class="kw-site-name">${ur?"قرآن پاک ڈیجیٹل استاد":"Quran Pak Digital Ustad"}</div></div><span class="kw-leaf flip">🌿</span></div>`},
 kidsGameCard(a,i,st){const ur=st.ur,fav=st.favs.includes(i);
  return `<div class="kw-game c${i%8}"><button type="button" class="kw-fav" onclick="Views.toggleKidsFav(${i})" aria-label="${ur?"پسندیدہ":"Favourite"}">${fav?"❤️":"🤍"}</button><span class="kw-game-lock">${kidsGiftIcon(i)}</span><span class="kw-level">${ur?"لیول":"Level"} <b class="num">1-3</b></span><button type="button" class="kw-game-main" onclick="go('learn','kidsGift',${i})"><span class="kw-game-icon">${a[0]}</span><span class="kw-game-name">${ur?a[1]:a[2]}</span></button><span class="kw-play">▶</span></div>`},
 toggleKidsFav(i){S.kidsFav=S.kidsFav||[];const k=S.kidsFav.indexOf(i);if(k>=0)S.kidsFav.splice(k,1);else S.kidsFav.push(i);save();render()},
 kidsHome(){const st=this.kidsStats(),ur=st.ur,it=st.items[st.next];
  const flow=ur?[["👂","سیکھو"],["🧠","یاد کرو"],["📖","پڑھو"],["🎤","سناؤ"],["🎁","تحفہ"],["➡️","اگلا"]]:[["👂","Learn"],["🧠","Remember"],["📖","Read"],["🎤","Recite"],["🎁","Gift"],["➡️","Next"]];
  const learn=[["🌙",ur?"میرا روزانہ سبق":"My daily lesson",ur?"بسم اللہ، اعوذ باللہ اور حروف":"Bismillah, Auzubillah & letters","go('learn','kidsJourney')","qaida"],
   ["📚",ur?"نورانی قاعدہ":"Noorani Qaida",ur?"تمام تختیاں اور حروف":"All lessons & letters","go('learn','qaida')","quran"],
   ["📖",ur?"قرآن پاک":"Quran Pak",ur?"چھوٹی سورتیں، آیت بہ آیت":"Short surahs, ayah by ayah","go('learn','kidsQuran')","duas"],
   ["🤲",ur?"چھوٹی روزمرہ دعائیں":"Short daily duas",ur?"کھانے، پانی، سونے کی دعائیں":"Eating, water & sleeping","go('learn','kidsDuas')","adults"]];
  const mine=[["🧒",ur?"میری پروفائل":"My profile","go('learn','kidsProfile')"],["🏆",ur?"میری کامیابیاں":"My achievements","go('learn','kidsRewards')"],
   ["📊",ur?"میری پیش رفت":"My progress","go('learn','kidsProgress')"],["❤️",ur?"پسندیدہ گیمز":"Favourite games","go('learn','kidsGames','fav')"]];
  return `<main class="kids-home kw">
  <div class="kw-top"><button type="button" class="kw-profile" onclick="go('learn','kidsProfile')"><span class="kw-avatar">${st.avatar}</span><b>${esc(st.name)}</b><i>⭐ <span class="num">${st.giftStars}</span></i></button>
  <span class="kw-topbtns"><button type="button" class="kw-round purple" onclick="go('settings')" aria-label="${ur?"سیٹنگز":"Settings"}">⚙️</button><button type="button" class="kw-round red" onclick="go('learn')">${ur?"باہر نکلیں":"Exit"} 🚪</button></span></div>
   <div class="kw-navrow">${kidsNavBtns("home")}</div>
  <div class="kw-sign"><span class="kw-leaf">🌿</span><div><h1>${ur?"بچوں کی دنیا":"Children's World"}</h1><div class="kw-site-name">${ur?"قرآن پاک ڈیجیٹل استاد":"Quran Pak Digital Ustad"}</div><p>${ur?"سیکھیں • کھیلیں • آگے بڑھیں":"Learn • Play • Grow"}</p></div><span class="kw-leaf flip">🌿</span></div>
  <section class="kw-scene"><img class="kids-hero-img" src="assets/art/kids-hero.png?v=187" alt=""><p class="kw-salam">${ur?"السلام علیکم":"Assalamu alaikum"}، ${esc(st.name)}! 🌈</p></section>
  <section class="kw-continue"><div class="grow"><small>${st.allDone?(ur?"ماشاء اللہ! روزانہ سبق مکمل":"Masha Allah! Daily lessons complete"):(ur?"آج کا سبق":"Today's lesson")}</small>
   <p class="kw-date">📅 ${new Date().toLocaleDateString(ur?"ur-PK":"en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${hijri()}</p>
   <h2 class="kw-front-name${st.next<2?" kw-front-phrase":" kw-front-letter"}" dir="rtl">${esc(it.t)}</h2><p class="kw-front-sub">${ur?it.ur:it.en} · <span class="num">${st.lessons}/${st.lessonsTot}</span> ${ur?"مکمل":"done"}</p>
   <p class="kw-locktext">${kidsLockLabel(st.next,ur)}${kidsLockState(st.next)==="locked"?(ur?" · ٹیسٹ کے لیے ابھی کھلا ہے":" · open for testing"):""}</p>
   <div class="kw-bar"><i style="width:${Math.round(st.lessons/st.lessonsTot*100)}%"></i></div></div>
   <div class="kw-continue-btns"><button type="button" class="kw-start" onclick="go('learn','kidsLesson',${st.next})">▶ ${st.lessons?(ur?"جاری رکھیں":"Continue"):(ur?"شروع کریں":"Start")}</button>
   <button type="button" class="kw-giftbtn" onclick="go('learn','kidsGift',${st.next})">${kidsGiftIcon(st.next)} ${ur?"آج کا تحفہ":"Today's gift"}</button></div></section>
  <section class="kw-flow" aria-label="${ur?"طریقہ":"How it works"}">${flow.map((f,i)=>`<div class="kw-step c${i}"><b>${f[0]}</b><span>${f[1]}</span>${i<5?'<i class="kw-arrow">◀</i>':""}</div>`).join("")}</section>
  <h2 class="kw-sechead">📚 ${ur?"سیکھیں":"Learn"}</h2>
  <div class="kids-sections">${learn.map(x=>`<button type="button" class="kids-section ${x[4]}" onclick="${x[3]}">${x[4]==="quran"?`<span class="kw-sec-lock">${kidsTakhtiIcon(1)}</span>`:""}<span class="kw-sec-icon">${x[0]}</span><b>${x[1]}</b><small>${x[2]}</small><span class="kw-play">▶</span></button>`).join("")}</div>
  <h2 class="kw-sechead">🎮 ${ur?"کھیلیں — تحفے والی سرگرمیاں":"Play — gift activities"}</h2>
  <section class="kw-games">${KIDS_ACTS.slice(0,8).map((a,i)=>this.kidsGameCard(a,i,st)).join("")}</section>
  <button type="button" class="kw-wide purple" onclick="go('learn','kidsGames')">🎮 ${ur?"تمام 151 گیمز دیکھیں":"See all 151 games"} ▶</button>
  <h2 class="kw-sechead">🌟 ${ur?"میری دنیا":"My world"}</h2>
  <div class="kw-mine">${mine.map((x,i)=>`<button type="button" class="kw-sidebtn ${["blue","gold","pink","red"][i]}" onclick="${x[2]}">${x[0]} ${x[1]}</button>`).join("")}</div>
  <h2 class="kw-sechead">👨‍👩‍👧 ${ur?"والدین کے لیے":"For parents"}</h2>
  <button type="button" class="kw-parents" onclick="go('learn','kidsParents')"><span>👨‍👩‍👧</span><span class="grow"><b>${ur?"والدین کی رپورٹ":"Parents' report"}</b><small>${ur?"پیش رفت، ہفتہ وار منصوبہ اور اگلا سبق":"Progress, weekly plan & next lesson"}</small></span><span class="kw-play">▶</span></button>
  <h2 class="kw-sechead">🌈 ${ur?"مزید سیکھیں":"Learn more"}</h2>
  <button type="button" class="kw-morebtn" onclick="go('learn','kidsMore')"><span>➡️</span><span class="grow"><b>${ur?"اگلا صفحہ — مزید":"Next page — More"}</b><small>${ur?"کہانیاں، عادتیں، سنت، وضو، نماز، نام اور معلومات":"Stories, habits, sunnah, wudu, salah, names & facts"}</small></span><span class="kw-play">▶</span></button>
  </main>`},

 kidsSpeak(tid,i,j){if(typeof stopKalima==="function")stopKalima();const t=this.kidsMoreTopics().find(x=>x[0]===tid);if(!t)return;const it=t[4][i];let txt;
  if(it[1]&&!Array.isArray(it[1])&&typeof it[1]==="object")txt=it[0]+". "+it[1].m; /* kalima: computer speaks only Urdu/English meaning, never Arabic */
  else txt=it[0]+". "+(Array.isArray(it[1])?it[1].map(x=>x[0]+". "+x[1]).join(" "):it[1]);
  if(j!==undefined&&Array.isArray(it[1]))txt=it[1][j][0]+". "+it[1][j][1];
  txt=txt.replace(/[ؓﷺ]/g,"").replace(/—/g," ");
  if(!("speechSynthesis" in window)){toast(S.lang==="ur"?"اس موبائل میں آواز والا آپشن نہیں":"No voice option on this phone");return}
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang=S.lang==="ur"?"ur-PK":"en-US";u.rate=.92;
  const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith(S.lang==="ur"?"ur":"en"));if(v)u.voice=v;speechSynthesis.speak(u)},
 kidsStopSpeak(){try{speechSynthesis.cancel()}catch(e){}if(typeof stopKalima==="function")stopKalima()},
 kidsMoreTopics(){const ur=S.lang==="ur";const L=(a,b)=>ur?a:b;const P=(n,e,u,en)=>[L(n,e),L(u,en)];return [
  ["stories","📖",L("انبیا کرام علیہم السلام","Prophets (AS)"),L("پیغمبروں کے واقعات اور سبق","Stories & lessons of the prophets"),[
   P("حضرت آدم علیہ السلام","Adam (AS)","اللہ تعالیٰ نے حضرت آدم علیہ السلام کو مٹی سے پیدا فرمایا اور انہیں تمام چیزوں کے نام سکھائے۔ فرشتوں نے اللہ کے حکم سے انہیں سجدہ کیا مگر ابلیس نے تکبر کیا اور انکار کر دیا۔ حضرت آدم علیہ السلام اور حضرت حوا جنت میں رہتے تھے، پھر ایک غلطی ہوئی تو دونوں نے فوراً اللہ سے معافی مانگی اور اللہ نے معاف فرما دیا۔ زمین پر آ کر انہوں نے اللہ کی عبادت اور نیکی کی تعلیم دی۔ سبق: غلطی ہو جائے تو فوراً توبہ کرو، تکبر کبھی نہ کرو۔","Allah created Adam (AS) from clay and taught him the names of things. The angels prostrated by Allah's command but Iblis refused in pride. After a mistake, Adam and Hawwa asked Allah's forgiveness at once and He forgave them. Lesson: repent quickly and never be proud."),
   P("حضرت ادریس علیہ السلام","Idris (AS)","حضرت ادریس علیہ السلام بہت سچے اور نیک پیغمبر تھے۔ قرآن پاک میں اللہ نے ان کی تعریف فرمائی کہ وہ سچے نبی تھے اور اللہ نے انہیں بلند مقام عطا فرمایا۔ وہ لوگوں کو اللہ کی عبادت، سچائی اور نیکی کی دعوت دیتے تھے۔ کہا جاتا ہے کہ انہوں نے لکھنے اور حساب کی تعلیم بھی دی۔ سبق: سچ بولنا اور علم سیکھنا اللہ کو بہت پسند ہے۔","Idris (AS) was a truthful prophet whom Allah praised and raised to a high place. He called people to worship Allah, truth and goodness. Lesson: truth and learning are beloved to Allah."),
   P("حضرت نوح علیہ السلام","Nuh (AS)","حضرت نوح علیہ السلام نے ساڑھے نو سو سال تک اپنی قوم کو اللہ کی عبادت کی دعوت دی مگر بہت کم لوگ ایمان لائے۔ اللہ کے حکم سے انہوں نے بڑی کشتی بنائی، لوگ مذاق اڑاتے رہے مگر وہ صبر کرتے رہے۔ پھر طوفان آیا اور ایمان والے کشتی میں بچ گئے۔ سبق: نیکی کی بات صبر سے کہتے رہو، اللہ پر بھروسا رکھو، مذاق اڑانے والوں سے نہ ڈرو۔","Nuh (AS) invited his people for 950 years; few believed. By Allah's command he built a great ark while people mocked him, then the flood came and the believers were saved. Lesson: be patient and trust Allah."),
   P("حضرت ہود علیہ السلام","Hud (AS)","حضرت ہود علیہ السلام قومِ عاد کی طرف بھیجے گئے جو بہت طاقتور تھی مگر تکبر کرتی اور بتوں کی پوجا کرتی تھی۔ انہوں نے نرمی سے سمجھایا کہ صرف اللہ کی عبادت کرو اور غریبوں پر ظلم نہ کرو۔ قوم نے نہ مانا تو تیز آندھی کا عذاب آیا۔ سبق: طاقت ملے تو تکبر نہ کرو، اللہ کا شکر کرو۔","Hud (AS) was sent to the strong but proud people of 'Ad. He gently called them to worship Allah alone; they refused and a fierce wind came. Lesson: never be proud of strength."),
   P("حضرت صالح علیہ السلام","Salih (AS)","حضرت صالح علیہ السلام قومِ ثمود کی طرف آئے۔ اللہ نے نشانی کے طور پر ایک اونٹنی بھیجی اور حکم دیا کہ اسے نقصان نہ پہنچاؤ، مگر ظالموں نے اسے مار ڈالا۔ حضرت صالح علیہ السلام نے پہلے ہی خبردار کر دیا تھا۔ پھر زلزلے کا عذاب آیا اور ایمان والے بچ گئے۔ سبق: اللہ کی نشانیوں اور جانوروں کے ساتھ اچھا سلوک کرو۔","Salih (AS) came to Thamud. Allah sent a she-camel as a sign; the wrongdoers killed her and an earthquake came, while believers were saved. Lesson: be kind to animals and respect Allah's signs."),
   P("حضرت ابراہیم علیہ السلام","Ibrahim (AS)","حضرت ابراہیم علیہ السلام کو خلیل اللہ یعنی اللہ کا دوست کہا جاتا ہے۔ بچپن سے وہ سوچتے تھے کہ سورج، چاند اور بت خدا نہیں ہو سکتے، خدا صرف اللہ ہے۔ انہوں نے بت توڑے تو ظالم بادشاہ نے آگ میں ڈالا مگر اللہ نے آگ کو ٹھنڈا کر دیا۔ انہوں نے اپنے بیٹے حضرت اسماعیل علیہ السلام کے ساتھ مل کر خانہ کعبہ کی بنیادیں اٹھائیں۔ سبق: صرف اللہ سے محبت اور اسی پر بھروسا کرو۔","Ibrahim (AS), the friend of Allah, knew idols, sun and moon are not gods; Allah alone is God. Thrown into fire, Allah made it cool for him. With Ismail (AS) he raised the Kaaba's foundations. Lesson: love and trust Allah alone."),
   P("حضرت اسماعیل علیہ السلام","Ismail (AS)","حضرت اسماعیل علیہ السلام حضرت ابراہیم علیہ السلام کے بیٹے تھے۔ بچپن میں مکہ کی وادی میں ان کے قدموں کے پاس اللہ نے زمزم کا چشمہ جاری فرمایا جو آج تک بہہ رہا ہے۔ وہ بہت صبر والے اور وعدے کے سچے تھے، اپنے والد کے ساتھ خانہ کعبہ بنایا۔ قربانی کا واقعہ بھی ان کی اطاعت کی بڑی مثال ہے۔ سبق: والدین کی بات مانو اور صبر کرو۔","Ismail (AS), son of Ibrahim (AS), was patient and true to his promise. Zamzam water flowed near him in Makkah and still flows today. He helped build the Kaaba. Lesson: obey parents and be patient."),
   P("حضرت اسحاق علیہ السلام","Ishaq (AS)","حضرت اسحاق علیہ السلام حضرت ابراہیم علیہ السلام کے بیٹے اور حضرت یعقوب علیہ السلام کے والد تھے۔ فرشتوں نے ان کی پیدائش کی خوشخبری دی تھی۔ وہ نیک، صبر والے اور اللہ کی عبادت کرنے والے پیغمبر تھے اور اپنی اولاد کو بھی نیکی کی وصیت کی۔ سبق: نیک اولاد اللہ کی بڑی نعمت ہے۔","Ishaq (AS) was the son of Ibrahim (AS) and father of Yaqub (AS), righteous and patient. Lesson: righteous children are a great blessing."),
   P("حضرت یعقوب علیہ السلام","Yaqub (AS)","حضرت یعقوب علیہ السلام کے بارہ بیٹے تھے جن میں حضرت یوسف علیہ السلام بہت پیارے تھے۔ بیٹے کی جدائی میں برسوں صبر کیا، روتے روتے آنکھوں کی روشنی کم ہو گئی مگر اللہ سے امید نہ چھوڑی۔ آخر اللہ نے باپ بیٹے کو ملا دیا۔ سبق: مشکل میں صبر کرو اور اللہ سے امید رکھو۔","Yaqub (AS) bore years of separation from Yusuf (AS) with patience and hope in Allah, until they met again. Lesson: be patient in hardship."),
   P("حضرت یوسف علیہ السلام","Yusuf (AS)","حضرت یوسف علیہ السلام کو بچپن میں بھائیوں نے کنویں میں ڈال دیا، پھر وہ مصر پہنچے اور قید بھی ہوئے مگر ہر حال میں سچے اور صبر والے رہے۔ اللہ نے انہیں خوابوں کی تعبیر کا علم دیا اور وہ مصر کے خزانے کے نگران بن گئے۔ جب بھائی آئے تو انہوں نے بدلہ لینے کے بجائے معاف کر دیا۔ سبق: صبر، سچائی اور معاف کرنا بڑی کامیابی ہے۔","Yusuf (AS) was thrown into a well, taken to Egypt and imprisoned, yet stayed truthful and patient. Allah gave him knowledge and high rank, and he forgave his brothers. Lesson: patience and forgiveness win."),
   P("حضرت ایوب علیہ السلام","Ayyub (AS)","حضرت ایوب علیہ السلام بہت مالدار اور شکر گزار تھے، پھر بیماری اور مشکل آئی مگر انہوں نے صبر کیا اور اللہ کی شکایت نہ کی۔ لمبے عرصے بعد اللہ نے انہیں صحت اور نعمتیں واپس عطا فرمائیں۔ سبق: بیماری اور مشکل میں صبر کرو، اللہ شفا دینے والا ہے۔","Ayyub (AS) stayed patient through long illness without complaining, and Allah restored his health. Lesson: be patient; Allah heals."),
   P("حضرت شعیب علیہ السلام","Shuayb (AS)","حضرت شعیب علیہ السلام مدین والوں کی طرف آئے جو ناپ تول میں کمی کرتے تھے۔ انہوں نے سمجھایا کہ پورا ناپو، پورا تولو اور لوگوں کا حق نہ مارو۔ نہ ماننے والوں پر عذاب آیا اور ایمان والے بچ گئے۔ سبق: ہمیشہ ایمانداری سے کام کرو، کسی کا حق نہ مارو۔","Shuayb (AS) told the people of Madyan to measure honestly and not cheat. Lesson: always be honest."),
   P("حضرت موسیٰ علیہ السلام","Musa (AS)","حضرت موسیٰ علیہ السلام کو اللہ نے فرعون کی طرف بھیجا جو خود کو خدا کہتا تھا۔ اللہ نے انہیں عصا کا معجزہ دیا جو اژدہا بن جاتا تھا۔ فرعون نے نہ مانا تو حضرت موسیٰ علیہ السلام بنی اسرائیل کو لے کر نکلے، اللہ نے سمندر میں راستہ بنا دیا اور فرعون ڈوب گیا۔ انہیں تورات عطا ہوئی۔ سبق: ظالم سے نہ ڈرو، اللہ مدد کرنے والا ہے۔","Musa (AS) was sent to Pharaoh who claimed to be god. Allah gave him miracles, split the sea for the believers, and gave him the Tawrah. Lesson: do not fear tyrants; Allah helps."),
   P("حضرت ہارون علیہ السلام","Harun (AS)","حضرت ہارون علیہ السلام حضرت موسیٰ علیہ السلام کے بھائی تھے اور بہت اچھے انداز میں بات کرتے تھے۔ اللہ نے انہیں حضرت موسیٰ علیہ السلام کا مددگار بنایا۔ دونوں نے مل کر فرعون کو اللہ کی طرف بلایا۔ سبق: بھائی بہن ایک دوسرے کی مدد کریں۔","Harun (AS), brother of Musa (AS), spoke beautifully and helped him call Pharaoh to Allah. Lesson: help your brothers and sisters."),
   P("حضرت داؤد علیہ السلام","Dawud (AS)","حضرت داؤد علیہ السلام کو اللہ نے خوبصورت آواز اور زبور عطا فرمائی، پہاڑ اور پرندے ان کے ساتھ اللہ کی تسبیح کرتے تھے۔ انہوں نے ظالم جالوت کو شکست دی اور انصاف سے حکومت کی۔ وہ اپنے ہاتھ کی کمائی کھاتے تھے۔ سبق: محنت کی کمائی اور انصاف اللہ کو پسند ہے۔","Dawud (AS) had a beautiful voice, was given the Zabur, defeated Jalut and ruled with justice. Lesson: honest earning and justice please Allah."),
   P("حضرت سلیمان علیہ السلام","Sulaiman (AS)","حضرت سلیمان علیہ السلام کو اللہ نے بڑی بادشاہت دی، وہ پرندوں اور جانوروں کی بات سمجھتے تھے اور ہوا ان کے حکم سے چلتی تھی۔ اتنی نعمتوں کے باوجود وہ شکر گزار اور عاجز رہے۔ ایک چیونٹی کی بات سن کر مسکرائے اور اسے نقصان سے بچایا۔ سبق: نعمت ملے تو شکر کرو اور چھوٹوں پر رحم کرو۔","Sulaiman (AS) had a great kingdom and understood animals, yet stayed thankful and humble, even protecting an ant. Lesson: thank Allah and be kind to the small."),
   P("حضرت یونس علیہ السلام","Yunus (AS)","حضرت یونس علیہ السلام قوم سے ناراض ہو کر چلے گئے، کشتی سے سمندر میں گرے اور بڑی مچھلی نے نگل لیا۔ اندھیرے میں انہوں نے دعا کی: لا الہ الا انت سبحانک انی کنت من الظالمین۔ اللہ نے معاف فرمایا اور مچھلی نے کنارے پر اگل دیا، پھر قوم ایمان لے آئی۔ سبق: مشکل میں اللہ کو پکارو، وہی نکالنے والا ہے۔","Yunus (AS) was swallowed by a great fish and prayed in the darkness; Allah forgave him and saved him. Lesson: call on Allah in hardship."),
   P("حضرت زکریا علیہ السلام","Zakariya (AS)","حضرت زکریا علیہ السلام بوڑھے ہو گئے تھے مگر اولاد کی دعا کرتے رہے۔ اللہ نے انہیں حضرت یحییٰ علیہ السلام جیسا نیک بیٹا عطا فرمایا۔ وہ مسجد میں عبادت اور خدمت کرتے تھے۔ سبق: دعا کبھی نہ چھوڑو، اللہ سنتا ہے۔","Zakariya (AS) kept praying in old age and Allah gave him Yahya (AS). Lesson: never stop making dua."),
   P("حضرت یحییٰ علیہ السلام","Yahya (AS)","حضرت یحییٰ علیہ السلام بچپن سے نیک، نرم دل اور اللہ سے ڈرنے والے تھے۔ وہ لوگوں کو نیکی اور توبہ کی دعوت دیتے تھے۔ سبق: چھوٹی عمر سے نیکی کی عادت ڈالو۔","Yahya (AS) was righteous and gentle from childhood. Lesson: build good habits young."),
   P("حضرت عیسیٰ علیہ السلام","Isa (AS)","حضرت عیسیٰ علیہ السلام حضرت مریم علیہا السلام کے بیٹے تھے، اللہ نے انہیں معجزے عطا فرمائے: وہ اللہ کے حکم سے بیماروں کو شفا دیتے تھے۔ انہوں نے لوگوں کو صرف اللہ کی عبادت کی دعوت دی اور انجیل عطا ہوئی۔ سبق: اللہ ہر چیز پر قادر ہے۔","Isa (AS), son of Maryam, healed the sick by Allah's permission and called people to worship Allah alone. Lesson: Allah can do all things."),
   P("حضرت محمد ﷺ","Muhammad ﷺ","ہمارے پیارے نبی حضرت محمد ﷺ آخری پیغمبر ہیں۔ مکہ میں پیدا ہوئے، بچپن میں والدین کا سایہ اٹھ گیا مگر اللہ نے حفاظت فرمائی۔ چالیس سال کی عمر میں پہلی وحی آئی۔ آپ ﷺ نے صبر، سچائی، نرمی اور رحم سے لوگوں کو اللہ کی طرف بلایا، مدینہ میں اسلامی معاشرہ بنایا اور قرآن پاک ہم تک پہنچایا۔ آپ ﷺ بچوں سے بہت پیار کرتے تھے۔ سبق: آپ ﷺ کی سنت پر چلنا ہی کامیابی ہے۔","Our beloved Prophet Muhammad ﷺ is the final Prophet. He called people with patience, truth and mercy, loved children, and brought us the Quran. Lesson: following his sunnah is success.")]],
  ["habits","🌟",L("اچھی عادتیں","Good habits"),L("روز کی اچھی باتیں","Good things every day"),[
   P("سچ بولنا","Tell the truth","ہمیشہ سچ بولو، جھوٹ نہ بولو۔ سچ بولنے والا اللہ اور لوگوں دونوں کو پیارا ہوتا ہے۔","Always tell the truth."),
   P("سلام کرنا","Say salaam","ملتے وقت السلام علیکم کہو اور مسکرا کر ملو، اس سے محبت بڑھتی ہے۔","Say salaam and smile."),
   P("والدین کی بات ماننا","Listen to parents","امی ابو کی بات ادب سے سنو اور ان کے لیے دعا کرو۔","Listen to parents politely."),
   P("صفائی","Cleanliness","ہاتھ دھوؤ، دانت صاف کرو، کپڑے اور جگہ صاف رکھو۔ صفائی آدھا ایمان ہے۔","Cleanliness is half of faith."),
   P("بانٹ کر کھانا","Share","کھانا اور کھلونے دوستوں کے ساتھ بانٹو، اللہ برکت دیتا ہے۔","Share food and toys."),
   P("شکریہ کہنا","Say thank you","کوئی مدد کرے تو شکریہ اور جزاک اللہ کہو۔","Say JazakAllah when helped."),
   P("وقت کی پابندی","Be on time","نماز، پڑھائی اور سونے کا وقت مقرر رکھو۔","Keep times for salah, study and sleep.")]],
  ["sunnah","☀️",L("سنتیں","Sunnahs"),L("کھانا، پینا، سونا، بیٹھنا — سب سنتیں الگ الگ","Eating, drinking, sleeping, sitting — each separately"),[
   [L("کھانے کی سنتیں","Eating sunnahs"),[[L("بسم اللہ","Bismillah"),L("کھانا شروع کرنے سے پہلے بسم اللہ پڑھو، بھول جاؤ تو بسم اللہ اولہ و آخرہ کہو۔","Say Bismillah before eating.")],[L("دایاں ہاتھ","Right hand"),L("دائیں ہاتھ سے اور اپنے سامنے سے کھاؤ۔","Eat with the right hand, from your side.")],[L("بیٹھ کر کھانا","Sit to eat"),L("بیٹھ کر آرام سے کھاؤ، کھانا ضائع نہ کرو۔","Sit and eat calmly; do not waste food.")],[L("کھانے کے بعد","After eating"),L("الحمد للہ کہو اور کھانے کی دعا پڑھو۔","Say Alhamdulillah and read the dua.")]]],
   [L("پینے کی سنتیں","Drinking sunnahs"),[[L("بیٹھ کر پینا","Sit and drink"),L("بیٹھ کر، بسم اللہ پڑھ کر، دائیں ہاتھ سے پیو۔","Sit, say Bismillah, drink with the right hand.")],[L("تین سانس","Three sips"),L("پانی تین سانس میں پیو، برتن میں سانس نہ لو۔","Drink in three sips.")],[L("پینے کے بعد","After drinking"),L("الحمد للہ کہو۔","Say Alhamdulillah.")]]],
   [L("سونے کی سنتیں","Sleeping sunnahs"),[[L("وضو کر کے سونا","Wudu before sleep"),L("سونے سے پہلے وضو کرو اور بستر جھاڑ لو۔","Make wudu and dust the bed.")],[L("دائیں کروٹ","Right side"),L("دائیں کروٹ لیٹو اور سونے کی دعا پڑھو: اللہم باسمک اموت و احیا۔","Lie on the right side and read the dua.")],[L("آیت الکرسی","Ayat al-Kursi"),L("سونے سے پہلے آیت الکرسی پڑھو، اللہ حفاظت فرماتا ہے۔","Read Ayat al-Kursi before sleep.")]]],
   [L("جاگنے کی سنتیں","Waking sunnahs"),[[L("جاگنے کی دعا","Waking dua"),L("آنکھ کھلے تو الحمد للہ الذی احیانا بعد ما اماتنا و الیہ النشور پڑھو۔","Read the waking dua.")],[L("مسواک","Miswak"),L("جاگ کر مسواک یا برش سے دانت صاف کرو۔","Clean your teeth on waking.")]]],
   [L("بیٹھنے اور مجلس کی سنتیں","Sitting sunnahs"),[[L("ادب سے بیٹھنا","Sit politely"),L("بڑوں کے سامنے ادب سے بیٹھو، ٹانگیں نہ پھیلاؤ۔","Sit politely before elders.")],[L("مجلس کی دعا","Majlis dua"),L("مجلس کے آخر میں سبحانک اللہم و بحمدک پڑھو۔","Read the closing dua of a gathering.")]]],
   [L("لباس کی سنتیں","Dressing sunnahs"),[[L("دائیں طرف سے","Right side first"),L("کپڑے پہنتے وقت دائیں طرف سے شروع کرو اور بسم اللہ پڑھو۔","Start from the right and say Bismillah.")],[L("صاف لباس","Clean clothes"),L("صاف ستھرا لباس پہنو، تکبر نہ کرو۔","Wear clean clothes without pride.")]]],
   [L("بیت الخلا کی سنتیں","Toilet sunnahs"),[[L("داخل ہونے کی دعا","Entering dua"),L("بائیں پاؤں سے داخل ہو اور دعا پڑھو: اللہم انی اعوذ بک من الخبث و الخبائث۔","Enter with the left foot and read the dua.")],[L("نکلنے کی دعا","Leaving dua"),L("دائیں پاؤں سے نکلو اور غفرانک کہو۔","Leave with the right foot and say Ghufranak.")]]],
   [L("گھر اور مسجد کی سنتیں","Home & masjid sunnahs"),[[L("گھر میں داخلہ","Entering home"),L("بسم اللہ پڑھ کر دائیں پاؤں سے گھر میں داخل ہو اور سلام کرو۔","Enter home with Bismillah and salaam.")],[L("مسجد میں داخلہ","Entering masjid"),L("دائیں پاؤں سے مسجد میں داخل ہو اور دعا پڑھو: اللہم افتح لی ابواب رحمتک۔","Enter the masjid with the right foot and dua.")],[L("مسجد سے نکلنا","Leaving masjid"),L("بائیں پاؤں سے نکلو اور اللہم انی اسالک من فضلک پڑھو۔","Leave with the left foot and dua.")]]],
   [L("ملنے جلنے کی سنتیں","Meeting sunnahs"),[[L("مسکراہٹ","Smiling"),L("مسکرا کر ملنا بھی صدقہ ہے۔","A smile is charity.")],[L("مصافحہ","Handshake"),L("سلام کے بعد مصافحہ کرو، محبت بڑھتی ہے۔","Shake hands after salaam.")],[L("چھینک","Sneezing"),L("چھینک آئے تو الحمد للہ کہو، سننے والا یرحمک اللہ کہے۔","Say Alhamdulillah after sneezing.")]]]]],
  ["wudu","💧",L("وضو اور غسل","Wudu & ghusl"),L("طریقہ، فرائض اور سنتیں — گنتی اور نمبرنگ کے ساتھ","Method, fard and sunnah — with counts and numbering"),[
   [L("وضو کا طریقہ — 6 قدم","How to make wudu — 6 steps"),[[L("نیت، بسم اللہ اور ہاتھ","Intention, Bismillah and hands"),L("نیت کرو، بسم اللہ پڑھو اور تین بار دونوں ہاتھ دھوؤ۔","Intend, say Bismillah, wash both hands thrice.")],[L("کلی اور ناک","Mouth and nose"),L("تین بار کلی کرو اور تین بار ناک میں پانی ڈالو۔","Rinse the mouth thrice and put water in the nose thrice.")],[L("چہرہ دھونا","Wash the face"),L("تین بار پورا چہرہ دھوؤ۔","Wash the whole face thrice.")],[L("بازو دھونا","Wash the arms"),L("کہنیوں سمیت دونوں بازو تین بار دھوؤ، پہلے دایاں پھر بایاں۔","Wash both arms to the elbows thrice, right then left.")],[L("سر اور کان کا مسح","Wipe head and ears"),L("پورے سر کا مسح کرو اور کانوں کا مسح کرو۔","Wipe the whole head and the ears.")],[L("پاؤں دھونا","Wash the feet"),L("ٹخنوں سمیت دونوں پاؤں دھوؤ، پہلے دایاں پھر بایاں۔","Wash both feet to the ankles, right then left.")]]],
   [L("وضو کے فرائض چار ہیں — 4","Fard of wudu are four — 4"),[[L("چہرہ دھونا","Wash the face"),L("پورا چہرہ ایک بار دھونا فرض ہے۔","Washing the whole face once is fard.")],[L("کہنیوں سمیت بازو دھونا","Wash arms to elbows"),L("دونوں بازو کہنیوں سمیت دھونا فرض ہے۔","Washing both arms including the elbows is fard.")],[L("سر کے چوتھائی حصے کا مسح","Wipe a quarter of the head"),L("سر کے چوتھائی حصے کا مسح کرنا فرض ہے۔","Wiping a quarter of the head is fard.")],[L("ٹخنوں سمیت پاؤں دھونا","Wash feet to ankles"),L("دونوں پاؤں ٹخنوں سمیت دھونا فرض ہے۔ ان چار میں سے ایک بھی رہ جائے تو وضو نہیں ہوتا۔","Washing both feet including the ankles is fard. If any one of these four is missed, wudu is not done.")]]],
   [L("وضو کی سنتیں تیرہ ہیں — 13","Sunnahs of wudu are thirteen — 13"),[[L("نیت کرنا","Intention"),L("وضو کی نیت کرنا سنت ہے۔","Making the intention is sunnah.")],[L("بسم اللہ پڑھنا","Say Bismillah"),L("شروع میں بسم اللہ پڑھنا سنت ہے۔","Saying Bismillah at the start is sunnah.")],[L("ہاتھ تین بار دھونا","Wash hands thrice"),L("شروع میں دونوں ہاتھ تین بار دھونا سنت ہے۔","Washing both hands thrice at the start is sunnah.")],[L("مسواک کرنا","Miswak"),L("مسواک کرنا سنت ہے۔","Using the miswak is sunnah.")],[L("کلی تین بار کرنا","Rinse mouth thrice"),L("تین بار کلی کرنا سنت ہے۔","Rinsing the mouth thrice is sunnah.")],[L("ناک میں پانی تین بار ڈالنا","Water in nose thrice"),L("تین بار ناک میں پانی ڈالنا سنت ہے۔","Putting water in the nose thrice is sunnah.")],[L("داڑھی کا خلال","Khilal of the beard"),L("داڑھی کا خلال کرنا سنت ہے۔","Doing khilal of the beard is sunnah.")],[L("انگلیوں کا خلال","Khilal of fingers"),L("ہاتھ پاؤں کی انگلیوں کا خلال کرنا سنت ہے۔","Doing khilal of the fingers and toes is sunnah.")],[L("ہر عضو تین بار دھونا","Wash each limb thrice"),L("ہر دھونے والے عضو کو تین بار دھونا سنت ہے۔","Washing each limb thrice is sunnah.")],[L("پورے سر کا مسح","Wipe the whole head"),L("پورے سر کا مسح کرنا سنت ہے۔","Wiping the whole head is sunnah.")],[L("کانوں کا مسح","Wipe the ears"),L("کانوں کا مسح کرنا سنت ہے۔","Wiping the ears is sunnah.")],[L("ترتیب سے کرنا","In order"),L("وضو ترتیب سے کرنا سنت ہے۔","Doing wudu in order is sunnah.")],[L("دائیں طرف سے شروع کرنا","Right side first"),L("دائیں طرف سے شروع کرنا سنت ہے۔ وضو کے بعد کلمہ شہادت پڑھنا بھی سنت ہے۔","Starting from the right is sunnah. Reading the shahada after wudu is also sunnah.")]]],
   [L("غسل کا طریقہ — 6 قدم","How to make ghusl — 6 steps"),[[L("نیت اور بسم اللہ","Intention and Bismillah"),L("نیت کرو اور بسم اللہ پڑھو۔","Intend and say Bismillah.")],[L("ہاتھ دھونا","Wash hands"),L("دونوں ہاتھ دھوؤ۔","Wash both hands.")],[L("نجاست دھونا","Wash impurity"),L("جسم پر لگی نجاست دھوؤ۔","Wash any impurity off the body.")],[L("وضو کرنا","Make wudu"),L("نماز جیسا وضو کرو۔","Make wudu as for prayer.")],[L("سر پر پانی ڈالنا","Water over the head"),L("سر پر تین بار پانی ڈالو۔","Pour water over the head three times.")],[L("پورے جسم پر پانی بہانا","Water over the whole body"),L("دائیں کندھے سے شروع کر کے پورے جسم پر پانی بہاؤ کہ کوئی جگہ خشک نہ رہے۔","Starting from the right shoulder, pour water over the whole body so no place stays dry.")]]],
   [L("غسل کے فرائض تین ہیں — 3","Fard of ghusl are three — 3"),[[L("کلی کرنا","Rinse the mouth"),L("کلی کرنا فرض ہے۔","Rinsing the mouth is fard.")],[L("ناک میں پانی ڈالنا","Water in the nose"),L("ناک میں پانی ڈالنا فرض ہے۔","Putting water in the nose is fard.")],[L("پورے جسم پر پانی بہانا","Water over the whole body"),L("پورے جسم پر پانی بہانا فرض ہے۔ ان تین میں سے ایک بھی رہ جائے تو غسل نہیں ہوتا۔","Pouring water over the whole body is fard. If any one of these three is missed, ghusl is not done.")]]],
   [L("غسل کی سنتیں آٹھ ہیں — 8","Sunnahs of ghusl are eight — 8"),[[L("نیت کرنا","Intention"),L("غسل کی نیت کرنا سنت ہے۔","Making the intention is sunnah.")],[L("بسم اللہ پڑھنا","Say Bismillah"),L("شروع میں بسم اللہ پڑھنا سنت ہے۔","Saying Bismillah at the start is sunnah.")],[L("پہلے دونوں ہاتھ دھونا","Wash both hands first"),L("پہلے دونوں ہاتھ دھونا سنت ہے۔","Washing both hands first is sunnah.")],[L("نجاست دھونا","Wash impurity"),L("جسم کی نجاست پہلے دھونا سنت ہے۔","Washing impurity off first is sunnah.")],[L("نماز جیسا وضو کرنا","Wudu as for prayer"),L("غسل سے پہلے نماز جیسا وضو کرنا سنت ہے۔","Making wudu as for prayer before ghusl is sunnah.")],[L("سر پر تین بار پانی ڈالنا","Water over head thrice"),L("سر پر تین بار پانی ڈالنا سنت ہے۔","Pouring water over the head three times is sunnah.")],[L("دائیں طرف سے شروع کرنا","Right side first"),L("دائیں کندھے سے شروع کر کے پورے جسم پر تین بار پانی بہانا سنت ہے۔","Starting from the right shoulder and pouring water over the whole body three times is sunnah.")],[L("جسم کو مل کر دھونا","Rub the body"),L("جسم کو مل کر دھونا سنت ہے۔","Rubbing the body while washing is sunnah.")]]]]],
  ["salah","🕌",L("نماز کا طریقہ","How to pray"),L("طریقہ، فرائض، سنتیں اور رکعتیں — گنتی اور نمبرنگ کے ساتھ","Method, fard, sunnah & rakats — with counts and numbering"),[
   [L("نماز کا طریقہ — 6 قدم","Method of salah — 6 steps"),[[L("نیت اور کھڑا ہونا","Intention and standing"),L("وضو کر کے قبلہ رخ کھڑے ہو اور نیت کرو۔","Make wudu, face qibla, intend.")],[L("تکبیر اور ہاتھ باندھنا","Takbir and folding hands"),L("اللہ اکبر کہہ کر ہاتھ باندھو، ثنا پڑھو۔","Say Allahu Akbar, fold hands, read thana.")],[L("قراءت","Recitation"),L("اعوذ باللہ، بسم اللہ، سورۃ الفاتحہ اور کوئی سورت پڑھو۔","Read Al-Fatiha and a surah.")],[L("رکوع","Bowing"),L("رکوع میں سبحان ربی العظیم تین بار کہو۔","Bow and say Subhana Rabbiyal Azeem thrice.")],[L("سجدے","Prostrations"),L("سجدے میں سبحان ربی الاعلیٰ تین بار کہو، دو سجدے کرو۔","Prostrate twice, saying Subhana Rabbiyal A'la thrice.")],[L("قعدہ اور سلام","Sitting and salaam"),L("آخری رکعت میں التحیات، درود اور دعا پڑھ کر سلام پھیرو۔","Read tashahhud, durood, dua, then salaam.")]]],
   [L("نماز کے فرائض تیرہ ہیں — 13","Fard of salah are thirteen — 13"),[[L("جسم کا پاک ہونا","Pure body"),L("نماز سے پہلے جسم پاک ہونا فرض ہے۔","The body must be pure.")],[L("کپڑوں کا پاک ہونا","Pure clothes"),L("کپڑے پاک ہونا فرض ہے۔","The clothes must be pure.")],[L("جگہ کا پاک ہونا","Pure place"),L("نماز کی جگہ پاک ہونا فرض ہے۔","The place of prayer must be pure.")],[L("ستر چھپانا","Covering the satr"),L("ستر چھپانا فرض ہے۔","Covering the satr is fard.")],[L("وقت ہونا","The time"),L("نماز کا وقت ہونا فرض ہے۔","The prayer time must have come.")],[L("قبلہ رخ ہونا","Facing qibla"),L("قبلہ کی طرف رخ کرنا فرض ہے۔","Facing the qibla is fard.")],[L("نیت کرنا","Intention"),L("نماز کی نیت کرنا فرض ہے۔","Making the intention is fard.")],[L("تکبیر تحریمہ","Takbir-e-Tahrima"),L("اللہ اکبر کہہ کر نماز شروع کرنا فرض ہے۔","Starting with Allahu Akbar is fard.")],[L("قیام","Standing"),L("کھڑے ہو کر نماز پڑھنا فرض ہے۔","Standing is fard.")],[L("قراءت","Recitation"),L("قرآن پاک پڑھنا فرض ہے۔","Reciting the Quran is fard.")],[L("رکوع","Bowing"),L("رکوع کرنا فرض ہے۔","Bowing is fard.")],[L("دونوں سجدے","Two prostrations"),L("دو سجدے کرنا فرض ہے۔","Two prostrations are fard.")],[L("آخری قعدہ","Final sitting"),L("آخر میں التحیات کی مقدار بیٹھنا فرض ہے۔ ان کے بغیر نماز نہیں ہوتی۔","The final sitting is fard. Without these, salah is not done.")]]],
   [L("نماز کی سنتیں دس ہیں — 10","Sunnahs of salah are ten — 10"),[[L("ثنا پڑھنا","Thana"),L("تکبیر کے بعد ثنا پڑھنا سنت ہے۔","Reading thana is sunnah.")],[L("اعوذ باللہ پڑھنا","Ta'awwudh"),L("اعوذ باللہ پڑھنا سنت ہے۔","Reading A'udhu billah is sunnah.")],[L("بسم اللہ پڑھنا","Bismillah"),L("بسم اللہ پڑھنا سنت ہے۔","Reading Bismillah is sunnah.")],[L("آمین آہستہ کہنا","Ameen quietly"),L("آمین آہستہ کہنا سنت ہے۔","Saying Ameen quietly is sunnah.")],[L("تکبیرات کہنا","Takbirs"),L("رکوع سجدے میں جاتے ہوئے اللہ اکبر کہنا سنت ہے۔","Saying Allahu Akbar when moving is sunnah.")],[L("رکوع کی تسبیح تین بار","Ruku tasbih thrice"),L("رکوع میں سبحان ربی العظیم تین بار کہنا سنت ہے۔","Subhana Rabbiyal Azeem thrice in ruku is sunnah.")],[L("سجدے کی تسبیح تین بار","Sajda tasbih thrice"),L("سجدے میں سبحان ربی الاعلیٰ تین بار کہنا سنت ہے۔","Subhana Rabbiyal A'la thrice in sajda is sunnah.")],[L("درود شریف پڑھنا","Durood"),L("التحیات کے بعد درود شریف پڑھنا سنت ہے۔","Durood after tashahhud is sunnah.")],[L("دعا پڑھنا","Dua"),L("درود کے بعد دعا پڑھنا سنت ہے۔","Dua after durood is sunnah.")],[L("سلام پھیرنا","Salaam"),L("دائیں اور بائیں سلام پھیرنا سنت ہے۔","Salaam to right and left is sunnah.")]]],
   [L("پانچ نمازوں کی رکعتیں — 5","Rakats of five prayers — 5"),[[L("فجر","Fajr"),L("2 سنت، 2 فرض","2 sunnah, 2 fard")],[L("ظہر","Zuhr"),L("4 سنت، 4 فرض، 2 سنت، 2 نفل","4 sunnah, 4 fard, 2 sunnah, 2 nafl")],[L("عصر","Asr"),L("4 سنت، 4 فرض","4 sunnah, 4 fard")],[L("مغرب","Maghrib"),L("3 فرض، 2 سنت، 2 نفل","3 fard, 2 sunnah, 2 nafl")],[L("عشاء","Isha"),L("4 سنت، 4 فرض، 2 سنت، 2 نفل، 3 وتر","4 sunnah, 4 fard, 2 sunnah, 2 nafl, 3 witr")]]]]],
  ["alarm","⏰",L("نماز الارم","Prayer alarm"),L("اپنا وقت منتخب کریں، نام لے کر یاد دہانی","Choose your time; reminder calls your name"),[]],
  ["duas","🤲",L("مزید دعائیں","More duas"),L("روزمرہ کی چھوٹی دعائیں","Short daily duas"),[]],
  ["kalimas","🕋",L("کلمے اور معنی — 6","Kalimas & meaning — 6"),L("چھ کلمے صاف لکھے ہوئے، عثمانی اور انڈو پاک دونوں رسم الخط میں، ترجمے کے ساتھ","Six kalimas written clearly in both Uthmani and Indo-Pak script, with meaning"),[
   [L("پہلا کلمہ طیب","1st Kalima Tayyib"),{u:["لَا إِلَٰهَ إِلَّا ٱللَّٰهُ","مُحَمَّدٌ رَّسُولُ ٱللَّٰهِ"],i:["لَاۤ اِلٰهَ اِلَّا اللّٰهُ","مُحَمَّدٌ رَّسُوۡلُ اللّٰهِ"],m:L("اللہ کے سوا کوئی معبود نہیں، محمد ﷺ اللہ کے رسول ہیں۔","None is worthy of worship but Allah; Muhammad ﷺ is Allah's Messenger.")}],
   [L("دوسرا کلمہ شہادت","2nd Kalima Shahadat"),{u:["أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ","وَحْدَهُ لَا شَرِيكَ لَهُ","وَأَشْهَدُ أَنَّ مُحَمَّدًا","عَبْدُهُ وَرَسُولُهُ"],i:["اَشۡهَدُ اَنۡ لَّاۤ اِلٰهَ اِلَّا اللّٰهُ","وَحۡدَهٗ لَا شَرِيۡكَ لَهٗ","وَاَشۡهَدُ اَنَّ مُحَمَّدًا","عَبۡدُهٗ وَرَسُوۡلُهٗ"],m:L("میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اور میں گواہی دیتا ہوں کہ محمد ﷺ اس کے بندے اور رسول ہیں۔","I bear witness none is worthy of worship but Allah, alone, without partner, and Muhammad ﷺ is His servant and Messenger.")}],
   [L("تیسرا کلمہ تمجید","3rd Kalima Tamjeed"),{u:["سُبْحَانَ ٱللَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ","وَلَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ","وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ","ٱلْعَلِيِّ ٱلْعَظِيمِ","ٱللَّٰهُمَّ أَنْتَ رَبِّي","لَا إِلَٰهَ إِلَّا أَنْتَ خَلَقْتَنِي"],i:["سُبۡحٰنَ اللّٰهِ وَالۡحَمۡدُ لِلّٰهِ","وَلَاۤ اِلٰهَ اِلَّا اللّٰهُ وَاللّٰهُ اَكۡبَرُ","وَلَا حَوۡلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ","الۡعَلِيِّ الۡعَظِيۡمِ","اَللّٰهُمَّ اَنۡتَ رَبِّيۡ","لَاۤ اِلٰهَ اِلَّا اَنۡتَ خَلَقۡتَنِيۡ"],m:L("اللہ پاک ہے، سب تعریف اللہ کے لیے ہے، اللہ کے سوا کوئی معبود نہیں، اللہ سب سے بڑا ہے، گناہ سے بچنے اور نیکی کی طاقت صرف اللہ کی مدد سے ہے جو بلند اور عظمت والا ہے۔ اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا۔","Glory to Allah, all praise is Allah's, none is worthy of worship but Allah, Allah is Greatest; strength is only from Allah, the Most High, the Most Great. O Allah, You are my Lord, none is worthy of worship but You, You created me.")}],
   [L("چوتھا کلمہ توحید","4th Kalima Tauheed"),{u:["لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ","لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ","يُحْيِي وَيُمِيتُ","وَهُوَ حَيٌّ لَا يَمُوتُ أَبَدًا أَبَدًا","ذُو ٱلْجَلَالِ وَٱلْإِكْرَامِ","بِيَدِهِ ٱلْخَيْرُ","وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ"],i:["لَاۤ اِلٰهَ اِلَّا اللّٰهُ وَحۡدَهٗ لَا شَرِيۡكَ لَهٗ","لَهُ الۡمُلۡكُ وَلَهُ الۡحَمۡدُ","يُحۡيٖ وَيُمِيۡتُ","وَهُوَ حَيٌّ لَّا يَمُوۡتُ اَبَدًا اَبَدًا","ذُو الۡجَلٰلِ وَالۡاِكۡرَامِ","بِيَدِهِ الۡخَيۡرُ","وَهُوَ عَلٰى كُلِّ شَيۡءٍ قَدِيۡرٌ"],m:L("اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، بادشاہت اور تعریف اسی کی ہے، وہ زندہ کرتا اور مارتا ہے، وہ ہمیشہ زندہ ہے، کبھی نہیں مرے گا، بزرگی اور عزت والا ہے، بھلائی اسی کے ہاتھ میں ہے اور وہ ہر چیز پر قادر ہے۔","None is worthy of worship but Allah alone, without partner; His is the kingdom and praise; He gives life and death and is Ever-Living, never to die; Lord of Majesty and Honour; all good is in His hand and He has power over everything.")}],
   [L("پانچواں کلمہ استغفار","5th Kalima Istighfar"),{u:["أَسْتَغْفِرُ ٱللَّٰهَ رَبِّي","مِنْ كُلِّ ذَنْبٍ أَذْنَبْتُهُ","عَمَدًا أَوْ خَطَأً","سِرًّا أَوْ عَلَانِيَةً","وَأَتُوبُ إِلَيْهِ","مِنَ ٱلذَّنْبِ ٱلَّذِي أَعْلَمُ","وَمِنَ ٱلذَّنْبِ ٱلَّذِي لَا أَعْلَمُ","إِنَّكَ أَنْتَ عَلَّامُ ٱلْغُيُوبِ","وَسَتَّارُ ٱلْعُيُوبِ","وَغَفَّارُ ٱلذُّنُوبِ","وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ","ٱلْعَلِيِّ ٱلْعَظِيمِ","ٱللَّٰهُمَّ أَنْتَ رَبِّي","لَا إِلَٰهَ إِلَّا أَنْتَ خَلَقْتَنِي"],i:["اَسۡتَغۡفِرُ اللّٰهَ رَبِّيۡ","مِنۡ كُلِّ ذَنۡبٍ اَذۡنَبۡتُهٗ","عَمَدًا اَوۡ خَطَاً","سِرًّا اَوۡ عَلَانِيَةً","وَاَتُوۡبُ اِلَيۡهِ","مِنَ الذَّنۡبِ الَّذِيۡ اَعۡلَمُ","وَمِنَ الذَّنۡبِ الَّذِيۡ لَاۤ اَعۡلَمُ","اِنَّكَ اَنۡتَ عَلَّامُ الۡغُيُوۡبِ","وَسَتَّارُ الۡعُيُوۡبِ","وَغَفَّارُ الذُّنُوۡبِ","وَلَا حَوۡلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ","الۡعَلِيِّ الۡعَظِيۡمِ","اَللّٰهُمَّ اَنۡتَ رَبِّيۡ","لَاۤ اِلٰهَ اِلَّا اَنۡتَ خَلَقۡتَنِيۡ"],m:L("میں اپنے رب اللہ سے ہر گناہ کی معافی مانگتا ہوں، جان کر کیا یا بھول کر، چھپ کر یا ظاہر، اور اس کی طرف توبہ کرتا ہوں، اس گناہ سے بھی جو میں جانتا ہوں اور اس سے بھی جو نہیں جانتا۔ بے شک تو غیب جاننے والا، عیب چھپانے والا اور گناہ بخشنے والا ہے، اور گناہ سے بچنے اور نیکی کی طاقت صرف اللہ کی مدد سے ہے۔ اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا۔","I seek Allah's forgiveness for every sin, knowingly or by mistake, secretly or openly, and I turn to Him in repentance, from the sin I know and the sin I do not know. You know the unseen, cover faults and forgive sins; strength is only from Allah. O Allah, You are my Lord, none is worthy of worship but You, You created me.")}],
   [L("چھٹا کلمہ ردِ کفر","6th Kalima Radd-e-Kufr"),{u:["ٱللَّٰهُمَّ إِنِّي أَعُوذُ بِكَ","مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا","وَأَنَا أَعْلَمُ بِهِ","وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ بِهِ","تُبْتُ عَنْهُ وَتَبَرَّأْتُ","مِنَ ٱلْكُفْرِ وَٱلشِّرْكِ","وَٱلْكِذْبِ وَٱلْغِيبَةِ","وَٱلْبِدْعَةِ وَٱلنَّمِيمَةِ","وَٱلْفَوَاحِشِ وَٱلْبُهْتَانِ","وَٱلْمَعَاصِي كُلِّهَا وَأَسْلَمْتُ","وَأَقُولُ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ","مُحَمَّدٌ رَّسُولُ ٱللَّٰهِ"],i:["اَللّٰهُمَّ اِنِّيۡ اَعُوۡذُ بِكَ","مِنۡ اَنۡ اُشۡرِكَ بِكَ شَيۡئًا","وَاَنَا اَعۡلَمُ بِهٖ","وَاَسۡتَغۡفِرُكَ لِمَا لَاۤ اَعۡلَمُ بِهٖ","تُبۡتُ عَنۡهُ وَتَبَرَّأۡتُ","مِنَ الۡكُفۡرِ وَالشِّرۡكِ","وَالۡكِذۡبِ وَالۡغِيۡبَةِ","وَالۡبِدۡعَةِ وَالنَّمِيۡمَةِ","وَالۡفَوَاحِشِ وَالۡبُهۡتَانِ","وَالۡمَعَاصِيۡ كُلِّهَا وَاَسۡلَمۡتُ","وَاَقُوۡلُ لَاۤ اِلٰهَ اِلَّا اللّٰهُ","مُحَمَّدٌ رَّسُوۡلُ اللّٰهِ"],m:L("اے اللہ! میں تیری پناہ مانگتا ہوں کہ جان کر تیرے ساتھ کسی کو شریک کروں، اور انجانے گناہ کی معافی مانگتا ہوں۔ میں کفر، شرک، جھوٹ، غیبت، بدعت، چغلی، بے حیائی، بہتان اور تمام گناہوں سے توبہ کرتا ہوں، اسلام لاتا ہوں اور کہتا ہوں: اللہ کے سوا کوئی معبود نہیں، محمد ﷺ اللہ کے رسول ہیں۔","O Allah, I seek refuge from knowingly associating anything with You, and forgiveness for what I do not know. I repent from kufr, shirk, lies, backbiting, innovation, tale-carrying, indecency, slander and all sins, and I say: none is worthy of worship but Allah; Muhammad ﷺ is Allah's Messenger.")}],
   P("کلمے کب سیکھیں؟","When to learn kalimas?","قاعدہ مکمل ہونے کے بعد کلمے یاد کیے جائیں گے، پھر اگلی تختی شروع ہوگی۔ ہر کلمہ اوپر بڑا اور صاف لکھا ہے، عثمانی اور انڈو پاک دونوں رسم الخط میں، نیچے اس کا ترجمہ ہے — پہلے سنو، پھر یاد کرو، پھر سناؤ۔","After finishing the Qaida, learn the kalimas, then start the next takhti. Each kalima is written big and clear in both Uthmani and Indo-Pak script, with its meaning below.")]],
  ["sahaba","⭐",L("صحابہ کرام","Sahaba"),L("خلفائے راشدین، واقعات اور بچے صحابہ","Caliphs, events & young companions"),[
   [L("خلفائے راشدین چار ہیں — 4","Khulafa-e-Rashidun are four — 4"),[[L("حضرت ابوبکر صدیقؓ","Abu Bakr (RA)"),L("پہلے خلیفہ، پیارے نبی ﷺ کے سب سے قریبی دوست، ہجرت میں غار کے ساتھی۔ قرآن پاک کو ایک جگہ جمع کروایا۔","First caliph, closest friend, companion in the cave.")],[L("حضرت عمر فاروقؓ","Umar (RA)"),L("دوسرے خلیفہ، انصاف میں مشہور۔ ان کے دور میں اسلام بہت پھیلا اور بیت المال کا نظام بنا۔","Second caliph, famous for justice.")],[L("حضرت عثمان غنیؓ","Uthman (RA)"),L("تیسرے خلیفہ، بہت سخی، قرآن پاک کے نسخے لکھوا کر شہروں میں بھیجے۔","Third caliph, generous, sent Quran copies to cities.")],[L("حضرت علی مرتضیٰؓ","Ali (RA)"),L("چوتھے خلیفہ، بہادر اور علم والے، پیارے نبی ﷺ کے چچا زاد بھائی اور داماد۔","Fourth caliph, brave and learned.")]]],
   [L("صحابہ کرام کے واقعات","Events of the Sahaba"),[[L("حضرت بلالؓ","Bilal (RA)"),L("پہلے مؤذن۔ اسلام لانے پر بہت تکلیف دی گئی مگر وہ احد احد کہتے رہے، ایمان نہ چھوڑا۔","First muazzin; bore hardship saying Ahad, Ahad.")],[L("حضرت خالد بن ولیدؓ","Khalid bin Walid (RA)"),L("سیف اللہ یعنی اللہ کی تلوار، بڑے بہادر سپہ سالار جنہوں نے کبھی شکست نہ کھائی۔","Sword of Allah, a brave commander.")],[L("حضرت ابوہریرہؓ","Abu Hurairah (RA)"),L("سب سے زیادہ احادیث بیان کرنے والے صحابی، علم سے بہت محبت تھی۔","Narrated the most hadith.")],[L("حضرت سلمان فارسیؓ","Salman Farsi (RA)"),L("حق کی تلاش میں ملک ملک پھرے، آخر مدینہ آ کر اسلام قبول کیا۔ خندق کا مشورہ انہی کا تھا۔","Searched for truth across lands; suggested the trench.")]]],
   [L("بچے صحابہ کرام","Young companions"),[[L("حضرت عبداللہ بن عباسؓ","Ibn Abbas (RA)"),L("بچپن سے علم کے شوقین، پیارے نبی ﷺ نے ان کے لیے علم کی دعا فرمائی۔ بڑے مفسر بنے۔","Loved knowledge from childhood; became a great scholar.")],[L("حضرت انس بن مالکؓ","Anas (RA)"),L("دس سال پیارے نبی ﷺ کی خدمت کی، آپ ﷺ نے کبھی ڈانٹا نہیں۔","Served the Prophet ﷺ ten years.")],[L("حضرت زید بن ثابتؓ","Zayd bin Thabit (RA)"),L("نوجوان صحابی، وحی لکھتے تھے اور قرآن جمع کرنے میں بڑا کردار ادا کیا۔","Wrote revelation; helped compile the Quran.")],[L("حضرت اسامہ بن زیدؓ","Usama (RA)"),L("نوجوان عمر میں لشکر کے سپہ سالار بنائے گئے، پیارے نبی ﷺ کو بہت پیارے تھے۔","Made army commander while young.")]]]]],
  ["sahabiyat","🌸",L("صحابیات","Sahabiyat"),L("نیک خواتین صحابیات کے واقعات","Great women companions"),[
   P("حضرت خدیجہؓ","Khadijah (RA)","پیارے نبی ﷺ کی پہلی اہلیہ، سب سے پہلے ایمان لائیں اور مشکل وقت میں آپ ﷺ کا ساتھ دیا۔","First wife, first to believe."),
   P("حضرت عائشہؓ","Aisha (RA)","بہت علم والی، بہت سی احادیث بیان کیں اور صحابہ ان سے مسائل پوچھتے تھے۔","Full of knowledge; narrated many hadith."),
   P("حضرت فاطمہؓ","Fatimah (RA)","پیارے نبی ﷺ کی بیٹی، صبر اور سادگی کی مثال، جنت کی عورتوں کی سردار۔","Daughter of the Prophet ﷺ, example of patience."),
   P("حضرت حفصہؓ","Hafsa (RA)","قرآن پاک کے نسخے کی حفاظت کی، اسی لیے محافظۃ القرآن کہلائیں۔","Guarded the Quran copy."),
   P("حضرت اسماءؓ","Asma (RA)","حضرت ابوبکرؓ کی بیٹی، ہجرت کے وقت بہادری سے کھانا پہنچایا، ذات النطاقین کہلائیں۔","Brave daughter of Abu Bakr (RA)."),
   P("حضرت ام سلمہؓ","Umm Salama (RA)","سمجھدار اور صبر والی، صلح حدیبیہ کے موقع پر اچھا مشورہ دیا۔","Wise and patient.")]],
  ["azwaj","🌙",L("ازواج مطہرات — 11","Wives of the Prophet ﷺ — 11"),L("امہات المؤمنین گیارہ ہیں، نام اور تعارف نمبرنگ کے ساتھ","The Mothers of the Believers are eleven, names with numbering"),[
   [L("ازواج مطہرات گیارہ ہیں — 11","Wives of the Prophet ﷺ are eleven — 11"),[[L("حضرت خدیجہؓ","Khadijah (RA)"),L("پیارے نبی ﷺ کی پہلی اہلیہ، سب سے پہلے ایمان لائیں۔","First wife, first to believe.")],[L("حضرت سودہؓ","Sawda (RA)"),L("نیک اور صبر والی ام المؤمنین۔","Pious and patient.")],[L("حضرت عائشہؓ","Aisha (RA)"),L("بہت علم والی، بہت سی احادیث بیان کیں۔","Full of knowledge; narrated many hadith.")],[L("حضرت حفصہؓ","Hafsa (RA)"),L("قرآن پاک کے نسخے کی حفاظت کی۔","Guarded the Quran copy.")],[L("حضرت زینب بنت خزیمہؓ","Zaynab bint Khuzayma (RA)"),L("غریبوں کی مدد کرتی تھیں، ام المساکین کہلائیں۔","Helped the poor; called Mother of the Poor.")],[L("حضرت ام سلمہؓ","Umm Salama (RA)"),L("سمجھدار اور صبر والی۔","Wise and patient.")],[L("حضرت زینب بنت جحشؓ","Zaynab bint Jahsh (RA)"),L("بہت عبادت اور صدقہ کرتی تھیں۔","Much worship and charity.")],[L("حضرت جویریہؓ","Juwayriya (RA)"),L("ان کے نکاح سے بہت سے قیدی آزاد ہوئے۔","Many captives were freed through her marriage.")],[L("حضرت ام حبیبہؓ","Umm Habiba (RA)"),L("حضرت ابوسفیانؓ کی بیٹی، صبر والی۔","Daughter of Abu Sufyan (RA), patient.")],[L("حضرت صفیہؓ","Safiyya (RA)"),L("حضرت ہارون علیہ السلام کی نسل سے تھیں۔","From the family of Harun (AS).")],[L("حضرت میمونہؓ","Maymuna (RA)"),L("پیارے نبی ﷺ کی آخری اہلیہ۔","The last wife of the Prophet ﷺ.")]]],
   P("ادب","Respect","ان سب کو امہات المؤمنین یعنی مؤمنوں کی مائیں کہا جاتا ہے، ان کا ادب ہم پر لازم ہے۔","They are the Mothers of the Believers; respecting them is our duty.")]],
  ["sons","👦",L("حضور ﷺ کی اولاد","Children of the Prophet ﷺ"),L("بیٹوں اور بیٹیوں کے نام، گنتی اور نمبرنگ کے ساتھ","Sons and daughters, with counts and numbering"),[
   [L("حضور ﷺ کے بیٹے تین ہیں — 3","Sons of the Prophet ﷺ are three — 3"),[[L("حضرت قاسمؓ","Qasim (RA)"),L("پیارے نبی ﷺ کے بڑے بیٹے، اسی لیے آپ ﷺ کو ابوالقاسم کہا جاتا ہے۔","Eldest son; the Prophet ﷺ was called Abul-Qasim.")],[L("حضرت عبداللہؓ","Abdullah (RA)"),L("پیارے نبی ﷺ کے بیٹے، طیب اور طاہر بھی کہا جاتا ہے۔","Son of the Prophet ﷺ, also called Tayyib and Tahir.")],[L("حضرت ابراہیمؓ","Ibrahim (RA)"),L("پیارے نبی ﷺ کے سب سے چھوٹے بیٹے، بچپن میں وفات پائی، آپ ﷺ نے صبر فرمایا۔","Youngest son; passed away in childhood.")]]],
   [L("حضور ﷺ کی بیٹیاں چار ہیں — 4","Daughters of the Prophet ﷺ are four — 4"),[[L("حضرت زینبؓ","Zaynab (RA)"),L("پیارے نبی ﷺ کی بڑی بیٹی، صبر والی تھیں۔","Eldest daughter, patient.")],[L("حضرت رقیہؓ","Ruqayya (RA)"),L("پیارے نبی ﷺ کی بیٹی، حضرت عثمانؓ کی اہلیہ۔","Daughter of the Prophet ﷺ, wife of Uthman (RA).")],[L("حضرت ام کلثومؓ","Umm Kulthum (RA)"),L("پیارے نبی ﷺ کی بیٹی، حضرت رقیہؓ کے بعد حضرت عثمانؓ سے نکاح ہوا۔","Daughter of the Prophet ﷺ, married to Uthman (RA) after Ruqayya (RA).")],[L("حضرت فاطمہؓ","Fatimah (RA)"),L("پیارے نبی ﷺ کی سب سے چھوٹی بیٹی، جنت کی عورتوں کی سردار۔","Youngest daughter, leader of the women of Paradise.")]]]]],
  ["facts","💡",L("اسلامی معلومات","Islamic facts"),L("ارکان اسلام اور چھوٹی معلومات","Pillars of Islam & small facts"),[
   [L("اسلام کے ارکان پانچ ہیں — 5","Pillars of Islam are five — 5"),[[L("کلمہ","Kalima"),L("لا الہ الا اللہ محمد رسول اللہ کا اقرار کرنا۔ یہ اسلام کا پہلا رکن ہے۔","Declaring the shahada.")],[L("نماز","Salah"),L("دن میں پانچ وقت نماز پڑھنا: فجر، ظہر، عصر، مغرب، عشاء۔","Five daily prayers.")],[L("روزہ","Fasting"),L("رمضان کے مہینے میں فجر سے مغرب تک کھانے پینے سے رکنا۔","Fasting in Ramadan.")],[L("زکاۃ","Zakat"),L("مالدار مسلمان سال میں ایک بار اپنے مال کا مقرر حصہ غریبوں کو دیتا ہے۔","Giving a fixed part of wealth to the poor.")],[L("حج","Hajj"),L("استطاعت ہو تو زندگی میں ایک بار مکہ جا کر حج کرنا، ذوالحجہ کے مہینے میں ہوتا ہے۔","Pilgrimage to Makkah once in a lifetime if able.")]]],
   P("قرآن پاک میں کتنی سورتیں ہیں؟","How many surahs?","114 سورتیں ہیں۔ سب سے بڑی سورۃ البقرہ اور سب سے چھوٹی سورۃ الکوثر ہے۔","114 surahs; longest Al-Baqarah, shortest Al-Kawthar."),
   P("ہمارا قبلہ کہاں ہے؟","Where is our qibla?","مکہ مکرمہ میں خانہ کعبہ، نماز اسی طرف رخ کر کے پڑھتے ہیں۔","The Kaaba in Makkah."),
   P("جمعہ کا دن","Friday","ہفتے کا سب سے اچھا دن جمعہ ہے، اس دن سورۃ الکہف پڑھنا اور درود شریف زیادہ پڑھنا چاہیے۔","Friday is the best day; read Surah Al-Kahf and durood."),
   P("صفائی","Cleanliness","پیارے نبی ﷺ نے فرمایا: صفائی آدھا ایمان ہے۔ (صحیح مسلم)","Cleanliness is half of faith. (Muslim)"),
   P("مسکراہٹ","Smiling","پیارے نبی ﷺ نے فرمایا: اپنے بھائی کے سامنے مسکرانا بھی صدقہ ہے۔ (ترمذی)","Smiling at your brother is charity. (Tirmidhi)"),
   P("ماں کا مقام","Mother's rank","ایک صحابی نے پوچھا سب سے زیادہ حسن سلوک کا حقدار کون ہے؟ آپ ﷺ نے تین بار فرمایا: تمہاری ماں، پھر فرمایا: تمہارا باپ۔ (بخاری و مسلم)","Your mother, three times, then your father. (Bukhari, Muslim)")]]
 ]},
 kidsMore(){const ur=S.lang==="ur",topics=this.kidsMoreTopics();
  return `<main class="kids-home kw">${this.kidsHead(ur?"مزید سیکھیں":"Learn more","🌈")}
  <p class="kw-note">${ur?"ہر بٹن دبائیں، اندر اس کی تفصیل ملے گی۔":"Tap any button to see its details inside."}</p>
  <section class="kw-moregrid">${topics.map((t,i)=>`<button type="button" class="kw-morecard c${i%8}" onclick="go('learn','kidsMoreTopic','${t[0]}')"><span class="kw-more-icon">${t[1]}</span><b>${t[2]}</b><small>${t[3]}</small><span class="kw-play">▶</span></button>`).join("")}</section>
  </main>`},
 kidsAlarmVoice(){const nm=(S.kidsProfile&&S.kidsProfile.name)||(S.lang==="ur"?"پیارے بچے":"dear child");
  const txt=S.lang==="ur"?nm+"، آپ کی نماز کا وقت ہو گیا ہے، وضو کر کے نماز پڑھیں":nm+", it is time for your prayer, make wudu and pray";
  if("speechSynthesis" in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang=S.lang==="ur"?"ur-PK":"en-US";u.rate=.92;const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith(S.lang==="ur"?"ur":"en"));if(v)u.voice=v;speechSynthesis.speak(u)}
  toast(txt)},
 saveKidsAlarm(key,val){S.kidsAlarm={on:false,time:"17:00",...(S.kidsAlarm||{})};S.kidsAlarm[key]=val;save();render()},
 kidsMoreTopic(id){const ur=S.lang==="ur",t=this.kidsMoreTopics().find(x=>x[0]===id)||this.kidsMoreTopics()[0];
  let body="";
  if(t[0]==="duas")body=`<section class="kw-panel"><p>${ur?"کھانے، پانی، سونے، جاگنے اور روز کی چھوٹی دعائیں یہاں ہیں۔":"Short duas for eating, water, sleeping, waking and every day are here."}</p><button type="button" class="kw-wide green" onclick="go('learn','kidsDuas')">🤲 ${ur?"چھوٹی روزمرہ دعائیں کھولیں":"Open short daily duas"} ▶</button></section>`;
  else if(t[0]==="alarm"){const a={on:false,time:"17:00",...(S.kidsAlarm||{})},perm=("Notification" in window)?Notification.permission:"unsupported";
   body=`<section class="kw-panel"><p>${ur?"نماز کا وقت منتخب کریں۔ ایپ کھلی ہو تو اس وقت یاد دہانی آئے گی۔":"Choose a prayer time. While the app is open, a reminder will come at that time."}</p>
   <label class="kw-label">${ur?"الارم کا وقت":"Alarm time"}<input class="kw-input num" type="time" value="${esc(a.time)}" onchange="Views.saveKidsAlarm('time',this.value)"></label>
   <button type="button" class="kw-wide ${a.on?"purple":"green"}" onclick="Views.saveKidsAlarm('on',${a.on?"false":"true"})">⏰ ${a.on?(ur?"الارم بند کریں":"Turn alarm off"):(ur?"الارم چالو کریں":"Turn alarm on")}</button>
   <button type="button" class="kw-wide gold" onclick="Views.kidsAlarmVoice()">🔊 ${ur?"آواز آزمائیں — نام لے کر بتائے گا":"Test voice — calls your name"}</button>
   ${perm==="default"?`<button type="button" class="kw-wide gold" onclick="Views.reminderPermission()">${ur?"اطلاع کی اجازت دیں":"Allow notifications"}</button>`:""}
   <p class="kw-note">${perm==="granted"?(ur?"اجازت مل گئی ہے۔":"Permission granted."):perm==="denied"?(ur?"اجازت بند ہے، براؤزر کی ترتیبات سے کھولیں۔":"Permission blocked; enable it in browser settings."):(ur?"یاد دہانی کے لیے اطلاع کی اجازت درکار ہے۔":"Notification permission is needed for the reminder.")}</p></section>`}
  else{const num=(n)=>`<span class="kw-num num">${n}</span>`;
   const kalBlock=(lines,cls,label)=>`<div class="kw-kblock"><p class="kw-klabel">${label}</p><p class="kw-kalima quran ${cls}" dir="rtl">${lines.map(x=>`<span class="kw-kline">${x}</span>`).join("")}</p></div>`;
   body=`<section class="kw-moreitems">${t[4].map((x,i)=>{
    if(Array.isArray(x[1])){const head=/\d/.test(x[0])?x[0]:x[0]+" — "+x[1].length;
     return `<details class="kw-moreitem kw-acc"><summary><span class="kw-acc-title">${head}</span><span class="kw-acc-btns"><button type="button" class="kw-listen" onclick="event.preventDefault();Views.kidsSpeak('${t[0]}',${i})">🔊 ${ur?"سنو":"Listen"}</button></span></summary>${x[1].map((y,j)=>`<div class="kw-subitem"><h4>${num(j+1)} ${y[0]}</h4><p>${y[1]}</p><button type="button" class="kw-listen sm" onclick="Views.kidsSpeak('${t[0]}',${i},${j})">🔊 ${ur?"سنو":"Listen"}</button></div>`).join("")}</details>`}
    if(x[1]&&typeof x[1]==="object"){const first=qScript()==="uthmani";
     const uth=kalBlock(x[1].u,"script-uthmani",ur?"عثمانی رسم الخط":"Uthmani script");
     const indo=kalBlock(x[1].i,"script-indopak",ur?"انڈو پاک رسم الخط":"Indo-Pak script");
     return `<article class="kw-moreitem"><h3>${num(i+1)} ${x[0]}</h3>${first?uth+indo:indo+uth}<button type="button" class="kw-listen" onclick="playKalima(${i},this)">🔊 ${ur?"کلمہ سنو":"Listen to kalima"}</button><p><b>${ur?"ترجمہ:":"Meaning:"}</b> ${x[1].m}</p><button type="button" class="kw-listen sm" onclick="Views.kidsSpeak('${t[0]}',${i})">🔊 ${ur?"ترجمہ سنو":"Listen to meaning"}</button></article>`}
    return `<article class="kw-moreitem"><h3>${num(i+1)} ${x[0]}</h3><p>${x[1]}</p><button type="button" class="kw-listen" onclick="Views.kidsSpeak('${t[0]}',${i})">🔊 ${ur?"سنو":"Listen"}</button></article>`}).join("")}
   <button type="button" class="kw-wide purple" onclick="Views.kidsStopSpeak()">⏹ ${ur?"آواز بند کریں":"Stop voice"}</button></section>`}
  return `<main class="kids-home kw">${this.kidsHead(t[2],t[1],"kidsMore")}${body}
  <button type="button" class="kw-wide purple" onclick="go('learn','kidsMore')">🌈 ${ur?"مزید کے تمام بٹن":"All More buttons"} ▶</button></main>`},
 kidsJourney(){const ur=S.lang==="ur";return `<main class="kids-home kw">${this.kidsHead(ur?"میرا روزانہ سبق":"My daily lesson","🌙")}${Practice.kidsJourneyHtml()}</main>`},
 kidsGames(arg){const st=this.kidsStats(),ur=st.ur,favOnly=arg==="fav";
  const list=KIDS_ACTS.map((a,i)=>[a,i]).filter(([,i])=>!favOnly||st.favs.includes(i));
  return `<main class="kids-home kw">${this.kidsHead(favOnly?(ur?"پسندیدہ گیمز":"Favourite games"):(ur?"تمام گیمز":"All games"),"🎮")}
  <p class="kw-note">${ur?"ہر گیم الگ ہے۔ دل والے نشان سے پسندیدہ بنائیں۔":"Every game is different. Tap the heart to favourite."}</p>
  ${list.length?`<section class="kw-games">${list.map(([a,i])=>this.kidsGameCard(a,i,st)).join("")}</section>`:`<section class="kw-empty">🤍<p>${ur?"ابھی کوئی پسندیدہ گیم نہیں۔ گیم پر دل دبائیں۔":"No favourite games yet. Tap a heart on a game."}</p><button type="button" class="kw-wide purple" onclick="go('learn','kidsGames')">🎮 ${ur?"تمام گیمز":"All games"}</button></section>`}
  </main>`},
 saveKidsProfile(key,val){S.kidsProfile=S.kidsProfile||{};S.kidsProfile[key]=val;save();if(key!=="name")render()},
 kidsProfile(){const st=this.kidsStats(),ur=st.ur,p=st.prof;
  return `<main class="kids-home kw">${this.kidsHead(ur?"میری پروفائل":"My profile","🧒")}
  <section class="kw-panel"><div class="kw-bigavatar">${st.avatar}</div>
   <div class="kw-avatars">${["🧒","👦","👧","🦸","🧕","👳"].map(a=>`<button type="button" class="${st.avatar===a?"sel":""}" onclick="Views.saveKidsProfile('avatar','${a}')">${a}</button>`).join("")}</div>
   <label class="kw-label">${ur?"بچے کا نام":"Child's name"}<input class="kw-input" value="${esc(p.name||"")}" placeholder="${ur?"نام لکھیں":"Write the name"}" onchange="Views.saveKidsProfile('name',this.value.trim())"></label>
   <label class="kw-label">${ur?"عمر کا گروپ":"Age group"}<select class="kw-input" onchange="Views.saveKidsProfile('age',this.value)">
    ${[["",ur?"منتخب کریں":"Choose"],["3-5","3–5"],["6-8","6–8"],["9-12","9–12"]].map(o=>`<option value="${o[0]}" ${p.age===o[0]?"selected":""}>${o[1]} ${o[0]?(ur?"سال":"years"):""}</option>`).join("")}</select></label>
   <p class="kw-note">${ur?"یہ معلومات صرف اسی موبائل میں محفوظ رہتی ہے۔":"This stays only on this mobile."}</p></section>
  <section class="kw-panel"><h3>⭐ ${ur?"میری کامیابی":"My achievement"}</h3>
   <div class="kw-statgrid"><div><b class="num">${st.lessons}</b><span>${ur?"سبق مکمل":"Lessons"}</span></div><div><b class="num">${st.gifts}</b><span>${ur?"تحفے کھلے":"Gifts"}</span></div>
   <div><b class="num">${st.duas}</b><span>${ur?"دعائیں":"Duas"}</span></div><div><b class="num">${st.ayat}</b><span>${ur?"آیات":"Ayat"}</span></div></div>
   <button type="button" class="kw-wide gold" onclick="go('learn','kidsRewards')">🏆 ${ur?"میرے تمغے دیکھیں":"See my medals"}</button></section>
  <section class="kw-panel"><h3>🗓️ ${ur?"ہفتہ وار منصوبہ":"Weekly plan"}</h3>
   <p>${ur?"ہر ہفتے کتنی چیزیں سیکھنی ہیں؟":"How many things each week?"}</p>
   <div class="kids-per">${[2,3,5].map(n=>`<button type="button" class="${(S.kidsPer||3)===n?"sel":""}" onclick="Practice.setKidsPer(${n})"><span class="num">${n}</span> ${ur?"ہر ہفتے":"per week"}</button>`).join("")}</div></section>
  </main>`},
 kidsBar(label,done,tot,icon){const pc=tot?Math.round(done/tot*100):0;
  return `<div class="kw-progressrow"><span>${icon} ${label}</span><b class="num">${done}/${tot} · ${pc}%</b><div class="kw-bar"><i style="width:${pc}%"></i></div></div>`},
 kidsProgress(){const st=this.kidsStats(),ur=st.ur;
  return `<main class="kids-home kw">${this.kidsHead(ur?"میری پیش رفت":"My progress","📊")}
  <section class="kw-panel"><div class="kw-statgrid"><div><b class="num">${st.giftStars}</b><span>⭐ ${ur?"ستارے":"Stars"}</span></div>
   <div><b class="num">${st.gifts}</b><span>🎁 ${ur?"تحفے":"Gifts"}</span></div><div><b class="num">${st.lessons+st.duas+st.ayat}</b><span>${ur?"کل سیکھا":"Total learned"}</span></div>
   <div><b class="num">${S.kidsPer||3}</b><span>${ur?"ہر ہفتے":"Per week"}</span></div></div>
   ${this.kidsBar(ur?"روزانہ سبق":"Daily lessons",st.lessons,st.lessonsTot,"🌙")}
   ${this.kidsBar(ur?"چھوٹی دعائیں":"Short duas",st.duas,st.duasTot,"🤲")}
   ${this.kidsBar(ur?"چھوٹی سورتیں":"Short surahs",st.ayat,st.ayatTot,"📖")}
   <button type="button" class="kw-wide green" onclick="go('learn','kidsLesson',${st.next})">${kidsLockIcon(st.next)} ${ur?"اگلا سبق جاری رکھیں":"Continue next lesson"}</button></section></main>`},
 kidsRewards(){const st=this.kidsStats(),ur=st.ur;
  const medals=[[1,st.lessons,ur?"پہلا سبق":"First lesson","🥉"],[5,st.lessons,ur?"قاعدہ دوست":"Qaida friend","🥈"],
   [16,st.lessons,ur?"آدھا راستہ":"Halfway hero","🥇"],[32,st.lessons,ur?"روزانہ سبق مکمل":"Daily lessons complete","🏆"],
   [5,st.gifts,ur?"تحفہ جمع کرنے والا":"Gift collector","🎁"],[7,st.duas,ur?"دعا دوست":"Dua friend","🤲"],[10,st.ayat,ur?"آیت دوست":"Ayah friend","📖"]];
  return `<main class="kids-home kw">${this.kidsHead(ur?"میری کامیابیاں":"My achievements","🏆")}
  <section class="kw-panel"><p class="kw-note">⭐ <b class="num">${st.giftStars}</b> ${ur?"ستارے":"stars"} · 🎁 <b class="num">${st.gifts}</b> ${ur?"تحفے کھلے":"gifts opened"}</p>
  <div class="kw-medals">${medals.map(m=>{const got=m[1]>=m[0];return `<div class="kw-medal ${got?"got":""}"><span>${got?m[3]:"🔒"}</span><b>${m[2]}</b><small><span class="num">${Math.min(m[1],m[0])}/${m[0]}</span></small></div>`}).join("")}</div></section></main>`},
 shareKidsReport(){const st=this.kidsStats(),ur=st.ur;
  const txt=(ur?"بچوں کی پیش رفت رپورٹ":"Kids progress report")+"\n"+st.name+"\n"+
   (ur?"روزانہ سبق: ":"Daily lessons: ")+st.lessons+"/"+st.lessonsTot+"\n"+
   (ur?"دعائیں: ":"Duas: ")+st.duas+"/"+st.duasTot+"\n"+
   (ur?"آیات: ":"Ayat: ")+st.ayat+"/"+st.ayatTot+"\n"+
   (ur?"تحفے: ":"Gifts: ")+st.gifts+" · ⭐ "+st.giftStars;
  if(navigator.share)navigator.share({title:ur?"والدین کی رپورٹ":"Parents' report",text:txt}).catch(()=>{});
  else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast(ur?"رپورٹ نقل ہو گئی":"Report copied"));
  else toast(txt)},
 kidsParents(){const st=this.kidsStats(),ur=st.ur,done=S.kidsDone||{};
  const recent=Object.keys(done).map(Number).sort((a,b)=>String(done[b]).localeCompare(String(done[a]))||b-a).slice(0,7);
  return `<main class="kids-home kw">${this.kidsHead(ur?"والدین کی رپورٹ":"Parents' report","👨‍👩‍👧")}
  <section class="kw-panel"><div class="kw-parenthead"><span class="kw-bigavatar sm">${st.avatar}</span><div class="grow"><h3>${esc(st.name)}</h3>
   <p>${st.prof.age?`<span class="num">${esc(st.prof.age)}</span> ${ur?"سال":"years"} · `:""}${ur?"ہر ہفتے":"Per week"} <b class="num">${S.kidsPer||3}</b> ${ur?"چیزیں":"things"}</p></div>
   <span class="kw-starpill">⭐ <b class="num">${st.giftStars}</b></span></div>
   ${this.kidsBar(ur?"روزانہ سبق":"Daily lessons",st.lessons,st.lessonsTot,"🌙")}
   ${this.kidsBar(ur?"چھوٹی دعائیں":"Short duas",st.duas,st.duasTot,"🤲")}
   ${this.kidsBar(ur?"چھوٹی سورتیں":"Short surahs",st.ayat,st.ayatTot,"📖")}
   <p>🎁 ${ur?"کھلے تحفے":"Gifts opened"}: <b class="num">${st.gifts}</b></p></section>
  <section class="kw-panel"><h3>➡️ ${ur?"اگلا سبق":"Next lesson"}</h3>
   <p><b dir="rtl">${esc(st.items[st.next].t)}</b> — ${ur?st.items[st.next].ur:st.items[st.next].en}</p><p class="kw-locktext">${kidsLockLabel(st.next,ur)}</p>
   <button type="button" class="kw-wide green" onclick="go('learn','kidsLesson',${st.next})">▶ ${ur?"سبق کھولیں":"Open lesson"}</button></section>
  <section class="kw-panel"><h3>🗓️ ${ur?"ہفتہ وار منصوبہ":"Weekly plan"}</h3>
   <p>${ur?"پہلے ہفتے روز ایک چھوٹی چیز، پھر آہستہ آہستہ بڑھائیں۔ بچے پر بوجھ نہ ڈالیں۔":"One small thing a day at first, then grow slowly. No heavy burden."}</p>
   <div class="kids-per">${[2,3,5].map(n=>`<button type="button" class="${(S.kidsPer||3)===n?"sel":""}" onclick="Practice.setKidsPer(${n})"><span class="num">${n}</span> ${ur?"ہر ہفتے":"per week"}</button>`).join("")}</div>
   <p class="kw-note">${ur?"نوٹ: تالے نظر آئیں گے اور روزانہ ایک سبق کھلے گا؛ ٹیسٹ کے لیے اس وقت سب بٹن کھلے ہیں۔":"Note: locks are shown and one lesson opens daily; every button is open for testing right now."}</p></section>
  <section class="kw-panel"><h3>✅ ${ur?"حال میں مکمل سبق":"Recently completed"}</h3>
   ${recent.length?`<ul class="kw-recent">${recent.map(i=>`<li><b dir="rtl">${esc(st.items[i].t)}</b><span>${ur?st.items[i].ur:st.items[i].en}</span><small class="num">${esc(done[i]||"")}</small></li>`).join("")}</ul>`:`<p>${ur?"ابھی کوئی سبق مکمل نہیں ہوا۔":"No lesson completed yet."}</p>`}
   <button type="button" class="kw-wide purple" onclick="Views.shareKidsReport()">📤 ${ur?"رپورٹ بھیجیں / نقل کریں":"Share / copy report"}</button></section>
  </main>`},
 duaProgressCard(){const ur=S.lang==="ur",pc=duaPct(),done=duaDoneN(),tot=duaAllIds().length;
 return `<div class="card row resumecard duaprogress" onclick="go('learn','duaLearn')" role="button"><span class="resumering" style="--p:${pc}"><b class="num pct">${pc}%</b></span><div class="grow"><b>${ur?"دعائیں سیکھیں":"Learn Duas"}</b><div class="mut small">${ur?"صبح و شام اور روزمرہ کی دعائیں":"Morning, evening & daily duas"} · <span class="num" dir="ltr">${done}/${tot}</span></div></div><span class="chev">›</span></div>`},
resumeCards(){const ur=S.lang==="ur";let h="",h2="";
  if(S.quranLast){const[n,a]=S.quranLast,s=SURAHS[n-1];const p=s?Math.round(Object.keys(S.quranDone).filter(k=>k.startsWith(n+":")).length/s[3]*100):0;
   h+=`<div class="card row resumecard" onclick="go('learn','quranAyah',[${n},${a}])" role="button"><span class="resumering" style="--p:${p}"><b class="num pct">${p}%</b></span><div class="grow"><b>${ur?"سورۃ "+esc(s?s[2]:""):esc(s?s[1]:"")}</b><div class="mut small">${ur?"قرآن":"Quran AI"} · ${ur?"آیت":"Ayah"} <span class="num">${a}/${s?s[3]:""}</span></div></div><span class="chev">›</span></div>`}
  if(S.qaidaLast){const[lid,idx]=S.qaidaLast,l=QAIDA[lid-1];const p=l?Math.round(l.items.filter((_,i)=>S.qaidaDone[qKey(lid,"lesson",i)]).length/Math.max(1,l.items.length)*100):0;
   h+=`<div class="card row resumecard" onclick="go('learn','qaidaLesson',[${lid},${idx}])" role="button"><span class="resumering" style="--p:${p}"><b class="num pct">${p}%</b></span><div class="grow"><b>${esc(l?(ur?l.ur:l.en):"")}</b><div class="mut small">${ur?"قاعدہ":"Qaida AI"} · <span class="num">${idx+1}/${l?l.items.length:""}</span></div></div><span class="chev">›</span></div>`}
  if(S.duaLast){const c=DUA_CATS[S.duaLast[0]],sb=c&&c[3][S.duaLast[1]];if(sb)h2+=`<div class="card row resumecard" onclick="go('learn','duaPractice',[${S.duaLast[0]},${S.duaLast[1]},${S.duaLast[2]}])" role="button"><span class="resumering" style="--p:${duaPct()}"><b class="num pct">${duaPct()}%</b></span><div class="grow"><b>${esc(ur?sb[1]:sb[0])}</b><div class="mut small">${ur?"دعائیں":"Duas"} · <span class="num" dir="ltr">${S.duaLast[2]+1}/${sb[2].length}</span></div></div><span class="chev">›</span></div>`}
 return `<h3 class="sechead">${t("resume")}</h3>${h}${this.duaProgressCard()}${h2}`},
 streakScreen(off){const ur=S.lang==="ur";off=+off||0;
  const active=[...new Set([...Object.keys(S.history||{}),...Object.keys(S.dayProg||{})])].filter(k=>dayPct(k)>=100).sort();
  let longest=0,run=0,prev=null;
  for(const k of active){const d=new Date(k+"T12:00:00");run=(prev&&d-prev===864e5)?run+1:1;longest=Math.max(longest,run);prev=d}
  longest=Math.max(longest,S.streak||0);
  const badges=[[1,ur?"نیت":"Niyyah"],[60,ur?"احسان":"Ihsan"],[90,ur?"فلاح":"Falah"],[365,ur?"محافظ":"Muhafiz"]];
  const earned=badges.filter(b=>longest>=b[0]);const latest=earned.length?earned[earned.length-1]:null;
  const now=new Date();const base=new Date(now.getFullYear(),now.getMonth()+off,1);
  const y=base.getFullYear(),m=base.getMonth(),dim=new Date(y,m+1,0).getDate(),first=base.getDay();
  const monthName=base.toLocaleDateString(ur?"ur-PK":"en-GB",{month:"long",year:"numeric"});
  let cells="";for(let i=0;i<first;i++)cells+=`<span class="streakcell blank"></span>`;
  for(let d=1;d<=dim;d++){const dt=new Date(y,m,d);const k=dt.getFullYear()+"-"+String(m+1).padStart(2,"0")+"-"+String(d).padStart(2,"0");
   const isToday=dt.toDateString()===now.toDateString(),pc=dayPct(k),marked=pc>=100,missed=dt<new Date(now.getFullYear(),now.getMonth(),now.getDate())&&!marked;
   cells+=`<span class="streakcell ${marked?"marked":""} ${missed?"missed":""} ${isToday?"today":""}"><i>${marked?"✦":pc>0?pc+"%":missed?"×":""}</i><em class="num">${d}</em></span>`}
  const wd=ur?["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"]:["S","M","T","W","T","F","S"];
  return `<main><div class="row"><button class="btn ghost sm" onclick="go('learn')">${icon("back")}</button><h2 class="grow">${ur?"سیکھنے کا سلسلہ":"Learning Streak"}</h2></div>
  <div class="grid2"><div class="card streakstat"><div class="mut small">${ur?"سب سے لمبا سلسلہ":"Longest Streak"}</div><b class="num">✦ ${String(longest).padStart(2,"0")}</b><span>${ur?"دن":"Days"}</span></div>
  <div class="card streakstat"><div class="mut small">${ur?"تازہ تمغہ":"Latest Earned"}</div><span class="medal" style="background:linear-gradient(135deg,var(--gold),#8A5A2B)">${icon("star")}</span><span>${latest?latest[1]+" ("+(ur?"دن":"Day")+" "+latest[0]+")":(ur?"ابھی کوئی تمغہ نہیں":"No badge yet")}</span></div></div>
  <div class="card row"><div class="grow"><h3>${ur?"موجودہ سلسلہ":"Current Streak"}</h3><p class="mut small">${ur?"روزانہ سلسلہ برقرار رکھیں اور نئے تمغے کھولیں":"Maintain daily streak to unlock new badges"}</p></div><span class="streakpill">${ur?"دن":"Day"} <span class="num">${S.streak||0}</span></span></div>
  <div class="card"><div class="row"><button class="btn ghost sm" onclick="go('learn','streak',${off-1})">‹</button><h3 class="grow" style="text-align:center">${esc(monthName)}</h3><button class="btn ghost sm" onclick="go('learn','streak',${off+1})">›</button></div>
  <div class="streakcal" dir="ltr">${wd.map(w=>`<span class="calhead">${w}</span>`).join("")}${cells}</div></div>
  <div class="card"><h3>${ur?"تمغے":"Badges"}</h3><div class="grid4" style="direction:inherit">${badges.slice(1).map(([n,l])=>`<div class="badge ${longest>=n?"":"lock"}"><span class="medal" style="background:linear-gradient(135deg,var(--gold),#8A5A2B)">${icon("star")}</span><div class="small"><span class="num">${n}</span> ${ur?"دن":"Days"}<br>${l}</div></div>`).join("")}</div></div></main>`},
 reminderScreen(){const ur=S.lang==="ur";
  if(!this._remDraft)this._remDraft={on:!!(S.notif&&S.notif.daily),time:S.reminder||"07:00",days:Array.isArray(S.reminderDays)?[...S.reminderDays]:[0,1,2,3,4,5,6]};
  const d=this._remDraft;
  const perm=("Notification" in window)?Notification.permission:"unsupported";
  const permText=perm==="granted"?(ur?"اجازت مل گئی ہے":"Permission granted"):perm==="denied"?(ur?"اجازت بند ہے، براؤزر کی ترتیبات سے کھولیں":"Permission blocked, enable it in browser settings"):perm==="unsupported"?(ur?"اس آلے پر اطلاع نہیں چلتی":"Notifications unavailable on this device"):(ur?"اطلاع کی اجازت درکار ہے":"Notification permission required");
  const dayNames=ur?["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"]:["Su","Mo","Tu","We","Th","Fr","Sa"];
  return `<main><div class="row"><button class="btn ghost sm" onclick="Views._remDraft=null;go('learn')">${icon("back")}</button><h2 class="grow">${ur?"یاد دہانی مقرر کریں":"Set your learning reminder"}</h2></div>
  <div class="card" style="text-align:center"><span class="bellicon" style="margin:auto">${icon("bell")}</span><p class="mut">${ur?"بہتر نتیجے کے لیے ہفتے میں کم از کم چار دن سیکھیں۔":"For the best results, we recommend Learning at least 4 days a week."}</p></div>
  <div class="card"><div class="row"><b class="grow">${ur?"یاد دہانی چالو / بند":"Turn on/off Reminder"}</b><button class="switch ${d.on?"on":""}" role="switch" aria-checked="${d.on}" onclick="Views._remDraft.on=!Views._remDraft.on;render()"><i></i></button></div>
  <div class="row" style="margin-top:10px"><div class="grow"><b>${ur?"یاد دہانی کی اجازت":"Reminder permission"}</b><div class="mut small">${permText}</div></div>${perm==="default"?`<button class="btn sm" onclick="Views.reminderPermission()">${ur?"اجازت دیں":"Allow"}</button>`:`<span class="pill">${perm==="granted"?"✓":"—"}</span>`}</div>
  <label>${ur?"وقت مقرر کریں":"Set Time"}</label><input type="time" value="${esc(d.time)}" onchange="Views._remDraft.time=this.value">
  <label>${ur?"دہرائیں":"Repeat"}</label><div class="chips wrapchips">${dayNames.map((l,i)=>`<button class="chip ${d.days.includes(i)?"on":""}" onclick="Views.toggleReminderDay(${i})">${l}</button>`).join("")}</div>
  <p class="mut small">${ur?"یاد دہانی ایپ کھلی ہونے پر اسی وقت اطلاع دے گی۔":"The reminder notifies at this time while the app is open."}</p>
  <button class="btn big" onclick="Views.saveReminder()">${ur?"محفوظ کریں":"Save"}</button></div></main>`},
 toggleReminderDay(i){const d=this._remDraft;if(!d)return;d.days=d.days.includes(i)?d.days.filter(x=>x!==i):[...d.days,i].sort();render()},
 async reminderPermission(){try{if("Notification" in window)await Notification.requestPermission()}catch(e){}render()},
 saveReminder(){const d=this._remDraft;if(!d)return;
  if(d.on&&!d.days.length){toast(S.lang==="ur"?"کم از کم ایک دن منتخب کریں":"Select at least one day");return}
  S.notif={...(S.notif||{}),daily:!!d.on};S.reminder=d.time||"07:00";S.reminderDays=[...d.days];this._remDraft=null;save();
  toast(S.lang==="ur"?"یاد دہانی محفوظ ہو گئی":"Reminder saved");go("learn")},

normQ(x){return String(x||"").replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\u064b-\u065f\u0670\u0640]/g,"").replace(/[يىے]/g,"ی").replace(/ك/g,"ک").replace(/[ۃةهھ]/g,"ہ").replace(/[أإآٱ]/g,"ا").replace(/اللہ/g,"الله").replace(/للہ/g,"لله").replace(/ؤ/g,"و").replace(/ئ/g,"ی").replace(/[\u200c\u200d]/g,"").replace(/['’`\-_.,:;!?()\[\]{}|/\\]/g," ").replace(/\s+/g," ").trim().replace(/(^| )(زکات|زکوہ|زکوت)(?= |$)/g,"$1زکاہ").replace(/(^| )مسلہ(?= |$)/g,"$1مسیلہ")},
searchIndex(){const ur=S.lang==="ur",E=[];const add=(title,sub,keys,act)=>E.push({title,sub,keys,act});
 SURAHS.forEach(s=>{const bare=s[1].replace(/^(Al|An|Ar|As|Ash|At|Az|Adh|Ali)\s*-?\s*/i,"");
  add((ur?"سورۃ ":"Surah ")+s[1]+" · "+s[2],(ur?"سورت نمبر ":"Surah ")+s[0]+" · "+s[3]+" "+t("ayahs"),
   [s[1],s[2],bare,"surah "+s[0],"surat "+s[0],"سورت "+s[0],"سورہ "+s[2],"سورۃ "+s[2],String(s[0])],
   ()=>go("read","mushaf",s[0]))});
 this.juzzData().forEach(j=>add((ur?"پارہ ":"Juzz ")+j.no+" · "+(ur?j.ar:j.en),
   (ur?"سورۃ ":"Surah ")+SURAHS[j.start[0]-1][1]+" · "+(ur?"آیت ":"Ayah ")+j.start[1],
   [j.en,j.ar,"juzz "+j.no,"juz "+j.no,"para "+j.no,"parah "+j.no,"پارہ "+j.no,"جز "+j.no,String(j.no)],
   ()=>go("read","mushaf",[j.start[0],j.start[1]])));
 if(typeof QAIDA!=="undefined")QAIDA.forEach(l=>add((ur?"قاعدہ سبق ":"Qaida lesson ")+l.id+" · "+(ur?l.ur:l.en),ur?"نورانی قاعدہ":"Noorani Qaida",
   [l.ur,l.en,"qaida "+l.id,"qaaida "+l.id,"lesson "+l.id,"sabq "+l.id,"سبق "+l.id,"قاعدہ "+l.ur],()=>go("learn","qaidaIntro",l.id)));
 if(typeof QAIDA!=="undefined")QAIDA[0].items.forEach((x,i)=>add((ur?"حرف ":"Letter ")+x.g+" · "+x.name,ur?"قاعدہ تختی 1":"Qaida takhti 1",
   [x.g,x.name,x.clip||"","حرف "+x.name,"حرف "+x.g,"letter "+(x.clip||"")],()=>go("learn","qaidaLesson",[1,i])));
 const F=[
  [ur?"تسبیح":"Tasbih","tasbih tasbeeh ذکر اذکار سبحان الحمد",()=>go("ibadaat","tasbih",0)],
  [ur?"دعائیں و اذکار":"Duas","dua duain دعا دعائیں اذکار azkar adhkar",()=>go("ibadaat","duas")],
  [ur?"نماز کے اوقات":"Prayer Times","prayer namaz نماز اوقات اذان adhan فجر ظہر عصر مغرب عشا fajr dhuhr asr maghrib isha",()=>go("ibadaat","prayer")],
  [ur?"قبلہ":"Qibla","qibla kibla قبلہ سمت compass کمپاس کعبہ kaaba",()=>go("ibadaat","qibla")],
  [ur?"اسلامی کیلنڈر":"Islamic Calendar","calendar calender کیلنڈر ہجری hijri تاریخ date رمضان عید",()=>go("ibadaat","calendar")],
  [ur?"استاد":"Teacher","teacher ustad استاد استانی معلم",()=>go("settings","teachers")],
  [ur?"ترتیبات":"Settings","settings setting ترتیبات زبان language دن رات theme dark light",()=>go("settings")],
  [ur?"پیش رفت":"Progress","progress پیش رفت پوائنٹس points تمغے badges",()=>go("progress")],
  [ur?"میرا سلسلہ":"My Streak","streak سلسلہ silsila",()=>go("learn","streak",0)],
  [ur?"روزانہ یاد دہانی":"Daily Reminders","reminder یاد دہانی alarm الارم notification اطلاع",()=>go("learn","reminder")],
  [ur?"نورانی قاعدہ":"Noorani Qaida","qaida qaaida قاعدہ نورانی حروف alphabets",()=>go("learn","qaida")],
  [ur?"قرآن مجید پڑھیں":"Read Quran","quran kuran قرآن پڑھنا reading تلاوت recitation",()=>go("read")],
  [ur?"قرآن سیکھیں":"Learn Quran","learn quran قرآن سیکھیں آیت سیکھیں",()=>go("learn","quran")],
  [ur?"عبادات":"Ibadaat","ibadaat ibadat عبادات عبادت worship",()=>go("ibadaat")],
  [ur?"سیکھیں":"Learning","learning learn سیکھیں seekhna home گھر فرنٹ",()=>go("learn")],
  [ur?"پسندیدہ سورتیں":"Favourite Surahs","favourite favorite پسندیدہ دل heart",()=>{this._favOnly=true;this._readTab="surah";go("read")}],
  [ur?"حساب":"Account","account حساب login داخل sign in رجسٹر",()=>go("settings","account")],
  [ur?"قاری منتخب کریں":"Select Reciter","qari reciter قاری تلاوت آواز voice",()=>{go("read");setTimeout(()=>this.qariSheet(),60)}]];
 F.forEach(([title,keys,act])=>add(title,ur?"ویب سائٹ":"Website",[title,keys],act));
 if(typeof DUA_CATS!=="undefined")DUA_CATS.forEach((c,ci)=>{add(ur?c[1]:c[0],ur?"دعائیں و اذکار":"Dua & Azkar",[c[0],c[1],"دعا اذکار dua azkar"],()=>go("ibadaat","duas",[ci]));
  c[3].forEach((sb,si)=>add(ur?sb[1]:sb[0],ur?c[1]:c[0],[sb[0],sb[1],c[0],c[1],"دعا"],()=>go("ibadaat","duas",[ci,si])))});
 DUAS.forEach((d,i)=>add(d[0],ur?"دعا":"Dua",[d[0],d[1],d[2],"دعا "+d[0]],()=>go("ibadaat","duas")));
 ADHKAR.forEach((d,i)=>add(d,ur?"تسبیح":"Tasbih",[d,"تسبیح ذکر"],()=>go("ibadaat","tasbih",i)));
 EVENTS.forEach((e,i)=>add(ur?e.ur:e.en,ur?"اسلامی واقعات":"Islamic Events",[e.ur,e.en,"اسلامی واقعات Islamic events calendar کیلنڈر"],()=>go("ibadaat","event",i)));
 if(typeof QARIS!=="undefined")QARIS.forEach((q,i)=>add(ur?q[1]:q[2],ur?"قاری":"Reciter",[q[1],q[2],"قاری "+q[1]],()=>{S.qari=i;save();go("read");toast(ur?q[1]:q[2])}));
 if(typeof GUIDE_TOPICS!=="undefined"){add(ur?"اسلامی گائیڈنس بک":"Islamic Guidance Book",ur?"حنفی مسائل و رہنمائی":"Hanafi guidance",["اسلامی گائیڈنس بک","islamic guidance book","guide book","masail مسائل"],()=>go("learn","guide"));
  GUIDE_TOPICS.forEach(gt=>{const heads=[];
   (gt[7]||[]).forEach(it=>heads.push(it[0],it[1]));
   ((typeof GUIDE_EXPAND!=="undefined"&&GUIDE_EXPAND[gt[0]])||[]).forEach(it=>heads.push(it[0],it[1]));
   add(ur?gt[3]:gt[4],ur?"اسلامی گائیڈنس بک":"Islamic Guidance Book",
    [gt[3],gt[4],gt[5],gt[6],gt[0],(typeof GUIDE_ALIASES!=="undefined"&&GUIDE_ALIASES[gt[0]])||"",heads.join(" ")],
    ()=>go("learn","guideTopic",gt[0]))});
  const kt=this.kidsMoreTopics().find(x=>x[0]==="kalimas");
  if(kt)kt[4].filter(it=>it[1]&&typeof it[1]==="object"&&!Array.isArray(it[1])).forEach((it,i)=>{
   add(it[0],ur?"اسلامی گائیڈنس بک — کلمے":"Islamic Guidance Book — Kalimas",
    [it[0],"کلمہ kalma kalima "+(i+1),it[1].u.join(" "),it[1].i.join(" "),it[1].m,
     ["tayyib tayab طیب","shahadat shahada شہادت","tamjeed tamjid تمجید","tauheed tawhid توحید","istighfar astaghfar استغفار","radd kufr رد کفر"][i]||""],
    ()=>go("learn","guideTopic","kalimas"))})}
 return E},
searchResults(raw){let q=this.normQ(raw);if(!q)return[];
 const m=q.match(/^(\d{1,3})\s+(\d{1,3})$/);
 let ayahEntry=null;
 if(m){const n=+m[1],a=+m[2];if(SURAHS[n-1]&&a>=1&&a<=SURAHS[n-1][3])
  ayahEntry={title:(S.lang==="ur"?"سورۃ ":"Surah ")+SURAHS[n-1][1]+" · "+(S.lang==="ur"?"آیت ":"Ayah ")+a,sub:"",keys:[],act:()=>go("read","mushaf",[n,a]),score:1000}}
 const wantJuzz=/^(juzz|juz|para|parah|پارہ|جز)(\s|$)/.test(q),wantSurah=/^(surah|surat|سورت|سورہ|سورۃ)(\s|$)/.test(q),wantQaida=/^(qaida|qaaida|قاعدہ|lesson|sabq|سبق)(\s|$)/.test(q);
 q=q.replace(/^(surah|surat|سورت|سورہ|سورۃ|juzz|juz|para|parah|پارہ|جز|lesson|sabq|سبق|qaida|qaaida|قاعدہ|kholo|open|search|talash|تلاش|dikhao|show)\s+/,"").trim()||q;
 const toks=q.split(" ").filter(Boolean);
 const scored=this.searchIndex().map(e=>{let best=0;
  for(const k0 of e.keys){const k=this.normQ(k0);if(!k)continue;
   if(k===q)best=Math.max(best,100);
   else if(k.split(" ").includes(q))best=Math.max(best,90);
   else if(k.startsWith(q))best=Math.max(best,80);
   else if(q.length>1&&k.includes(q))best=Math.max(best,60);
   else if(toks.length>1&&toks.every(tk=>k.includes(tk)))best=Math.max(best,50);
   else if(toks.some(tk=>tk.length>2&&k.split(" ").some(w=>w.startsWith(tk))))best=Math.max(best,30);
   else if(best<45&&typeof Guide!=="undefined"&&toks.every(tk=>tk.length>=3&&k.split(" ").some(w=>Math.abs(w.length-tk.length)<=(tk.length>=7?2:1)&&(w.startsWith(tk)||tk.startsWith(w)||Guide.edit(tk,w,tk.length>=7?2:1)<=(tk.length>=7?2:1)))))best=Math.max(best,45)}
  if(wantJuzz&&/^(پارہ|Juzz)/.test(e.title))best+=40;
  if(wantSurah&&/^(سورۃ|Surah)/.test(e.title))best+=40;
  if(wantQaida&&/\d/.test(q)&&/^(قاعدہ سبق|Qaida lesson)/.test(e.title))best+=60;
  return{...e,score:best}}).filter(e=>e.score>0).sort((a,b)=>b.score-a.score).slice(0,8);
 // Guide Book topics by full-text fuzzy search, so زکاۃ/مسائل etc. always come up on home search too.
 if(typeof Guide!=="undefined"&&Guide.suggestions){
  const seen=new Set(scored.map(e=>e.title));
  Guide.suggestions(raw).forEach((gt,i)=>{
   const title=S.lang==="ur"?gt[3]:gt[4];
   if(seen.has(title))return;seen.add(title);
   scored.push({title,sub:S.lang==="ur"?"اسلامی گائیڈنس بک":"Islamic Guidance Book",keys:[],act:()=>go("learn","guideTopic",gt[0]),score:95-i})});
  scored.sort((a,b)=>b.score-a.score)}
 return ayahEntry?[ayahEntry,...scored.slice(0,8)]:scored.slice(0,8)},
searchInput(inp,resId){const box=document.getElementById(resId);if(!box)return;
 const q=inp.value.trim();if(!q){box.innerHTML="";this._searchActs=[];return}
 const res=this.searchResults(q);this._searchActs=res.map(r=>r.act);
 box.innerHTML=res.length?res.map((r,i)=>`<button type="button" class="searchitem" onclick="Views.searchGo(${i})">${icon("search")}<span class="grow"><b>${esc(r.title)}</b>${r.sub?`<span class="mut small">${esc(r.sub)}</span>`:""}</span><span class="chev">›</span></button>`).join("")
  :`<div class="searchitem none">${S.lang==="ur"?"کچھ نہیں ملا — سورت، پارہ یا تسبیح لکھ کر دیکھیں":"Nothing found — try a surah, juzz or tasbih"}</div>`},
searchGo(i){const act=(this._searchActs||[])[i];document.querySelectorAll(".searchresults").forEach(b=>b.innerHTML="");if(act)act()},
searchKey(ev,resId){if(ev.key==="Enter"){ev.preventDefault();const res=this.searchResults(ev.target.value);
  if(res.length){this._searchActs=res.map(r=>r.act);this.searchGo(0)}
  else toast(S.lang==="ur"?"کچھ نہیں ملا":"Nothing found")}
 if(ev.key==="Escape"){const b=document.getElementById(resId);if(b)b.innerHTML=""}},
doSearch(){const inp=document.getElementById("homeSearch");if(!inp)return;
 const res=this.searchResults(inp.value);
 if(res.length){this._searchActs=res.map(r=>r.act);this.searchGo(0)}
 else toast(S.lang==="ur"?"کچھ نہیں ملا — سورت، پارہ یا تسبیح لکھیں":"Nothing found")},
voiceSearch(inpId,resId,btn){const ur=S.lang==="ur";
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){toast(ur?"اس براؤزر میں بول کر تلاش نہیں چلتی، لکھ کر تلاش کریں":"Voice search is not supported in this browser, please type");return}
 try{const rec=new SR();rec.lang=ur?"ur-PK":"en-US";rec.interimResults=false;rec.maxAlternatives=3;
  if(btn)btn.classList.add("listening");
  toast(ur?"بولیں… سن رہا ہوں":"Speak… listening");
  rec.onresult=e=>{if(btn)btn.classList.remove("listening");
   const txt=e.results[0][0].transcript.trim();const inp=document.getElementById(inpId);
   if(inp){inp.value=txt;
    if(inpId==="guideSearch"&&typeof Guide!=="undefined"){Guide.filter(txt);return}
    this.searchInput(inp,resId);
    if(inpId==="readSearch")this.filterSurahs(txt);
    if(inpId==="duaSearch")this.filterDuas(txt)}
   const res=this.searchResults(txt);
   if(res.length&&res[0].score>=80){this._searchActs=res.map(r=>r.act);setTimeout(()=>this.searchGo(0),350)}
   else if(!res.length)toast(ur?"سمجھ نہیں آیا، دوبارہ بولیں یا لکھیں":"Did not understand, speak again or type")};
  rec.onerror=e=>{if(btn)btn.classList.remove("listening");
   toast(e.error==="not-allowed"||e.error==="service-not-allowed"
    ?(ur?"مائک کی اجازت دیں، پھر بول کر تلاش کریں":"Allow microphone permission, then try voice search")
    :(ur?"آواز نہیں آئی، دوبارہ بولیں یا لکھ کر تلاش کریں":"No voice heard, speak again or type to search"))};
  rec.onend=()=>{if(btn)btn.classList.remove("listening")};
  rec.start()}catch(e){if(btn)btn.classList.remove("listening");
   toast(ur?"بول کر تلاش نہیں چل سکی، لکھ کر تلاش کریں":"Voice search could not start, please type")}},
async loadVerse(id){const box=document.getElementById(id);if(!box)return;const day=Math.floor(Date.now()/864e5);const refs=[[17,9],[2,152],[94,6],[65,3],[40,60],[14,7],[2,286]];const[n,a]=refs[day%refs.length];
 try{const[vv,tr]=await Promise.all([surahText(n),translation(n)]);const ar=qText(vv[a-1]),ur=tr[a-1].text;const sname=S.lang==="ur"?"سورۃ "+SURAHS[n-1][2]:SURAHS[n-1][1];
  box.innerHTML=`<div class="verse-in">${corner("c-tl")}${corner("c-tr")}${corner("c-bl")}${corner("c-br")}<div class="quran">${ayahHTML(ar,a)}</div><p class="verse-ur" dir="rtl">${esc(ur)}</p><p class="verse-credit" dir="ltr">Asan Tarjuma-e-Quran — Mufti Muhammad Taqi Usmani</p><div class="verse-foot"><div class="verse-ref"><b>${esc(sname)}</b><span>${S.lang==="ur"?"آیت":"Verse"}: <span class="num" dir="ltr">${a}</span></span></div><button class="btn verse-learn" onclick="go('learn','quranAyah',[${n},${a}])">✦ ${t("learnAyat")}</button><button class="verse-share" aria-label="${S.lang==="ur"?"شیئر کریں":"Share"}" onclick="Views.shareVerse(${n},${a})">${icon("share")}</button></div></div>`;
  this._verseShare={n,a,ar,ur,sname}}catch(e){box.innerHTML=`<div class="verse-in"><p>${t("offline")}</p></div>`}},
async shareVerse(n,a){const d=this._verseShare||{};const text=`${d.ar||""}\n${d.ur||""}\n${d.sname||""} · ${a}\nAsan Tarjuma-e-Quran — Mufti Muhammad Taqi Usmani`;
 try{if(navigator.share){await navigator.share({title:t("verse"),text});return}}catch(e){if(e&&e.name==="AbortError")return}
 try{await navigator.clipboard.writeText(text);toast(S.lang==="ur"?"آیت کاپی ہو گئی ہے":"Verse copied")}catch(e){toast(t("offline"))}},
prayerState(tm){const names=[["Fajr","فجر"],["Sunrise","طلوع آفتاب"],["Dhuhr","ظہر"],["Asr","عصر"],["Maghrib","مغرب"],["Isha","عشا"]];const now=new Date();let cur="Isha",next=null;
 for(const[k,u]of names){const[h,m]=(String(tm[k]).match(/\d+/g)||[0,0]).map(Number);const d=new Date();d.setHours(h,m,0,0);if(d<=now&&k!=="Sunrise")cur=k;else if(d>now&&k!=="Sunrise"&&!next)next={k,u,d}}
 if(!next){const[h,m]=(String(tm.Fajr).match(/\d+/g)||[5,0]).map(Number);const d=new Date(Date.now()+864e5);d.setHours(h,m,0,0);next={k:"Fajr",u:"فجر",d}}
 const diff=next.d-now;return{names,cur,next,left:(Math.floor(diff/36e5)>0?Math.floor(diff/36e5)+(S.lang==="ur"?" گھنٹے ":"h "):"")+Math.floor(diff%36e5/6e4)+(S.lang==="ur"?" منٹ":"m")}},
async loadNextPrayer(){try{const tm=await prayerTimes();const st=this.prayerState(tm);const nm=S.lang==="ur"?st.next.u:st.next.k;
 const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};
 set("npName",nm);set("npTime",tm[st.next.k]);set("npLeft",`${t("remaining")} ${st.left}`);
 set("pNext",nm+" "+tm[st.next.k]);set("pLeft",`${t("remaining")} ${st.left}`);return st}catch(e){const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};set("npName",t("offline"));set("pNext",t("offline"));return null}},
surahCard(s,mode){const fav=S.favs.includes(s[0]);const cols=["#0E7C86","#0A5E6E","#A97A24","#12836F","#07334A","#B98A2E"];const col=cols[s[0]%cols.length];
 return `<div class="card surah" style="border-inline-start:5px solid ${col}"><div class="placecol ${s[4]?"place-makki":"place-madani"}" style="display:flex;flex-direction:column;width:68px;min-width:68px;max-width:68px;flex:0 0 68px"><div class="placepic" style="position:relative;display:block;width:68px;height:68px;overflow:hidden;border-radius:12px;border:1.5px solid #d4a94e;background:#07303a"><img src="assets/${s[4]?"makkah":"madinah"}.webp" alt="${s[4]?t("makki"):t("madani")}" loading="eager" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"><span class="placeno num" style="position:absolute;top:3px;inset-inline-end:3px;z-index:3;background:rgba(7,24,43,.85);color:#ffe3a3;border-radius:99px;padding:0 7px;font-size:.72rem;line-height:1.6">${s[0]}</span></div><div class="placebadge" style="display:flex;align-items:center;justify-content:center;width:68px;height:30px;margin-top:4px;background:#07303a;color:#ffe9b0;border:1px solid rgba(212,169,78,.85);border-radius:999px;font-size:.74rem;font-weight:700;white-space:nowrap">${s[4]?t("makki"):t("madani")}</div></div>
 <div class="grow"><b style="color:${col}">${S.lang==="ur"?"سورۃ "+s[2]:s[1]}</b><div class="mut small meta"><span class="place-word">${s[4]?t("makki"):t("madani")}</span><span aria-hidden="true">·</span><span><span class="num">${s[3]}</span> ${t("ayahs")}</span><span aria-hidden="true">·</span><span>${S.lang==="ur"?"صفحہ":"Page"} <span class="num">${s[5]}</span></span></div></div>
 <div class="acts"><button class="btn sm" onclick="Player.play(${s[0]},1)" aria-label="${t("play")} ${S.lang==="ur"?"سورۃ "+s[2]:s[1]}">${icon("play")} ${t("play")}</button><button class="btn ghost sm" onclick="go('${mode}','${mode==="learn"?"quranAyah":"mushaf"}',${mode==="learn"?`[${s[0]},1]`:s[0]})">${t("readBtn")}</button></div>
 <button class="btn ghost sm favbtn" style="border-radius:50%;width:36px;height:36px;padding:0;color:${fav?"#D64545":"inherit"}" onclick="Views.fav(${s[0]})" aria-label="${S.lang==="ur"?"پسندیدہ":"Favourite"} ${S.lang==="ur"?"سورۃ "+s[2]:s[1]}">${icon("heart")}</button></div>`},
fav(n){S.favs=S.favs.includes(n)?S.favs.filter(x=>x!==n):[...S.favs,n];save();render()},
_readTab:"surah",_favOnly:false,
juzzData(){const starts=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
  const en=["Alif Laam Meem", "Sayaqul", "Tilka-r-rusul", "Lan Tana Lu", "Wal-Muhsanat", "La Yuhibbullah", "Wa Iza Samiu", "Wa Law Annana", "Qalal Mala", "Wa'lamu", "Ya'tazirun", "Wa Mamin Da'aba", "Wa Ma Ubarri'u", "Rubama", "Subhanallazi", "Qal Alam", "Iqtaraba", "Qad Aflaha", "Wa Qalallazina", "Amman Khalaq", "Utlu Ma Uhiya", "Wa Man Yaqnut", "Wa Mali", "Faman Azlam", "Ilayhi Yuraddu", "Ha Meem", "Qala Fama Khatbukum", "Qad Sami Allah", "Tabarakallazi", "Amma"];
  const ar=["الٓمٓ", "سَيَقُولُ", "تِلْكَ الرُّسُلُ", "لَنْ تَنَالُوا", "وَالْمُحْصَنَاتُ", "لَا يُحِبُّ اللَّهُ", "وَإِذَا سَمِعُوا", "وَلَوْ أَنَّنَا", "قَالَ الْمَلَأُ", "وَاعْلَمُوا", "يَعْتَذِرُونَ", "وَمَا مِنْ دَابَّةٍ", "وَمَا أُبَرِّئُ", "رُبَمَا", "سُبْحَانَ الَّذِي", "قَالَ أَلَمْ", "اقْتَرَبَ", "قَدْ أَفْلَحَ", "وَقَالَ الَّذِينَ", "أَمَّنْ خَلَقَ", "اتْلُ مَا أُوحِيَ", "وَمَنْ يَقْنُتْ", "وَمَا لِيَ", "فَمَنْ أَظْلَمُ", "إِلَيْهِ يُرَدُّ", "حمٓ", "قَالَ فَمَا خَطْبُكُمْ", "قَدْ سَمِعَ اللَّهُ", "تَبَارَكَ الَّذِي", "عَمَّ"];
 const cols=["#C2185B","#6A3FB5","#0E7C86","#1B9E57","#B98A2E","#2563EB"];
 return starts.map((st,i)=>{const nx=starts[i+1];let cnt=0;let[n,a]=st;const endN=nx?nx[0]:114,endA=nx?nx[1]-1:SURAHS[113][3];
  while(n<endN){cnt+=SURAHS[n-1][3]-a+1;n++;a=1}cnt+=endA-a+1;
  return{no:i+1,en:en[i],ar:ar[i],start:st,count:cnt,col:cols[i%cols.length]}})},
surahCardNew(s){const fav=S.favs.includes(s[0]);const cols=["#C2185B","#6A3FB5","#0E7C86","#1B9E57","#B98A2E","#2563EB"];const col=cols[s[0]%cols.length];const ur=S.lang==="ur";
 return `<div class="card rcard"><div class="rcard-top"><div class="placecol ${s[4]?"place-makki":"place-madani"}" style="display:flex;flex-direction:column;width:68px;min-width:68px;max-width:68px;flex:0 0 68px"><div class="placepic" style="position:relative;display:block;width:68px;height:68px;overflow:hidden;border-radius:12px;border:1.5px solid #d4a94e;background:#07303a"><img src="assets/${s[4]?"makkah":"madinah"}.webp" alt="${s[4]?t("makki"):t("madani")}" loading="eager" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"><span class="placeno num" style="position:absolute;top:3px;inset-inline-end:3px;z-index:3;background:rgba(7,24,43,.85);color:#ffe3a3;border-radius:99px;padding:0 7px;font-size:.72rem;line-height:1.6">${s[0]}</span></div><div class="placebadge" style="display:flex;align-items:center;justify-content:center;width:68px;height:30px;margin-top:4px;background:#07303a;color:#ffe9b0;border:1px solid rgba(212,169,78,.85);border-radius:999px;font-size:.74rem;font-weight:700;white-space:nowrap">${s[4]?t("makki"):t("madani")}</div></div><div class="grow"><b class="rcard-name"><span class="num">${s[0]}.</span> ${ur?"سورۃ "+s[2]:s[1]}</b><div class="mut rcard-ayat"><span class="num">${s[3]}</span> ${t("ayahs")} · ${s[4]?t("makki"):t("madani")}</div></div>
 <button class="ricon ${fav?"fav":""}" onclick="Views.fav(${s[0]})" aria-label="${ur?"پسندیدہ":"Favourite"}">${icon("heart")}</button>
 <button class="ricon" onclick="Views.downloadSurah(${s[0]})" aria-label="${ur?"ڈاؤن لوڈ":"Download"}">${icon("download")}</button></div>
 <div class="rcard-bot"><button class="rpill rplay" onclick="Player.openFull(${s[0]},1)">${icon("play")} ${t("play")}</button>
 <button class="rpill rread" onclick="go('read','mushaf',${s[0]})">${icon("read")} ${t("readBtn")}</button>
 <span class="rcard-ar" style="color:${col}">ال${s[2].replace(/^ال/,"")}</span></div></div>`},
juzzCard(j){const ur=S.lang==="ur";return `<div class="card rcard jcard" onclick="go('read','mushaf',[${j.start[0]},${j.start[1]}])" role="button">
 <span class="jmed" style="color:${j.col}"><img class="jmedpic" src="assets/${SURAHS[j.start[0]-1][4]?"makkah":"madinah"}.webp" alt="" loading="eager" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"><svg viewBox="0 0 48 48"><path d="M24 3l5 7 8-2 1 8 8 3-4 7 4 7-8 3-1 8-8-2-5 7-5-7-8 2-1-8-8-3 4-7-4-7 8-3 1-8 8 2z" fill="none" stroke="currentColor" stroke-width="2.4"/></svg><b class="num">${j.no}</b></span>
 <div class="grow"><b class="rcard-name">${ur?j.ar:j.en}</b><div class="mut rcard-ayat"><span class="num">${j.count}</span> ${t("ayahs")}</div>
 <div class="mut small">${ur?"سورۃ "+SURAHS[j.start[0]-1][2]:SURAHS[j.start[0]-1][1]} · ${ur?"آیت":"Ayah"} <span class="num">${j.start[1]}</span></div></div>
 <span class="rcard-ar" style="color:${j.col}">${j.ar}</span></div>`},
reading(){const ur=S.lang==="ur";const tab=this._readTab||"surah";
 const list=tab==="juzz"?this.juzzData().map(j=>this.juzzCard(j)).join(""):SURAHS.filter(s=>!this._favOnly||S.favs.includes(s[0])).map(s=>this.surahCardNew(s)).join("");
 return `<main class="readhome"><div class="row readhead"><h2 class="grow">${ur?"قرآن":"Quran"}</h2>
 <button class="ricon" onclick="document.getElementById('readSearch').focus()" aria-label="${ur?"تلاش":"Search"}">${icon("search")}</button>
 <button class="ricon ${this._favOnly?"fav":""}" onclick="Views._favOnly=!Views._favOnly;render()" aria-label="${ur?"پسندیدہ":"Favourites"}">${icon("heart")}</button></div>
 <div class="searchwrap"><div class="search">${icon("search")}<input id="readSearch" autocomplete="off" placeholder="${S.lang==="ur"?"سورت یا پارے کا نام لکھیں…":"Type surah or juzz name…"}" oninput="Views.filterSurahs(this.value);Views.searchInput(this,'readResults')" onfocus="Views.searchInput(this,'readResults')" onkeydown="Views.searchKey(event,'readResults')"><button type="button" class="micbtn" onclick="Views.voiceSearch('readSearch','readResults',this)" aria-label="${S.lang==="ur"?"بول کر تلاش کریں":"Voice search"}">${icon("mic")}</button></div><div id="readResults" class="searchresults"></div></div>
 <div class="row readtabs"><button class="rtab ${tab==="surah"?"on":""}" onclick="Views._readTab='surah';render()">${ur?"سورت":"Surah"}</button>
 <button class="rtab ${tab==="juzz"?"on":""}" onclick="Views._readTab='juzz';render()">${ur?"پارہ":"Juzz"}</button>
 <button class="rtab ${S.tajweed===true?"":"on"}" onclick="S.tajweed=false;save();render()">${ur?"سادہ":"Simple"}</button>
 <button class="rtab ${S.tajweed===true?"on":""}" onclick="S.tajweed=true;save();render()">${ur?"تجوید":"Tajweed"}</button>
 <span class="grow"></span>
 <button class="qarisel" onclick="Views.qariSheet()" aria-label="${ur?"قاری منتخب کریں":"Select reciter"}"><span class="qariava" style="overflow:hidden;padding:0"><img src="assets/art/qari-${QARIS[S.qari][4]}.webp" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></span><span class="qarichev">⌄</span></button></div>
 <div id="surahList">${list||`<div class="card">${ur?"ابھی کوئی پسندیدہ سورت نہیں":"No favourite surah yet"}</div>`}</div></main>`},
filterSurahs(q){const box=document.getElementById("surahList");if(!box)return;
 const nq=this.normQ(q).replace(/^(surah|surat|سورت|سورہ|سورۃ|juzz|juz|para|parah|پارہ|جز)\s+/,"");
 const hit=(...ks)=>!nq||ks.some(k=>{const nk=this.normQ(k);return nk.includes(nq)||nq.split(" ").every(tk=>nk.includes(tk))});
 if(this._readTab==="juzz"){const list=this.juzzData().filter(j=>hit(j.en,j.ar,String(j.no)));
  box.innerHTML=list.length?list.map(j=>this.juzzCard(j)).join(""):`<div class="card">${S.lang==="ur"?"پارہ نہیں ملا":"Juzz not found"}</div>`;return}
 const list=SURAHS.filter(s=>(!this._favOnly||S.favs.includes(s[0]))&&hit(s[1],s[2],s[1].replace(/^(Al|An|Ar|As|Ash|At|Az|Adh|Ali)\s*-?\s*/i,""),String(s[0])));
 box.innerHTML=list.length?list.map(s=>this.surahCardNew(s)).join(""):`<div class="card">${S.lang==="ur"?"سورت نہیں ملی":"Surah not found"}</div>`},
downloadSurah(n){const ur=S.lang==="ur";toast(ur?"تلاوت کھل رہی ہے، وہاں سے محفوظ کر لیں":"Opening recitation, save it from there");
 const a=document.createElement("a");a.href=`https://cdn.islamic.network/quran/audio-surah/128/${QARIS[S.qari][0]}/${n}.mp3`;a.target="_blank";a.rel="noopener";a.download=`surah-${n}.mp3`;document.body.appendChild(a);a.click();a.remove()},
qariSheet(){const ur=S.lang==="ur";document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet recitersheet"><div class="row"><h3 class="grow">${ur?"قاری منتخب کریں":"Select Reciter"}</h3><button class="ricon" onclick="closeSheet()" aria-label="${ur?"بند کریں":"Close"}">✕</button></div>${QARIS.map((q,i)=>`<button class="card row ${i===S.qari?"sel":""}" style="width:100%;text-align:start" onclick="Views.setQari(${i})"><span class="avatar" style="overflow:hidden;padding:0"><img src="assets/art/qari-${q[4]}.webp" alt="${ur?q[1]:q[2]}" style="width:100%;height:100%;object-fit:cover;display:block"></span><span class="grow"><b>${ur?q[1]:q[2]}</b></span>${i===S.qari?icon("check"):""}</button>`).join("")}</div></div>`},
setQari(i){S.qari=i;save();closeSheet();document.querySelectorAll('.mqari img').forEach(im=>im.src=`assets/art/qari-${QARIS[i][4]}.webp`);if(Player.surah&&(Player.playing||Player.full)){Player.play(Player.surah,Player.ayah)}if(route.tab==='read'&&route.view==='home')render()},
surahIndex(){const ur=S.lang==="ur";document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet recitersheet"><div class="row"><h3 class="grow">${ur?"سورتوں کی فہرست":"Surah Index"}</h3><button class="ricon" onclick="closeSheet()" aria-label="${ur?"بند کریں":"Close"}">✕</button></div>${SURAHS.map(s=>`<button class="card row" style="width:100%;text-align:start" onclick="closeSheet();Player.openFull(${s[0]},1)"><span class="med num">${s[0]}</span><span class="grow"><b>${ur?"سورۃ "+s[2]:s[1]}</b><div class="mut small"><span class="num">${s[3]}</span> ${t("ayahs")}</div></span><span class="rcard-ar">${s[2]}</span></button>`).join("")}</div></div>`},
tjLegend(){if(S.tajweed!==true)return"";const ur=S.lang==="ur";
 const it=(c,u,e)=>`<span class="tjleg tjleg-${c}">${ur?u:e}</span>`;
 return qScript()==="uthmani"
  ?it("r","اخفاء","Ikhfa")+it("p","غنہ","Ghunnah")+it("b","قلقلہ","Qalqalah")+it("g","تفخیم","Tafkheem")
  :it("r","غنہ","Ghunnah")+it("b","قلقلہ","Qalqalah")},
mushaf(arg){const n=Array.isArray(arg)?arg[0]:arg;const s=SURAHS[n-1];S.readLast=n;save();const ur=S.lang==="ur";
 const scr={indopak:"Indo-Pak",uthmani:"Uthmani"}[qScript()];
 return `<main class="immersive readscreen"><div class="row readbar">
 <button class="ricon" onclick="Player.close();go('read')" aria-label="${t("back")}">${icon("back")}</button>
 <span class="grow tjlegend" id="tjLegend">${this.tjLegend()}</span>
 <button class="scriptsel" onclick="Views.scriptSheet(${n})">${icon("read")}<span>${scr}</span></button>
 <button class="ricon" onclick="Views.readSettings(${n})" aria-label="${ur?"ترتیبات":"Settings"}">${icon("gear")}</button></div>
 <div id="mushafBox"><div class="card">${t("loading")}</div></div></main>`},
setScript(k,n){S.script=k==="uthmani"?"uthmani":"indopak";save();closeSheet();applyTheme();const _l=document.querySelector('.scriptsel span:not(.icon)');if(_l)_l.textContent=S.script==="uthmani"?"Uthmani":"Indo-Pak";this.reloadMushaf(n)},
scriptSheet(n){document.getElementById("sheet").innerHTML=`<div class="sheetbg" onclick="if(event.target===this)closeSheet()"><div class="sheet" dir="ltr"><div class="row"><h3 class="grow">Quran Script</h3><button class="mvclose" onclick="closeSheet()" aria-label="close">×</button></div>${scriptSheetHTML(`Views.setScript('KEY',${n})`)}</div></div>`},
readSettings(n){const ur=S.lang==="ur";const tog=(on,fn)=>`<button class="rtoggle ${on?"on":""}" onclick="${fn}" aria-label="toggle"><i></i></button>`;
 document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet readsettings">
 <div class="row"><h3 class="grow">${ur?"ترتیبات":"Settings"}</h3><button class="ricon" onclick="closeSheet()" aria-label="${ur?"بند کریں":"Close"}">${icon("x")}</button></div>
 <div class="mut small">${ur?"قرآن کا ترجمہ":"Quran Translation"}</div>
 <div class="card row setrow"><span class="grow"><b>${ur?"ترجمہ":"Translations"}</b></span>${tog(!!S.transOn,`S.transOn=!S.transOn;save();Views.readSettings(${n});Views.reloadMushaf(${n})`)}</div>
 <div class="card row setrow"><span class="grow"><b>${ur?"تجوید رنگ":"Tajweed colours"}</b></span>${tog(S.tajweed===true,`S.tajweed=S.tajweed!==true;save();Views.readSettings(${n});Views.reloadMushaf(${n})`)}</div>
 <button class="card row setrow" style="width:100%;text-align:start" onclick="Views.transLangSheet(${n})"><span class="grow"><b>${S.transLang==="en"?"English":(ur?"اردو":"Urdu")}</b></span><span class="chev">›</span></button>
 <div class="card row setrow"><span class="grow"><b>${ur?"اسکرین آن رکھیں":"Keep Screen On"}</b><div class="mut small">${ur?"اسکرین فعال رہے گی":"The screen will remain active"}</div></span>${tog(!!S.keepScreen,`Views.toggleKeep(${n})`)}</div>
 <div class="mut small">${ur?"قرآن دیکھیں":"View Quran"}</div>
 <div class="row viewtabs"><button class="rtab ${S.readView!=="list"?"on":""}" onclick="S.readView='page';save();Views.readSettings(${n});Views.reloadMushaf(${n})">${icon("read")} ${ur?"صفحہ":"Page View"}</button>
 <button class="rtab ${S.readView==="list"?"on":""}" onclick="S.readView='list';save();Views.readSettings(${n});Views.reloadMushaf(${n})">${icon("chart")} ${ur?"فہرست":"List View"}</button></div>
 <div class="mut small">${ur?"حروف کا سائز":"Font size"} <span class="num" id="fontPct">${S.font}%</span></div>
 <input class="fontslider" type="range" min="70" max="160" step="5" value="${S.font}" dir="ltr" oninput="S.font=+this.value;save();const _f=document.getElementById('fontPct');if(_f)_f.textContent=S.font+'%';Views.reloadMushaf(${n})" aria-label="${ur?"حروف کا سائز":"Font size"}">
 </div></div>`},
transLangSheet(n){const ur=S.lang==="ur";document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet"><h3>${ur?"قرآن کا ترجمہ":"Quran Translation"}</h3>
 ${[["en","English"],["ur","اردو"]].map(([k,l])=>`<button class="card row" style="width:100%;text-align:start" onclick="S.transLang='${k}';S.transOn=true;save();Views.readSettings(${n});Views.reloadMushaf(${n})"><span class="grow"><b>${l}</b></span>${(S.transLang||"ur")===k?icon("check"):""}</button>`).join("")}</div></div>`},
async toggleKeep(n){S.keepScreen=!S.keepScreen;save();
 try{if(S.keepScreen&&navigator.wakeLock)window._wakeLock=await navigator.wakeLock.request("screen");
 else if(window._wakeLock){await window._wakeLock.release();window._wakeLock=null}}catch(e){toast(S.lang==="ur"?"اس موبائل پر اسکرین آن نہیں رہ سکتی":"Keep screen on is not available here")}
 this.readSettings(n)},
async transFor(n){if(!S.transOn)return[];
 if(S.transLang==="en"){if(cache["te"+n])return cache["te"+n];
  const r=await fetch(`https://api.quran.com/api/v4/verses/by_chapter/${n}?translations=84&per_page=300`);if(!r.ok)throw 0;const d=await r.json();
  cache["te"+n]=d.verses.map(v=>({verse:v.verse_number,text:(v.translations?.[0]?.text||"").replace(/<[^>]+>/g,"")}));return cache["te"+n]}
 return translation(n)},
ayahText(x){return ayahHTML(qText(x),x.verse_number)},
reloadMushaf(n){const _lg=document.getElementById('tjLegend');if(_lg)_lg.innerHTML=this.tjLegend();let a=this._readStart||1;
  try{if(typeof MushafPage!=="undefined"&&MushafPage.surah===n){
   if(MushafPage.mode16&&MushafPage.D16){const pr=(MushafPage.D16.pagePairs[MushafPage.page-1]||[]).find(x=>x[0]===n);if(pr)a=pr[1]}
   else if(MushafPage.D){const l=MushafPage.D.pages[MushafPage.page-1].find(x=>typeof x[0]==="number");if(l&&MushafPage.D.meta[l[0]][0]===n)a=MushafPage.D.meta[l[0]][1]}}}catch(e){}
  this._keepScroll=window.scrollY||0;this.loadMushaf(n,a,true)},
async loadMushaf(n,startA=1,keepPlayer=false){const box=document.getElementById("mushafBox");if(!box)return;this._readStart=startA;Player.show(n,startA,keepPlayer);
  if(!S.transOn&&S.readView!=="list"&&typeof MushafPage!=="undefined"&&MushafPage.show(box,n,startA)){window.onAyah=(sn,a)=>this.followAyah(sn,a);return}
 try{const v=await surahText(n);const s=SURAHS[n-1];let tr=[];try{tr=await this.transFor(n)}catch(e){}
  const trMap={};tr.forEach(x=>trMap[x.verse]=x.text);
  const juzNames=["الْجُزْءُ الْأَوَّلُ","الْجُزْءُ الثَّانِي","الْجُزْءُ الثَّالِثُ","الْجُزْءُ الرَّابِعُ","الْجُزْءُ الْخَامِسُ","الْجُزْءُ السَّادِسُ","الْجُزْءُ السَّابِعُ","الْجُزْءُ الثَّامِنُ","الْجُزْءُ التَّاسِعُ","الْجُزْءُ الْعَاشِرُ","الْجُزْءُ الْحَادِي عَشَرَ","الْجُزْءُ الثَّانِي عَشَرَ","الْجُزْءُ الثَّالِثَ عَشَرَ","الْجُزْءُ الرَّابِعَ عَشَرَ","الْجُزْءُ الْخَامِسَ عَشَرَ","الْجُزْءُ السَّادِسَ عَشَرَ","الْجُزْءُ السَّابِعَ عَشَرَ","الْجُزْءُ الثَّامِنَ عَشَرَ","الْجُزْءُ التَّاسِعَ عَشَرَ","الْجُزْءُ الْعِشْرُونَ","الْجُزْءُ الْحَادِي وَالْعِشْرُونَ","الْجُزْءُ الثَّانِي وَالْعِشْرُونَ","الْجُزْءُ الثَّالِثُ وَالْعِشْرُونَ","الْجُزْءُ الرَّابِعُ وَالْعِشْرُونَ","الْجُزْءُ الْخَامِسُ وَالْعِشْرُونَ","الْجُزْءُ السَّادِسُ وَالْعِشْرُونَ","الْجُزْءُ السَّابِعُ وَالْعِشْرُونَ","الْجُزْءُ الثَّامِنُ وَالْعِشْرُونَ","الْجُزْءُ التَّاسِعُ وَالْعِشْرُونَ","الْجُزْءُ الثَّلَاثُونَ"];
  const juzStart={};this.juzzData().forEach(j=>juzStart[j.start[0]+":"+j.start[1]]=j.no);
  const orn='<i class="orn" aria-hidden="true"></i>';
  const juzBanner=j=>`<div class="juzbanner">${orn}<span>${juzNames[j-1]}</span>${orn}</div>`;
  const surahBanner=sn=>sn!==1&&sn!==9?`<div class="quran bismillah">${bismillahText()}</div>`:"";
  let body="";
  if(S.readView==="list"||S.transOn){
   body=v.map(x=>`<div class="card ayatcard" id="aycard-${x.verse_number}">
    <div class="row ayatcard-head" dir="ltr"><span class="ayatno">Ayat# <span class="num">${x.verse_number}</span></span><span class="grow"></span>
    <button class="ayatdots" onclick="Player.play(${n},${x.verse_number});Views.highlight(${x.verse_number})" aria-label="${t("play")}">•••</button></div>
    <div class="quran ayatline" id="ay-${x.verse_number}" style="font-size:${1.7*S.font/100}rem" onclick="Player.play(${n},${x.verse_number});Views.highlight(${x.verse_number})">${this.ayahText(x)}</div>
    ${trMap[x.verse_number]?`<p class="ayattrans" style="font-size:${1.12*S.font/100}rem" dir="${S.transLang==="en"?"ltr":"rtl"}">${esc(trMap[x.verse_number])}</p>`:""}</div>`).join("");
  }else{
   let all=v.map(x=>({...x,_sn:n}));
   const pages={};all.forEach(x=>{(pages[x.page_number]=pages[x.page_number]||[]).push(x)});
   const fs=1.85*S.font/100;
   body=Object.entries(pages).sort((a,b)=>a[0]-b[0]).map(([p,ays])=>{
    let inner="",open=false;
    const close=()=>{if(open){inner+="</div>";open=false}};
    ays.forEach(x=>{
     const jn=juzStart[x._sn+":"+x.verse_number];
     if(jn){close();inner+=juzBanner(jn)}
     if(x.verse_number===1){close();inner+=surahBanner(x._sn)}
     if(!open){inner+=`<div class="quran mushaf-flow" style="font-size:${fs}rem">`;open=true}
     inner+=`<span class="ayah" ${x._sn===n?`id="ay-${x.verse_number}"`:""} role="button" aria-label="${S.lang==="ur"?"آیت":"Ayah"} ${x.verse_number}" onclick="Player.play(${x._sn},${x.verse_number})${x._sn===n?`;Views.highlight(${x.verse_number})`:""}">${this.ayahText(x)}</span> `;
    });close();
    const own=ays.filter(x=>x._sn===n);
    const urNum=x=>String(x).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
    let curJuz=1;this.juzzData().forEach(j=>{if(j.start[0]<n||(j.start[0]===n&&j.start[1]<=ays[0].verse_number))curJuz=j.no});
    const juzOrd=juzNames[curJuz-1].replace(/^الْجُزْءُ\s+/,"");
    return `<div class="mushaf mushafpage${own.length<=5?" shortpage":""}"><div class="frame-juz"><small>جزء</small><span>${juzOrd}</span></div><div class="frame-page">صفحہ ${urNum(p)}</div><div class="frame-surah">${s[2]}</div>
    ${inner}
    ${S.transOn&&tr.length&&own.length?`<div class="translines pagetrans">${own.map(x=>trMap[x.verse_number]?`<p dir="${S.transLang==="en"?"ltr":"rtl"}">${ayahEnd(x.verse_number)} ${esc(trMap[x.verse_number])}</p>`:"").join("")}</div>`:""}
    </div>`}).join("");
  }
  box.innerHTML=body+`<div class="row" style="justify-content:space-between"><button class="btn ghost sm" ${n<=1?"disabled":""} onclick="go('read','mushaf',${n-1})">${S.lang==="ur"?"پچھلی سورت":"Previous"}</button><button class="btn sm" ${n>=114?"disabled":""} onclick="go('read','mushaf',${n+1})">${S.lang==="ur"?"اگلی سورت":"Next"}</button></div>`;
  window.onAyah=(sn,a)=>this.followAyah(sn,a);
  if(this._keepScroll!=null){const y=this._keepScroll;this._keepScroll=null;requestAnimationFrame(()=>window.scrollTo(0,y))}
  else if(startA>1)setTimeout(()=>this.highlight(startA),60);
  else if(Player.surah===n)this.highlight(Player.ayah,false);
 }catch(e){box.innerHTML=`<div class="card">${t("offline")} <button class="btn sm" onclick="Views.loadMushaf(${n},${startA})">${S.lang==="ur"?"دوبارہ":"Retry"}</button></div>`}},
followAyah(sn,a){if(route.view!=="mushaf")return;
  if(!S.transOn&&S.readView!=="list"&&typeof MushafPage!=="undefined"&&document.querySelector(".cleanpage")){MushafPage.follow(sn,a);this.highlight(a,false,sn);return}
  const opened=Array.isArray(route.arg)?route.arg[0]:route.arg;
  if(sn===opened)this.highlight(a,true,sn)},
highlight(a,scroll=true,surah){surah=surah||Player.surah;document.querySelectorAll(".ayah.cur,.ayatcard.cur,.mword.cur").forEach(e=>e.classList.remove("cur"));
 document.querySelectorAll(`.mword[data-a="${a}"]`).forEach(e=>{if(+e.dataset.s===surah)e.classList.add("cur")});
 const opened=route.view==="mushaf"?(Array.isArray(route.arg)?route.arg[0]:route.arg):surah;
 let tgt=null;
 if(surah===opened){const e=document.getElementById("ay-"+a);if(e)e.classList.add("cur");
 const c=document.getElementById("aycard-"+a);if(c)c.classList.add("cur");tgt=c||e}
 if(tgt&&scroll)tgt.scrollIntoView({block:"center",behavior:"smooth"})},
async mushafTrans(n){try{const tr=await translation(n);document.getElementById("sheet").innerHTML=`<div class="sheetbg"><div class="sheet translines" style="text-align:start"><h3>${S.lang==="ur"?"آسان ترجمۂ قرآن — مفتی محمد تقی عثمانی":"Asan Tarjuma"}</h3>${tr.map(x=>`<p>${ayahEnd(x.verse)} ${esc(x.text)}</p>`).join("")}<button class="btn big" onclick="closeSheet()">${S.lang==="ur"?"بند کریں":"Close"}</button></div></div>`}catch(e){toast(t("offline"))}},
ibadaat(){const ur=S.lang==="ur";const items=[["prayer",ur?"نمازیں":"Prayers",ur?"اوقات اور اذان":"Times & adhan"],["qibla",ur?"قبلہ":"Qibla",ur?"درست سمت معلوم کریں":"Find the direction"],["tasbih",ur?"تسبیح":"Tasbih",ur?"ڈیجیٹل تسبیح":"Digital tasbih"],["duas",ur?"دعائیں و اذکار":"Duas",ur?"روزمرہ کی دعائیں":"Daily duas"]];
  return `<main class="ibadaat-page">
 <div class="card prayerstrip prayerayah"><span class="psbg">${artImg(document.body.classList.contains("dark")?"banner-night":"banner-day")}</span><div class="ps-in"><div class="prayer-ayah" dir="rtl" lang="ar">وَأَقِيمُوا الصَّلَاةَ</div><div class="prayer-ayah-ur">${ur?"اور نماز قائم کرو۔ (البقرہ)":"And establish prayer. (Al-Baqarah)"}</div></div></div>
 <div class="card prayerbox"><div class="prayerbox-head"><h3>${ur?"آج کی نمازیں":"Today's Prayers"}</h3><div class="schooltoggle" role="group" aria-label="${ur?"عصر کا طریقہ":"Asr method"}"><button class="${+S.prayerSchool===1?"on":""}" onclick="S.prayerSchool=1;save();render()">${ur?"حنفی":"Hanafi"}</button><button class="${+S.prayerSchool===0?"on":""}" onclick="S.prayerSchool=0;save();render()">${ur?"شافعی":"Shafi"}</button></div></div><div class="psrow" id="psRow"><div><b>${t("loading")}</b></div></div><div class="psnext" id="psNext"></div></div>
 <div class="grid2 ibgrid">${items.map(([k,l,sub])=>`<button class="card ib ib-${k}" onclick="go('ibadaat','${k}')"><img class="ibcardimg" src="assets/art/card-${k}.webp?v=92" width="480" height="570" alt="" loading="eager" decoding="async"><span class="ibtext"><b>${l}</b><span class="sub">${sub}</span></span></button>`).join("")}<button class="card ib ib-calendar5" onclick="go('ibadaat','calendar')"><img class="ibcardimg" src="assets/art/card-calendar.webp?v=92" width="480" height="570" alt="" loading="eager" decoding="async"><span class="ibtext"><b>${ur?"اسلامی کیلنڈر":"Calendar"}</b><span class="sub">${hijri()}</span></span></button></div>
 <h3 class="verse-title">${t("verse")}</h3>
 <div class="card verse verse-hero" id="verseBox2"><p class="mut">${t("loading")}</p></div>
 <div class="card row teacherstrip ib-teacher"><div class="grow"><b>${ur?"تصدیق شدہ استاد":"Verified teacher"}</b><div class="mut small">${ur?"تصدیق شدہ استاد — درخواست منتظم سے منظور ہو کر استاد تک جاتی ہے":"Verified teachers — requests go via admin approval"}</div></div><button class="btn sm" onclick="go('settings','teachers')">${ur?"دیکھیں":"See"}</button></div>
 <div class="evhead"><h3>${ur?"اسلامی واقعات":"Islamic Events"}</h3><button class="evviewall" onclick="go('ibadaat','calendar','events')">${ur?"تمام دیکھیں":"View all"}</button></div>
 <div class="evscroll">${evUpcoming().slice(0,10).map(({e,i})=>`<button class="card evcard" onclick="go('ibadaat','event',${i})"><img class="evround" src="assets/art/${e.img}${(e.img==='duas'||e.img==='mosque')?'.jpg':'.webp'}" alt="" loading="lazy"><span class="evcardtxt"><b>${evTitle(e)}</b><span class="evdate num" dir="ltr">${evDateLine(e)}</span></span><span class="evarrow">↗</span></button>`).join("")}</div></main>`},
async loadPrayerStrip(){const box=document.getElementById("psRow");if(!box)return;try{const tm=await prayerTimes();const st=this.prayerState(tm);const mins=k=>{const[h,m]=(String(tm[k]).match(/\d+/g)||[0,0]).map(Number);return h*60+m};const order=["Fajr","Dhuhr","Asr","Maghrib","Isha"];const nowD=new Date(),now=nowD.getHours()*60+nowD.getMinutes()+nowD.getSeconds()/60;const starts=order.map(mins);const fill=i=>{let a=starts[i],b=i<4?starts[i+1]:starts[0]+1440,n=now;if(n<starts[0])n+=1440;if(i===4&&now<starts[0])a-=1440;return Math.max(0,Math.min(100,Math.round((n-a)/(b-a)*100)))};box.innerHTML=st.names.filter(([k])=>k!=="Sunrise").map(([k,u],i)=>`<div class="${k===st.cur?"cur":k===st.next.k?"next":""}" style="--fill:${fill(i)}%"><i class="psfill"></i><b>${S.lang==="ur"?u:k}</b><span class="num">${tm[k]}</span></div>`).join("");const pn=document.getElementById("psNext");if(pn)pn.textContent=`${t("nextPrayer")}: ${S.lang==="ur"?st.next.u:st.next.k} · ${t("remaining")} ${st.left} · ${+S.prayerSchool===1?(S.lang==="ur"?"حنفی":"Hanafi"):(S.lang==="ur"?"شافعی":"Shafi")}`}catch(e){box.innerHTML=`<div><b>${t("offline")}</b></div>`}},
prayer(){return `<main><div class="row"><button class="btn ghost sm" onclick="go('ibadaat')">${icon("back")}</button><h2 class="grow">${S.lang==="ur"?"نماز کے اوقات":"Prayer Times"}</h2></div>
 <div class="hero"><div class="art">${heroArt()}</div><div class="txt"><div>${t("nextPrayer")}</div><h1 id="pNext">${t("loading")}</h1><div class="tag" id="pLeft"></div><div class="phero-meta"><bdi>${hijri()}</bdi><span aria-hidden="true">·</span><bdi>${esc(S.lang==="ur"?({Multan:"ملتان",Karachi:"کراچی",Lahore:"لاہور",Islamabad:"اسلام آباد",Bahawalpur:"بہاولپور",Faisalabad:"فیصل آباد",Peshawar:"پشاور",Quetta:"کوئٹہ"}[S.city]||S.city):S.city)}</bdi><span aria-hidden="true">·</span><span>${S.lang==="ur"?"طریقہ":"Method"}: ${{1:S.lang==="ur"?"کراچی":"Karachi",2:"ISNA",3:S.lang==="ur"?"مسلم ورلڈ لیگ":"MWL",4:S.lang==="ur"?"مکہ":"Makkah",5:S.lang==="ur"?"مصر":"Egypt"}[S.prayerMethod]}</span></div></div></div>
 <div class="card prayerset"><label>${S.lang==="ur"?"شہر":"City"}</label><select id="cityIn" aria-label="${S.lang==="ur"?"شہر منتخب کریں":"Select city"}" onchange="S.city=this.value;S.lat=null;S.lon=null;save();render()">${[["Multan","ملتان"],["Karachi","کراچی"],["Lahore","لاہور"],["Islamabad","اسلام آباد"],["Bahawalpur","بہاولپور"],["Faisalabad","فیصل آباد"],["Peshawar","پشاور"],["Quetta","کوئٹہ"]].map(([val,ur])=>`<option value="${val}" ${S.city===val?"selected":""}>${S.lang==="ur"?ur:val}</option>`).join("")}</select>
 <button class="btn ghost" onclick="Views.useLocation()">${icon("location")} ${S.lang==="ur"?"میرا مقام استعمال کریں":"Use my location"}</button>
 <label>${S.lang==="ur"?"حساب کا طریقہ":"Calculation method"}</label><select onchange="S.prayerMethod=+this.value;save();render()">${[[1,S.lang==="ur"?"کراچی":"Karachi"],[2,"ISNA"],[3,S.lang==="ur"?"مسلم ورلڈ لیگ":"Muslim World League"],[4,S.lang==="ur"?"مکہ":"Makkah"],[5,S.lang==="ur"?"مصر":"Egypt"]].map(([v,l])=>`<option value="${v}" ${S.prayerMethod===v?"selected":""}>${l}</option>`).join("")}</select>
 <label>${S.lang==="ur"?"عصر کا طریقہ":"Asr method"}</label><div class="schooltoggle wide"><button class="${+S.prayerSchool===1?"on":""}" onclick="S.prayerSchool=1;save();render()">${S.lang==="ur"?"حنفی":"Hanafi"}</button><button class="${+S.prayerSchool===0?"on":""}" onclick="S.prayerSchool=0;save();render()">${S.lang==="ur"?"شافعی":"Shafi"}</button></div>
 <div class="mut small">${S.lat!=null?(S.lang==="ur"?"مقام: موجودہ جگہ":"Location: current position"):(S.lang==="ur"?"مقام: ":"Location: ")+esc(S.lang==="ur"?({Multan:"ملتان",Karachi:"کراچی",Lahore:"لاہور",Islamabad:"اسلام آباد",Bahawalpur:"بہاولپور",Faisalabad:"فیصل آباد",Peshawar:"پشاور",Quetta:"کوئٹہ"}[S.city]||S.city):S.city)}</div></div>
 <div id="prayerList"><div class="card">${t("loading")}</div></div></main>`},
useLocation(){if(!navigator.geolocation){toast(t("offline"));return}navigator.geolocation.getCurrentPosition(p=>{S.lat=+p.coords.latitude.toFixed(5);S.lon=+p.coords.longitude.toFixed(5);S.city=S.lang==="ur"?"میرا مقام":"My location";save();render()},()=>toast(S.lang==="ur"?"مقام کی اجازت نہیں ملی":"Location permission denied"),{timeout:10000})},
async loadPrayer(){try{const tm=await prayerTimes();const st=this.prayerState(tm);
 document.getElementById("prayerList").innerHTML=st.names.map(([k,u])=>`<div class="card row" style="${k===st.cur?"border-color:var(--gold);background:rgba(212,169,78,.18)":k===st.next.k?"border-color:var(--teal);background:rgba(25,184,201,.14)":""}"><span class="icon" style="color:var(--teal)">${icon("mosque","")}</span><b class="grow">${S.lang==="ur"?u:k}${k===st.cur?` <span class="pill">${S.lang==="ur"?"موجودہ":"Current"}</span>`:k===st.next.k?` <span class="pill">${t("nextPrayer")}</span>`:""}</b><b class="num">${tm[k]}</b><button class="btn ghost sm adhanbtn ${(S.adhan&&S.adhan[k])?"":"off"}" aria-pressed="${!!(S.adhan&&S.adhan[k])}" aria-label="${S.lang==="ur"?"اذان":"Adhan"} ${S.lang==="ur"?u:k}" onclick="S.adhan=S.adhan||{};S.adhan['${k}']=!S.adhan['${k}'];save();render()">${S.lang==="ur"?"اذان":"Adhan"} ${(S.adhan&&S.adhan[k])?"✓":"○"}</button></div>`).join("");
 await this.loadNextPrayer()}catch(e){const a=document.getElementById("prayerList");if(a)a.innerHTML=`<div class="card">${t("offline")}</div>`;const b=document.getElementById("pNext");if(b)b.textContent=t("offline")}},
qibla(){const deg=S.city.toLowerCase().includes("karachi")?268:260;const pt=(r,a=deg)=>[150+r*Math.sin(a*Math.PI/180),150-r*Math.cos(a*Math.PI/180)];const tip=pt(120),tail=pt(-118),kb=pt(128);const rad=deg*Math.PI/180,perp=[Math.cos(rad),Math.sin(rad)];const b1=[150+perp[0]*9,150+perp[1]*9],b2=[150-perp[0]*9,150-perp[1]*9];
 let ticks="";for(let a=0;a<360;a+=3){const maj=a%15===0,p1=pt(maj?132:137,a),p2=pt(143,a);ticks+=`<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" class="qtick ${maj?"major":""}"/>`}
 const degs=Array.from({length:18},(_,i)=>i*20).map(a=>{const p=pt(123,a);return `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" class="qdegnum" text-anchor="middle" dominant-baseline="middle" transform="rotate(${a} ${p[0].toFixed(1)} ${p[1].toFixed(1)})">${a}</text>`}).join("");
 const cards=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SW",225],["W",270],["NW",315]].map(([t,a])=>{const p=pt(105,a);return `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" class="qcard" text-anchor="middle" dominant-baseline="middle">${t}</text>`}).join("");
 let rose="";for(let i=0;i<8;i++){const a=i*45,t=pt(i%2?92:104,a),l=pt(36,a-13),r=pt(36,a+13);rose+=`<polygon points="${t[0].toFixed(1)},${t[1].toFixed(1)} ${l[0].toFixed(1)},${l[1].toFixed(1)} 150,150" class="qrose-a"/><polygon points="${t[0].toFixed(1)},${t[1].toFixed(1)} 150,150 ${r[0].toFixed(1)},${r[1].toFixed(1)}" class="qrose-b"/>`}
 return `<main><div class="row"><button class="btn ghost sm" onclick="go('ibadaat')">${icon("back")}</button><h2 class="grow">${S.lang==="ur"?"قبلہ":"Qibla"}</h2></div>
 <div class="card qiblacard" style="text-align:center"><div class="qiblapic"><div class="qiblahead"><div id="qiblaBig" class="qiblabig">${S.lang==="ur"?"آہستہ گھمائیں":"Turn slowly"}</div><div id="qiblaSub" class="qiblasub">${S.lang==="ur"?"موبائل سیدھا پکڑیں":"Hold your phone flat"}</div></div></div>
 <div class="qiblacontrols"><div class="dial qclock" dir="ltr"><svg class="dialsvg clocksvg qcompass" viewBox="0 0 300 300" role="img" aria-label="Qibla ${deg} degrees">
 <defs><pattern id="qgeo" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="5.5" cy="5.5" r="4.6" fill="none" stroke="rgba(220,240,250,.55)" stroke-width="1"/><circle cx="0" cy="0" r="4.6" fill="none" stroke="rgba(220,240,250,.4)" stroke-width="1"/><circle cx="11" cy="11" r="4.6" fill="none" stroke="rgba(220,240,250,.4)" stroke-width="1"/></pattern>
 <radialGradient id="qcenter" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#6FA8CF"/><stop offset=".65" stop-color="#3E7CB1"/><stop offset="1" stop-color="#2C5F8F"/></radialGradient></defs>
 <circle cx="150" cy="150" r="147" class="qface"/>
 <g id="qiblaDial">${ticks}${degs}${rose}
 <circle cx="150" cy="150" r="68" class="qdotted"/>
 <circle cx="150" cy="150" r="58" fill="url(#qcenter)"/><circle cx="150" cy="150" r="58" fill="url(#qgeo)"/><circle cx="150" cy="150" r="58" class="qcenterring"/>
 ${cards}</g>
 <g id="qiblaRot"><polygon points="${tail[0].toFixed(1)},${tail[1].toFixed(1)} ${b1[0].toFixed(1)},${b1[1].toFixed(1)} ${b2[0].toFixed(1)},${b2[1].toFixed(1)}" class="clocktail"/>
 <polygon points="${tip[0].toFixed(1)},${tip[1].toFixed(1)} ${b1[0].toFixed(1)},${b1[1].toFixed(1)} ${b2[0].toFixed(1)},${b2[1].toFixed(1)}" class="clockhand"/>
 <g id="kaabaMark" transform="translate(${kb[0].toFixed(1)} ${kb[1].toFixed(1)})"><circle r="26" class="kaabaglow"/><clipPath id="kaabaClip"><circle r="14"/></clipPath><image href="assets/art/kaaba.webp" x="-14" y="-14" width="28" height="28" preserveAspectRatio="xMidYMid slice" clip-path="url(#kaabaClip)"/><circle r="14" class="kaabaring"/></g></g>
 <circle cx="150" cy="150" r="10" class="qhub"/><circle cx="150" cy="150" r="3.5" class="qhubdot"/></svg></div><p id="qiblaMsg">${S.lang==="ur"?"موبائل سیدھا پکڑیں اور آہستہ گھمائیں":"Hold phone flat and turn slowly"}</p>
 <div class="pill qiblapill">◎ ${S.lang==="ur"?`آپ کا قبلہ: <span class="num" dir="ltr">${deg}°</span> مغرب، شمال سے`:`Your Qibla: ${deg}° W from true north`}</div>
 <button class="btn" id="compassBtn" onclick="Views.compassPerm()">${icon("compass")} ${this._compassOn?(S.lang==="ur"?"کمپاس چل رہا ہے ✓":"Compass on ✓"):(S.lang==="ur"?"کمپاس چلائیں":"Enable compass")}</button>
 <div class="row qiblacityrow" style="margin-top:10px"><input id="qCity" value="${esc(S.city)}"><button class="btn sm" onclick="S.city=document.getElementById('qCity').value.trim()||'Multan';S.lat=null;S.lon=null;save();render()">${S.lang==="ur"?"شہر بدلیں":"Change city"}</button></div></div></div>
 <div class="card"><h3>${S.lang==="ur"?"قبلہ دیکھنے کا طریقہ":"How to check Qibla"}</h3><ol><li>${S.lang==="ur"?"موبائل زمین کے برابر سیدھا پکڑیں":"Hold phone flat"}</li><li>${S.lang==="ur"?"کمپاس کی اجازت دیں":"Allow compass"}</li><li>${S.lang==="ur"?"آہستہ گھمائیں یہاں تک کہ سوئی اوپر آ جائے":"Turn until the needle points up"}</li><li>${S.lang==="ur"?"اسی سمت منہ کر کے نماز پڑھیں":"Face that direction"}</li></ol></div></main>`},
async compassPerm(){if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission){try{await DeviceOrientationEvent.requestPermission()}catch(e){}}this._compassOn=true;this.startCompass();const b=document.getElementById("compassBtn");if(b)b.innerHTML=icon("compass")+" "+(S.lang==="ur"?"کمپاس چل رہا ہے ✓":"Compass on ✓");toast(S.lang==="ur"?"کمپاس چل رہا ہے":"Compass on")},
startCompass(){if(this._compass)return;this._compass=true;window.addEventListener("deviceorientation",e=>{if(!this._compassOn)return;const g=document.getElementById("qiblaRot"),dial=document.getElementById("qiblaDial");if(!g)return;const heading=(e.webkitCompassHeading!=null)?e.webkitCompassHeading:(e.alpha==null?null:360-e.alpha);if(heading==null||!isFinite(heading))return;const deg=S.city.toLowerCase().includes("karachi")?268:260;const rot=((deg-heading)%360+360)%360;g.setAttribute("transform",`rotate(${(-heading).toFixed(1)} 150 150)`);if(dial)dial.setAttribute("transform",`rotate(${(-heading).toFixed(1)} 150 150)`);const diff=((deg-heading+540)%360)-180,ad=Math.abs(diff),ok=ad<=8;const card=document.querySelector(".qiblacard");if(card)card.classList.toggle("qibla-ok",ok);const big=document.getElementById("qiblaBig"),sub=document.getElementById("qiblaSub"),m=document.getElementById("qiblaMsg");const ur=S.lang==="ur";if(big)big.textContent=ok?(ur?"ماشاء اللہ!":"Mashallah!"):(ad>135?(ur?"پیچھے گھومیں":"Turn around"):(diff>0?(ur?"دائیں گھومیں":"Turn right"):(ur?"بائیں گھومیں":"Turn left")));if(sub)sub.textContent=ok?(ur?"آپ نے قبلہ رخ منتخب کر لیا ہے":"You have selected the Kaaba direction"):((diff>0?(ur?"دائیں گھومیں":"Turn right"):(ur?"بائیں گھومیں":"Turn left"))+", "+Math.round(ad)+"° "+(ur?"باقی":"to go"));if(m)m.textContent=ok?(ur?"قبلہ اسی سمت ہے، اسی رخ نماز پڑھیں":"You are facing the Qibla"):(ur?"موبائل سیدھا پکڑیں اور آہستہ گھمائیں":"Hold phone flat and turn slowly")})},
tasbih(){const cur=route.arg||0,dhikr=ADHKAR[cur];const bg=[0,1,2,3,4,5,6].includes(+S.tasbihBg)?+S.tasbihBg:0;const bgs=[["#0a3d52","#06283d","#1fd0cc"],["#102a5c","#071633","#7fb2ff"],["#0b4d33","#052e1f","#3ddc97"],["#3d2160","#1e0f38","#c39bff"],["#5c1a24","#330d14","#ff9aa8"],["#7a5410","#453004","#ffd97a"],["#f3ead2","#e3d3a8","#067577"]];let count=Math.floor(Number(S.tasbih[dhikr]));if(!isFinite(count)||count<0)count=0;const target=[33,100,500,1000].includes(+S.tasbihTarget)?+S.tasbihTarget:33;const cycle=count===0?0:(count%target===0?target:count%target);const p=cycle/target*100;const lit=count===0?0:Math.ceil(cycle/target*33);const beads=Array.from({length:33},(_,i)=>{const a=i/33*Math.PI*2-Math.PI/2;const on=i<lit;return `<circle cx="${115+Math.cos(a)*104}" cy="${115+Math.sin(a)*104}" r="${on?8:6.5}" class="${on?"bead on":"bead"}"/>`}).join("");
 return `<main class="tasbih-page"><div class="row"><button class="btn ghost sm" onclick="go('ibadaat')">${icon("back")}</button><h2 class="grow">${S.lang==="ur"?"تسبیح":"Tasbih"}</h2></div>
 <div class="chips">${ADHKAR.map((d,i)=>`<button class="chip ${i===cur?"on":""}" onclick="go('ibadaat','tasbih',${i})">${d}</button>`).join("")}</div>
 <div class="card ringwrap tasbihcard tb${bg}" style="--tb1:${bgs[bg][0]};--tb2:${bgs[bg][1]};--tacc:${bgs[bg][2]}"><button type="button" class="ring" data-count="${count}" style="--p:${p};border:0" onclick="Views.tapTasbih(${cur})"><svg class="beads" viewBox="0 0 230 230" aria-hidden="true">${beads}</svg><div><div><div class="quran" style="font-size:1.5rem">${dhikr}</div><b class="num" dir="ltr" style="font-size:2.4rem">${cycle}</b><div class="mut num" dir="ltr">/ ${target}</div>${count>cycle?`<div class="mut small">${S.lang==="ur"?"کل":"Total"} <span class="num" dir="ltr">${count}</span></div>`:""}<div class="small">${S.lang==="ur"?"دائرے پر دبائیں":"Tap the ring"}</div></div></div></button>
 <div class="chips" style="justify-content:center;margin-top:12px">${[33,100,500,1000].map(x=>`<button class="chip ${target===x?"on":""}" onclick="S.tasbihTarget=${x};save();render()"><span class="num">${x}</span></button>`).join("")}<button class="chip" onclick="Views.tasbihReset(${cur})">${S.lang==="ur"?"صفر کریں":"Reset"}</button></div>
 <div class="tbgs"><span>${S.lang==="ur"?"پس منظر":"Background"}</span>${bgs.map((b,i)=>`<button type="button" class="tbg ${i===bg?"on":""}" style="background:linear-gradient(145deg,${b[0]},${b[1]})" aria-label="Background ${i+1}" onclick="S.tasbihBg=${i};save();render()"></button>`).join("")}</div>
 <p class="mut small">${S.lang==="ur"?"سنت طریقہ: سبحان اللہ 33، الحمد للہ 33، اللہ اکبر 34":"Sunnah: 33 / 33 / 34"}</p></div></main>`},
tapTasbih(i){const d=ADHKAR[i];S.tasbih[d]=(S.tasbih[d]||0)+1;if(navigator.vibrate)navigator.vibrate(15);save();render()},
tasbihReset(i){S.tasbih[ADHKAR[i]]=0;save();render()},
duaCount(c){return c[3].reduce((a,sb)=>a+sb[2].length,0)},
duaLang(){return S.duaLang==="en"?"en":"ur"},
duaHead(title,back){const ur=S.lang==="ur";return `<div class="row"><button class="btn ghost sm" onclick="${back}" aria-label="${t("back")}">${icon("back")}</button><h2 class="grow">${title}</h2><button class="ricon" onclick="Views.duaSettings()" aria-label="${ur?"ترتیبات":"Settings"}">${icon("gear")}</button></div>`},
duaSettings(){const ur=S.lang==="ur";const dl=this.duaLang();const fs=+S.duaFont||100;
 document.getElementById("sheet").innerHTML=`<div class="sheetbg" onclick="if(event.target===this)closeSheet()"><div class="sheet readsettings">
 <div class="row"><h3 class="grow">${ur?"ترتیبات":"Settings"}</h3><button class="ricon" onclick="closeSheet()" aria-label="${ur?"بند کریں":"Close"}">${icon("x")}</button></div>
 <div class="mut small">${ur?"رسم الخط":"Script"}</div>
 <div dir="ltr">${scriptSheetHTML("S.script='KEY';save();Views.duaSettings();render()")}</div>
 <div class="mut small">${ur?"ترجمہ":"Translation"}</div>
 <div class="row viewtabs"><button class="rtab ${dl==="ur"?"on":""}" onclick="S.duaLang='ur';save();Views.duaSettings();render()">اردو</button>
 <button class="rtab ${dl==="en"?"on":""}" onclick="S.duaLang='en';save();Views.duaSettings();render()">English</button></div>
 <div class="mut small">${ur?"حروف کا سائز":"Font size"} <span class="num">${fs}%</span></div>
 <input class="fontslider" type="range" min="85" max="145" step="5" value="${fs}" dir="ltr" oninput="S.duaFont=+this.value;save();render()" aria-label="${ur?"حروف کا سائز":"Font size"}">
 </div></div>`},
duaFav(id){S.duaFavs=Array.isArray(S.duaFavs)?S.duaFavs:[];const i=S.duaFavs.indexOf(id);if(i>=0)S.duaFavs.splice(i,1);else S.duaFavs.push(id);save();render()},
duaCard(id){const d=DUA_DATA[id];if(!d)return"";const ur=S.lang==="ur",dl=this.duaLang(),fs=(+S.duaFont||100)/100;
 const fav=(S.duaFavs||[]).includes(id);
 const mean=dl==="en"?d[1]:d[2];
 return `<div class="card duacard2">
  <div class="row"><span class="duaref" dir="rtl">${esc(d[4])}</span><span class="grow"></span>
  ${d[3]>1?`<span class="pill num" dir="ltr">×${d[3]}</span>`:""}
  <button class="ricon duaaudio" data-dua-audio="${id}" aria-pressed="false" onclick="playDua(${id})" aria-label="${ur?"دعا سنیں":"Listen to dua"}">${icon("speaker")}</button>
  <button class="ricon duafav ${fav?"on":""}" onclick="Views.duaFav(${id})" aria-label="${ur?"پسندیدہ":"Favorite"}">${icon("heart")}</button></div>
  <div class="quran dua-ar" dir="rtl" style="font-size:${(1.55*fs).toFixed(2)}rem">${esc(d[0])}</div>
  ${mean?`<p class="dua-mean" dir="${dl==="en"?"ltr":"rtl"}" style="font-size:${(1*fs).toFixed(2)}rem">${esc(mean)}</p>`:""}
 </div>`},
duas(arg){const ur=S.lang==="ur";
 if(Array.isArray(arg)&&arg.length===2){const c=DUA_CATS[arg[0]],sb=c&&c[3][arg[1]];if(!sb)return this.duas();
  return `<main>${this.duaHead(ur?sb[1]:sb[0],`go('ibadaat','duas',[${arg[0]}])`)}
  <div class="mut"><span class="num" dir="ltr">${sb[2].length}</span> ${ur?"دعائیں":"Duas"} · ${ur?c[1]:c[0]}</div>
  ${sb[2].map(id=>this.duaCard(id)).join("")}</main>`}
 if(Array.isArray(arg)&&arg.length===1){const c=DUA_CATS[arg[0]];if(!c)return this.duas();
  return `<main>${this.duaHead(ur?c[1]:c[0],"go('ibadaat','duas')")}
  <div class="searchwrap"><div class="search">${icon("search")}<input id="duaSearch" autocomplete="off" placeholder="${ur?"تلاش کریں…":"Search…"}" oninput="Views.filterDuas(this.value)"><button type="button" class="micbtn" onclick="Views.voiceSearch('duaSearch','duaResults',this)" aria-label="${ur?"بول کر تلاش کریں":"Voice search"}">${icon("mic")}</button></div><div id="duaResults" class="searchresults"></div></div>
  <div id="duaList">${c[3].map((sb,si)=>this.duaSubRow(arg[0],si)).join("")}</div></main>`}
 const favOnly=arg==="fav";const favs=Array.isArray(S.duaFavs)?S.duaFavs:[];
 return `<main>${this.duaHead(ur?"دعائیں و اذکار":"Dua & Azkar","go('ibadaat')")}
 <div class="row viewtabs duatabs"><button class="rtab ${favOnly?"":"on"}" onclick="go('ibadaat','duas')">${ur?"تمام":"All"}</button>
 <button class="rtab ${favOnly?"on":""}" onclick="go('ibadaat','duas','fav')">${ur?"پسندیدہ":"Favorites"}${favs.length?` <span class="num">(${favs.length})</span>`:""}</button></div>
 <div class="searchwrap"><div class="search">${icon("search")}<input id="duaSearch" autocomplete="off" placeholder="${ur?"دعا یا کوئی بھی چیز تلاش کریں…":"Search dua or anything…"}" oninput="Views.filterDuas(this.value);Views.searchInput(this,'duaResults')" onfocus="Views.searchInput(this,'duaResults')" onkeydown="Views.searchKey(event,'duaResults')"><button type="button" class="micbtn" onclick="Views.voiceSearch('duaSearch','duaResults',this)" aria-label="${ur?"بول کر تلاش کریں":"Voice search"}">${icon("mic")}</button></div><div id="duaResults" class="searchresults"></div></div>
 <div id="duaList">${favOnly?(favs.length?favs.map(id=>this.duaCard(id)).join(""):`<div class="card" style="text-align:center"><p>${ur?"ابھی کوئی پسندیدہ دعا نہیں — دعا پر دل دبائیں":"No favorite duas yet — tap the heart on a dua"}</p></div>`)
 :DUA_CATS.map((c,ci)=>`<button class="card row duacat" onclick="go('ibadaat','duas',[${ci}])">
   <span class="duacatimg"><img src="assets/art/${c[2]}${(c[2]==='duas'||c[2]==='mosque')?'.jpg':'.webp'}" alt="" loading="lazy" decoding="async" onerror="this.src='assets/art/card-duas.webp'"></span>
   <span class="grow" style="text-align:start"><b>${ur?c[1]:c[0]}</b><div class="mut small"><span class="num" dir="ltr">${this.duaCount(c)}</span> ${ur?"دعائیں":"Duas"}</div></span>
   <span class="chev">›</span></button>`).join("")}</div>
 <p class="mut small" style="text-align:center">${ur?"ماخذ: حصن المسلم — سعید بن علی بن وہف القحطانی":"Source: Hisnul Muslim — Sa'id ibn Ali ibn Wahf al-Qahtani"}</p></main>`},
duaSubRow(ci,si){const ur=S.lang==="ur",sb=DUA_CATS[ci][3][si];
 return `<button class="card row duasub" onclick="go('ibadaat','duas',[${ci},${si}])">
 <span class="qnum duanum" style="--pc:100"><b class="num" dir="ltr">${si+1}</b></span>
 <span class="grow" style="text-align:start"><b>${ur?sb[1]:sb[0]}</b><div class="mut small"><span class="num" dir="ltr">${sb[2].length}</span> ${ur?(sb[2].length===1?"دعا":"دعائیں"):(sb[2].length===1?"Dua":"Duas")}</div></span>
 <span class="chev">›</span></button>`},
filterDuas(q){const nq=this.normQ(q);const box=document.getElementById("duaList");if(!box)return;
 const arg=route.arg;
 if(Array.isArray(arg)&&arg.length===1){const c=DUA_CATS[arg[0]];
  const rows=c[3].map((sb,si)=>[sb,si]).filter(([sb])=>!nq||this.normQ(sb[0]+" "+sb[1]).includes(nq));
  box.innerHTML=rows.length?rows.map(([,si])=>this.duaSubRow(arg[0],si)).join(""):`<div class="card" style="text-align:center"><p>${S.lang==="ur"?"کچھ نہیں ملا":"Nothing found"}</p></div>`;return}
 if(!nq){render();return}
 const hits=[];
 DUA_CATS.forEach((c,ci)=>c[3].forEach((sb,si)=>{
  const inSub=this.normQ(c[0]+" "+c[1]+" "+sb[0]+" "+sb[1]).includes(nq);
  sb[2].forEach(id=>{const d=DUA_DATA[id];if(inSub||this.normQ(d[0]+" "+d[1]+" "+d[2]).includes(nq))hits.push(id)})}));
 const uniq=[...new Set(hits)].slice(0,40);
 box.innerHTML=uniq.length?uniq.map(id=>this.duaCard(id)).join(""):`<div class="card" style="text-align:center"><p>${S.lang==="ur"?"دعا نہیں ملی":"No dua found"}</p></div>`},
calendar(arg){const ur=S.lang==="ur",tab=arg==="events"?"events":"cal";const now=new Date(),cur=evParts(now);
  const tabs=`<div class="evtabs"><button class="evtab ${tab==="cal"?"on":""}" onclick="go('ibadaat','calendar')">${ur?"کیلنڈر":"Calendar"}</button><button class="evtab ${tab==="events"?"on":""}" onclick="go('ibadaat','calendar','events')">${ur?"تمام واقعات":"All Events"}</button></div>`;
  const head=`<main><div class="row"><button class="btn ghost sm" onclick="go('ibadaat')">${icon("back")}</button><h2 class="grow">${ur?"اسلامی کیلنڈر":"Calendar"}</h2></div>${tabs}`;
  if(tab==="events"){const up=evUpcoming();let html="",lastM=null;
   up.forEach(({e,i})=>{if(e.m!==lastM){lastM=e.m;html+=`<h3 class="evgroup">${ur?HIJRI_MONTHS[e.m-1]+" کے واقعات":EV_MONTHS_EN[e.m-1]+" Events"}</h3>`}
    html+=`<button class="card evrow" onclick="go('ibadaat','event',${i})"><img class="evround" src="assets/art/${e.img}${(e.img==='duas'||e.img==='mosque')?'.jpg':'.webp'}" alt="" loading="lazy"><span class="grow evrowtxt"><span class="evdate num" dir="ltr">${evDateLine(e)}</span><b>${evTitle(e)}</b></span><span class="evarrow">↗</span></button>`});
   return head+html+"</main>"}
  const parts=evParts;let first=null;for(let o=-40;o<=40;o++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+o),p=parts(d);if(p.y===cur.y&&p.m===cur.m&&p.d===1){first=d;break}}
  let cells="",days=0;if(first){const start=first.getDay();for(let i=0;i<start;i++)cells+=`<span class="calcell empty"></span>`;for(let i=0;i<31;i++){const d=new Date(first.getFullYear(),first.getMonth(),first.getDate()+i),p=parts(d);if(p.m!==cur.m||p.y!==cur.y)break;days++;const ei=EVENTS.findIndex(e=>e.m===cur.m&&e.d===p.d);const ev=ei>=0?EVENTS[ei]:null;const today=d.toDateString()===now.toDateString();cells+=ev?`<button class="calcell ${today?"today":""} event" title="${esc(evTitle(ev))}" onclick="go('ibadaat','event',${ei})"><span class="num" dir="ltr">${p.d}</span><i></i></button>`:`<span class="calcell ${today?"today":""}"><span class="num" dir="ltr">${p.d}</span></span>`}}
  const wd=ur?["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const greg=now.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const monthEvs=EVENTS.map((e,i)=>({e,i})).filter(x=>x.e.m===cur.m).sort((a,b)=>a.e.d-b.e.d);
  return head+`
  <div class="card calhero"><div class="caldates"><h3><bdi>${hijri()}</bdi></h3><div class="calgreg"><bdi class="num" dir="ltr">${greg}</bdi></div><span class="pill">${ur?"آج":"Today"}</span></div></div>
  <div class="card calmonth"><img class="calcorner" src="assets/art/calendar.webp" alt="" loading="eager" decoding="async"><h3 style="text-align:center"><bdi>${ur?HIJRI_MONTHS[cur.m-1]:EV_MONTHS_EN[cur.m-1]} <span class="num" dir="ltr">${cur.y}</span>${ur?"ھ":" AH"}</bdi></h3>
  <div class="calgrid" dir="ltr">${wd.map(w=>`<span class="calhead">${w}</span>`).join("")}${cells}</div></div>
  <h3 class="evgroup">${ur?HIJRI_MONTHS[cur.m-1]+" کے واقعات":EV_MONTHS_EN[cur.m-1]+" Events"}</h3>
  ${monthEvs.length?monthEvs.map(({e,i})=>`<button class="card evrow" onclick="go('ibadaat','event',${i})"><img class="evround" src="assets/art/${e.img}${(e.img==='duas'||e.img==='mosque')?'.jpg':'.webp'}" alt="" loading="lazy"><span class="grow evrowtxt"><span class="evdate num" dir="ltr">${evDateLine(e)}</span><b>${evTitle(e)}</b></span><span class="evarrow">↗</span></button>`).join(""):`<div class="card mut">${ur?"اس مہینے میں کوئی مشہور واقعہ درج نہیں۔":"No famous event listed this month."}</div>`}</main>`},
 eventDetail(i){const ur=S.lang==="ur",e=EVENTS[i]||EVENTS[0];
  return `<main><div class="row"><button class="btn ghost sm" onclick="go('ibadaat','calendar','events')">${icon("back")}</button><h2 class="grow">${ur?"اسلامی واقعات":"Islamic Events"}</h2></div>
  <div class="card evdetail"><img class="evhero" src="assets/art/${e.img}${(e.img==='duas'||e.img==='mosque')?'.jpg':'.webp'}" alt="">
  <div class="evdetailtxt"><span class="pill num" dir="ltr">${evDateLine(e)}</span>
  <h3>${evTitle(e)}</h3>
  <p class="evmonth">${ur?`<bdi><span class="num" dir="ltr">${e.d}</span> ${HIJRI_MONTHS[e.m-1]}</bdi>`:`<span class="num" dir="ltr">${e.d}</span> ${EV_MONTHS_EN[e.m-1]}`}</p>
  <p class="evdesc">${ur?e.du:e.de}</p></div></div></main>`},
progress(){const q=qaidaPct(),qd=Object.keys(S.quranDone).length,badges=[[S.points>=10,"10 پوائنٹس"],[S.points>=50,"50 پوائنٹس"],[S.streak>=3,"3 دن سلسلہ"],[q>=25,"قاعدہ 25%"],[q>=100,"قاعدہ مکمل"],[qd>=7,"7 آیات"],[qd>=50,"50 آیات"],[S.points>=200,"200 پوائنٹس"]];
 return `<main><h2>${t("progress")}</h2>${this.resumeCards()}<div class="grid2"><div class="card" style="text-align:center"><b class="num pct" style="font-size:2rem">${q}%</b><div>${t("qaida")}</div><div class="bar"><i style="width:${q}%"></i></div></div>
 <div class="card" style="text-align:center"><b class="num" style="font-size:2rem">${qd}</b><div>${S.lang==="ur"?"سیکھی آیات":"Ayahs learned"}</div><div class="bar"><i style="width:${Math.min(100,qd)}%"></i></div></div></div>
 <div class="card progresshero"><div class="miniring" style="--p:${Math.min(100,Math.round((q+Math.min(100,qd))/2))}"><div><b class="num pct">${Math.min(100,Math.round((q+Math.min(100,qd))/2))}%</b><span class="small">${S.lang==="ur"?"مجموعی":"Overall"}</span></div></div><div class="grow"><h3>${S.lang==="ur"?"آپ کی پیش رفت":"Your progress"}</h3><p class="mut small">${S.lang==="ur"?"ہر دن کی محنت یہاں نظر آئے گی، صفر سے شروع":"Daily effort appears here, starting from zero"}</p><div class="weekbars" dir="ltr">${Array.from({length:7},(_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);const k=d.toISOString().slice(0,10);const v=S.history[k]||0;return `<span class="${i===6?"today":""}"><i style="height:${v?Math.max(10,Math.min(64,8+v*3)):3}px"></i><em>${S.lang==="ur"?["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"][d.getDay()]:d.toLocaleDateString("en-GB",{weekday:"narrow"})}</em></span>`}).join("")}</div></div></div>
 <div class="card row"><span class="iconchip">${artTile("tasbih")}</span><b class="grow">${S.lang==="ur"?"سلسلہ":"Streak"}: <span class="num">${S.streak}</span></b><span class="pill num">${S.points} ${t("points")}</span></div>
 <div class="card"><h3>${S.lang==="ur"?"تمغے":"Badges"}</h3><div class="grid4" style="direction:inherit">${badges.map(([ok,l])=>`<div class="badge ${ok?"":"lock"}"><span class="medal" style="background:linear-gradient(135deg,var(--gold),#8A5A2B)">${icon("star")}</span><div class="small">${l}</div></div>`).join("")}</div></div>
 <div class="card"><h3>${S.lang==="ur"?"سیکھنے کی تاریخ":"Learning History"}</h3>${Object.keys(S.history).length?Object.entries(S.history).slice(-7).reverse().map(([d,p])=>`<div class="row"><span class="grow num" dir="ltr"><bdi>${d}</bdi></span><span class="pill num">${p}</span></div>`).join(""):`<p class="mut">${S.lang==="ur"?"ابھی کوئی پیش رفت نہیں، صفر سے شروع ہے":"No progress yet, starts from zero"}</p>`}</div></main>`},
settings(){return `<main>${S.audience==="kids"?`<div class="kw-navrow">${kidsNavBtns("kids")}</div>`:""}<h2>${t("settings")}</h2>
 <div class="card row"><span class="avatar">${icon("user")}</span><div class="grow"><b>${esc(this.name())}</b><div class="mut small">${S.user?(S.lang==="ur"?"حساب موجود ہے":"Signed in"):(S.lang==="ur"?"مہمان":"Guest")}</div></div><button class="btn sm" onclick="go('settings','account')">${S.user?(S.lang==="ur"?"حساب":"Account"):(S.lang==="ur"?"داخل ہوں":"Sign in")}</button></div>
 <button class="btn gold big installBtn" onclick="installApp()">${icon("download")}${S.lang==="ur"?"موبائل پر ایپ لگائیں":"Install app on mobile"}</button>
 <div class="card"><h3>${S.lang==="ur"?"زبان":"Language"}</h3><div class="chips"><button class="chip ${S.lang==="ur"?"on":""}" onclick="S.lang='ur';save();render()">اردو</button><button class="chip ${S.lang==="en"?"on":""}" onclick="S.lang='en';save();render()">English</button></div>
 <h3>${S.lang==="ur"?"شکل":"Appearance"}</h3><div class="chips themechips">${[["system",S.lang==="ur"?"نظام":"System"],["light",S.lang==="ur"?"دن":"Light"],["dark",S.lang==="ur"?"رات":"Dark"]].map(([k,l])=>`<button class="chip ${S.theme===k?"on":""}" onclick="S.theme='${k}';save();render()">${l}</button>`).join("")}</div>
 <h3>${S.lang==="ur"?"رنگ":"Color"}</h3><div class="colorlist">${[["main","light",S.lang==="ur"?"مین کلر — دن":"Main Color · Day","linear-gradient(135deg,#FBF6EA 50%,#0E7C86 50%)"],["main","dark",S.lang==="ur"?"مین کلر — رات":"Main Color · Night","linear-gradient(135deg,#07182B 50%,#19B8C9 50%)"],["emerald","",S.lang==="ur"?"زمردی سبز":"Emerald","linear-gradient(135deg,#F1F8ED 50%,#0B7A4B 50%)"],["royal","",S.lang==="ur"?"شاہی نیلا":"Royal Blue","linear-gradient(135deg,#EEF3FC 50%,#1D4FA3 50%)"],["violet","",S.lang==="ur"?"بنفشی":"Violet","linear-gradient(135deg,#F5F0FC 50%,#6D3FC0 50%)"],["maroon","",S.lang==="ur"?"عنابی":"Maroon","linear-gradient(135deg,#FBF1F0 50%,#9B2743 50%)"],["amber","",S.lang==="ur"?"عنبری":"Amber","linear-gradient(135deg,#FBF5E4 50%,#A86A12 50%)"],["slate","",S.lang==="ur"?"سلیٹی":"Slate","linear-gradient(135deg,#F2F4F6 50%,#45586B 50%)"]].map(([c,m,l,sw])=>{const on=S.color===c&&(!m||S.theme===m);return `<button class="colorrow ${on?"on":""}" onclick="S.color='${c}';${m?`S.theme='${m}';`:""}save();render()"><span class="sw" style="background:${sw}"></span><span>${l}</span>${on?'<span class="ck">✓</span>':""}</button>`}).join("")}</div>
 <h3>${S.lang==="ur"?"قرآن کا رسم الخط":"Quran Script"}</h3><div dir="ltr">${scriptSheetHTML("S.script='KEY';save();render()")}</div>
 <p class="mut small">${S.lang==="ur"?"ترجمہ: آسان ترجمۂ قرآن — مفتی محمد تقی عثمانی (اردو و انگریزی)":"Translation: Mufti Muhammad Taqi Usmani (Urdu & English)"}</p>
 <button class="btn ghost" onclick="Views.qariSheet()">${S.lang==="ur"?"قاری: "+QARIS[S.qari][1]:"Reciter: "+QARIS[S.qari][2]}</button>
 <h3>${S.lang==="ur"?"نماز کا حساب":"Prayer calculation"}</h3><select onchange="S.prayerMethod=+this.value;save();render()">${[[1,S.lang==="ur"?"کراچی":"Karachi"],[2,"ISNA"],[3,S.lang==="ur"?"مسلم ورلڈ لیگ":"Muslim World League"],[4,S.lang==="ur"?"مکہ":"Makkah"],[5,S.lang==="ur"?"مصر":"Egypt"]].map(([v,l])=>`<option value="${v}" ${S.prayerMethod===v?"selected":""}>${l}</option>`).join("")}</select></div>
 <div class="card"><h3>${S.lang==="ur"?"اطلاعات":"Notifications"}</h3>${[["daily",S.lang==="ur"?"روزانہ یاد دہانی":"Daily reminder"],["prayer",S.lang==="ur"?"نماز":"Prayer"],["streak",S.lang==="ur"?"سلسلہ":"Streak"]].map(([k,l])=>`<div class="row"><span class="grow">${l}</span><button class="chip ${S.notif[k]?"on":""}" onclick="S.notif.${k}=!S.notif.${k};save();render()">${S.notif[k]?(S.lang==="ur"?"چالو":"On"):(S.lang==="ur"?"بند":"Off")}</button></div>`).join("")}
 <label>${S.lang==="ur"?"یاد دہانی کا وقت":"Reminder time"}</label><input type="time" value="${S.reminder}" onchange="S.reminder=this.value;save()"></div>
 <div class="chips"><button class="chip" onclick="go('settings','myRequests')">${S.lang==="ur"?"میری درخواستیں":"My requests"}</button>${S.user&&S.user.role==="teacher"?`<button class="chip" onclick="go('settings','teacherDash')">${S.lang==="ur"?"استاد ڈیش بورڈ":"Teacher dashboard"}</button>`:""}${S.user&&S.user.isAdmin?`<button class="chip" onclick="go('settings','admin')">${S.lang==="ur"?"منتظم":"Admin"}</button>`:""}</div><div class="card row teacherstrip settingsteacher"><span class="iconchip">${artTile("teacher")}</span><div class="grow"><b>${t("teachers")}</b><div class="mut small">${t("free")}</div></div><button class="btn sm" onclick="go('settings','teachers')">${S.lang==="ur"?"دیکھیں":"View"}</button></div>
 <div class="card"> ${S.user&&S.user.isAdmin?`<button class="btn ghost" onclick="go('settings','admin')">${S.lang==="ur"?"منتظم":"Admin"}</button>`:""}
 <p><button class="btn ghost" style="color:#D64545" onclick="if(confirm('${S.lang==="ur"?"پیش رفت مٹا دیں؟":"Delete progress?"}')){localStorage.removeItem('qpdu-v7');location.reload()}">${S.lang==="ur"?"پیش رفت مٹائیں":"Delete Progress"}</button></p>
 <p class="mut small">${t("title")} · ${t("free")}</p></div></main>`},
teachers(){const list=Verify.teachers();return `<main><div class="row"><button class="btn ghost sm" onclick="go('settings')">${icon("back")}</button><h2 class="grow" style="text-align:center">${S.lang==="ur"?"استاد پروفائل":"Teacher Profile"}</h2></div>
 ${S.child?`<p class="mut small">${esc(S.child.name)} · <span class="num">${Verify.age(S.child.dob)}</span> ${S.lang==="ur"?"سال":"years"}</p>`:""}
 ${list.length?list.map(x=>`<div class="card teacher"><div class="thead"><span class="tphoto"><span class="avatar">${x.photo?`<img src="${x.photo}">`:x.gender==="female"?femaleAvatar():artImg("teacher")}</span><span class="tick">${icon("check")}</span></span>
 <div class="grow"><h3>${esc(x.name)}</h3><div class="mut">${esc(x.edu||(x.gender==="female"?"عالمہ، حافظہ":"حافظِ قرآن"))}</div><span class="pill">${t("free")}</span></div></div>
 <div class="tstats"><div><b>${esc(x.exp||"—")}</b><span class="mut small">${S.lang==="ur"?"تجربہ":"Experience"}</span></div><div><b>${esc(x.cls||(S.lang==="ur"?"آن لائن قرآن":"Online Quran"))}</b><span class="mut small">${S.lang==="ur"?"کلاس":"Class"}</span></div><div><b>${S.lang==="ur"?"آن لائن":"Online"}</b><span class="mut small">${S.lang==="ur"?"طریقہ":"Mode"}</span></div></div>
 <div class="trow">${icon("read")}<span class="grow">${esc(x.subj||(S.lang==="ur"?"نورانی قاعدہ، ناظرہ قرآن":"Qaida, Quran reading"))}</span></div>
 <div class="trow">${icon("clock")}<span class="grow">${esc(x.time||(S.lang==="ur"?"وقت درخواست پر طے ہوگا":"Time agreed on request"))}</span></div>
 <div class="trow">${icon("check")}<span class="grow">${S.lang==="ur"?(x.gender==="female"?"تصدیق شدہ استانی":"تصدیق شدہ استاد"):"Verified teacher"}</span></div>
 <button class="btn big" onclick="Views.reqTeacher('${x.id}')">${S.lang==="ur"?(x.gender==="female"?"استانی سے رابطہ کریں":"استاد سے رابطہ کریں"):"Contact teacher"}</button></div>`).join(""):`<div class="card">${S.lang==="ur"?"کوئی استاد دستیاب نہیں":"No teacher available"}</div>`}</main>`},
async reqTeacher(id){const x=Verify.teachers().find(y=>y.id===id);const r=await Verify.request(x);toast(r.err||(S.lang==="ur"?"درخواست بھیج دی گئی":"Request sent"))},
account(){const ur=S.lang==="ur";
 const head=`<main><div class="row"><button class="btn ghost sm" onclick="go('settings')">${icon("back")}</button><h2 class="grow">${ur?"حساب":"Account"}</h2></div>`;
 /* داخل شدہ — پروفائل مکمل */
 if(S.user)return head+`<div class="card"><b>${esc(S.user.name)}</b>
  <p class="mut">${S.user.role==="teacher"?(ur?"پڑھانے والا (استاد)":"Teacher"):(ur?"پڑھنے والا (طالب علم)":"Student")}${S.user.email?" · "+esc(S.user.email):""}</p>
  <div class="chips">${S.user.role==="teacher"?`<button class="chip" onclick="go('settings','teacherDash')">${ur?"استاد ڈیش بورڈ":"Teacher dashboard"}</button>`:`<button class="chip" onclick="go('settings','myRequests')">${ur?"میری درخواستیں":"My requests"}</button><button class="chip" onclick="go('settings','teachers')">${ur?"استاد تلاش کریں":"Find a teacher"}</button>`}
  ${S.user.isAdmin?`<button class="chip on" onclick="go('settings','admin')">${ur?"منتظم پینل":"Admin panel"}</button>`:`<button class="chip" onclick="Profiles.recheckAdmin()">${ur?"منتظم چیک کریں":"Check admin"}</button>`}</div>
  ${(typeof Profiles!=="undefined"&&Profiles.D.profileErr)?`<p class="mut small">${esc(Profiles.D.profileErr)}</p>`:""}
  <p><button class="btn" onclick="Profiles.logout().then(()=>render())">${ur?"باہر نکلیں":"Sign out"}</button></p></div></main>`;
 /* مرحلہ 3: سائن اپ+تصدیق ہو گئی، اب پروفائل — اوپر دو بٹن */
 if(typeof Profiles!=="undefined"&&Profiles.needsProfile){
  const role=Profiles.setupRole==="teacher"?"teacher":"student";
  return head+`<div class="card"><h3>${ur?"اپنا پروفائل بنائیں":"Make your profile"}</h3>
  <p class="mut small">${ur?"پہلے منتخب کریں — آپ پڑھنے والے ہیں یا پڑھانے والے؟ اسی حساب سے خانے آئیں گے۔":"First choose — are you here to learn or to teach?"}</p>
  <div class="chips" style="display:flex;gap:8px">
   <button id="roleStudent" class="btn big ${role==="student"?"":"ghost"}" style="flex:1" onclick="Views.setSetupRole('student')">${ur?"پڑھنے والا":"Student"}</button>
   <button id="roleTeacher" class="btn big ${role==="teacher"?"":"ghost"}" style="flex:1" onclick="Views.setSetupRole('teacher')">${ur?"پڑھانے والا":"Teacher"}</button></div>
  <label>${ur?"نام":"Name"}</label><input id="pName">
  <label>${ur?"موبائل نمبر":"Mobile"}</label><input id="pPhone" inputmode="tel">
  <label>${ur?"شہر":"City"}</label><input id="pCity">
  <label>${ur?"ملک":"Country"}</label><input id="pCountry" value="Pakistan">
  <div id="studentFields" style="display:${role==="student"?"block":"none"}">
   <label>${ur?"بچے کا نام":"Child name"}</label><input id="pChild">
   <label>${ur?"بچے کی تاریخ پیدائش":"Child date of birth"}</label><input id="pDob" type="date">
   <label>${ur?"سرپرست کی جنس":"Guardian gender"}</label><select id="pGenderS"><option value="male">${ur?"مرد":"Male"}</option><option value="female">${ur?"خاتون":"Female"}</option></select>
   <label class="row"><input type="checkbox" id="pGuardian" style="width:auto" checked> ${ur?"18 سال سے کم عمر طالب علم کا اکاؤنٹ والدین یا سرپرست بنائیں۔":"Under-18 accounts are made by a parent/guardian."}</label>
   <label>${ur?"بچہ":"Child"}</label><select id="pChildGender"><option value="boy">${ur?"لڑکا":"Boy"}</option><option value="girl">${ur?"لڑکی":"Girl"}</option></select>
   <p class="mut small">${ur?"طالب علم کے لیے سب مفت ہے۔ بچے کا نمبر کسی کو نظر نہیں آتا۔":"Free for students. The child's number is never shown."}</p></div>
  <div id="teacherFields" style="display:${role==="teacher"?"block":"none"}">
   <label>${ur?"جنس":"Gender"}</label><select id="pGender"><option value="male">${ur?"مرد استاد":"Male teacher"}</option><option value="female">${ur?"استانی":"Lady teacher"}</option></select>
   <label>${ur?"اپنے بارے میں":"About me"}</label><textarea id="pBio" rows="3"></textarea>
   <label class="row"><input type="checkbox" id="pWifaq" style="width:auto"> ${ur?"وفاق المدارس سے رجسٹرڈ / سند موجود ہے":"Wifaq registered / sanad available"}</label>
   <label>${ur?"تعلیم":"Education"}</label><input id="pEdu" placeholder="${ur?"مثلاً حافظِ قرآن، عالم":"e.g. Hafiz, Alim"}">
   <label>${ur?"تجربہ":"Experience"}</label><input id="pExp" placeholder="${ur?"مثلاً 5 سال":"e.g. 5 years"}">
   <label>${ur?"مضامین":"Subjects"}</label><input id="pSubj" placeholder="نورانی قاعدہ، ناظرہ قرآن">
   <label>${ur?"کلاس کا وقت":"Class timing"}</label><input id="pTime" placeholder="${ur?"مثلاً شام 5 تا 7":"e.g. 5–7 pm"}">
   <label>${ur?"شناختی کارڈ نمبر (تصدیق کے لیے، نظر نہیں آتا)":"CNIC (for verification, never shown)"}</label><input id="pCnic">
   <label>${ur?"تصویر":"Photo"}</label><input id="pPhoto" type="file" accept="image/*" onchange="compressPhoto(this.files[0],d=>window._photo=d)">
   <label class="row"><input type="checkbox" id="pPerm" style="width:auto"> ${ur?"میری تصویر دکھانے کی اجازت ہے":"Allow showing my photo"}</label>
   <p class="mut small">${ur?"استاد کے لیے رجسٹریشن 300 روپے (پہلا مہینہ شامل)، پھر 500 روپے ماہانہ۔ منتظم کی تصدیق کے بعد پروفائل آن لائن آئے گا۔":"Teacher registration Rs300 (first month included), then Rs500/month. Profile goes online after admin verification."}</p></div>
  <p><button class="btn big" onclick="Views.doCompleteProfile()">${ur?"پروفائل محفوظ کریں":"Save profile"}</button></p></div></main>`}
 /* مرحلہ 1+2: پہلے سائن اپ (صرف ای میل+پاس ورڈ)، پھر داخل ہوں */
 return head+`
 <div class="card"><h3>${ur?"نیا حساب — سائن اپ":"Sign up"}</h3>
  <p class="mut small">${ur?"صرف ای میل اور پاس ورڈ لکھیں۔ ای میل پر تصدیقی لنک آئے گا، اسے دبائیں، پھر داخل ہو کر پروفائل بنائیں۔":"Email and password only. Confirm via the email link, then sign in and make your profile."}</p>
  <label>${ur?"ای میل":"Email"}</label><input id="suEmail" type="email" autocomplete="email">
  <label>${ur?"پاس ورڈ":"Password"}</label><input id="suPass" type="password" autocomplete="new-password">
  <p><button class="btn big" onclick="Views.doSignup()">${ur?"سائن اپ کریں":"Sign up"}</button></p></div>
 <div class="card"><h3>${ur?"پہلے سے حساب ہے؟ داخل ہوں":"Already have an account? Sign in"}</h3>
  <label>${ur?"ای میل":"Email"}</label><input id="liId" type="email" autocomplete="email">
  <label>${ur?"پاس ورڈ":"Password"}</label><input id="liPass" type="password" autocomplete="current-password">
  <p><button class="btn big" onclick="Views.doLogin()">${ur?"داخل ہوں":"Sign in"}</button></p></div></main>`},
setSetupRole(role){Profiles.setupRole=role;
 const st=document.getElementById("studentFields"),te=document.getElementById("teacherFields");
 if(st)st.style.display=role==="student"?"block":"none";
 if(te)te.style.display=role==="teacher"?"block":"none";
 const bs=document.getElementById("roleStudent"),bt=document.getElementById("roleTeacher");
 if(bs)bs.className="btn big"+(role==="student"?"":" ghost");
 if(bt)bt.className="btn big"+(role==="teacher"?"":" ghost")},
async doSignup(){const r=await Profiles.signup(document.getElementById("suEmail").value,document.getElementById("suPass").value);
 if(r.err)toast(r.err);
 else if(r.needProfile){toast(S.lang==="ur"?"سائن اپ ہو گیا — اب پروفائل بنائیں":"Signed up — now make your profile");render()}
 else toast(S.lang==="ur"?"ای میل پر تصدیقی لنک بھیج دیا ہے — لنک دبا کر پھر داخل ہوں":"Confirmation link sent — tap it, then sign in")},
async doLogin(){const r=await Profiles.login(document.getElementById("liId").value,document.getElementById("liPass").value);
 if(r.err)toast(r.err);
 else if(r.needProfile){toast(S.lang==="ur"?"خوش آمدید — اب پروفائل بنائیں":"Welcome — now make your profile");render()}
 else{toast(S.lang==="ur"?"خوش آمدید":"Welcome");go("learn")}},
async doCompleteProfile(){const v=id=>{const e=document.getElementById(id);return e?e.value.trim():""};
 const role=Profiles.setupRole==="teacher"?"teacher":"student",ur=S.lang==="ur";
 if(!v("pName")||!v("pPhone")){toast(ur?"نام اور موبائل نمبر لکھیں۔":"Enter name and mobile number.");return}
 if(role==="student"&&(!v("pChild")||!v("pDob"))){toast(ur?"بچے کا نام اور تاریخ پیدائش لکھیں۔":"Enter child name and date of birth.");return}
 const r=await Profiles.completeProfile({role,name:v("pName"),phone:v("pPhone"),city:v("pCity"),country:v("pCountry"),
  gender:role==="teacher"?v("pGender"):v("pGenderS"),bio:v("pBio"),wifaq:!!(document.getElementById("pWifaq")||{}).checked,edu:v("pEdu"),exp:v("pExp"),subj:v("pSubj"),time:v("pTime"),cnic:v("pCnic"),
  photo:window._photo||"",photoPerm:!!(document.getElementById("pPerm")||{}).checked,
  childName:v("pChild"),childDob:v("pDob"),childGender:v("pChildGender")});
 if(r.err)toast(r.err);
 else{toast(ur?"پروفائل بن گیا ✓":"Profile created ✓");go("learn")}},
admin(){if(!S.user||S.user.role!=="admin")return `<main><div class="card">${S.lang==="ur"?"یہ حصہ صرف منتظم کے لیے ہے":"Admins only"}</div></main>`;const db=Verify.db();return `<main><div class="row"><button class="btn ghost sm" onclick="go('settings')">${icon("back")}</button><h2 class="grow">${S.lang==="ur"?"منتظم":"Admin"}</h2></div>
 <div class="card"><h3>${S.lang==="ur"?"درخواستیں":"Requests"} (<span class="num">${Pay.requests().length}</span>)</h3>${Pay.requests().map(r=>`<div class="row"><span class="grow">${esc(r.from)} ← ${esc(r.teacher)}</span></div>`).join("")||`<p class="mut">—</p>`}</div>
 ${db.map(a=>`<div class="card"><b>${esc(a.name)}</b> <span class="pill">${a.role}</span><div class="mut small">${esc(a.email)} · ${esc(a.phone)}</div>
 <div class="chips"><button class="chip" onclick="Pay.approve('${a.id}');render()">${S.lang==="ur"?"تصدیق و رکنیت":"Verify"}</button><button class="chip" onclick="Pay.block('${a.id}',${!a.blocked});render()">${a.blocked?(S.lang==="ur"?"کھولیں":"Unblock"):(S.lang==="ur"?"بند کریں":"Block")}</button><button class="chip" onclick="Pay.unlock('${a.email}');toast('OK')">${S.lang==="ur"?"تالا کھولیں":"Unlock"}</button><button class="chip" onclick="Pay.delPhoto('${a.id}');render()">${S.lang==="ur"?"تصویر مٹائیں":"Delete photo"}</button><button class="chip" onclick="Pay.delCnic('${a.id}');render()">${S.lang==="ur"?"شناختی کوڈ مٹائیں":"Delete CNIC"}</button></div></div>`).join("")||`<div class="card">${S.lang==="ur"?"کوئی حساب نہیں":"No accounts"}</div>`}</main>`}
};

/* v45: learning reminder — checks each minute while app is open,
   notifies once a day on chosen repeat days at the saved time. */
setInterval(()=>{try{
 const ka=S.kidsAlarm;
 if(ka&&ka.on){
  const n2=new Date(),cur=String(n2.getHours()).padStart(2,"0")+":"+String(n2.getMinutes()).padStart(2,"0"),day=n2.toISOString().slice(0,10);
  if(ka.time===cur&&ka.shown!==day){S.kidsAlarm={...ka,shown:day};save();
   const nm=(S.kidsProfile&&S.kidsProfile.name)||(S.lang==="ur"?"پیارے بچے":"dear child");
   const msg=S.lang==="ur"?nm+"، آپ کی نماز کا وقت ہو گیا ہے، وضو کر کے نماز پڑھیں":nm+", it is time for your prayer, make wudu and pray";
   if("Notification" in window&&Notification.permission==="granted")new Notification(S.lang==="ur"?"نماز کا وقت ہو گیا":"Time for prayer",{body:msg,icon:"icon-192.png"});
   if("speechSynthesis" in window){const u=new SpeechSynthesisUtterance(msg);u.lang=S.lang==="ur"?"ur-PK":"en-US";u.rate=.92;speechSynthesis.speak(u)}
   toast(msg);}}
 if(!S.notif||!S.notif.daily||!("Notification" in window)||Notification.permission!=="granted")return;
 const now=new Date(),days=Array.isArray(S.reminderDays)?S.reminderDays:[0,1,2,3,4,5,6];
 if(!days.includes(now.getDay()))return;
 const hh=String(now.getHours()).padStart(2,"0"),mm=String(now.getMinutes()).padStart(2,"0");
 if((S.reminder||"07:00")!==hh+":"+mm)return;
 const today=now.toISOString().slice(0,10);if(S.reminderShown===today)return;
 S.reminderShown=today;save();
 new Notification(S.lang==="ur"?"قرآن پاک ڈیجیٹل استاد":"Quran Pak Digital Ustad",
  {body:S.lang==="ur"?"آج کا سبق پڑھنے کا وقت ہو گیا ہے":"Time for today's lesson",icon:"icon-192.png"});
}catch(e){}},30000);
