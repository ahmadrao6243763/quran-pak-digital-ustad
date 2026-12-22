/* رکنیت — سب مفت، منتظم کی منظوری — نئی فائل */
const Pay={
free:true,
approve(id){const db=Verify.db();const a=db.find(x=>x.id===id);if(a){a.verified=true;a.member=true;Verify.saveDb(db)}return!!a},
block(id,v){const db=Verify.db();const a=db.find(x=>x.id===id);if(a){a.blocked=v;Verify.saveDb(db)}},
unlock(email){Verify.clear(email)},
delPhoto(id){const db=Verify.db();const a=db.find(x=>x.id===id);if(a){a.photo="";a.photoPerm=false;Verify.saveDb(db)}},
delCnic(id){const db=Verify.db();const a=db.find(x=>x.id===id);if(a){a.cnicHash="deleted";Verify.saveDb(db)}},
requests(){try{return JSON.parse(localStorage.getItem("qpdu-requests")||"[]")}catch(e){return[]}}
};
