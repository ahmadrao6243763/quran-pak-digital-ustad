/* v218 — استاد فہرست: لمبے لیٹے کارڈ، صرف تصویر+نام+«دیکھیں»؛ دیکھیں پر مکمل پروفائل (نمونہ تصویر جیسی، دن/رات)۔ صرف تصدیق شدہ + آن لائن (مدت باقی) استاد۔
   v217 — Ali old teacher/student/admin system merged: sanad, CNIC, verification card, Wifaq, bio, photo approval, receipt, reports, docs-delete, admin 7 sections. Signup order unchanged.
   v216 — منتظم پینل: اکاؤنٹ کھلتے ہی is_admin تازہ چیک، غلطی چھپی نہیں رہتی، «منتظم چیک کریں» بٹن۔
   v215 — سائن اپ پہلے (صرف ای میل+پاس ورڈ)، تصدیق کے بعد پروفائل: اوپر پڑھنے والا / پڑھانے والا، الگ الگ خانے۔
   v214 — استاد + طالب علم پروفائل، درخواست، ادائیگی، ویڈیو کلاس
   اصل نظام Supabase میں ہے (supabase-schema.sql v214): درخواست پہلے
   منتظم کے پاس، پھر استاد کے پاس؛ قبول ہونے پر ہی نمبر دونوں کو نظر
   آتے ہیں، اس سے پہلے دھندلے۔ بچوں کے نمبر کبھی نظر نہیں آتے۔
   استاد: رجسٹریشن 300 روپے (پہلا مہینہ شامل)، پھر 500 روپے ماہانہ؛
   مدت ختم ہو تو پروفائل آن لائن نظر نہیں آتا۔ */
const Profiles={
REG_FEE:300,MONTH_FEE:500,CLASS_MIN:30,needsProfile:false,authEmail:"",setupRole:"student",
D:{teachers:null,myReq:null,inbox:null,classes:null,profile:null,
   adminQ:null,adminT:null,adminP:null,adminS:null,browse:null,filter:"all",openId:null,loadedFor:"",profileErr:""},_refreshing:false,_lastCheck:0,
ur(){return S.lang==="ur"},
L(ur,en){return this.ur()?ur:en},
status(s){const m={
 pending_admin:["منتظم کی منظوری باقی ہے","Waiting for admin approval"],
 pending_teacher:["منتظم نے منظور کر لیا — استاد کا جواب باقی ہے","Admin approved — waiting for teacher"],
 accepted:["قبول ہو گئی ✓","Accepted ✓"],
 rejected_admin:["منتظم نے منظور نہیں کیا","Not approved by admin"],
 rejected_teacher:["استاد نے قبول نہیں کیا","Teacher declined"],
 cancelled:["منسوخ کر دی گئی","Cancelled"],
 pending:["ادائیگی کی تصدیق باقی ہے","Payment confirmation pending"],
 confirmed:["ادائیگی تصدیق شدہ ✓","Payment confirmed ✓"],
 rejected:["ادائیگی منظور نہیں ہوئی","Payment not approved"]};
 const x=m[s]||[s,s];return this.ur()?x[0]:x[1]},
childId(){const c=S.child;return c&&/^\d+$/.test(String(c.id||""))?+c.id:null},
async rpc(fn,args){if(!SB)throw new Error("offline");
 const{data,error}=await SB.rpc(fn,args||{});if(error)throw error;return data},
err(e){const m=String(e&&e.message||e||"");
 if(/age\/gender/.test(m))return this.L("10 سال یا اس سے بڑے لڑکے کے لیے مرد استاد اور لڑکی کے لیے استانی ہی منتخب ہو سکتی ہے۔","Age rule: 10+ boy — male teacher; 10+ girl — lady teacher.");
 if(/login required|JWT|not authenticated/i.test(m))return this.L("پہلے حساب میں داخل ہوں۔","Please sign in first.");
 if(/teacher not available/.test(m))return this.L("یہ استاد اس وقت دستیاب نہیں (مدت ختم یا تصدیق باقی)۔","Teacher not available right now.");
 if(/first payment/.test(m))return this.L("پہلی ادائیگی 300 روپے رجسٹریشن ہے (پہلا مہینہ شامل)۔","First payment is Rs300 registration (first month included).");
 if(/already|duplicate|unique/i.test(m))return this.L("یہ پہلے سے موجود ہے — درخواست پہلے ہی بھیجی جا چکی ہے۔","Already exists — request already sent.");
 return this.L("انٹرنیٹ یا سرور کا مسئلہ ہے، دوبارہ کوشش کریں۔","Network/server problem, please retry.")+" ("+m.slice(0,90)+")"},

/* ---------- حساب: مرحلہ 1 سائن اپ (صرف ای میل+پاس ورڈ) ----------
   مرحلہ 2 ای میل لنک سے تصدیق، مرحلہ 3 پروفائل (پڑھنے والا/پڑھانے والا)۔
   پروفائل کا ڈیٹا سائن اپ کے ساتھ نہیں جاتا، اس لیے تصدیق کے بعد بھی
   کچھ ضائع نہیں ہوتا — داخل ہوتے ہی پروفائل والا صفحہ کھلتا ہے۔ */
async signup(email,password){
 email=String(email||"").trim().toLowerCase();
 if(!/@/.test(email)||String(password||"").length<6)
  return{err:this.L("ای میل لکھیں اور پاس ورڈ کم از کم 6 حروف کا رکھیں۔","Enter email and a password of at least 6 characters.")};
 if(!SB)return{err:this.L("سائن اپ کے لیے انٹرنیٹ چاہیے۔","Internet is needed to sign up.")};
 try{
  const{data,error}=await SB.auth.signUp({email,password,
   options:{emailRedirectTo:location.origin+location.pathname}});
  if(error)throw error;
  this.authEmail=email;
  if(data.session){this.needsProfile=true;return{ok:true,needProfile:true}}
  return{ok:true,confirm:true};
 }catch(e){if(/already registered|already exists/i.test(e.message||""))
   return{err:this.L("یہ ای میل پہلے سے موجود ہے — نیچے سے داخل ہوں۔","Email already registered — sign in below.")};
  return{err:this.err(e)}}},
/* مرحلہ 3: پروفائل مکمل کرنا — قسم کے حساب سے الگ خانے */
async completeProfile(f){
 if(!SB)return{err:this.L("انٹرنیٹ چاہیے۔","Internet needed.")};
 try{
  const{data}=await SB.auth.getSession();
  const email=(data&&data.session&&data.session.user.email)||this.authEmail||f.email||"";
  const cnicHash=f.cnic?await Verify.hash(f.cnic.replace(/\D/g,"")):"";
  await this.rpc("register_account",{p:{role:f.role,name:f.name,gender:f.gender||"male",
    email,phone:Verify.normPhone(f.phone),cnic_hash:cnicHash,
    city:f.city||"",country:f.country||"Pakistan",
    education:f.role==="teacher"?(f.edu||""):"",
    experience:f.role==="teacher"?(f.exp||""):"",
    subjects:f.role==="teacher"?(f.subj||""):"",
    class_time:f.role==="teacher"?(f.time||""):"",
    photo_url:f.role==="teacher"?(f.photo||""):"",
    photo_permission:f.role==="teacher"&&!!f.photoPerm,
    bio:f.role==="teacher"?(f.bio||""):"",wifaq_registered:f.role==="teacher"&&!!f.wifaq,
    child_name:f.role==="student"?(f.childName||""):"",
    child_dob:f.role==="student"?(f.childDob||""):"",
    child_gender:f.role==="student"?(f.childGender||""):""}});
  this.needsProfile=false;
  if(f.role==="teacher"&&f.cnic){try{await this.rpc("submit_cnic",{num:f.cnic})}catch(e){}}
  await this.refreshProfile();
  return S.user?{ok:true}:{err:this.L("پروفائل محفوظ نہیں ہوا، دوبارہ کوشش کریں۔","Profile not saved, please retry.")};
 }catch(e){return{err:this.err(e)}}},
async login(idRaw,password){
 if(SB&&/@/.test(idRaw)){try{
  const{error}=await SB.auth.signInWithPassword(
    {email:idRaw.trim().toLowerCase(),password});
  if(error)throw error;
  this.authEmail=idRaw.trim().toLowerCase();
  await this.refreshProfile();
  if(!S.user){this.needsProfile=true;return{ok:true,needProfile:true}}
  this.needsProfile=false;return{ok:true};
 }catch(e){if(/email not confirmed/i.test(e.message||""))
   return{err:this.L("پہلے ای میل پر آیا تصدیقی لنک دبائیں، پھر داخل ہوں۔","Confirm via the email link first, then sign in.")};
  const r=await Verify.login(idRaw,password);
   if(r.ok)return r;return{err:this.err(e)}}}
 return Verify.login(idRaw,password)},
async refreshProfile(){
 if(this._refreshing)return this.D.profile;
 this._refreshing=true;this._lastCheck=Date.now();
 try{const p=await this.rpc("my_profile");this.D.profileErr="";
  if(p&&p.account){const a=p.account;
   S.user={id:String(a.id),accountId:a.id,name:a.name,role:a.role,
     email:a.email||"",phone:a.phone||"",city:a.city||"",country:a.country||"",
     isAdmin:!!p.is_admin,teacherId:p.teacher?p.teacher.id:null};
   const ch=(p.children||[])[0];
   if(ch)S.child={id:ch.id,name:ch.name,dob:ch.dob,
     gender:ch.gender==="female"?"girl":"boy",seeking:!!ch.seeking_teacher};
   this.D.profile=p;this.needsProfile=false;save();return p}
  if(p&&S.user){S.user.isAdmin=!!p.is_admin;save()}
  return p||null;
 }catch(e){this.D.profileErr=this.err(e);return null}
 finally{this._refreshing=false}},
async recheckAdmin(){await this.refreshProfile();
 if(typeof render==="function")render();
 toast(this.D.profileErr?this.D.profileErr
  :(S.user&&S.user.isAdmin)
   ?this.L("منتظم پینل چالو ہے ✓","Admin panel is active ✓")
   :this.L("ابھی منتظم نہیں بنے — Supabase میں admin-fix.sql چلا کر پھر یہ بٹن دبائیں۔","Not admin yet — run admin-fix.sql in Supabase, then tap this again."))},
async restore(){if(!SB)return;try{
  const{data}=await SB.auth.getSession();
  if(data&&data.session){this.authEmail=data.session.user.email||"";
   const p=await this.refreshProfile();
   if(!p||!p.account)this.needsProfile=true;
   if(typeof render==="function")render()}}catch(e){}},
async logout(){try{if(SB)await SB.auth.signOut()}catch(e){}
 this.needsProfile=false;this.authEmail="";
 this.D={teachers:null,myReq:null,inbox:null,classes:null,profile:null,
   adminQ:null,adminT:null,adminP:null,adminS:null,browse:null,filter:"all",openId:null,loadedFor:"",profileErr:""};
 Verify.logout()},

/* ---------- ڈیٹا لوڈ ---------- */
async load(view){
 try{
  if(view==="teachers")this.D.teachers=
    await this.rpc("visible_teachers",{p_child_id:this.childId()});
  if(view==="myRequests"){this.D.myReq=await this.rpc("my_requests");
    this.D.classes=await this.rpc("my_classes")}
  if(view==="teacherDash"){await this.refreshProfile();
    this.D.inbox=await this.rpc("teacher_inbox");
    this.D.classes=await this.rpc("my_classes");
    try{this.D.browse=await this.rpc("teacher_browse_children")}catch(e){this.D.browse=[]}}
  if(view==="admin"){try{this.D.adminS=await this.rpc("admin_sections")}catch(e){this.D.adminS=null;this.D.loadErr=this.err(e)}
    this.D.adminQ=await this.rpc("admin_queue");
    this.D.adminT=await this.rpc("admin_teachers");
    this.D.adminP=await this.rpc("admin_payments")}
 }catch(e){this.D.loadErr=this.err(e)}
 if(route.view===view)render()},
after(view){
 if((view==="account"||view==="admin")&&SB&&S.user&&!this._refreshing
    &&Date.now()-this._lastCheck>8000){
  const was=!!S.user.isAdmin;
  this.refreshProfile().then(()=>{if(route.view===view
    &&(!!(S.user&&S.user.isAdmin)!==was||this.D.profileErr))render()})}
 if(!["teachers","myRequests","teacherDash","admin"].includes(view))this.D.loadedFor="";
 if(["teachers","myRequests","teacherDash","admin"].includes(view)
    &&this.D.loadedFor!==view+":"+(S.user?S.user.id:"")+":"+(this.childId()||"")){
  this.D.loadedFor=view+":"+(S.user?S.user.id:"")+":"+(this.childId()||"");
  if(SB)this.load(view)}},

/* ---------- استاد فہرست (طالب علم دیکھتا ہے) ---------- */
blurPhone(){return `<span class="blurphone" dir="ltr">03•• •••••••</span>
 <span class="mut small">${this.L("نمبر درخواست قبول ہونے پر نظر آئے گا","Number shown after request is accepted")}</span>`},
teacherPhoto(x){
 const fem=x.gender==="female";
 return `<span class="tphoto2"><span class="avatar">${x.photo_url?`<img src="${esc(x.photo_url)}" alt="">`:fem?femaleAvatar():artImg("teacher")}</span>
 <span class="tick" title="${this.L("تصدیق شدہ","Verified")}">${icon("check")}</span></span>`},
/* فہرست کا کارڈ: لمبا لیٹا ہوا، صرف تصویر + نام + چھوٹا «دیکھیں» بٹن */
teacherCard(x){
 return `<div class="tlist-card">${this.teacherPhoto(x)}
 <b class="tlist-name">${esc(x.name)}</b>
 <button class="tlist-view" onclick="Profiles.viewTeacher(${+x.id})">${this.L("دیکھیں","View")}</button></div>`},
viewTeacher(id){this.D.openId=+id;render();window.scrollTo(0,0)},
closeTeacher(){this.D.openId=null;render();window.scrollTo(0,0)},
videoInfo(id){
 const ok=(this.D.myReq||[]).some(r=>+r.teacher_id===+id&&r.status==="accepted");
 if(ok){go("settings","myRequests");return}
 toast(this.L("ویڈیو کلاس درخواست قبول ہونے کے بعد اسی ویب سائٹ پر کھلے گی۔","Video class opens on this site after your request is accepted."))},
/* مکمل پروفائل — نمونہ تصویر جیسی، دن اور رات دونوں میں */
teacherProfileHTML(x){
 const fem=x.gender==="female";
 const exp=String(x.experience||"").trim();
 const expTxt=!exp?"—":(/^\d+$/.test(exp)?exp+" "+this.L("سال","years"):exp);
 const place=[x.city,x.country||"Pakistan"].filter(Boolean).join(this.ur()?"، ":", ");
 const subs=String(x.subjects||"").split(/[,،\/]/).map(v=>v.trim()).filter(Boolean);
 const box=(label,val)=>`<div class="tprof-box"><span>${label}</span><b>${esc(val||"—")}</b></div>`;
 return `<main class="tprof-page">
 <div class="row"><button class="btn ghost sm" onclick="Profiles.closeTeacher()">${icon("back")}</button>
 <h2 class="grow tprof-title">${this.L("استاد تلاش کریں","Find a Teacher")}</h2><span style="width:44px"></span></div>
 <div class="tprof-card">
  <div class="tprof-photo">${this.teacherPhoto(x)}</div>
  <h3 class="tprof-name">${esc(x.name)}</h3>
  <div class="tprof-badge">${x.wifaq_registered
    ?this.L("وفاق المدارس رجسٹرڈ، تصدیق شدہ","Wifaq registered, verified")
    :this.L(fem?"تصدیق شدہ استانی":"تصدیق شدہ استاد","Verified teacher")}</div>
  <div class="tprof-grid">
   ${box(this.L("تعلیم","Education"),x.education||(fem?"عالمہ، حافظہ":"حافظِ قرآن"))}
   ${box(this.L("تجربہ","Experience"),expTxt)}
   ${box(this.L("کلاس کا وقت","Class time"),x.class_time||this.L("استاد طے کرے گا","Set by teacher"))}
   ${box(this.L("شہر، ملک","City, country"),place)}
  </div>
  ${subs.length?`<div class="tprof-subs"><span class="tprof-subs-label">${this.L("مضامین:","Subjects:")}</span>
   <div class="tprof-chips">${subs.map(v=>`<span>${esc(v)}</span>`).join("")}</div></div>`:""}
  ${x.bio?`<p class="tprof-bio">${esc(x.bio)}</p>`:""}
  <div class="tprof-phone">${this.L("موبائل نمبر چھپا ہوا ہے، قبول ہونے کے بعد نظر آئے گا","Mobile number is hidden — shown after acceptance")}</div>
 </div>
 <div class="tprof-actions">
  <button class="tprof-req" onclick="Profiles.request(${+x.id})">${this.L("ریکویسٹ بھیجیں","Send request")}</button>
  <button class="tprof-video" onclick="Profiles.videoInfo(${+x.id})">${this.L("ویڈیو کلاس","Video class")}</button>
 </div>
 <button class="tprof-report" onclick="Profiles.report(${+x.id})">${this.L("رپورٹ","Report")}</button>
 </main>`},
listHTML(){
 /* «دیکھیں» دبایا ہو تو مکمل پروفائل، ورنہ صرف لمبے کارڈوں کی فہرست */
 if(this.D.openId&&this.D.teachers){
  const open=this.D.teachers.find(x=>+x.id===+this.D.openId);
  if(open)return this.teacherProfileHTML(open);
  this.D.openId=null}
 const head=`<main class="tlist-page"><div class="row"><button class="btn ghost sm" onclick="go('settings')">${icon("back")}</button>
 <h2 class="grow tprof-title">${this.L("استاد تلاش کریں","Find a Teacher")}</h2><span style="width:44px"></span></div>
 ${S.child?`<p class="mut small" style="text-align:center">${esc(S.child.name)} · <span class="num">${Verify.age(S.child.dob)}</span> ${this.L("سال","years")} — ${this.L("10 سال سے کم بچے کے لیے تمام استاد؛ 10 سال یا بڑے لڑکے کے لیے مرد استاد، لڑکی کے لیے استانی۔","Under 10: all teachers; 10+ boy: male, girl: lady teacher.")}</p>`:""}
 <div class="chips" style="justify-content:center"><button class="chip" onclick="go('settings','myRequests')">${this.L("میری درخواستیں","My requests")}</button>
 ${S.user&&S.user.role==="teacher"?`<button class="chip" onclick="go('settings','teacherDash')">${this.L("استاد ڈیش بورڈ","Teacher dashboard")}</button>`:""}
 ${S.user&&S.user.isAdmin?`<button class="chip" onclick="go('settings','admin')">${this.L("منتظم","Admin")}</button>`:""}</div>`;
 const filt=`<div class="tlist-filter">${[["all",this.L("سب اساتذہ","All")],["male",this.L("مرد استاد","Male")],["female",this.L("خواتین اساتذہ","Lady")]]
  .map(([k,l])=>`<button class="chip ${this.D.filter===k?"on":""}" onclick="Profiles.D.filter='${k}';render()">${l}</button>`).join("")}</div>`;
 if(!SB)return head+`<div class="card" style="text-align:center">${this.L("استاد دیکھنے کے لیے انٹرنیٹ چاہیے۔","Internet is needed to see teachers.")}</div></main>`;
 if(this.D.teachers===null&&!this.D.loadErr)
  return head+filt+`<div class="card" style="text-align:center">${this.L("استاد لوڈ ہو رہے ہیں…","Loading teachers…")}</div></main>`;
 /* صرف تصدیق شدہ اور آن لائن استاد آتے ہیں (ڈیٹا بیس: verification approved + مدت باقی)؛ نمونہ پروفائل نہیں */
 const all=this.D.teachers||[];
 const list=all.filter(x=>this.D.filter==="all"||x.gender===this.D.filter);
 return head+filt+(this.D.loadErr?`<div class="card">${esc(this.D.loadErr)}</div>`:"")
  +(list.length?`<div class="tlist">${list.map(x=>this.teacherCard(x)).join("")}</div>`
    :`<div class="card" style="text-align:center">${this.L("اس وقت کوئی تصدیق شدہ استاد آن لائن نہیں۔ استاد کی مدت ختم ہو جائے تو پروفائل نظر نہیں آتا۔","No verified teacher online right now.")}</div>`)
  +`</main>`},
async report(teacherId){
 if(!teacherId||!S.user){toast(this.L("پہلے داخل ہوں۔","Sign in first."));return}
 const m=prompt(this.L("رپورٹ کی وجہ لکھیں:","Reason for report:"));if(!m)return;
 try{await this.rpc("submit_report",{p_teacher_id:teacherId,p_reason:m});
  toast(this.L("رپورٹ ہماری ٹیم کو بھیج دی گئی۔","Report sent to our team."))}catch(e){toast(this.err(e))}},
async request(teacherId){
 if(!teacherId){toast(this.L("یہ نمونہ پروفائل ہے — اصل استاد آنے پر درخواست جائے گی۔","Sample profile — request opens with real teachers."));return}
 if(!S.user){toast(this.L("پہلے حساب بنائیں / داخل ہوں، پھر درخواست بھیجیں۔","Create account / sign in first."));go("settings","account");return}
 const msg=prompt(this.L("استاد کے لیے مختصر پیغام (کون سی سورت، کون سا وقت):","Short message for teacher (which surah, what time):"));
  if(msg===null)return;
  try{await this.rpc("create_request",{p_teacher_id:teacherId,
   p_child_id:this.childId(),p_message:msg});
  this.D.loadedFor="";toast(this.L("درخواست بھیج دی گئی — پہلے منتظم منظور کرے گا، پھر استاد۔","Request sent — admin approves first, then teacher."));
  go("settings","myRequests");
 }catch(e){toast(this.err(e))}},

/* ---------- میری درخواستیں + کلاسیں (طالب علم) ---------- */
classRows(){
 const cs=this.D.classes||[];if(!cs.length)return"";
 return `<div class="card"><h3>${this.L("ویڈیو کلاسیں (30 منٹ)","Video classes (30 min)")}</h3>`
 +cs.map(c=>`<div class="row"><span class="grow"><b>${esc(c.teacher_name||c.student_name||"")}</b>
   ${c.child_name?"· "+esc(c.child_name):""}<br><span class="mut small">${new Date(c.starts_at).toLocaleString(this.ur()?"ur-PK":"en-GB")}</span></span>
   ${c.room_name?`<button class="btn sm" onclick="Profiles.joinClass('${esc(c.room_name)}')">${this.L("کلاس میں داخل ہوں","Join class")}</button>`
     :`<span class="mut small">${this.L("وقت پر بٹن کھلے گا","Join opens at class time")}</span>`}</div>`).join("")
 +`</div>`},
myRequestsHTML(){
 const head=`<main><div class="row"><button class="btn ghost sm" onclick="go('settings','teachers')">${icon("back")}</button>
 <h2 class="grow" style="text-align:center">${this.L("میری درخواستیں","My Requests")}</h2></div>`;
 if(!S.user)return head+`<div class="card">${this.L("پہلے داخل ہوں۔","Sign in first.")}
   <p><button class="btn big" onclick="go('settings','account')">${this.L("داخل ہوں","Sign in")}</button></p></div></main>`;
 if(this.D.myReq===null)return head+`<div class="card">${this.L("لوڈ ہو رہا ہے…","Loading…")}</div></main>`;
 const list=this.D.myReq||[];
 return head+this.classRows()
 +(list.length?list.map(r=>`<div class="card"><b>${esc(r.teacher_name)}</b>
   <span class="pill">${this.status(r.status)}</span>
   <div class="mut small">${esc(r.child_name||"")} ${r.teacher_city?"· "+esc(r.teacher_city)+", "+esc(r.teacher_country):""}</div>
   <div class="trow"><span class="grow">${r.status==="accepted"
     ?`${this.L("استاد کا نمبر","Teacher number")}: <b dir="ltr">${esc(r.teacher_phone)}</b>`
     :this.blurPhone()}</span></div>
   ${["pending_admin","pending_teacher"].includes(r.status)
     ?`<button class="chip" onclick="Profiles.cancel(${+r.id})">${this.L("درخواست منسوخ کریں","Cancel request")}</button>`:""}
   </div>`).join("")
  :`<div class="card">${this.L("ابھی کوئی درخواست نہیں۔ استاد منتخب کر کے درخواست بھیجیں۔","No requests yet.")}</div>`)
 +this.studentProfileHTML()+`</main>`},
studentProfileHTML(){
 const p=this.D.profile,ch=(p&&p.children)||[];
 return `<div class="card"><h3>${this.L("میرا پروفائل","My Profile")}</h3>
 <div class="mut small">${esc(S.user.name)} ${S.user.city?"· "+esc(S.user.city)+", "+esc(S.user.country||""):""}</div>
 ${ch.map(c=>`<div class="row"><span class="grow"><b>${esc(c.name)}</b>
   <span class="mut small">${Verify.age(c.dob)} ${this.L("سال","years")} · ${c.gender==="female"?this.L("لڑکی","Girl"):this.L("لڑکا","Boy")}</span></span>
   <button class="chip ${c.seeking_teacher?"on":""}" onclick="Profiles.toggleSeeking(${+c.id},${!c.seeking_teacher})">
   ${c.seeking_teacher?this.L("استاد تلاش: چالو","Seeking teacher: ON"):this.L("استاد تلاش: بند","Seeking teacher: OFF")}</button></div>`).join("")}
 <p class="mut small">${this.L("«استاد تلاش» چالو کرنے پر صرف بچے کا پہلا نام، عمر اور شہر تصدیق شدہ استادوں کو نظر آئے گا — نمبر، تصویر اور تاریخِ پیدائش کبھی نہیں۔ 10 سال سے کم: تمام استاد؛ 10+ لڑکا: مرد استاد؛ 10+ لڑکی: استانی۔","Seeking ON shows only first name, age, city to verified teachers — never phone, photo or date of birth.")}</p>
 <label>${this.L("بچے کا نام","Child name")}</label><input id="ncName">
 <label>${this.L("تاریخ پیدائش","Date of birth")}</label><input id="ncDob" type="date">
 <label>${this.L("بچہ","Child")}</label><select id="ncGender">
  <option value="boy">${this.L("لڑکا","Boy")}</option>
  <option value="girl">${this.L("لڑکی","Girl")}</option></select>
 <p><button class="btn" onclick="Profiles.addChild()">${this.L("بچہ شامل کریں","Add child")}</button></p></div>`},
async toggleSeeking(id,on){try{await this.rpc("set_seeking",{p_child_id:id,p_on:on});
 this.D.loadedFor="";await this.refreshProfile();this.load("myRequests")}catch(e){toast(this.err(e))}},
async addChild(){const v=id=>document.getElementById(id).value.trim();
 if(!v("ncName")||!v("ncDob")){toast(this.L("نام اور تاریخ پیدائش لکھیں۔","Enter name and date of birth."));return}
 try{await this.rpc("add_child",{p_name:v("ncName"),p_dob:v("ncDob"),p_gender:v("ncGender")});
  this.D.loadedFor="";await this.refreshProfile();this.load("myRequests");
  toast(this.L("بچہ شامل ہو گیا ✓","Child added ✓"))}catch(e){toast(this.err(e))}},
async cancel(id){try{await this.rpc("cancel_request",{p_id:id});
 this.D.loadedFor="";this.load("myRequests")}catch(e){toast(this.err(e))}},

/* ---------- استاد ڈیش بورڈ ---------- */
teacherDashHTML(){
 const head=`<main><div class="row"><button class="btn ghost sm" onclick="go('settings','teachers')">${icon("back")}</button>
 <h2 class="grow" style="text-align:center">${this.L("استاد ڈیش بورڈ","Teacher Dashboard")}</h2></div>`;
 if(!S.user||S.user.role!=="teacher")
  return head+`<div class="card">${this.L("یہ حصہ استاد کے حساب کے لیے ہے۔","For teacher accounts.")}</div></main>`;
 if(this.D.inbox===null)return head+`<div class="card">${this.L("لوڈ ہو رہا ہے…","Loading…")}</div></main>`;
 const t=(this.D.profile&&this.D.profile.teacher)||{};
 const paid=t.paid_until&&new Date(t.paid_until)>new Date();
 const inbox=this.D.inbox||[],browse=this.D.browse||[];
 return head+`
 <div class="card"><h3>${esc(t.name||S.user.name)} ${t.verification==="approved"?'<span class="vtick">✔</span>':""}</h3>
 <div class="trow"><span class="grow">${this.L("تصدیق","Verification")}: <b>${t.verification==="approved"?this.L("تصدیق شدہ ✓","Verified ✓"):this.L("منتظم کی تصدیق باقی ہے","Waiting for admin verification")}</b></span></div>
 <div class="trow"><span class="grow">${this.L("پروفائل آن لائن","Profile online")}: <b>${paid?this.L("ہاں — مدت ","Yes — until ")+new Date(t.paid_until).toLocaleDateString(this.ur()?"ur-PK":"en-GB"):this.L("نہیں — ادائیگی / مدت ختم","No — payment due / expired")}</b></span></div>
 <p class="mut small">${this.L("رجسٹریشن 300 روپے (پہلا مہینہ شامل)، اس کے بعد 500 روپے ماہانہ۔ مدت ختم ہونے پر پروفائل طلبہ کو نظر نہیں آتا؛ ادائیگی کی تصدیق پر منتظم دوبارہ چالو کر دیتا ہے۔","Registration Rs300 (first month included), then Rs500/month. On expiry the profile hides until payment is confirmed.")}</p>
 ${this.verifyHTML(t)}
 <label>${this.L("ادائیگی کی رقم (روپے)","Amount (Rs)")}</label>
 <select id="payAmt"><option value="300">300 — ${this.L("رجسٹریشن + پہلا مہینہ","Registration + first month")}</option>
 <option value="500">500 — ${this.L("ایک مہینہ","One month")}</option>
 <option value="1000">1000 — ${this.L("دو مہینے","Two months")}</option>
 <option value="1500">1500 — ${this.L("تین مہینے","Three months")}</option></select>
 <label>${this.L("طریقہ (ایزی پیسہ / جاز کیش / بینک)","Method (Easypaisa / JazzCash / Bank)")}</label><input id="payMethod">
 <label>${this.L("ٹرانزیکشن نمبر / حوالہ","Transaction ID / reference")}</label><input id="payRef">
 <label>${this.L("بھیجنے والے کا نام","Sender name")}</label><input id="paySender">
 <label>${this.L("بھیجنے والے کا نمبر","Sender number")}</label><input id="paySenderNum" inputmode="tel">
 <label>${this.L("رسید کی تصویر","Receipt photo")}</label><input type="file" id="payReceipt" accept="image/jpeg,image/png,image/webp,application/pdf">
 <p><button class="btn big" onclick="Profiles.claimPayment()">${this.L("ادائیگی کی اطلاع بھیجیں","Submit payment")}</button></p>
 <p class="mut small">${this.L("رقم منتظم کے نمبر پر بھیج کر یہاں ٹرانزیکشن نمبر لکھیں؛ منتظم تصدیق کرے گا تو پروفائل چالو ہو جائے گا۔","Send amount to admin's number, enter transaction ID here; profile activates after admin confirms.")}</p></div>
 <div class="card"><h3>${this.L("میرا پروفائل","My Profile")}</h3>
 <label>${this.L("اپنے بارے میں","About me")}</label><textarea id="tpBio" rows="3">${esc(t.bio||"")}</textarea>
 <label class="row"><input type="checkbox" id="tpWifaq" style="width:auto" ${t.wifaq_registered?"checked":""}> ${this.L("وفاق المدارس سے رجسٹرڈ / سند موجود ہے","Wifaq registered / sanad available")}</label>
 <label>${this.L("تعلیم","Education")}</label><input id="tpEdu" value="${esc(t.education||"")}">
 <label>${this.L("تجربہ","Experience")}</label><input id="tpExp" value="${esc(t.experience||"")}">
 <label>${this.L("مضامین","Subjects")}</label><input id="tpSubj" value="${esc(t.subjects||"")}">
 <label>${this.L("کلاس کا وقت","Class timing")}</label><input id="tpTime" value="${esc(t.class_time||"")}" placeholder="${this.L("مثلاً شام 5 تا 7","e.g. 5–7 pm")}">
 <label>${this.L("شہر","City")}</label><input id="tpCity" value="${esc(t.city||"")}">
 <label>${this.L("ملک","Country")}</label><input id="tpCountry" value="${esc(t.country||"Pakistan")}">
 <label>${this.L("تصویر","Photo")}</label><input type="file" accept="image/*" onchange="compressPhoto(this.files[0],d=>window._tphoto=d)">
 <label class="row"><input type="checkbox" id="tpPerm" style="width:auto" ${t.photo_permission?"checked":""}> ${this.L("میری تصویر دکھانے کی اجازت ہے (منتظم کی منظوری کے بعد)","Show my photo (after admin approval)")}</label>
 <p><button class="btn big" onclick="Profiles.saveTeacher()">${this.L("محفوظ کریں","Save")}</button></p></div>
 ${this.classRows()}
 <div class="card"><h3>${this.L("آئی ہوئی درخواستیں","Incoming Requests")} (<span class="num">${inbox.length}</span>)</h3>
 <p class="mut small">${this.L("یہ درخواستیں منتظم کی منظوری کے بعد آئی ہیں۔ قبول کرنے پر ہی سرپرست کا نمبر نظر آئے گا۔ بچے کا نمبر کبھی نظر نہیں آتا۔","Admin-approved requests. Guardian number appears only after you accept.")}</p>
 ${inbox.length?inbox.map(r=>`<div class="card"><b>${esc(r.child_first_name||r.guardian_name)}</b>
   ${r.child_age!=null?`<span class="mut small">${r.child_age} ${this.L("سال","years")} · ${r.child_gender==="female"?this.L("لڑکی","Girl"):this.L("لڑکا","Boy")}</span>`:""}
   <span class="pill">${this.status(r.status)}</span>
   <div class="mut small">${this.L("سرپرست","Guardian")}: ${esc(r.guardian_name)} ${r.city?"· "+esc(r.city)+", "+esc(r.country):""}</div>
   <div class="trow"><span class="grow">${r.status==="accepted"
     ?`${this.L("سرپرست کا نمبر","Guardian number")}: <b dir="ltr">${esc(r.guardian_phone)}</b>`
     :this.blurPhone()}</span></div>
   ${r.status==="pending_teacher"?`<div class="chips">
     <button class="chip on" onclick="Profiles.decide(${+r.id},true)">${this.L("قبول کریں","Accept")}</button>
     <button class="chip" onclick="Profiles.decide(${+r.id},false)">${this.L("قبول نہیں","Decline")}</button></div>`:""}
   ${r.status==="accepted"?`<label>${this.L("کلاس کا وقت طے کریں (30 منٹ ویڈیو کلاس)","Set class time (30-min video)")}</label>
     <input type="datetime-local" id="cls-${+r.id}">
     <p><button class="btn" onclick="Profiles.schedule(${+r.id})">${this.L("کلاس طے کریں","Schedule class")}</button></p>`:""}
   </div>`).join(""):`<p class="mut">—</p>`}</div>
 <div class="card"><h3>${this.L("استاد تلاش کرنے والے بچے","Children seeking a teacher")}</h3>
 <p class="mut small">${this.L("صرف وہ بچے جن کے سرپرست نے اجازت دی ہے — پہلا نام، عمر، شہر۔ نمبر کبھی نہیں؛ رابطہ صرف طالب علم کی درخواست سے ہوتا ہے۔","Opted-in children only — first name, age, city. Never a number.")}</p>
 ${browse.length?browse.map(b=>`<div class="row"><span class="grow"><b>${esc(b.first_name)}</b>
   <span class="mut small">${b.age_years} ${this.L("سال","years")} · ${b.gender==="female"?this.L("لڑکی","Girl"):this.L("لڑکا","Boy")} · ${esc(b.city||"")}, ${esc(b.country||"")}</span></span></div>`).join("")
  :`<p class="mut">—</p>`}</div></main>`},
async saveTeacher(){const v=id=>document.getElementById(id).value.trim();
 try{await this.rpc("update_my_teacher",{p:{bio:v("tpBio"),wifaq_registered:document.getElementById("tpWifaq").checked,education:v("tpEdu"),experience:v("tpExp"),
   subjects:v("tpSubj"),class_time:v("tpTime"),city:v("tpCity"),country:v("tpCountry"),
   photo_url:window._tphoto||undefined,
   photo_permission:document.getElementById("tpPerm").checked}});
  this.D.loadedFor="";await this.refreshProfile();render();
  toast(this.L("پروفائل محفوظ ہو گیا ✓","Profile saved ✓"))}catch(e){toast(this.err(e))}},
async claimPayment(){const v=id=>document.getElementById(id).value.trim();
 try{let receipt="";
  const rf=document.getElementById("payReceipt");
  if(rf&&rf.files[0])receipt=await this.uploadDoc("payment-receipts",rf.files[0]);
  await this.rpc("submit_payment_claim2",{p:{amount:+v("payAmt"),amount_expected:+v("payAmt"),
   method:v("payMethod"),reference:v("payRef"),sender_name:v("paySender"),
   sender_number:v("paySenderNum"),receipt_path:receipt}});
  toast(this.L("ادائیگی کی اطلاع منتظم کو بھیج دی گئی — تصدیق پر پروفائل چالو ہو گا۔","Payment submitted — profile activates after admin confirms."))
 }catch(e){toast(this.err(e))}},
async decide(id,accept){try{await this.rpc("teacher_decide_request",
  {p_id:id,p_accept:accept});this.D.loadedFor="";this.load("teacherDash");
  toast(accept?this.L("قبول کر لیا — اب نمبر دونوں کو نظر آئے گا ✓","Accepted — numbers now visible to both ✓")
              :this.L("درخواست قبول نہیں کی گئی","Declined"))}catch(e){toast(this.err(e))}},
async schedule(reqId){const el=document.getElementById("cls-"+reqId);
 if(!el||!el.value){toast(this.L("کلاس کا وقت منتخب کریں۔","Pick class time."));return}
 try{await this.rpc("schedule_class",{p_request_id:reqId,
   p_starts_at:new Date(el.value).toISOString()});
  this.D.loadedFor="";this.load("teacherDash");
  toast(this.L("30 منٹ کی ویڈیو کلاس طے ہو گئی ✓","30-min video class scheduled ✓"))
 }catch(e){toast(this.err(e))}},

/* ---------- ویڈیو کلاس (Jitsi، مفت، 30 منٹ) ---------- */
joinClass(room){go("settings","videoClass",room)},
classHTML(room){
 if(!room)return `<main><div class="card">${this.L("کلاس کا لنک وقت پر کھلے گا۔","Class link opens at class time.")}</div></main>`;
 const name=encodeURIComponent(S.user?S.user.name:"Student");
 const src=`https://meet.jit.si/${encodeURIComponent(room)}#config.prejoinPageEnabled=false&userInfo.displayName=%22${name}%22`;
 return `<main><div class="row"><button class="btn ghost sm" onclick="Profiles.leaveClass()">${icon("back")}</button>
 <h2 class="grow" style="text-align:center">${this.L("ویڈیو کلاس — 30 منٹ","Video Class — 30 min")}</h2>
 <span class="pill num" id="clsTimer">30:00</span></div>
 <iframe class="jitsiframe" src="${src}" allow="camera; microphone; fullscreen; display-capture" allowfullscreen></iframe>
 <p class="mut small">${this.L("کلاس اسی ویب سائٹ پر ہو رہی ہے۔ 30 منٹ پورے ہونے پر کلاس خود بند ہو جائے گی۔ کیمرہ/مائیک کی اجازت مانگے تو «Allow» دبائیں۔","Class runs on this site and ends automatically after 30 minutes. Tap Allow for camera/mic.")}</p>
 <button class="btn big" onclick="Profiles.leaveClass()">${this.L("کلاس ختم کریں","End class")}</button></main>`},
leaveClass(){clearInterval(this._clsInt);go("settings","myRequests")},
startClassTimer(){clearInterval(this._clsInt);let left=this.CLASS_MIN*60;
 const el=()=>document.getElementById("clsTimer");
 this._clsInt=setInterval(()=>{left--;const e=el();
  if(!e){clearInterval(this._clsInt);return}
  e.textContent=Math.floor(left/60)+":"+String(left%60).padStart(2,"0");
  if(left<=0){clearInterval(this._clsInt);
   toast(this.L("30 منٹ پورے — کلاس ختم ہو گئی۔","30 minutes complete — class ended."));
   this.leaveClass()}},1000)},


/* ---------- v217: sanad / CNIC / verification (old system) ---------- */
async uploadDoc(bucket,file){
 if(!SB)throw new Error("offline");
 if(file.size>5*1024*1024)throw new Error(this.L("فائل 5 MB سے چھوٹی ہونی چاہیے۔","File must be under 5 MB."));
 const ext={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","application/pdf":"pdf"}[file.type];
 if(!ext)throw new Error(this.L("صرف JPG، PNG، WEBP تصویر یا PDF قبول ہے۔","Only JPG, PNG, WEBP or PDF."));
 const{data}=await SB.auth.getSession();
 const uid=data&&data.session&&data.session.user.id;if(!uid)throw new Error("login required");
 const path=uid+"/"+Date.now()+"."+ext;
 const u=await SB.storage.from(bucket).upload(path,file,{contentType:file.type});
 if(u.error)throw u.error;return path},
async signed(bucket,path){if(!path){toast(this.L("فائل نہیں ملی","File not found"));return}
 const{data,error}=await SB.storage.from(bucket).createSignedUrl(path,300);
 if(error){toast(error.message);return}window.open(data.signedUrl,"_blank")},
verifyHTML(t){
 const st=t.verification||"not_submitted";
 const stTxt={not_submitted:this.L("ابھی جمع نہیں کی","Not submitted"),
  pending:this.L("جانچ کے مرحلے میں (عام طور پر 24 گھنٹے)","Under review (usually 24 hours)"),
  approved:this.L("ویریفائی شدہ ✅","Verified ✅"),rejected:this.L("مسترد","Rejected")}[st]||st;
 const ck=[[this.L("تعلیم / ڈگری","Education"),!!t.education],
  [this.L("سند کی فائل","Sanad file"),!!t.sanad_path],
  [this.L("پروفائل تصویر","Profile photo"),!!(t.photo_path||t.photo_url)],
  [this.L("شناختی کارڈ نمبر","CNIC number"),!!(t.cnic_checked||t.cnic_entered||this.D.cnicEntered)],
  [this.L("فون نمبر","Phone"),!!(S.user&&S.user.phone)]];
 return `<div class="card"><h3>${this.L("استاد کی پروفائل — تصدیق","Teacher Profile — Verification")}</h3>
 <p>${this.L("حالت","Status")}: <b>${stTxt}</b></p>
 ${t.admin_note?`<p class="mut small">${this.L("ہماری ٹیم کا نوٹ","Our team note")}: ${esc(t.admin_note)}</p>`:""}
 ${ck.map(c=>`<div class="row"><span class="grow">${c[1]?"✅":"⬜"} ${c[0]}</span></div>`).join("")}
 <p>${this.L("سند","Sanad")}: ${t.sanad_path?this.L("✅ اپلوڈ ہو چکی (نئی چنیں تو بدل جائے گی)","✅ Uploaded"):"—"}</p>
 <label>${this.L("📎 سند کی تصویر یا PDF چنیں","📎 Choose sanad photo or PDF")}</label>
 <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onchange="Profiles.upSanad(this)">
 <p>${this.L("تصویر","Photo")}: ${(t.photo_path||t.photo_url)?"✅":"—"} ${t.photo_approved?this.L("منظور ✅","Approved ✅"):this.L("منظوری باقی","Approval pending")}</p>
 <label>${this.L("📷 پروفائل تصویر چنیں","📷 Choose profile photo")}</label>
 <input type="file" accept="image/jpeg,image/png,image/webp" onchange="Profiles.upPhoto(this)">
 <div class="card"><b>🔒 ${this.L("آپ کی معلومات محفوظ ہیں","Your information is safe")}</b>
 <p class="mut small">${this.L("بچوں کے ساتھ کام کرنے والوں کی اصل شناخت جانچنے کے لیے۔ شناختی کارڈ کا صرف سامنے والا رخ بھیجیں۔ نمبر اصل صورت میں محفوظ نہیں ہوتا، صرف الجھا ہوا نشان رہتا ہے۔ جانچ کے بعد بھیجی گئی تصاویر ڈیلیٹ کر دی جاتی ہیں۔","Identity check for work with children. Send only the front of the CNIC. The number is never stored in original form. Images are deleted after checking.")}</p></div>
 <p>${this.L("شناختی کارڈ","CNIC")}: <b>${t.cnic_checked?this.L("✅ جانچ ہو چکی","✅ Checked"):this.L("نمبر درج کریں (جانچ باقی)","Enter number (check pending)")}</b>
 ${t.docs_deleted_at?" · "+this.L("دستاویزات ڈیلیٹ ہو چکی ہیں","Documents deleted"):""}</p>
 <input id="tpCnic" dir="ltr" inputmode="numeric" maxlength="15" placeholder="${this.L("شناختی کارڈ نمبر (13 ہندسے)","CNIC number (13 digits)")}">
 <div class="chips"><button class="chip" onclick="Profiles.showCard()">🖨 ${this.L("تصدیقی کارڈ بنائیں","Verification card")}</button>
 <button class="chip" onclick="Profiles.videoVerify()">📞 ${this.L("ویڈیو کال پر شناخت","Video identity check")}</button></div>
 <div id="verifyCard"></div>
 ${["not_submitted","rejected"].includes(st)?`<p><button class="btn big" onclick="Profiles.submitVerify()">${this.L("ویریفکیشن کے لیے بھیجیں","Submit for verification")}</button></p>`:""}
 </div>`},
async ensureCnic(){const el=document.getElementById("tpCnic");
 if(!el||!el.value.trim())return true;
 const r=await this.rpc("submit_cnic",{num:el.value});
 if(r==="ok"||r==="checked"){this.D.cnicEntered=true;return true}
 toast({invalid:this.L("شناختی کارڈ نمبر 13 ہندسوں کا لکھیں۔","CNIC must be 13 digits."),
  duplicate:this.L("یہ کارڈ نمبر پہلے سے کسی اور پروفائل پر درج ہے۔","This CNIC is already on another profile."),
  limit:this.L("کوششیں پوری ہو گئیں — منتظم سے رابطہ کریں۔","Attempts used up — contact admin.")}[r]||r);
 return false},
async upSanad(inp){try{const p=await this.uploadDoc("sanad",inp.files[0]);
 await this.rpc("update_my_teacher",{p:{sanad_path:p}});
 toast(this.L("✅ سند اپلوڈ ہو گئی","✅ Sanad uploaded"));
 this.D.loadedFor="";await this.refreshProfile();render()}catch(e){toast(this.err(e))}},
async upPhoto(inp){try{const p=await this.uploadDoc("teacher-photos",inp.files[0]);
 await this.rpc("update_my_teacher",{p:{photo_path:p}});
 toast(this.L("✅ تصویر اپلوڈ ہو گئی — منظوری کے بعد طلبہ کو نظر آئے گی۔","✅ Photo uploaded — shown after approval."));
 this.D.loadedFor="";await this.refreshProfile();render()}catch(e){toast(this.err(e))}},
showCard(){const t=(this.D.profile&&this.D.profile.teacher)||{};
 const el=document.getElementById("verifyCard");if(!el)return;
 el.innerHTML=`<div class="card" style="text-align:center"><h3>${this.L("قرآن پاک ڈیجیٹل استاد","Quran Pak Digital Ustad")}</h3>
 <p><b>${esc(t.name||S.user.name)}</b></p>
 <p>${this.L("تصدیقی کوڈ","Verification code")}: <b dir="ltr">${esc(t.verify_code||"—")}</b></p>
 <p class="mut small">${this.L("اس کارڈ اور اپنے شناختی کارڈ کی تصویر منتظم کو بھیجیں۔ سیلفی میں یہ کوڈ لکھ کر دکھائیں۔","Send this card and your CNIC photo to admin. Show this code in your selfie.")}</p>
 <button class="chip" onclick="window.print()">${this.L("چھاپیں / محفوظ کریں","Print / save")}</button></div>`},
videoVerify(){const t=(this.D.profile&&this.D.profile.teacher)||{};
 const room="qpdu-verify-"+String(t.verify_code||"").toLowerCase().replace(/[^a-z0-9]/g,"");
 window.open("https://meet.jit.si/"+room,"_blank");
 toast(this.L("ویڈیو کال کھل گئی — منتظم کو وقت بتا کر اسی لنک پر آئیں۔","Video call opened — agree a time with admin."))},
async submitVerify(){try{if(!(await this.ensureCnic()))return;
 const r=await this.rpc("submit_verification");
 if(r!=="ok"){toast(r);return}
 toast(this.L("آپ کی درخواست ویریفائی ہونے کے لیے بھیج دی گئی ہے۔ سب کچھ ٹھیک ہوا تو عام طور پر 24 گھنٹے میں منظوری مل جائے گی۔ اب کھلنے والے کارڈ اور اپنے شناختی کارڈ کی تصویر واٹس ایپ پر بھیجیں۔","Verification submitted. Usually approved within 24 hours. Send the card and CNIC photo on WhatsApp."));
 this.D.loadedFor="";await this.refreshProfile();render();this.showCard()}catch(e){toast(this.err(e))}},

/* ---------- منتظم ---------- */
adminHTML(){
 const head=`<main><div class="row"><button class="btn ghost sm" onclick="go('settings')">${icon("back")}</button>
 <h2 class="grow" style="text-align:center">${this.L("منتظم","Admin")}</h2></div>`;
 if(!S.user||!S.user.isAdmin)
  return head+`<div class="card">${this.L("یہ حصہ صرف منتظم کے لیے ہے۔ Supabase میں admin-fix.sql چلا کر نیچے والا بٹن دبائیں۔","Admins only. Run admin-fix.sql in Supabase, then tap below.")}
   ${this.D.profileErr?`<p class="mut small">${esc(this.D.profileErr)}</p>`:""}
   <p><button class="btn big" onclick="Profiles.recheckAdmin()">${this.L("منتظم چیک کریں","Check admin")}</button></p></div></main>`;
 const q=this.D.adminQ,t=this.D.adminT,p=this.D.adminP;
 if(q===null||t===null||p===null)
  return head+`<div class="card">${this.L("لوڈ ہو رہا ہے…","Loading…")}</div></main>`;
 return head+this.adminSectionsHTML()+`
 <div class="card"><h3>1) ${this.L("درخواستیں — پہلے آپ منظور کریں، پھر استاد کے پاس جائے گی","Requests — you approve first, then teacher")}</h3>
 ${q.length?q.map(r=>`<div class="card"><b>${esc(r.child_name||r.student_name)}</b>
   ${r.child_age!=null?`<span class="mut small">${r.child_age} ${this.L("سال","years")} · ${r.child_gender==="female"?this.L("لڑکی","Girl"):this.L("لڑکا","Boy")}</span>`:""}
   <span class="pill">${this.status(r.status)}</span>
   <div class="mut small">${this.L("سرپرست","Guardian")}: ${esc(r.student_name)} <span dir="ltr">${esc(r.student_phone)}</span>
   ← ${esc(r.teacher_name)} <span dir="ltr">${esc(r.teacher_phone)}</span></div>
   ${r.status==="pending_admin"?`<div class="chips">
     <button class="chip on" onclick="Profiles.adminDecide(${+r.id},true)">${this.L("منظور — استاد کو بھیجیں","Approve — send to teacher")}</button>
     <button class="chip" onclick="Profiles.adminDecide(${+r.id},false)">${this.L("منظور نہیں","Reject")}</button></div>`:""}
   </div>`).join(""):`<p class="mut">—</p>`}</div>
 <div class="card"><h3>2) ${this.L("ادائیگیاں — 300 رجسٹریشن، پھر 500 ماہانہ","Payments — Rs300 registration, then Rs500/month")}</h3>
 ${p.length?p.map(x=>`<div class="row"><span class="grow"><b>${esc(x.teacher_name)}</b>
   <span class="num">${x.amount}</span> ${this.L("روپے","Rs")} · ${esc(x.method||"")} · <span dir="ltr">${esc(x.reference||"")}</span>
   <span class="pill">${this.status(x.status)}</span></span>
   ${x.status==="pending"?`<button class="chip on" onclick="Profiles.adminPay(${+x.id},true)">${this.L("تصدیق — چالو کریں","Confirm — activate")}</button>
   <button class="chip" onclick="Profiles.adminPay(${+x.id},false)">${this.L("منظور نہیں","Reject")}</button>`:""}
   </div>`).join(""):`<p class="mut">—</p>`}</div>
 <div class="card"><h3>3) ${this.L("استاد — تصدیق، مدت، دوبارہ چالو","Teachers — verify, expiry, reactivate")}</h3>
 ${t.length?t.map(x=>{const live=x.verification==="approved"&&x.paid_until&&new Date(x.paid_until)>new Date();
  return `<div class="card"><b>${esc(x.name)}</b> ${x.verification==="approved"?'<span class="vtick">✔</span>':""}
   <span class="pill">${live?this.L("آن لائن","Online"):this.L("آف لائن / مدت ختم","Offline / expired")}</span>
   <div class="mut small">${esc(x.education||"")} · ${esc(x.experience||"")} · ${esc(x.city||"")}, ${esc(x.country||"")}
   <br><span dir="ltr">${esc(x.phone||"")}</span> ${esc(x.email||"")}
   <br>${this.L("مدت","Paid until")}: ${x.paid_until?new Date(x.paid_until).toLocaleDateString(this.ur()?"ur-PK":"en-GB"):"—"}
   · ${this.L("تصدیق","Verification")}: ${esc(x.verification)}</div>
   <div class="chips">
   <button class="chip on" onclick="Profiles.adminVerify(${+x.id},true)">${this.L("تصدیق کریں + تصویر منظور","Verify + approve photo")}</button>
   <button class="chip" onclick="Profiles.adminVerify(${+x.id},false)">${this.L("تصدیق رد کریں","Reject verification")}</button>
   <button class="chip" onclick="Profiles.adminRecord(${+x.id},300)">${this.L("300 وصول — رجسٹریشن","Received 300")}</button>
   <button class="chip" onclick="Profiles.adminRecord(${+x.id},500)">${this.L("500 وصول — ایک مہینہ","Received 500")}</button>
   <button class="chip" onclick="Profiles.adminReactivate(${+x.id})">${this.L("ایک مہینہ دوبارہ چالو","Reactivate 1 month")}</button>
   <button class="chip" onclick="Profiles.adminExpire(${+x.id})">${this.L("ابھی بند کریں","Expire now")}</button>
   </div></div>`}).join(""):`<p class="mut">—</p>`}</div></main>`},

adminSectionsHTML(){
 const s=this.D.adminS;if(!s)return "";
 const sec=(title,list,fn)=>`<div class="card"><h3>${title} (<span class="num">${(list||[]).length}</span>)</h3>
  ${(list||[]).length?list.map(fn).join(""):`<p class="mut">${this.L("کچھ نہیں","Nothing")}</p>`}</div>`;
 return `<div class="chips"><button class="chip" onclick="Profiles.D.loadedFor='';Profiles.load('admin')">🔄 ${this.L("تازہ کریں","Refresh")}</button></div>`
 +sec(this.L("ویریفکیشن کے منتظر اساتذہ","Teachers awaiting verification"),s.pending_teachers,x=>`
  <div class="card"><b>${esc(x.name)}</b> <span class="mut small">${esc(x.city||"")} · <span dir="ltr">${esc(x.phone||"")}</span></span>
  <div>${esc(x.education||"")}</div><div class="mut small">${esc(x.experience||"")} ${x.wifaq_registered?"· وفاق ✅":""}</div>
  <div class="mut small">${this.L("کوڈ","Code")}: <b dir="ltr">${esc(x.verify_code||"")}</b> · ${x.cnic_entered?this.L("کارڈ نمبر درج ✅","CNIC entered ✅"):this.L("کارڈ نمبر درج نہیں ❌","CNIC not entered ❌")} · ${x.cnic_checked?this.L("جانچ ہو چکی ✅","Checked ✅"):this.L("جانچ باقی","Check pending")}</div>
  <input id="cn-${+x.id}" dir="ltr" inputmode="numeric" placeholder="${this.L("کارڈ پر لکھا نمبر","Number on card")}">
  <input id="cd-${+x.id}" dir="ltr" placeholder="${this.L("سیلفی میں لکھا کوڈ (QS-…)","Code in selfie (QS-…)")}">
  <div class="chips"><button class="chip" onclick="Profiles.adminCheck(${+x.id})">🔍 ${this.L("جانچیں","Check")}</button>
  <button class="chip" onclick="Profiles.signed('sanad','${esc(x.sanad_path||"")}')">${this.L("سند دیکھیں","View sanad")}</button>
  <button class="chip on" onclick="Profiles.adminVerify2(${+x.id},true)">${this.L("ویریفائی","Verify")}</button>
  <button class="chip" onclick="Profiles.adminVerify2(${+x.id},false)">${this.L("مسترد","Reject")}</button></div></div>`)
 +sec(this.L("ادائیگیوں کی منظوری","Payment approvals"),s.payments,x=>`
  <div class="card"><b>${esc(x.teacher_name)}</b> <span class="mut small" dir="ltr">${esc(x.phone||"")}</span>
  <div>${x.kind==="registration"?this.L("رجسٹریشن","Registration"):this.L("ماہانہ","Monthly")} · ${esc(x.method||"")} · ${this.L("مطلوبہ","Expected")} <span class="num">${x.amount_expected||x.amount}</span> · ${this.L("بھیجی","Paid")} <span class="num">${x.amount}</span>
  ${(+x.amount)!==(+x.amount_expected)?" ⚠️ "+this.L("رقم مختلف ہے","Amount differs"):""}</div>
  <div class="mut small">${this.L("بھیجنے والا","Sender")}: ${esc(x.sender_name||"")} · <span dir="ltr">${esc(x.sender_number||"")}</span> · ${this.L("ٹرانزیکشن","Transaction")}: <span dir="ltr">${esc(x.reference||"")}</span></div>
  <div class="chips"><button class="chip" onclick="Profiles.signed('payment-receipts','${esc(x.receipt_path||"")}')">${this.L("رسید دیکھیں","View receipt")}</button>
  <button class="chip on" onclick="Profiles.adminPay(${+x.id},true)">${this.L("منظور","Approve")}</button>
  <button class="chip" onclick="Profiles.adminPay(${+x.id},false)">${this.L("مسترد","Reject")}</button></div></div>`)
 +sec(this.L("شناختی دستاویزات ڈیلیٹ کرنی ہیں (واٹس ایپ سے مٹا کر بٹن دبائیں)","Identity documents to delete"),s.docs,x=>`
  <div class="row"><span class="grow"><b>${esc(x.name)}</b></span>
  <button class="chip" onclick="Profiles.adminDocs(${+x.id})">🗑 ${this.L("دستاویزات ڈیلیٹ ہو گئیں","Documents deleted")}</button></div>`)
 +sec(this.L("نئی تصاویر کی منظوری","New photo approvals"),s.photos,x=>`
  <div class="row"><span class="grow"><b>${esc(x.name)}</b></span>
  <button class="chip" onclick="Profiles.signed('teacher-photos','${esc(x.photo_path||"")}')">${this.L("تصویر دیکھیں","View photo")}</button>
  <button class="chip on" onclick="Profiles.adminPhoto(${+x.id})">${this.L("تصویر منظور کریں","Approve photo")}</button></div>`)
 +sec(this.L("ریکویسٹس کی منظوری","Request approvals"),s.requests,x=>`
  <div class="card"><b>${esc(x.student_name)}</b>${x.child_name?" ("+esc(x.child_name)+")":""} ← ${esc(x.teacher_name)}
  <div class="mut small">${esc(x.message||"")}</div>
  <div class="chips"><button class="chip on" onclick="Profiles.adminDecide(${+x.id},true)">${this.L("منظور","Approve")}</button>
  <button class="chip" onclick="Profiles.adminDecide(${+x.id},false)">${this.L("نامنظور","Reject")}</button></div></div>`)
 +sec(this.L("رپورٹس","Reports"),s.reports,x=>`
  <div class="card">${esc(x.reporter_name)} ${this.L("نے","reported")} ${esc(x.teacher_name)} ${this.L("کی رپورٹ کی","")}
  <div class="mut small">${esc(x.reason||"")}</div>
  <button class="chip" onclick="Profiles.adminReport(${+x.id})">${this.L("بند کریں","Close")}</button></div>`)
 +sec(this.L("صارفین اور فیس","Users and fees"),s.users,x=>`
  <div class="row"><span class="grow"><b>${esc(x.name)}</b> <span class="mut small">${x.role==="teacher"?this.L("استاد","Teacher"):this.L("طالب علم","Student")} · <span dir="ltr">${esc(x.phone||"")}</span> · ${esc(x.city||"")}
  ${x.fee_status?" · "+this.L("فیس","Fee")+": "+(x.fee_status==="paid"?this.L("ادا شدہ ✅","Paid ✅"):this.L("ادا نہیں ہوئی","Unpaid")):""}</span></span>
  ${x.teacher_id?`<button class="chip" onclick="Profiles.adminRecord(${+x.teacher_id},${x.fee_status==="paid"?500:300})">${this.L("ادا شدہ کریں","Mark paid")}</button>
  <button class="chip" onclick="Profiles.adminExpire(${+x.teacher_id})">${this.L("غیر ادا کریں","Mark unpaid")}</button>`:""}</div>`);
},
async adminCheck(id){try{const r=await this.rpc("admin_check_cnic",
 {p_teacher_id:id,p_cnic:document.getElementById("cn-"+id).value,
  p_code:document.getElementById("cd-"+id).value});
 toast(r);this.D.loadedFor="";this.load("admin")}catch(e){toast(this.err(e))}},
async adminVerify2(id,ok){const note=ok?null:prompt(this.L("مسترد کرنے کی وجہ:","Reason for rejection:"));
 if(!ok&&note===null)return;
 try{await this.rpc("admin_verify_teacher2",{p_id:id,p_approve:ok,p_note:note});
 this.D.loadedFor="";this.load("admin");toast("✓")}catch(e){toast(this.err(e))}},
async adminDocs(id){try{await this.rpc("admin_docs_deleted",{p_teacher_id:id});
 this.D.loadedFor="";this.load("admin");toast("✓")}catch(e){toast(this.err(e))}},
async adminPhoto(id){try{await this.rpc("admin_photo_approve",{p_teacher_id:id});
 this.D.loadedFor="";this.load("admin");toast("✓")}catch(e){toast(this.err(e))}},
async adminReport(id){try{await this.rpc("admin_close_report",{p_id:id});
 this.D.loadedFor="";this.load("admin");toast("✓")}catch(e){toast(this.err(e))}},
async adminDecide(id,ok){try{await this.rpc("admin_decide_request",{p_id:id,p_approve:ok});
 this.D.loadedFor="";this.load("admin");toast(ok?this.L("منظور — اب استاد کے ڈیش بورڈ میں ہے ✓","Approved — now in teacher dashboard ✓"):this.L("منظور نہیں کیا گیا","Rejected"))}catch(e){toast(this.err(e))}},
async adminPay(id,ok){try{await this.rpc(ok?"apply_payment":"admin_reject_payment",ok?{p_payment_id:id}:{p_id:id});
 this.D.loadedFor="";this.load("admin");toast(ok?this.L("ادائیگی تصدیق — پروفائل چالو ✓","Payment confirmed — profile active ✓"):this.L("ادائیگی منظور نہیں کی گئی","Payment rejected"))}catch(e){toast(this.err(e))}},
async adminVerify(id,ok){try{await this.rpc("admin_verify_teacher",
 {p_id:id,p_approve:ok,p_photo_approve:ok});
 this.D.loadedFor="";this.load("admin");toast("✓")}catch(e){toast(this.err(e))}},
async adminRecord(id,amt){try{await this.rpc("admin_record_payment",
 {p_teacher_id:id,p_amount:amt,p_method:this.L("منتظم نے وصول کی","Received by admin"),p_reference:""});
 this.D.loadedFor="";this.load("admin");
 toast(this.L("ادائیگی درج — پروفائل چالو ✓","Payment recorded — profile active ✓"))}catch(e){toast(this.err(e))}},
async adminReactivate(id){const d=new Date();d.setMonth(d.getMonth()+1);
 try{await this.rpc("admin_set_paid_until",{p_id:id,p_until:d.toISOString()});
 this.D.loadedFor="";this.load("admin");toast("✓")}catch(e){toast(this.err(e))}},
async adminExpire(id){try{await this.rpc("admin_set_paid_until",
 {p_id:id,p_until:new Date().toISOString()});
 this.D.loadedFor="";this.load("admin");toast("✓")}catch(e){toast(this.err(e))}}
};
Profiles.restore();
