/* app-verify.js — accounts, profiles, uniqueness, child age rule, security.
   One account per phone / email / CNIC. CNIC is stored ONLY as SHA-256 hash.
   Security: 5 failed attempts -> 12-hour lock (server RPC when Supabase is
   configured; same rule enforced locally until then). */
const DB = {
  get accounts() { return store.get("accounts", []); },
  set accounts(v) { store.set("accounts", v); },
  get teachers() { return store.get("teachers", SAMPLE_TEACHERS); },
  set teachers(v) { store.set("teachers", v); },
  get requests() { return store.get("requests", []); },
  set requests(v) { store.set("requests", v); },
  get attempts() { return store.get("attempts", {}); },
  set attempts(v) { store.set("attempts", v); }
};
const SAMPLE_TEACHERS = [
  { id: "sample1", sample: true, name: "استاد احمد رضا", gender: "male", education: "حافظِ قرآن", experience: "5 سال", className: "آن لائن قرآن", photo: "", photoPermission: false, photoApproved: false, verification: "approved", membership: "active" },
  { id: "sample2", sample: true, name: "استانی فاطمہ زہرا", gender: "female", education: "عالمہ، حافظہ", experience: "4 سال", className: "آن لائن قرآن", photo: "", photoPermission: false, photoApproved: false, verification: "approved", membership: "active" }
];
let me = store.get("session", null);
async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
const normPhone = p => { let d = String(p || "").replace(/\D/g, ""); if (d.startsWith("92")) d = "0" + d.slice(2); return d; };
const normEmail = e => String(e || "").trim().toLowerCase();
const normCnic = c => String(c || "").replace(/\D/g, "");
function ageFromDob(dob) {
  const d = new Date(dob), now = new Date();
  let a = now.getFullYear() - d.getFullYear();
  if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) a--;
  return a;
}
/* Exact child-safety rule: boys 10+ male teachers only, girls 10+ female
   only, under 10 both. Applied here and again in Supabase (schema RPC). */
function allowedTeacherGender(child) {
  if (!child) return null;
  return ageFromDob(child.dob) >= 10 ? child.gender : null;
}
function visibleTeachers() {
  const child = activeChild();
  const only = allowedTeacherGender(child);
  return DB.teachers.filter(x => x.verification === "approved" && x.membership === "active" && (!only || x.gender === only));
}
function activeChild() {
  if (!me) return null;
  const acc = DB.accounts.find(a => a.id === me.id);
  if (!acc || !acc.children || !acc.children.length) return null;
  return acc.children.find(c => c.id === acc.activeChildId) || acc.children[0];
}

/* --- attempt lockout: 5 failures -> 12 hours --- */
async function attemptKeys(kind, ids) {
  const keys = [];
  for (const [type, value] of Object.entries(ids)) {
    if (value) keys.push(await sha256(`${kind}:${type}:${value}`));
  }
  return keys;
}
async function checkLock(kind, ids) {
  const keys = await attemptKeys(kind, ids);
  if (SB) {
    try {
      const { data } = await SB.rpc("check_lock", { p_keys: keys });
      if (data && data.locked) return data;
    } catch (e) { /* fall through to local rule */ }
  }
  const all = DB.attempts;
  for (const k of keys) {
    const a = all[k];
    if (a && a.lockUntil && a.lockUntil > Date.now())
      return { locked: true, remainingMs: a.lockUntil - Date.now() };
  }
  return { locked: false };
}
async function recordFail(kind, ids) {
  const keys = await attemptKeys(kind, ids);
  if (SB) { try { await SB.rpc("record_fail", { p_kind: kind, p_keys: keys }); } catch (e) {} }
  const all = DB.attempts;
  let locked = false;
  for (const k of keys) {
    const a = all[k] || { attempts: 0, lockUntil: 0 };
    a.attempts++;
    if (a.attempts >= 5) { a.lockUntil = Date.now() + 12 * 3600 * 1000; locked = true; }
    all[k] = a;
  }
  DB.attempts = all;
  return locked;
}
async function clearAttempts(kind, ids) {
  const keys = await attemptKeys(kind, ids);
  if (SB) { try { await SB.rpc("clear_attempts", { p_keys: keys }); } catch (e) {} }
  const all = DB.attempts;
  keys.forEach(k => delete all[k]);
  DB.attempts = all;
}
function lockMessage(remainingMs) {
  const h = Math.floor(remainingMs / 3600000), m = Math.ceil((remainingMs % 3600000) / 60000);
  return t(`بہت زیادہ کوششیں ہو گئی ہیں۔ ${h} گھنٹے ${m} منٹ کے بعد دوبارہ کوشش کریں۔`,
           `Too many attempts. Try again after ${h}h ${m}m.`);
}

/* --- registration / login --- */
async function registerAccount(form) {
  const ids = { phone: normPhone(form.phone), email: normEmail(form.email), cnic: normCnic(form.cnic) };
  const lock = await checkLock("register", ids);
  if (lock.locked) throw new Error(lockMessage(lock.remainingMs || 12 * 3600000));
  const fail = async msg => { await recordFail("register", ids); throw new Error(msg); };
  if (!/^03\d{9}$/.test(ids.phone)) await fail(t("درست موبائل نمبر لکھیں (03xxxxxxxxx)", "Enter a valid mobile number"));
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ids.email)) await fail(t("درست ای میل لکھیں", "Enter a valid email"));
  if (form.cnic && ids.cnic.length !== 13) await fail(t("شناختی کارڈ نمبر 13 ہندسوں کا ہونا چاہیے", "CNIC must be 13 digits"));
  if (!form.password || form.password.length < 6) await fail(t("پاس ورڈ کم از کم 6 حروف کا ہو", "Password must be at least 6 characters"));
  const cnicHash = ids.cnic ? await sha256("cnic:" + ids.cnic) : "";
  const accounts = DB.accounts;
  if (accounts.some(a => a.phone === ids.phone)) await fail(t("اس موبائل نمبر سے حساب پہلے سے موجود ہے", "An account already exists with this mobile number"));
  if (accounts.some(a => a.email === ids.email)) await fail(t("اس ای میل سے حساب پہلے سے موجود ہے", "An account already exists with this email"));
  if (cnicHash && accounts.some(a => a.cnicHash === cnicHash)) await fail(t("اس شناختی کارڈ سے حساب پہلے سے موجود ہے", "An account already exists with this CNIC"));
  const acc = {
    id: "u" + Date.now().toString(36), role: form.role, name: form.name.trim(),
    gender: form.gender, phone: ids.phone, email: ids.email, cnicHash,
    passHash: await sha256("pw:" + form.password), status: "active",
    children: [], activeChildId: null, createdAt: new Date().toISOString()
  };
  if (form.role === "student" && form.childName) {
    const child = { id: "c" + Date.now().toString(36), name: form.childName.trim(), gender: form.childGender, dob: form.childDob, guardianConfirmed: !!form.guardian };
    if (!child.dob) await fail(t("بچے کی تاریخِ پیدائش لکھیں", "Enter the child's date of birth"));
    if (ageFromDob(child.dob) < 18 && !child.guardianConfirmed)
      await fail(t("18 سال سے کم عمر کے لیے سرپرست کی تصدیق ضروری ہے", "Guardian confirmation is required under 18"));
    acc.children.push(child); acc.activeChildId = child.id;
  }
  accounts.push(acc); DB.accounts = accounts;
  if (form.role === "teacher") {
    const teachers = DB.teachers;
    teachers.push({
      id: "t" + Date.now().toString(36), accountId: acc.id, name: acc.name, gender: acc.gender,
      education: form.education || "", experience: form.experience || "", className: form.className || "آن لائن قرآن",
      certificate: form.certificate || "", photo: form.photo || "",
      photoPermission: !!form.photoPermission, photoApproved: false,
      verification: "pending", membership: "pending"
    });
    DB.teachers = teachers;
  }
  if (SB) { // mirror to Supabase; unique constraints are the final guard
    const { error } = await SB.from("accounts").insert({
      role: acc.role, username: acc.email, name: acc.name, gender: acc.gender,
      email: acc.email, phone: acc.phone, cnic_hash: cnicHash || null,
      guardian_confirmed: !!(acc.children[0] && acc.children[0].guardianConfirmed)
    });
    if (error && error.code === "23505") throw new Error(t("یہ نمبر/ای میل/شناختی کارڈ پہلے سے موجود ہے", "This phone/email/CNIC already exists"));
  }
  await clearAttempts("register", ids);
  me = { id: acc.id, name: acc.name, role: acc.role };
  store.set("session", me);
  return acc;
}
async function loginAccount(identifier, password) {
  const ids = { phone: normPhone(identifier), email: normEmail(identifier) };
  const lock = await checkLock("login", ids);
  if (lock.locked) throw new Error(lockMessage(lock.remainingMs || 12 * 3600000));
  const acc = DB.accounts.find(a => a.phone === ids.phone || a.email === ids.email);
  const ok = acc && acc.status === "active" && acc.passHash === await sha256("pw:" + password);
  if (!ok) {
    const locked = await recordFail("login", ids);
    throw new Error(locked ? lockMessage(12 * 3600000)
      : t("نمبر/ای میل یا پاس ورڈ درست نہیں۔ پانچ غلط کوششوں پر 12 گھنٹے کا تالا لگ جائے گا۔",
          "Wrong number/email or password. Five wrong attempts lock for 12 hours."));
  }
  await clearAttempts("login", ids);
  me = { id: acc.id, name: acc.name, role: acc.role };
  store.set("session", me);
  return acc;
}
function logout() { me = null; store.set("session", null); go("learn", "home"); }

/* Teacher photo: compress to max 512px JPEG before storing/uploading. */
function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return reject(new Error(t("صرف JPG، PNG یا WEBP تصویر قبول ہے", "Only JPG, PNG or WEBP")));
    if (file.size > 5 * 1024 * 1024) return reject(new Error(t("تصویر 5 MB سے چھوٹی ہو", "Photo must be under 5 MB")));
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 512 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}
async function sendRequest(teacherId, message) {
  if (!me) throw new Error(t("پہلے حساب بنائیں یا داخل ہوں", "Create an account or sign in first"));
  const teacher = DB.teachers.find(x => x.id === teacherId);
  const child = activeChild();
  const only = allowedTeacherGender(child);
  if (only && teacher.gender !== only)
    throw new Error(t("عمر کے اصول کے مطابق یہ استاد منتخب نہیں ہو سکتا", "This teacher cannot be selected under the age rule"));
  const reqs = DB.requests;
  if (reqs.some(r => r.studentId === me.id && r.teacherId === teacherId && r.status === "pending"))
    throw new Error(t("اس استاد کو آپ کی درخواست پہلے سے کھلی ہے", "A request to this teacher is already open"));
  reqs.push({ id: "r" + Date.now().toString(36), studentId: me.id, studentName: me.name,
    childName: child ? child.name : "", teacherId, teacherName: teacher.name,
    message: message || "", status: "pending", createdAt: new Date().toISOString() });
  DB.requests = reqs;
  if (SB) { try { await SB.from("requests").insert({ message: message || "" }); } catch (e) {} }
}
