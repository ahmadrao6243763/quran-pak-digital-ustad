/* v214 — استاد کی ادائیگی: رجسٹریشن 300 روپے (پہلا مہینہ شامل)،
   پھر 500 روپے ماہانہ۔ مدت ختم ہو تو پروفائل آن لائن نظر نہیں آتا؛
   ادائیگی کی تصدیق منتظم کرتا ہے (Profiles.adminPay / adminRecord)۔
   طالب علم کے لیے سب مفت ہے۔ اصل ریکارڈ Supabase میں ہے
   (teacher_payments + teachers.paid_until)؛ نیچے والے پرانے فنکشن
   صرف مقامی آف لائن متبادل کے لیے رکھے ہیں۔ */
const Pay={
REG_FEE:300,MONTH_FEE:500,free:false,studentFree:true,
amountOk(amount,isFirst){return isFirst?amount===300
  :amount>0&&amount%500===0},
monthsFor(amount){return amount===300?1:Math.max(1,Math.round(amount/500))},
isLive(t){return!!t&&t.verification==="approved"&&t.paid_until
  &&new Date(t.paid_until)>new Date()},
approve(id){const db=Verify.db();const a=db.find(x=>x.id===id);if(a){a.verified=true;a.member=true;Verify.saveDb(db)}return!!a},
block(id,v){const db=Verify.db();const a=db.find(x=>x.id===id);if(a){a.blocked=v;Verify.saveDb(db)}},
unlock(email){Verify.clear(email)},
delPhoto(id){const db=Verify.db();const a=db.find(x=>x.id===id);if(a){a.photo="";a.photoPerm=false;Verify.saveDb(db)}},
delCnic(id){const db=Verify.db();const a=db.find(x=>x.id===id);if(a){a.cnicHash="deleted";Verify.saveDb(db)}},
requests(){try{return JSON.parse(localStorage.getItem("qpdu-requests")||"[]")}catch(e){return[]}}
};
