/* app-pay.js — membership status. Everything is FREE for now (Ali's rule):
   no Pro, no ads, no fee, no trial. Admin approves teacher membership;
   only approved + active teachers are visible to students. No payment
   numbers or account details are stored in this file. */
const MEMBERSHIP = {
  pending: ["جانچ میں", "Under review"],
  active: ["فعال ✅", "Active ✅"],
  rejected: ["منظور نہیں", "Not approved"]
};
function membershipLabel(status) {
  const m = MEMBERSHIP[status] || MEMBERSHIP.pending;
  return t(m[0], m[1]);
}
function myTeacher() {
  if (!me) return null;
  return DB.teachers.find(x => x.accountId === me.id) || null;
}
function membershipCard() {
  const teacher = myTeacher();
  if (!teacher) return "";
  return `<div class="card"><h3>${t("رکنیت", "Membership")}</h3>
    <p>${t("سب کچھ مفت ہے۔ کوئی فیس نہیں۔", "Everything is free. No fee.")}</p>
    <p>${t("تصدیق", "Verification")}: <b>${esc(teacher.verification)}</b> ·
       ${t("رکنیت", "Membership")}: <b>${esc(membershipLabel(teacher.membership))}</b></p>
    <p class="muted">${t("منظوری کے بعد آپ کی پروفائل طلبہ کو نظر آئے گی۔",
                         "After approval your profile becomes visible to students.")}</p></div>`;
}
/* Admin actions (called from admin panel in app-views.js). */
function adminSetTeacher(id, patch) {
  const teachers = DB.teachers;
  const teacher = teachers.find(x => x.id === id);
  if (!teacher) return;
  Object.assign(teacher, patch);
  DB.teachers = teachers;
  if (SB) { try { SB.from("teachers").update(patch).eq("id", id); } catch (e) {} }
}
function adminDeletePhoto(id) { adminSetTeacher(id, { photo: "", photoApproved: false }); }
function adminDeleteId(accountId) {
  const accounts = DB.accounts;
  const acc = accounts.find(a => a.id === accountId);
  if (acc) { acc.cnicHash = ""; DB.accounts = accounts; }
}
function adminUnlockAll() { DB.attempts = {}; }
