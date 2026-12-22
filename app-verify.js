/* حساب، تصدیق، عمر کا اصول، حفاظت — نئی فائل */
const Verify={
db(){try{return JSON.parse(localStorage.getItem("qpdu-accounts")||"[]")}catch(e){return[]}},
saveDb(a){localStorage.setItem("qpdu-accounts",JSON.stringify(a))},
async hash(s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")},
normPhone(p){p=String(p).replace(/[\s-]/g,"");if(p.startsWith("0"))p="+92"+p.slice(1);if(p.startsWith("92"))p="+"+p;return p},
lockKey(id){return "qpdu-lock-"+id.toLowerCase()},
lockLeft(id){try{const l=JSON.parse(localStorage.getItem(this.lockKey(id))||"null");if(l&&l.until>Date.now())return l.until-Date.now()}catch(e){}return 0},
fail(id){const k=this.lockKey(id);let l={n:0,until:0};try{l=JSON.parse(localStorage.getItem(k)||"null")||l}catch(e){}l.n++;if(l.n>=5)l.until=Date.now()+12*3600*1000;localStorage.setItem(k,JSON.stringify(l));return l},
clear(id){localStorage.removeItem(this.lockKey(id))},
fmtLock(ms){const h=Math.floor(ms/3600000),m=Math.ceil(ms%3600000/60000);return S.lang==="ur"?`${h} گھنٹے ${m} منٹ بعد دوبارہ کوشش کریں`:`Try again in ${h}h ${m}m`},
age(dob){const d=new Date(dob),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n<new Date(n.getFullYear(),d.getMonth(),d.getDate()))a--;return a},
visibleTeachers(list){const c=S.child;if(!c)return list;const a=this.age(c.dob);if(a<10)return list;return list.filter(x=>c.gender==="boy"?x.gender==="male":x.gender==="female")},
async register(f){
 const id=f.email.toLowerCase();const left=this.lockLeft(id);if(left)return{err:this.fmtLock(left)};
 const phone=this.normPhone(f.phone),cnicHash=await this.hash(f.cnic.replace(/\D/g,"")),passHash=await this.hash(f.password);
 const db=this.db();
 if(db.some(a=>a.phone===phone))return{err:S.lang==="ur"?"یہ موبائل نمبر پہلے سے موجود ہے":"Mobile number already exists"};
 if(db.some(a=>a.email===id))return{err:S.lang==="ur"?"یہ ای میل پہلے سے موجود ہے":"Email already exists"};
 if(db.some(a=>a.cnicHash===cnicHash))return{err:S.lang==="ur"?"یہ شناختی کارڈ پہلے سے موجود ہے":"CNIC already exists"};
 const acc={id:Date.now()+"",name:f.name,email:id,phone,cnicHash,passHash,role:f.role,gender:f.gender||"",dob:f.dob||"",city:f.city||"",photo:f.photo||"",photoPerm:!!f.photoPerm,verified:false,member:false,blocked:false,children:f.children||[],edu:f.edu||"",exp:f.exp||"",cls:f.cls||"آن لائن قرآن"};
 db.push(acc);this.saveDb(db);this.clear(id);
 if(SB){try{await SB.from("accounts").insert({name:acc.name,email:acc.email,phone:acc.phone,cnic_hash:cnicHash,role:acc.role})}catch(e){}}
 S.user={id:acc.id,name:acc.name,role:acc.role};if(acc.children[0])S.child=acc.children[0];save();return{ok:true,acc}},
async login(idRaw,password){
 const id=String(idRaw).trim().toLowerCase();const left=this.lockLeft(id);if(left)return{err:this.fmtLock(left)};
 const db=this.db(),ph=this.normPhone(idRaw),h=await this.hash(password);
 const acc=db.find(a=>(a.email===id||a.phone===ph)&&a.passHash===h);
 if(!acc){const l=this.fail(id);return{err:l.until>Date.now()?this.fmtLock(l.until-Date.now()):(S.lang==="ur"?"غلط معلومات، کوششیں باقی: ":"Wrong details, attempts left: ")+(5-l.n)}}
 if(acc.blocked)return{err:S.lang==="ur"?"حساب بند ہے، منتظم سے رابطہ کریں":"Account blocked"};
 this.clear(id);S.user={id:acc.id,name:acc.name,role:acc.role};if(acc.children&&acc.children[0])S.child=acc.children[0];save();return{ok:true,acc}},
logout(){S.user=null;S.child=null;save()},
teachers(){const real=this.db().filter(a=>a.role==="teacher"&&a.verified&&a.member&&!a.blocked).map(a=>({id:a.id,name:a.name,gender:a.gender,edu:a.edu||"حافظِ قرآن",exp:a.exp||"",cls:a.cls,photo:a.photoPerm?a.photo:"",verified:true}));
 const sample=[{id:"s1",name:"استاد احمد رضا",gender:"male",edu:"حافظِ قرآن",exp:"5 سال",cls:"آن لائن قرآن",photo:"",verified:true},{id:"s2",name:"استانی فاطمہ زہرا",gender:"female",edu:"عالمہ، حافظہ",exp:"4 سال",cls:"آن لائن قرآن",photo:"",verified:true}];
 return this.visibleTeachers([...real,...sample])},
async request(teacher){const list=this.teachers();if(!list.some(x=>x.id===teacher.id))return{err:S.lang==="ur"?"یہ استاد اس بچے کے لیے دستیاب نہیں":"Not available for this child"};
 const reqs=JSON.parse(localStorage.getItem("qpdu-requests")||"[]");reqs.push({id:Date.now(),from:S.user?S.user.name:t("guest"),teacher:teacher.name,at:new Date().toISOString()});localStorage.setItem("qpdu-requests",JSON.stringify(reqs));
 if(SB){try{await SB.from("requests").insert({message:"request to "+teacher.name})}catch(e){}}return{ok:true}}
};
function compressPhoto(file,cb){const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement("canvas");const sc=Math.min(1,512/img.width);c.width=img.width*sc;c.height=img.height*sc;c.getContext("2d").drawImage(img,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.82))};img.src=r.result};r.readAsDataURL(file)}
