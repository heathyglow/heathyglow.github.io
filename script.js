/* =====================================================================
   Heathy Glow Center — main script
   Modular persistence: Supabase if configured below, else localStorage.
   Admin access: simple passcode gate (00000 by default).
   ===================================================================== */

const CONFIG = {
  // Fill both to enable Supabase persistence (shared across all visitors).
  // Leave empty to use localStorage only (works per-browser, no backend).
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",

  WHATSAPP_NUMBER: "201094875424",
  ADMIN_PASSCODE: "00000",

  // Temporary placeholders — update from the Dashboard once the clinic's
  // final address and Google Maps link are available.
  CLINIC_ADDRESS: "القاهرة، مصر — عنوان مؤقت، يتم تحديثه قريبًا",
  CLINIC_MAPS_URL: "https://maps.google.com/?q=Cairo,Egypt",

  // 0 = Sunday ... 6 = Saturday
  WORKING_HOURS: [
    {day:0, open:"10:00", close:"21:00", closed:false},
    {day:1, open:"10:00", close:"21:00", closed:false},
    {day:2, open:"10:00", close:"21:00", closed:false},
    {day:3, open:"10:00", close:"21:00", closed:false},
    {day:4, open:"10:00", close:"21:00", closed:false},
    {day:5, open:"10:00", close:"21:00", closed:false},
    {day:6, open:"10:00", close:"18:00", closed:false}
  ],

  DEFAULT_TRUST: {years:"+8", cases:"+1200", rating:"4.9"}
};

/* ===================== i18n ===================== */
const STRINGS = {
  ar: {
    "brand":"مركز هيذي جلو",
    "nav.dashboard":"لوحة التحكم","nav.book":"احجزي الآن",
    "hero.badge":"عناية ببشرتك تبدأ من هنا",
    "hero.title":"إشراقة بشرتك ","hero.titleAccent":"تبدأ معنا",
    "hero.lead":"مركز هيذي جلو للعناية بالبشرة والجمال، نقدم جلسات تجميلية وعلاجية بأعلى معايير التعقيم باستخدام أجهزة معتمدة وفريق متخصص.",
    "hero.ctaPrimary":"احجزي استشارتك المجانية","hero.ctaGhost":"تعرفي على خدماتنا",
    "hero.yearsLabel":"سنوات خبرة","hero.casesLabel":"حالة ناجحة","hero.ratingLabel":"تقييم العميلات",
    "pill.sterile":"تعقيم كامل","pill.devices":"أجهزة معتمدة","pill.consult":"استشارة أولية",
    "services.eyebrow":"خدماتنا","services.title":"خدمات العناية والتجميل","services.sub":"اختاري الخدمة المناسبة لبشرتك وأكملي حجزك خلال دقائق",
    "ba.eyebrow":"نتائج حقيقية","ba.title":"قبل وبعد",
    "ba.note":"ملاحظة: الصور المعروضة توضيحية مؤقتًا إلى أن تتم إضافة حالات حقيقية موثقة وموافق عليها من العميلات.",
    "ba.before":"قبل","ba.after":"بعد","ba.case1":"تفتيح البشرة وتوحيد اللون","ba.case2":"نضارة وشد البشرة",
    "cred.eyebrow":"موثوقية","cred.title":"شهاداتنا وإنجازاتنا",
    "cred.years":"سنوات خبرة","cred.cases":"حالة تمت بنجاح","cred.rating":"تقييم من 5","cred.sterile":"تعقيم كامل",
    "cred.cert1":"شهادة معتمدة في طب التجميل وعلوم البشرة","cred.cert2":"عضوية جمعية التجميل والعناية بالبشرة","cred.cert3":"تدريب متقدم على أجهزة التجميل الحديثة",
    "book.eyebrow":"حجز سريع","book.title":"احجزي موعدك الآن","book.sub":"اختاري الخدمة والموعد المناسب وسيتم تحويلك مباشرة للواتساب لتأكيد الحجز",
    "book.serviceLabel":"الخدمة","book.dayLabel":"التاريخ","book.timeLabel":"الوقت","book.submit":"إتمام الحجز عبر واتساب",
    "book.priceLabel":"السعر","book.customTimePlaceholder":"حددي الوقت المفضل",
    "book.timeCustomOption":"وقت آخر (حددي في الحقل)",
    "info.locationTitle":"الموقع","info.locationValue":"القاهرة، مصر — يتم تأكيد العنوان بالتفصيل عبر واتساب",
    "info.hoursTitle":"ساعات العمل","info.whatsappTitle":"تواصل مباشر",
    "footer.tagline":"عنايتك بشرتك، أولويتنا",
    "dash.back":"رجوع للموقع","dash.title":"لوحة التحكم","dash.addNew":"+ إضافة خدمة جديدة","dash.editSettings":"تعديل الموقع والمواعيد",
    "dash.statServices":"عدد الخدمات","dash.statCases":"حالة ناجحة","dash.statRating":"متوسط التقييم","dash.statMode":"وضع البيانات",
    "dash.listTitle":"قائمة الخدمات","dash.colName":"الاسم","dash.colPrice":"السعر","dash.colDuration":"المدة",
    "modal.addTitle":"إضافة خدمة جديدة","modal.editTitle":"تعديل الخدمة",
    "modal.nameAr":"اسم الخدمة (عربي)","modal.nameEn":"اسم الخدمة (إنجليزي)",
    "modal.descAr":"وصف مختصر (عربي)","modal.descEn":"وصف مختصر (إنجليزي)",
    "modal.price":"السعر الأساسي (جنيه)","modal.duration":"المدة (مثال: 45 دقيقة)","modal.discount":"نسبة الخصم % (1-100، اتركي فارغًا لعدم وجود خصم)",
    "modal.upload":"رفع صورة الخدمة — سيتم ضغطها تلقائيًا (WebP)",
    "modal.cancel":"إلغاء","modal.save":"حفظ","modal.delete":"حذف",
    "edit":"تعديل",
    "toast.saved":"تم الحفظ بنجاح","toast.deleted":"تم حذف الخدمة","toast.selectService":"يرجى اختيار الخدمة أولاً",
    "toast.selectDate":"يرجى اختيار التاريخ","toast.selectTime":"يرجى اختيار الوقت أو كتابته",
    "toast.wrongPasscode":"الرمز غير صحيح","toast.adminWelcome":"تم فتح لوحة التحكم",
    "toast.settingsSaved":"تم حفظ بيانات الموقع والمواعيد",
    "mode.supabase":"متصل (Supabase)","mode.local":"محلي (تجريبي)",
    "day.sun":"الأحد","day.mon":"الإثنين","day.tue":"الثلاثاء","day.wed":"الأربعاء","day.thu":"الخميس","day.fri":"الجمعة","day.sat":"السبت",
    "closed.label":"مغلق",
    "settings.title":"بيانات الموقع والمواعيد","settings.address":"عنوان العيادة","settings.mapsUrl":"رابط خرائط جوجل (Google Maps URL)",
    "settings.hoursTitle":"ساعات العمل الأسبوعية","settings.closed":"مغلق","settings.save":"حفظ البيانات",
    "admin.title":"تسجيل دخول المسؤول","admin.placeholder":"• • • • •","admin.submit":"دخول",
    "dash.baListTitle":"نتائج قبل وبعد","dash.addBa":"+ إضافة نتيجة",
    "dash.trustTitle":"الثقة والإنجازات","dash.trustYears":"سنوات الخبرة","dash.trustCases":"عدد الحالات الناجحة",
    "dash.trustRating":"التقييم","dash.trustSave":"حفظ الإنجازات",
    "dash.certListTitle":"الشهادات","dash.addCert":"+ إضافة شهادة",
    "ba.modalAddTitle":"إضافة نتيجة جديدة","ba.modalEditTitle":"تعديل النتيجة",
    "ba.titleAr":"عنوان الحالة (عربي)","ba.titleEn":"عنوان الحالة (إنجليزي)",
    "ba.beforeUpload":"صورة قبل","ba.afterUpload":"صورة بعد",
    "cert.modalAddTitle":"إضافة شهادة جديدة","cert.modalEditTitle":"تعديل الشهادة",
    "cert.title":"عنوان الشهادة","cert.issuer":"الجهة المانحة","cert.upload":"صورة الشهادة (اختياري)",
    "toast.trustSaved":"تم حفظ الثقة والإنجازات","toast.baSaved":"تم حفظ النتيجة","toast.baDeleted":"تم حذف النتيجة",
    "toast.certSaved":"تم حفظ الشهادة","toast.certDeleted":"تم حذف الشهادة"
  },
  en: {
    "brand":"Heathy Glow Center",
    "nav.dashboard":"Dashboard","nav.book":"Book Now",
    "hero.badge":"Your skin's glow starts here",
    "hero.title":"Your Skin's Glow ","hero.titleAccent":"Starts With Us",
    "hero.lead":"Heathy Glow Center for skincare and beauty offers cosmetic and therapeutic sessions with the highest sterilization standards, certified devices and a specialized team.",
    "hero.ctaPrimary":"Book Your Free Consultation","hero.ctaGhost":"Explore Our Services",
    "hero.yearsLabel":"Years of Experience","hero.casesLabel":"Successful Cases","hero.ratingLabel":"Client Rating",
    "pill.sterile":"Full Sterilization","pill.devices":"Certified Devices","pill.consult":"Initial Consultation",
    "services.eyebrow":"Our Services","services.title":"Skincare & Beauty Services","services.sub":"Choose the right service for your skin and complete your booking in minutes",
    "ba.eyebrow":"Real Results","ba.title":"Before & After",
    "ba.note":"Note: sample visuals shown are illustrative until real, approved client cases are added.",
    "ba.before":"Before","ba.after":"After","ba.case1":"Skin brightening & tone evening","ba.case2":"Radiance & skin firming",
    "cred.eyebrow":"Trust","cred.title":"Credentials & Achievements",
    "cred.years":"Years of Experience","cred.cases":"Successful Cases","cred.rating":"Rating out of 5","cred.sterile":"Full Sterilization",
    "cred.cert1":"Certified in aesthetic medicine & dermatology","cred.cert2":"Member of the beauty & skincare association","cred.cert3":"Advanced training on modern cosmetic devices",
    "book.eyebrow":"Quick Booking","book.title":"Book Your Appointment","book.sub":"Pick the service and time that suits you — you'll be redirected to WhatsApp to confirm",
    "book.serviceLabel":"Service","book.dayLabel":"Date","book.timeLabel":"Time","book.submit":"Confirm Booking via WhatsApp",
    "book.priceLabel":"Price","book.customTimePlaceholder":"Specify your preferred time",
    "book.timeCustomOption":"Other time (specify below)",
    "info.locationTitle":"Location","info.locationValue":"Cairo, Egypt — full address confirmed via WhatsApp",
    "info.hoursTitle":"Working Hours","info.whatsappTitle":"Direct Contact",
    "footer.tagline":"Your skin care, our priority",
    "dash.back":"Back to site","dash.title":"Dashboard","dash.addNew":"+ Add New Service","dash.editSettings":"Edit Location & Hours",
    "dash.statServices":"Total Services","dash.statCases":"Successful Cases","dash.statRating":"Average Rating","dash.statMode":"Data Mode",
    "dash.listTitle":"Services List","dash.colName":"Name","dash.colPrice":"Price","dash.colDuration":"Duration",
    "modal.addTitle":"Add New Service","modal.editTitle":"Edit Service",
    "modal.nameAr":"Service name (Arabic)","modal.nameEn":"Service name (English)",
    "modal.descAr":"Short description (Arabic)","modal.descEn":"Short description (English)",
    "modal.price":"Base price (EGP)","modal.duration":"Duration (e.g. 45 min)","modal.discount":"Discount % (1-100, leave blank for none)",
    "modal.upload":"Upload service image — auto-compressed (WebP)",
    "modal.cancel":"Cancel","modal.save":"Save","modal.delete":"Delete",
    "edit":"Edit",
    "toast.saved":"Saved successfully","toast.deleted":"Service deleted","toast.selectService":"Please select a service first",
    "toast.selectDate":"Please choose a date","toast.selectTime":"Please choose or enter a time",
    "toast.wrongPasscode":"Incorrect passcode","toast.adminWelcome":"Dashboard unlocked",
    "toast.settingsSaved":"Location & hours saved",
    "mode.supabase":"Live (Supabase)","mode.local":"Local (Demo)",
    "day.sun":"Sunday","day.mon":"Monday","day.tue":"Tuesday","day.wed":"Wednesday","day.thu":"Thursday","day.fri":"Friday","day.sat":"Saturday",
    "closed.label":"Closed",
    "settings.title":"Location & Hours","settings.address":"Clinic Address","settings.mapsUrl":"Google Maps URL",
    "settings.hoursTitle":"Weekly Working Hours","settings.closed":"Closed","settings.save":"Save Changes",
    "admin.title":"Admin Login","admin.placeholder":"• • • • •","admin.submit":"Enter",
    "dash.baListTitle":"Before & After Results","dash.addBa":"+ Add Result",
    "dash.trustTitle":"Trust & Credentials","dash.trustYears":"Years of Experience","dash.trustCases":"Successful Cases Count",
    "dash.trustRating":"Rating","dash.trustSave":"Save Achievements",
    "dash.certListTitle":"Certificates","dash.addCert":"+ Add Certificate",
    "ba.modalAddTitle":"Add New Result","ba.modalEditTitle":"Edit Result",
    "ba.titleAr":"Case title (Arabic)","ba.titleEn":"Case title (English)",
    "ba.beforeUpload":"Before photo","ba.afterUpload":"After photo",
    "cert.modalAddTitle":"Add New Certificate","cert.modalEditTitle":"Edit Certificate",
    "cert.title":"Certificate title","cert.issuer":"Issuing body","cert.upload":"Certificate image (optional)",
    "toast.trustSaved":"Trust & credentials saved","toast.baSaved":"Result saved","toast.baDeleted":"Result deleted",
    "toast.certSaved":"Certificate saved","toast.certDeleted":"Certificate deleted"
  }
};

/* Half-hour slots across the working day, plus a free-text custom option. */
const TIME_SLOTS = [
  "10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM",
  "01:00 PM","01:30 PM","02:00 PM","02:30 PM","03:00 PM","03:30 PM",
  "04:00 PM","04:30 PM","05:00 PM","05:30 PM","06:00 PM","06:30 PM",
  "07:00 PM","07:30 PM","08:00 PM","08:30 PM"
];
const CUSTOM_TIME_VALUE = "__custom__";

const DAY_KEYS = ["day.sun","day.mon","day.tue","day.wed","day.thu","day.fri","day.sat"];

/* Neutral clinic-style placeholder (soft rose gradient + simple leaf mark),
   used until a real service photo is uploaded. Kept inline so the card
   layout never depends on an external image request. */
const PLACEHOLDER_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200">
     <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
       <stop offset="0" stop-color="#f3d7cd"/><stop offset="1" stop-color="#e3a79a"/>
     </linearGradient></defs>
     <rect width="300" height="200" fill="url(#g)"/>
     <circle cx="150" cy="86" r="34" fill="#ffffff" opacity="0.55"/>
     <path d="M150 64c14 0 24 11 24 24s-10 24-24 24-24-11-24-24 10-24 24-24z" fill="#c5786a" opacity="0.65"/>
     <path d="M110 150c20-18 60-18 80 0" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>
   </svg>`
);

const DEFAULT_SERVICES = [
  {id:'d1', name_ar:'تنظيف بشرة عميق', name_en:'Deep Facial Cleansing', desc_ar:'تنظيف وتقشير لبشرة نضرة وخالية من الشوائب', desc_en:'Deep cleansing & exfoliation for fresh, clear skin', price:450, discount:0, duration_ar:'45 دقيقة', duration_en:'45 min'},
  {id:'d2', name_ar:'هيدرافيشل', name_en:'HydraFacial', desc_ar:'ترطيب وتجديد الخلايا بتقنية الهيدرافيشل الحديثة', desc_en:'Hydration & cell renewal with modern HydraFacial tech', price:900, discount:10, duration_ar:'60 دقيقة', duration_en:'60 min'},
  {id:'d3', name_ar:'تقشير كيميائي', name_en:'Chemical Peel', desc_ar:'تفتيح وتوحيد لون البشرة وتقليل التصبغات', desc_en:'Brightening, even tone & pigmentation reduction', price:600, discount:0, duration_ar:'30 دقيقة', duration_en:'30 min'},
  {id:'d4', name_ar:'شد البشرة بالراديو فريكونسي', name_en:'RF Skin Tightening', desc_ar:'شد وتجديد نضارة البشرة دون جراحة', desc_en:'Non-surgical skin tightening & rejuvenation', price:1200, discount:15, duration_ar:'50 دقيقة', duration_en:'50 min'},
  {id:'d5', name_ar:'ميزوثيرابي للوجه', name_en:'Facial Mesotherapy', desc_ar:'تغذية البشرة بالفيتامينات لإشراقة فورية', desc_en:'Vitamin infusion for instant skin radiance', price:750, discount:0, duration_ar:'40 دقيقة', duration_en:'40 min'},
  {id:'d6', name_ar:'جلسة نضارة بالليزر', name_en:'Laser Glow Session', desc_ar:'تحسين ملمس البشرة ومعالجة آثار الحبوب', desc_en:'Improves skin texture and treats acne marks', price:1000, discount:0, duration_ar:'55 دقيقة', duration_en:'55 min'}
];

/* Seed before/after results — illustrative placeholders until real,
   approved client photos are uploaded from the Dashboard. */
const DEFAULT_BA_RESULTS = [
  {id:'ba1', title_ar:'تفتيح البشرة وتوحيد اللون', title_en:'Skin brightening & tone evening', beforeUrl:null, afterUrl:null},
  {id:'ba2', title_ar:'نضارة وشد البشرة', title_en:'Radiance & skin firming', beforeUrl:null, afterUrl:null}
];

const DEFAULT_CERTIFICATES = [
  {id:'c1', title_ar:'شهادة معتمدة في طب التجميل وعلوم البشرة', title_en:'Certified in aesthetic medicine & dermatology', issuer_ar:'', issuer_en:'', imageUrl:null},
  {id:'c2', title_ar:'عضوية جمعية التجميل والعناية بالبشرة', title_en:'Member of the beauty & skincare association', issuer_ar:'', issuer_en:'', imageUrl:null},
  {id:'c3', title_ar:'تدريب متقدم على أجهزة التجميل الحديثة', title_en:'Advanced training on modern cosmetic devices', issuer_ar:'', issuer_en:'', imageUrl:null}
];

/* Placeholder image for before/after halves and certificates, distinct
   tint from the service placeholder so the two are easy to tell apart. */
const PLACEHOLDER_BA_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
     <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
       <stop offset="0" stop-color="#f3d7cd"/><stop offset="1" stop-color="#ead9d2"/>
     </linearGradient></defs>
     <rect width="300" height="300" fill="url(#g2)"/>
     <circle cx="150" cy="130" r="40" fill="#ffffff" opacity="0.5"/>
     <path d="M110 220c20-20 60-20 80 0" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.6"/>
   </svg>`
);

let lang = 'ar';
let supabase = null; // Supabase client, created only if CONFIG has credentials

const state = {
  services: [],
  settings: null, // {address, mapsUrl, hours:[{day,open,close,closed}]}
  baResults: [],
  certificates: [],
  trust: null, // {years, cases, rating}
  dataMode: 'local', // 'supabase' | 'local'
  isAdmin: false,
  selectedServiceId: null,
  editingServiceId: null,
  editingBaId: null,
  editingCertId: null,
  uploadedImageDataUrl: null,
  uploadedBeforeUrl: null,
  uploadedAfterUrl: null,
  uploadedCertUrl: null,
  servicesLoaded: false, // guards against duplicate fetches
  settingsLoaded: false,
  baLoaded: false,
  certLoaded: false,
  trustLoaded: false
};

function t(key){ return STRINGS[lang][key] || key; }

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function discountedPrice(svc){
  const d = Number(svc.discount) || 0;
  if(d <= 0) return svc.price;
  return Math.round(svc.price * (100 - Math.min(d,100)) / 100);
}

/* ===================== language ===================== */
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langBtn').textContent = lang === 'ar' ? 'EN' : 'AR';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(STRINGS[lang][key] !== undefined) el.textContent = STRINGS[lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder');
    if(STRINGS[lang][key] !== undefined) el.placeholder = STRINGS[lang][key];
  });
  renderServices();
  renderBookingOptions();
  renderDashboard();
  renderInfoBox();
  renderBeforeAfter();
  renderTrustFront();
  renderCertGrid();
  renderBaDashboard();
  renderCertDashboard();
}

function toggleLang(){
  lang = lang === 'ar' ? 'en' : 'ar';
  applyLang();
}

function showToast(msg){
  const el = document.getElementById('toastMsg');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(()=>el.classList.remove('show'), 2600);
}

function scrollToBooking(){ document.getElementById('booking').scrollIntoView({behavior:'smooth'}); }
function scrollToServices(){ document.getElementById('services').scrollIntoView({behavior:'smooth'}); }

/* ===================== services render ===================== */
function renderServices(){
  const grid = document.getElementById('serviceGrid');
  grid.innerHTML = '';
  state.services.forEach(svc=>{
    const name = lang==='ar' ? svc.name_ar : svc.name_en;
    const desc = lang==='ar' ? svc.desc_ar : svc.desc_en;
    const duration = lang==='ar' ? svc.duration_ar : svc.duration_en;
    const final = discountedPrice(svc);
    const hasDiscount = final < svc.price;
    const card = document.createElement('div');
    card.className = 'svc-card' + (state.selectedServiceId===svc.id ? ' selected':'');
    card.addEventListener('click', ()=>selectService(svc.id));
    const currency = lang==='ar' ? 'ج.م' : 'EGP';
    card.innerHTML = `
      <img class="svc-thumb" src="${escapeHtml(svc.imageUrl || PLACEHOLDER_IMG)}" alt="">
      <h3>${escapeHtml(name||'')}</h3>
      <p>${escapeHtml(desc||'')}</p>
      <div class="svc-meta">
        <div class="svc-price-wrap">
          <span class="svc-price">${final} ${currency}</span>
          ${hasDiscount ? `<span class="svc-price-original">${svc.price} ${currency}</span><span class="svc-discount-badge">-${svc.discount}%</span>` : ``}
        </div>
        <span class="svc-duration">${escapeHtml(duration||'')}</span>
      </div>`;
    grid.appendChild(card);
  });
}

function selectService(id){
  state.selectedServiceId = id;
  renderServices();
  const sel = document.getElementById('bookService');
  if(sel) sel.value = id;
  renderPriceSummary();
}

/* ===================== booking options ===================== */
function renderBookingOptions(){
  const svcSel = document.getElementById('bookService');
  svcSel.innerHTML = '';
  state.services.forEach(svc=>{
    const opt = document.createElement('option');
    opt.value = svc.id;
    opt.textContent = lang==='ar' ? svc.name_ar : svc.name_en;
    svcSel.appendChild(opt);
  });
  if(state.selectedServiceId) svcSel.value = state.selectedServiceId;
  svcSel.onchange = ()=>{ state.selectedServiceId = svcSel.value; renderServices(); renderPriceSummary(); };

  const dateInput = document.getElementById('bookDate');
  const todayStr = new Date().toISOString().slice(0,10);
  dateInput.min = todayStr;
  if(!dateInput.value) dateInput.value = todayStr;

  const timeSel = document.getElementById('bookTime');
  const prevTime = timeSel.value;
  timeSel.innerHTML = '';
  TIME_SLOTS.forEach(slot=>{
    const opt = document.createElement('option');
    opt.value = slot;
    opt.textContent = slot;
    timeSel.appendChild(opt);
  });
  const customOpt = document.createElement('option');
  customOpt.value = CUSTOM_TIME_VALUE;
  customOpt.textContent = t('book.timeCustomOption');
  timeSel.appendChild(customOpt);
  if(prevTime) timeSel.value = prevTime;
  timeSel.onchange = ()=>{
    document.getElementById('bookTimeCustom').classList.toggle('hide', timeSel.value !== CUSTOM_TIME_VALUE);
  };
  document.getElementById('bookTimeCustom').classList.toggle('hide', timeSel.value !== CUSTOM_TIME_VALUE);

  renderPriceSummary();
}

function renderPriceSummary(){
  const box = document.getElementById('bookPriceSummary');
  const svc = state.services.find(s=>s.id===document.getElementById('bookService').value);
  if(!svc){ box.innerHTML = ''; return; }
  const final = discountedPrice(svc);
  const duration = lang==='ar' ? svc.duration_ar : svc.duration_en;
  const currency = lang==='ar' ? 'ج.م' : 'EGP';
  box.innerHTML = `<b>${final} ${currency}</b>${final<svc.price?`<span class="old">${svc.price} ${currency}</span>`:''} · ${escapeHtml(duration||'')}`;
}

function sendWhatsApp(){
  const svc = state.services.find(s=>s.id===document.getElementById('bookService').value);
  if(!svc){ showToast(t('toast.selectService')); return; }
  const dateVal = document.getElementById('bookDate').value;
  if(!dateVal){ showToast(t('toast.selectDate')); return; }
  const timeSel = document.getElementById('bookTime');
  let timeVal = timeSel.value;
  if(timeVal === CUSTOM_TIME_VALUE){
    timeVal = document.getElementById('bookTimeCustom').value.trim();
    if(!timeVal){ showToast(t('toast.selectTime')); return; }
  }

  const name = lang==='ar' ? svc.name_ar : svc.name_en;
  const duration = lang==='ar' ? svc.duration_ar : svc.duration_en;
  const currency = lang==='ar' ? 'ج.م' : 'EGP';
  const final = discountedPrice(svc);
  const dateObj = new Date(dateVal + 'T00:00:00');
  const dateLabel = dateObj.toLocaleDateString(lang==='ar'?'ar-EG':'en-US', {weekday:'long', day:'numeric', month:'long', year:'numeric'});

  const priceLine = final < svc.price
    ? (lang==='ar' ? `${final} ${currency} (بعد خصم ${svc.discount}% من ${svc.price} ${currency})` : `${final} ${currency} (${svc.discount}% off ${svc.price} ${currency})`)
    : `${final} ${currency}`;

  const msg = lang==='ar'
    ? `مرحبًا، أرغب في حجز موعد في مركز هيذي جلو\nالخدمة: ${name}\nالسعر: ${priceLine}\nالمدة: ${duration}\nالتاريخ: ${dateLabel}\nالوقت: ${timeVal}`
    : `Hello, I'd like to book an appointment at Heathy Glow Center\nService: ${name}\nPrice: ${priceLine}\nDuration: ${duration}\nDate: ${dateLabel}\nTime: ${timeVal}`;

  const url = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

/* ===================== clinic info (location / hours / phone) ===================== */
function renderInfoBox(){
  const settings = state.settings || {address: CONFIG.CLINIC_ADDRESS, mapsUrl: CONFIG.CLINIC_MAPS_URL, hours: CONFIG.WORKING_HOURS};
  document.getElementById('addressText').textContent = settings.address;
  document.getElementById('mapsLink').href = settings.mapsUrl;

  const list = document.getElementById('hoursList');
  list.innerHTML = '';
  settings.hours.forEach(h=>{
    const row = document.createElement('div');
    row.className = 'hours-row' + (h.closed ? ' is-closed' : '');
    const dayName = t(DAY_KEYS[h.day]);
    const value = h.closed ? t('closed.label') : `${h.open} - ${h.close}`;
    row.innerHTML = `<span class="hd">${escapeHtml(dayName)}</span><span class="hv">${escapeHtml(value)}</span>`;
    list.appendChild(row);
  });
}

/* ===================== before/after results (front) ===================== */
function renderBeforeAfter(){
  const grid = document.getElementById('baGrid');
  if(!grid) return;
  grid.innerHTML = '';
  state.baResults.forEach(r=>{
    const title = lang==='ar' ? r.title_ar : r.title_en;
    const card = document.createElement('div');
    card.className = 'ba-card';
    card.innerHTML = `
      <div class="ba-split">
        <div class="ba-half before"><span class="ba-tag" data-i18n="ba.before">${t('ba.before')}</span><img class="ba-img" src="${escapeHtml(r.beforeUrl || PLACEHOLDER_BA_IMG)}" alt=""></div>
        <div class="ba-half after"><span class="ba-tag" data-i18n="ba.after">${t('ba.after')}</span><img class="ba-img" src="${escapeHtml(r.afterUrl || PLACEHOLDER_BA_IMG)}" alt=""></div>
      </div>
      <div class="ba-label">${escapeHtml(title||'')}</div>`;
    grid.appendChild(card);
  });
}

/* ===================== trust stats + certificates (front) ===================== */
function renderTrustFront(){
  const trust = state.trust || CONFIG.DEFAULT_TRUST;
  const ratingStar = trust.rating + '★';
  const setText = (id, val)=>{ const el = document.getElementById(id); if(el) el.textContent = val; };
  setText('heroYears', trust.years);
  setText('heroCases', trust.cases);
  setText('heroRating', ratingStar);
  setText('statYears', trust.years);
  setText('statCasesFront', trust.cases);
  setText('statRatingFront', trust.rating);
  setText('statCasesDash', trust.cases);
  setText('statRatingDash', ratingStar);

  const yEl = document.getElementById('t_years'), cEl = document.getElementById('t_cases'), rEl = document.getElementById('t_rating');
  if(yEl && document.activeElement !== yEl) yEl.value = trust.years;
  if(cEl && document.activeElement !== cEl) cEl.value = trust.cases;
  if(rEl && document.activeElement !== rEl) rEl.value = trust.rating;
}

function renderCertGrid(){
  const grid = document.getElementById('certGrid');
  if(!grid) return;
  grid.innerHTML = '';
  state.certificates.forEach(c=>{
    const title = lang==='ar' ? c.title_ar : c.title_en;
    const issuer = lang==='ar' ? c.issuer_ar : c.issuer_en;
    const card = document.createElement('div');
    card.className = 'cert-card';
    const thumb = c.imageUrl
      ? `<img src="${escapeHtml(c.imageUrl)}" style="width:38px;height:38px;border-radius:50%;object-fit:cover;flex-shrink:0">`
      : `<div class="cert-icon">🎓</div>`;
    card.innerHTML = `${thumb}<span>${escapeHtml(title||'')}${issuer?` — <small>${escapeHtml(issuer)}</small>`:''}</span>`;
    grid.appendChild(card);
  });
}

/* ===================== dashboard ===================== */
function showDashboard(){
  document.getElementById('landing').classList.add('hide');
  document.getElementById('dashboard').classList.remove('hide');
  renderDashboard();
}
function showLanding(){
  document.getElementById('dashboard').classList.add('hide');
  document.getElementById('landing').classList.remove('hide');
}

function renderDashboard(){
  document.getElementById('statServices').textContent = state.services.length;
  document.getElementById('statMode').textContent = state.dataMode==='supabase' ? t('mode.supabase') : t('mode.local');
  const list = document.getElementById('dashServiceList');
  list.innerHTML = '';
  state.services.forEach(svc=>{
    const name = lang==='ar' ? svc.name_ar : svc.name_en;
    const duration = lang==='ar' ? svc.duration_ar : svc.duration_en;
    const final = discountedPrice(svc);
    const currency = lang==='ar' ? 'ج.م' : 'EGP';
    const row = document.createElement('div');
    row.className = 'dash-row';
    row.innerHTML = `
      <img src="${escapeHtml(svc.imageUrl || PLACEHOLDER_IMG)}" alt="">
      <span>${escapeHtml(name||'')}</span>
      <span>${final} ${currency}${final<svc.price?` <small style="opacity:.6;text-decoration:line-through">${svc.price}</small>`:''}</span>
      <span class="col-dur">${escapeHtml(duration||'')}</span>
      <span class="col-edit"><button class="edit-btn">${t('edit')}</button></span>`;
    row.querySelector('.edit-btn').addEventListener('click', ()=>openServiceModal(svc.id));
    list.appendChild(row);
  });
}

function renderBaDashboard(){
  const list = document.getElementById('dashBaList');
  if(!list) return;
  list.innerHTML = '';
  state.baResults.forEach(r=>{
    const title = lang==='ar' ? r.title_ar : r.title_en;
    const row = document.createElement('div');
    row.className = 'ba-dash-row';
    row.innerHTML = `
      <img src="${escapeHtml(r.beforeUrl || PLACEHOLDER_BA_IMG)}" alt="">
      <img src="${escapeHtml(r.afterUrl || PLACEHOLDER_BA_IMG)}" alt="">
      <span>${escapeHtml(title||'')}</span>
      <button class="edit-btn">${t('edit')}</button>`;
    row.querySelector('.edit-btn').addEventListener('click', ()=>openBaModal(r.id));
    list.appendChild(row);
  });
}

function renderCertDashboard(){
  const list = document.getElementById('dashCertList');
  if(!list) return;
  list.innerHTML = '';
  state.certificates.forEach(c=>{
    const title = lang==='ar' ? c.title_ar : c.title_en;
    const row = document.createElement('div');
    row.className = 'cert-dash-row';
    row.innerHTML = `
      <img src="${escapeHtml(c.imageUrl || PLACEHOLDER_BA_IMG)}" alt="">
      <span>${escapeHtml(title||'')}</span>
      <button class="edit-btn">${t('edit')}</button>`;
    row.querySelector('.edit-btn').addEventListener('click', ()=>openCertModal(c.id));
    list.appendChild(row);
  });
}

/* ---- service add/edit modal ---- */
function openServiceModal(serviceId){
  state.editingServiceId = serviceId;
  state.uploadedImageDataUrl = null;
  const svc = serviceId ? state.services.find(s=>s.id===serviceId) : null;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'svcModalOverlay';
  overlay.innerHTML = `
    <div class="modal">
      <h3>${svc ? t('modal.editTitle') : t('modal.addTitle')}</h3>
      <div class="upload-box" id="uploadBox">
        <img src="${escapeHtml((svc && svc.imageUrl) || PLACEHOLDER_IMG)}" id="uploadPreview"><br>
        <span id="uploadLabel">${t('modal.upload')}</span>
        <input type="file" accept="image/*" id="fileInput" style="display:none">
      </div>
      <div class="field"><label>${t('modal.nameAr')}</label><input id="f_name_ar" value="${svc?escapeHtml(svc.name_ar||''):''}"></div>
      <div class="field"><label>${t('modal.nameEn')}</label><input id="f_name_en" value="${svc?escapeHtml(svc.name_en||''):''}"></div>
      <div class="field"><label>${t('modal.descAr')}</label><input id="f_desc_ar" value="${svc?escapeHtml(svc.desc_ar||''):''}"></div>
      <div class="field"><label>${t('modal.descEn')}</label><input id="f_desc_en" value="${svc?escapeHtml(svc.desc_en||''):''}"></div>
      <div class="discount-row">
        <div class="field"><label>${t('modal.price')}</label><input id="f_price" type="number" min="0" value="${svc?svc.price:''}"></div>
        <div class="field"><label>${t('modal.discount')}</label><input id="f_discount" type="number" min="1" max="100" value="${svc && svc.discount ? svc.discount:''}"></div>
      </div>
      <div class="field"><label>${t('modal.duration')}</label><input id="f_duration_ar" placeholder="${lang==='ar'?'المدة بالعربي':''}" value="${svc?escapeHtml(svc.duration_ar||''):''}"></div>
      <div class="field"><label>&nbsp;</label><input id="f_duration_en" placeholder="Duration in English" value="${svc?escapeHtml(svc.duration_en||''):''}"></div>
      <div class="modal-actions">
        <button class="btn-cancel" id="btnCancel">${t('modal.cancel')}</button>
        <button class="btn-save" id="btnSave">${t('modal.save')}</button>
      </div>
      ${svc ? `<div class="modal-actions"><button class="del-btn" id="btnDelete" style="flex:1">${t('modal.delete')}</button></div>` : ''}
    </div>`;
  document.body.appendChild(overlay);
  document.getElementById('uploadBox').addEventListener('click', ()=>document.getElementById('fileInput').click());
  document.getElementById('fileInput').addEventListener('change', handleImageUpload);
  document.getElementById('btnCancel').addEventListener('click', closeServiceModal);
  document.getElementById('btnSave').addEventListener('click', saveService);
  const delBtn = document.getElementById('btnDelete');
  if(delBtn) delBtn.addEventListener('click', ()=>deleteService(serviceId));
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) closeServiceModal(); });
}

function closeServiceModal(){
  const overlay = document.getElementById('svcModalOverlay');
  if(overlay) overlay.remove();
}

/* ---- client-side image resize + WebP compression ---- */
function compressToWebp(file, maxDim, quality){
  return new Promise((resolve, reject)=>{
    const img = new Image();
    const reader = new FileReader();
    reader.onload = ()=>{ img.onload = ()=>{
      let w = img.width, h = img.height;
      if(w > h && w > maxDim){ h = h*maxDim/w; w = maxDim; }
      else if(h > maxDim){ w = w*maxDim/h; h = maxDim; }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      canvas.toBlob(blob=> blob ? resolve(blob) : reject('no blob'), 'image/webp', quality);
    };
    img.onerror = reject;
    img.src = reader.result; };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function blobToDataUrl(blob){
  return new Promise((resolve,reject)=>{
    const r = new FileReader();
    r.onload = ()=>resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}

async function handleImageUpload(e){
  const file = e.target.files[0];
  if(!file) return;
  const label = document.getElementById('uploadLabel');
  label.textContent = lang==='ar' ? 'جارِ المعالجة...' : 'Processing...';
  try{
    const compressed = await compressToWebp(file, 640, 0.8);
    if(state.dataMode === 'supabase' && supabase){
      const path = `services/${Date.now()}.webp`;
      const { error } = await supabase.storage.from('clinic-media').upload(path, compressed, {contentType:'image/webp', upsert:true});
      if(error) throw error;
      const { data: pub } = supabase.storage.from('clinic-media').getPublicUrl(path);
      state.uploadedImageDataUrl = pub.publicUrl;
    } else {
      state.uploadedImageDataUrl = await blobToDataUrl(compressed);
    }
    document.getElementById('uploadPreview').src = state.uploadedImageDataUrl;
    label.textContent = lang==='ar' ? 'جاهز للحفظ ✓' : 'Ready ✓';
  }catch(err){
    label.textContent = lang==='ar' ? 'فشل رفع الصورة' : 'Upload failed';
  }
}

/* ---- persistence: Supabase (if configured) or localStorage ---- */
function initSupabase(){
  if(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY && window.supabase){
    supabase = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
    state.dataMode = 'supabase';
  } else {
    state.dataMode = 'local';
  }
}

async function loadServices(){
  if(state.servicesLoaded) return; // guard against duplicate fetches on load
  state.servicesLoaded = true;

  if(state.dataMode === 'supabase' && supabase){
    const { data, error } = await supabase.from('clinic_services').select('*').order('created_at', {ascending:true});
    if(!error && data && data.length){
      state.services = data.map(row=>({
        id: row.id, name_ar: row.name_ar, name_en: row.name_en,
        desc_ar: row.desc_ar, desc_en: row.desc_en, price: row.price, discount: row.discount || 0,
        duration_ar: row.duration_ar, duration_en: row.duration_en,
        imageUrl: row.image_url
      }));
    } else {
      state.services = DEFAULT_SERVICES.slice();
    }
  } else {
    const cached = localStorage.getItem('hgc_services');
    state.services = cached ? JSON.parse(cached) : DEFAULT_SERVICES.slice();
  }
  if(state.services.length) state.selectedServiceId = state.services[0].id;
  applyLang();
}

async function loadSettings(){
  if(state.settingsLoaded) return; // guard against duplicate fetches on load
  state.settingsLoaded = true;

  const fallback = {address: CONFIG.CLINIC_ADDRESS, mapsUrl: CONFIG.CLINIC_MAPS_URL, hours: JSON.parse(JSON.stringify(CONFIG.WORKING_HOURS))};

  if(state.dataMode === 'supabase' && supabase){
    const { data, error } = await supabase.from('clinic_settings').select('*').eq('id', 1).maybeSingle();
    if(!error && data){
      state.settings = {address: data.address || fallback.address, mapsUrl: data.maps_url || fallback.mapsUrl, hours: data.hours || fallback.hours};
    } else {
      state.settings = fallback;
    }
  } else {
    const cached = localStorage.getItem('hgc_settings');
    state.settings = cached ? JSON.parse(cached) : fallback;
  }
  renderInfoBox();
}

async function loadBaResults(){
  if(state.baLoaded) return; // guard against duplicate fetches on load
  state.baLoaded = true;

  if(state.dataMode === 'supabase' && supabase){
    const { data, error } = await supabase.from('clinic_ba_results').select('*').order('created_at', {ascending:true});
    if(!error && data && data.length){
      state.baResults = data.map(row=>({id:row.id, title_ar:row.title_ar, title_en:row.title_en, beforeUrl:row.before_url, afterUrl:row.after_url}));
    } else {
      state.baResults = DEFAULT_BA_RESULTS.slice();
    }
  } else {
    const cached = localStorage.getItem('hgc_ba_results');
    state.baResults = cached ? JSON.parse(cached) : DEFAULT_BA_RESULTS.slice();
  }
  renderBeforeAfter();
  renderBaDashboard();
}

async function loadCertificates(){
  if(state.certLoaded) return; // guard against duplicate fetches on load
  state.certLoaded = true;

  if(state.dataMode === 'supabase' && supabase){
    const { data, error } = await supabase.from('clinic_certificates').select('*').order('created_at', {ascending:true});
    if(!error && data && data.length){
      state.certificates = data.map(row=>({id:row.id, title_ar:row.title_ar, title_en:row.title_en, issuer_ar:row.issuer_ar, issuer_en:row.issuer_en, imageUrl:row.image_url}));
    } else {
      state.certificates = DEFAULT_CERTIFICATES.slice();
    }
  } else {
    const cached = localStorage.getItem('hgc_certificates');
    state.certificates = cached ? JSON.parse(cached) : DEFAULT_CERTIFICATES.slice();
  }
  renderCertGrid();
  renderCertDashboard();
}

async function loadTrust(){
  if(state.trustLoaded) return; // guard against duplicate fetches on load
  state.trustLoaded = true;

  if(state.dataMode === 'supabase' && supabase){
    const { data, error } = await supabase.from('clinic_trust').select('*').eq('id', 1).maybeSingle();
    state.trust = (!error && data) ? {years:data.years, cases:data.cases, rating:data.rating} : {...CONFIG.DEFAULT_TRUST};
  } else {
    const cached = localStorage.getItem('hgc_trust');
    state.trust = cached ? JSON.parse(cached) : {...CONFIG.DEFAULT_TRUST};
  }
  renderTrustFront();
}

function persistLocal(){
  if(state.dataMode === 'local'){
    try{ localStorage.setItem('hgc_services', JSON.stringify(state.services)); }catch(e){}
  }
}
function persistSettingsLocal(){
  if(state.dataMode === 'local'){
    try{ localStorage.setItem('hgc_settings', JSON.stringify(state.settings)); }catch(e){}
  }
}
function persistBaLocal(){
  if(state.dataMode === 'local'){
    try{ localStorage.setItem('hgc_ba_results', JSON.stringify(state.baResults)); }catch(e){}
  }
}
function persistCertLocal(){
  if(state.dataMode === 'local'){
    try{ localStorage.setItem('hgc_certificates', JSON.stringify(state.certificates)); }catch(e){}
  }
}

async function saveService(){
  const discountVal = Number(document.getElementById('f_discount').value) || 0;
  const data = {
    name_ar: document.getElementById('f_name_ar').value.trim(),
    name_en: document.getElementById('f_name_en').value.trim(),
    desc_ar: document.getElementById('f_desc_ar').value.trim(),
    desc_en: document.getElementById('f_desc_en').value.trim(),
    price: Number(document.getElementById('f_price').value) || 0,
    discount: Math.max(0, Math.min(100, discountVal)),
    duration_ar: document.getElementById('f_duration_ar').value.trim(),
    duration_en: document.getElementById('f_duration_en').value.trim()
  };
  if(state.uploadedImageDataUrl) data.imageUrl = state.uploadedImageDataUrl;

  if(state.editingServiceId){
    const idx = state.services.findIndex(s=>s.id===state.editingServiceId);
    if(idx>-1) state.services[idx] = {...state.services[idx], ...data};
    if(state.dataMode === 'supabase' && supabase){
      await supabase.from('clinic_services').update({
        name_ar:data.name_ar, name_en:data.name_en, desc_ar:data.desc_ar, desc_en:data.desc_en,
        price:data.price, discount:data.discount, duration_ar:data.duration_ar, duration_en:data.duration_en,
        image_url:data.imageUrl || state.services[idx].imageUrl || null
      }).eq('id', state.editingServiceId);
    }
  } else {
    const id = 's_' + Date.now();
    const newSvc = {id, ...data};
    if(state.dataMode === 'supabase' && supabase){
      const { data: inserted, error } = await supabase.from('clinic_services').insert({
        name_ar:data.name_ar, name_en:data.name_en, desc_ar:data.desc_ar, desc_en:data.desc_en,
        price:data.price, discount:data.discount, duration_ar:data.duration_ar, duration_en:data.duration_en,
        image_url:data.imageUrl || null
      }).select().single();
      if(!error && inserted) newSvc.id = inserted.id;
    }
    state.services.push(newSvc);
  }
  persistLocal();
  closeServiceModal();
  applyLang();
  showToast(t('toast.saved'));
}

async function deleteService(id){
  state.services = state.services.filter(s=>s.id!==id);
  if(state.dataMode === 'supabase' && supabase){
    await supabase.from('clinic_services').delete().eq('id', id);
  }
  persistLocal();
  closeServiceModal();
  applyLang();
  showToast(t('toast.deleted'));
}

/* ---- before/after result add/edit modal ---- */
function openBaModal(resultId){
  state.editingBaId = resultId;
  state.uploadedBeforeUrl = null;
  state.uploadedAfterUrl = null;
  const r = resultId ? state.baResults.find(x=>x.id===resultId) : null;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'baModalOverlay';
  overlay.innerHTML = `
    <div class="modal">
      <h3>${r ? t('ba.modalEditTitle') : t('ba.modalAddTitle')}</h3>
      <div class="field"><label>${t('ba.titleAr')}</label><input id="ba_title_ar" value="${r?escapeHtml(r.title_ar||''):''}"></div>
      <div class="field"><label>${t('ba.titleEn')}</label><input id="ba_title_en" value="${r?escapeHtml(r.title_en||''):''}"></div>
      <div class="field"><label>${t('ba.beforeUpload')}</label>
        <div class="upload-box" id="baBeforeBox">
          <img src="${escapeHtml((r && r.beforeUrl) || PLACEHOLDER_BA_IMG)}" id="baBeforePreview"><br>
          <span id="baBeforeLabel">${t('modal.upload')}</span>
          <input type="file" accept="image/*" id="baBeforeFile" style="display:none">
        </div>
      </div>
      <div class="field"><label>${t('ba.afterUpload')}</label>
        <div class="upload-box" id="baAfterBox">
          <img src="${escapeHtml((r && r.afterUrl) || PLACEHOLDER_BA_IMG)}" id="baAfterPreview"><br>
          <span id="baAfterLabel">${t('modal.upload')}</span>
          <input type="file" accept="image/*" id="baAfterFile" style="display:none">
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" id="baBtnCancel">${t('modal.cancel')}</button>
        <button class="btn-save" id="baBtnSave">${t('modal.save')}</button>
      </div>
      ${r ? `<div class="modal-actions"><button class="del-btn" id="baBtnDelete" style="flex:1">${t('modal.delete')}</button></div>` : ''}
    </div>`;
  document.body.appendChild(overlay);

  document.getElementById('baBeforeBox').addEventListener('click', ()=>document.getElementById('baBeforeFile').click());
  document.getElementById('baAfterBox').addEventListener('click', ()=>document.getElementById('baAfterFile').click());
  document.getElementById('baBeforeFile').addEventListener('change', (e)=>handleBaImageUpload(e, 'before'));
  document.getElementById('baAfterFile').addEventListener('change', (e)=>handleBaImageUpload(e, 'after'));
  document.getElementById('baBtnCancel').addEventListener('click', closeBaModal);
  document.getElementById('baBtnSave').addEventListener('click', saveBa);
  const delBtn = document.getElementById('baBtnDelete');
  if(delBtn) delBtn.addEventListener('click', ()=>deleteBa(resultId));
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) closeBaModal(); });
}

function closeBaModal(){
  const overlay = document.getElementById('baModalOverlay');
  if(overlay) overlay.remove();
}

async function handleBaImageUpload(e, which){
  const file = e.target.files[0];
  if(!file) return;
  const label = document.getElementById(which==='before' ? 'baBeforeLabel' : 'baAfterLabel');
  const preview = document.getElementById(which==='before' ? 'baBeforePreview' : 'baAfterPreview');
  label.textContent = lang==='ar' ? 'جارِ المعالجة...' : 'Processing...';
  try{
    const compressed = await compressToWebp(file, 640, 0.8);
    let url;
    if(state.dataMode === 'supabase' && supabase){
      const path = `ba-results/${Date.now()}-${which}.webp`;
      const { error } = await supabase.storage.from('clinic-media').upload(path, compressed, {contentType:'image/webp', upsert:true});
      if(error) throw error;
      const { data: pub } = supabase.storage.from('clinic-media').getPublicUrl(path);
      url = pub.publicUrl;
    } else {
      url = await blobToDataUrl(compressed);
    }
    if(which==='before') state.uploadedBeforeUrl = url; else state.uploadedAfterUrl = url;
    preview.src = url;
    label.textContent = lang==='ar' ? 'جاهز للحفظ ✓' : 'Ready ✓';
  }catch(err){
    label.textContent = lang==='ar' ? 'فشل رفع الصورة' : 'Upload failed';
  }
}

async function saveBa(){
  const data = {
    title_ar: document.getElementById('ba_title_ar').value.trim(),
    title_en: document.getElementById('ba_title_en').value.trim()
  };
  if(state.uploadedBeforeUrl) data.beforeUrl = state.uploadedBeforeUrl;
  if(state.uploadedAfterUrl) data.afterUrl = state.uploadedAfterUrl;

  if(state.editingBaId){
    const idx = state.baResults.findIndex(x=>x.id===state.editingBaId);
    if(idx>-1) state.baResults[idx] = {...state.baResults[idx], ...data};
    if(state.dataMode === 'supabase' && supabase){
      await supabase.from('clinic_ba_results').update({
        title_ar:data.title_ar, title_en:data.title_en,
        before_url:data.beforeUrl || state.baResults[idx].beforeUrl || null,
        after_url:data.afterUrl || state.baResults[idx].afterUrl || null
      }).eq('id', state.editingBaId);
    }
  } else {
    const id = 'ba_' + Date.now();
    const newItem = {id, ...data};
    if(state.dataMode === 'supabase' && supabase){
      const { data: inserted, error } = await supabase.from('clinic_ba_results').insert({
        title_ar:data.title_ar, title_en:data.title_en,
        before_url:data.beforeUrl || null, after_url:data.afterUrl || null
      }).select().single();
      if(!error && inserted) newItem.id = inserted.id;
    }
    state.baResults.push(newItem);
  }
  persistBaLocal();
  closeBaModal();
  applyLang();
  showToast(t('toast.baSaved'));
}

async function deleteBa(id){
  state.baResults = state.baResults.filter(x=>x.id!==id);
  if(state.dataMode === 'supabase' && supabase){
    await supabase.from('clinic_ba_results').delete().eq('id', id);
  }
  persistBaLocal();
  closeBaModal();
  applyLang();
  showToast(t('toast.baDeleted'));
}

/* ---- certificate add/edit modal ---- */
function openCertModal(certId){
  state.editingCertId = certId;
  state.uploadedCertUrl = null;
  const c = certId ? state.certificates.find(x=>x.id===certId) : null;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'certModalOverlay';
  overlay.innerHTML = `
    <div class="modal">
      <h3>${c ? t('cert.modalEditTitle') : t('cert.modalAddTitle')}</h3>
      <div class="upload-box" id="certBox">
        <img src="${escapeHtml((c && c.imageUrl) || PLACEHOLDER_BA_IMG)}" id="certPreview"><br>
        <span id="certLabel">${t('cert.upload')}</span>
        <input type="file" accept="image/*" id="certFile" style="display:none">
      </div>
      <div class="field"><label>${t('cert.title')} (AR)</label><input id="c_title_ar" value="${c?escapeHtml(c.title_ar||''):''}"></div>
      <div class="field"><label>${t('cert.title')} (EN)</label><input id="c_title_en" value="${c?escapeHtml(c.title_en||''):''}"></div>
      <div class="field"><label>${t('cert.issuer')} (AR)</label><input id="c_issuer_ar" value="${c?escapeHtml(c.issuer_ar||''):''}"></div>
      <div class="field"><label>${t('cert.issuer')} (EN)</label><input id="c_issuer_en" value="${c?escapeHtml(c.issuer_en||''):''}"></div>
      <div class="modal-actions">
        <button class="btn-cancel" id="certBtnCancel">${t('modal.cancel')}</button>
        <button class="btn-save" id="certBtnSave">${t('modal.save')}</button>
      </div>
      ${c ? `<div class="modal-actions"><button class="del-btn" id="certBtnDelete" style="flex:1">${t('modal.delete')}</button></div>` : ''}
    </div>`;
  document.body.appendChild(overlay);

  document.getElementById('certBox').addEventListener('click', ()=>document.getElementById('certFile').click());
  document.getElementById('certFile').addEventListener('change', handleCertImageUpload);
  document.getElementById('certBtnCancel').addEventListener('click', closeCertModal);
  document.getElementById('certBtnSave').addEventListener('click', saveCert);
  const delBtn = document.getElementById('certBtnDelete');
  if(delBtn) delBtn.addEventListener('click', ()=>deleteCert(certId));
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) closeCertModal(); });
}

function closeCertModal(){
  const overlay = document.getElementById('certModalOverlay');
  if(overlay) overlay.remove();
}

async function handleCertImageUpload(e){
  const file = e.target.files[0];
  if(!file) return;
  const label = document.getElementById('certLabel');
  label.textContent = lang==='ar' ? 'جارِ المعالجة...' : 'Processing...';
  try{
    const compressed = await compressToWebp(file, 640, 0.8);
    let url;
    if(state.dataMode === 'supabase' && supabase){
      const path = `certificates/${Date.now()}.webp`;
      const { error } = await supabase.storage.from('clinic-media').upload(path, compressed, {contentType:'image/webp', upsert:true});
      if(error) throw error;
      const { data: pub } = supabase.storage.from('clinic-media').getPublicUrl(path);
      url = pub.publicUrl;
    } else {
      url = await blobToDataUrl(compressed);
    }
    state.uploadedCertUrl = url;
    document.getElementById('certPreview').src = url;
    label.textContent = lang==='ar' ? 'جاهز للحفظ ✓' : 'Ready ✓';
  }catch(err){
    label.textContent = lang==='ar' ? 'فشل رفع الصورة' : 'Upload failed';
  }
}

async function saveCert(){
  const data = {
    title_ar: document.getElementById('c_title_ar').value.trim(),
    title_en: document.getElementById('c_title_en').value.trim(),
    issuer_ar: document.getElementById('c_issuer_ar').value.trim(),
    issuer_en: document.getElementById('c_issuer_en').value.trim()
  };
  if(state.uploadedCertUrl) data.imageUrl = state.uploadedCertUrl;

  if(state.editingCertId){
    const idx = state.certificates.findIndex(x=>x.id===state.editingCertId);
    if(idx>-1) state.certificates[idx] = {...state.certificates[idx], ...data};
    if(state.dataMode === 'supabase' && supabase){
      await supabase.from('clinic_certificates').update({
        title_ar:data.title_ar, title_en:data.title_en, issuer_ar:data.issuer_ar, issuer_en:data.issuer_en,
        image_url:data.imageUrl || state.certificates[idx].imageUrl || null
      }).eq('id', state.editingCertId);
    }
  } else {
    const id = 'cert_' + Date.now();
    const newItem = {id, ...data};
    if(state.dataMode === 'supabase' && supabase){
      const { data: inserted, error } = await supabase.from('clinic_certificates').insert({
        title_ar:data.title_ar, title_en:data.title_en, issuer_ar:data.issuer_ar, issuer_en:data.issuer_en,
        image_url:data.imageUrl || null
      }).select().single();
      if(!error && inserted) newItem.id = inserted.id;
    }
    state.certificates.push(newItem);
  }
  persistCertLocal();
  closeCertModal();
  applyLang();
  showToast(t('toast.certSaved'));
}

async function deleteCert(id){
  state.certificates = state.certificates.filter(x=>x.id!==id);
  if(state.dataMode === 'supabase' && supabase){
    await supabase.from('clinic_certificates').delete().eq('id', id);
  }
  persistCertLocal();
  closeCertModal();
  applyLang();
  showToast(t('toast.certDeleted'));
}

/* ---- trust & credentials (years / cases / rating) ---- */
async function saveTrust(){
  const trust = {
    years: document.getElementById('t_years').value.trim() || CONFIG.DEFAULT_TRUST.years,
    cases: document.getElementById('t_cases').value.trim() || CONFIG.DEFAULT_TRUST.cases,
    rating: document.getElementById('t_rating').value.trim() || CONFIG.DEFAULT_TRUST.rating
  };
  state.trust = trust;
  if(state.dataMode === 'supabase' && supabase){
    await supabase.from('clinic_trust').upsert({id:1, years:trust.years, cases:trust.cases, rating:trust.rating});
  }
  try{ if(state.dataMode==='local') localStorage.setItem('hgc_trust', JSON.stringify(trust)); }catch(e){}
  renderTrustFront();
  showToast(t('toast.trustSaved'));
}

/* ---- clinic settings modal (address, maps url, weekly hours) ---- */
function openSettingsModal(){
  const s = state.settings || {address: CONFIG.CLINIC_ADDRESS, mapsUrl: CONFIG.CLINIC_MAPS_URL, hours: CONFIG.WORKING_HOURS};
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'settingsModalOverlay';

  const hoursRows = s.hours.map(h=>`
    <div class="hours-edit-row" data-day="${h.day}">
      <label class="hd-label">${escapeHtml(t(DAY_KEYS[h.day]))}</label>
      <input type="time" class="h-open" value="${h.open}" ${h.closed?'disabled':''}>
      <input type="time" class="h-close" value="${h.close}" ${h.closed?'disabled':''}>
      <label class="closed-toggle"><input type="checkbox" class="h-closed" ${h.closed?'checked':''}> ${t('settings.closed')}</label>
    </div>`).join('');

  overlay.innerHTML = `
    <div class="modal modal-wide">
      <h3>${t('settings.title')}</h3>
      <div class="field"><label>${t('settings.address')}</label><input id="s_address" value="${escapeHtml(s.address)}"></div>
      <div class="field"><label>${t('settings.mapsUrl')}</label><input id="s_mapsUrl" value="${escapeHtml(s.mapsUrl)}"></div>
      <div class="field"><label>${t('settings.hoursTitle')}</label></div>
      <div id="hoursEditList">${hoursRows}</div>
      <div class="modal-actions">
        <button class="btn-cancel" id="sBtnCancel">${t('modal.cancel')}</button>
        <button class="btn-save" id="sBtnSave">${t('settings.save')}</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  overlay.querySelectorAll('.h-closed').forEach(cb=>{
    cb.addEventListener('change', ()=>{
      const row = cb.closest('.hours-edit-row');
      row.querySelector('.h-open').disabled = cb.checked;
      row.querySelector('.h-close').disabled = cb.checked;
    });
  });
  document.getElementById('sBtnCancel').addEventListener('click', ()=>overlay.remove());
  document.getElementById('sBtnSave').addEventListener('click', saveSettings);
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) overlay.remove(); });
}

async function saveSettings(){
  const overlay = document.getElementById('settingsModalOverlay');
  const address = document.getElementById('s_address').value.trim();
  const mapsUrl = document.getElementById('s_mapsUrl').value.trim();
  const hours = Array.from(overlay.querySelectorAll('.hours-edit-row')).map(row=>({
    day: Number(row.getAttribute('data-day')),
    open: row.querySelector('.h-open').value,
    close: row.querySelector('.h-close').value,
    closed: row.querySelector('.h-closed').checked
  }));
  state.settings = {address, mapsUrl, hours};

  if(state.dataMode === 'supabase' && supabase){
    await supabase.from('clinic_settings').upsert({id:1, address, maps_url:mapsUrl, hours});
  }
  persistSettingsLocal();
  overlay.remove();
  renderInfoBox();
  showToast(t('toast.settingsSaved'));
}

/* ===================== admin passcode gate ===================== */
function openAdminModal(){
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'adminModalOverlay';
  overlay.innerHTML = `
    <div class="modal" style="max-width:320px;text-align:center">
      <h3>${t('admin.title')}</h3>
      <input type="password" inputmode="numeric" maxlength="12" class="passcode-input" id="passcodeInput" placeholder="${t('admin.placeholder')}">
      <div class="modal-actions">
        <button class="btn-cancel" id="aBtnCancel">${t('modal.cancel')}</button>
        <button class="btn-save" id="aBtnSubmit">${t('admin.submit')}</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  const input = document.getElementById('passcodeInput');
  input.focus();
  const submit = ()=>{
    if(input.value === CONFIG.ADMIN_PASSCODE){
      state.isAdmin = true;
      document.getElementById('adminBtn').classList.add('signed-in');
      document.getElementById('dashNavBtn').classList.remove('hide');
      overlay.remove();
      showToast(t('toast.adminWelcome'));
    } else {
      showToast(t('toast.wrongPasscode'));
      input.value = '';
      input.focus();
    }
  };
  document.getElementById('aBtnSubmit').addEventListener('click', submit);
  input.addEventListener('keydown', (e)=>{ if(e.key==='Enter') submit(); });
  document.getElementById('aBtnCancel').addEventListener('click', ()=>overlay.remove());
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) overlay.remove(); });
}

function handleAdminClick(){
  if(state.isAdmin){ showDashboard(); return; }
  openAdminModal();
}

/* ===================== bootstrap (runs once) ===================== */
function bindEvents(){
  document.getElementById('langBtn').addEventListener('click', toggleLang);
  document.getElementById('adminBtn').addEventListener('click', handleAdminClick);
  document.getElementById('dashNavBtn').addEventListener('click', showDashboard);
  document.getElementById('dashBackBtn').addEventListener('click', showLanding);
  document.getElementById('dashAddBtn').addEventListener('click', ()=>openServiceModal(null));
  document.getElementById('dashSettingsBtn').addEventListener('click', openSettingsModal);
  document.getElementById('dashAddBaBtn').addEventListener('click', ()=>openBaModal(null));
  document.getElementById('dashAddCertBtn').addEventListener('click', ()=>openCertModal(null));
  document.getElementById('dashSaveTrustBtn').addEventListener('click', saveTrust);
  document.getElementById('bookNavBtn').addEventListener('click', scrollToBooking);
  document.getElementById('heroBookBtn').addEventListener('click', scrollToBooking);
  document.getElementById('heroServicesBtn').addEventListener('click', scrollToServices);
  document.getElementById('waSubmitBtn').addEventListener('click', sendWhatsApp);
  document.getElementById('bookDate').addEventListener('change', renderPriceSummary);
}

function init(){
  bindEvents();
  initSupabase();
  loadServices();     // single call, guarded against re-entry
  loadSettings();     // single call, guarded against re-entry
  loadBaResults();    // single call, guarded against re-entry
  loadCertificates(); // single call, guarded against re-entry
  loadTrust();        // single call, guarded against re-entry
}

document.addEventListener('DOMContentLoaded', init);
