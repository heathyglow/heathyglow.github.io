/* =====================================================================
   Heathy Glow Center — main script
   Modular persistence: Supabase if configured below, else localStorage.
   Admin access: simple passcode gate (00000 by default).
   ===================================================================== */

const CONFIG = {
  // Fill both to enable Supabase persistence (shared across all visitors).
  // Leave empty to use localStorage only (works per-browser, no backend).
  SUPABASE_URL: "https://ypnxafiqnowbhwciwwvp.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_yrEN0ZkWVrWrNDTMg8cMDg_KuT2xZgU",

  WHATSAPP_NUMBER: "201094875424",
  ADMIN_PASSCODE: "00000",
  STORAGE_BUCKET: "media",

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

  DEFAULT_TRUST: {years:"+8", cases:"+1200", rating:"4.9"},

  // Live production URL — used to build deep links and the share/recommendation
  // message so a shared link always points at the real published site, even
  // when testing locally.
  SITE_URL: "https://heathyglow.github.io/"
};

/* ===================== i18n ===================== */
const STRINGS = {
  ar: {
    "brand":"مركز هيلثي جلو",
    "doctor.name":"دكتورة نجلاء إبراهيم السيد",
    "nav.dashboard":"لوحة التحكم","nav.book":"احجزي الآن",
    "hero.heading":"جمالك الحقيقي يبدأ من الداخل.. مرحباً بكِ في Healthy Glow",
    "hero.bodyP1":"في مركز هيلثي جلو، مش بنقدم مجرد جلسات تجميل، إحنا بنقدم عناية متكاملة بمعنى الكلمة. بفضل خلفية طبية وتدريبية معتمدة تجمع بين التغذية العلاجية، علوم البشرة، واللياقة البدنية، صممنا برامجنا عشان تساعدك توصلي لنسخة أفضل وأكثر إشراقة من نفسك.",
    "hero.bodyP2":"نستخدم أحدث الأجهزة المعتمدة وأعلى معايير التعقيم، وبنقدملك خطط مخصصة (تغذية، عناية بالبشرة، أو شد وتنحيف) بإشراف متخصص لضمان صحتك وجمالك.",
    "hero.ctaPrimary":"احجزي استشارتك المجانية","hero.ctaGhost":"تعرفي على خدماتنا",
    "hero.yearsLabel":"سنوات خبرة","hero.casesLabel":"حالة ناجحة","hero.ratingLabel":"تقييم العميلات",
    "pill.sterile":"تعقيم كامل","pill.devices":"أجهزة معتمدة","pill.consult":"استشارة أولية",
    "ba.eyebrow":"نتائج حقيقية","ba.title":"قبل وبعد",
    "ba.before":"قبل","ba.after":"بعد","ba.case1":"تفتيح البشرة وتوحيد اللون","ba.case2":"نضارة وشد البشرة",
    "cred.eyebrow":"موثوقية","cred.title":"شهاداتنا وإنجازاتنا",
    "cred.years":"سنوات خبرة","cred.cases":"حالة تمت بنجاح","cred.rating":"تقييم من 5","cred.sterile":"تعقيم كامل",
    "cred.cert1":"شهادة معتمدة في طب التجميل وعلوم البشرة","cred.cert2":"عضوية جمعية التجميل والعناية بالبشرة","cred.cert3":"تدريب متقدم على أجهزة التجميل الحديثة",
    "book.eyebrow":"حجز سريع","book.title":"احجز موعدك الآن","book.sub":"اختاري الخدمة والموعد المناسب وسيتم تحويلك مباشرة للواتساب لتأكيد الحجز",
    "book.categoryLabel":"القسم","book.serviceLabel":"الخدمة","book.dayLabel":"التاريخ","book.timeLabel":"الوقت","book.submit":"إتمام الحجز عبر واتساب",
    "book.priceLabel":"السعر","book.customTimePlaceholder":"حددي الوقت المفضل",
    "book.timeCustomOption":"وقت آخر (حددي في الحقل)",
    "info.locationTitle":"الموقع","info.locationValue":"القاهرة، مصر — يتم تأكيد العنوان بالتفصيل عبر واتساب",
    "info.hoursTitle":"ساعات العمل","info.whatsappTitle":"تواصل مباشر",
    "footer.tagline":"العناية بصحتك وجمالك أولويتنا","footer.cv":"السيرة الذاتية",
    "dash.back":"رجوع للموقع","dash.title":"لوحة التحكم","dash.addNew":"+ إضافة خدمة جديدة","dash.editSettings":"تعديل الموقع والمواعيد",
    "dash.statServices":"عدد الخدمات","dash.statCases":"حالة ناجحة","dash.statRating":"متوسط التقييم","dash.statMode":"وضع البيانات",
    "dash.listTitle":"قائمة الخدمات","dash.colName":"الاسم","dash.colPrice":"السعر","dash.colDuration":"المدة",
    "modal.addTitle":"إضافة خدمة جديدة","modal.editTitle":"تعديل الخدمة",
    "modal.nameAr":"اسم الخدمة (عربي)","modal.nameEn":"اسم الخدمة (إنجليزي)",
    "modal.descAr":"ملخص قصير للبطاقة (عربي)","modal.descEn":"ملخص قصير للبطاقة (إنجليزي)",
    "modal.detailsAr":"المقال التفصيلي الكامل (عربي)","modal.detailsEn":"المقال التفصيلي الكامل (إنجليزي)",
    "modal.price":"السعر الأساسي (جنيه)","modal.duration":"المدة (مثال: 45 دقيقة)","modal.discount":"نسبة الخصم % (1-100، اتركي فارغًا لعدم وجود خصم)",
    "modal.upload":"رفع صورة الخدمة — سيتم ضغطها تلقائيًا (WebP)",
    "modal.category":"التصنيف",
    "modal.cancel":"إلغاء","modal.save":"حفظ","modal.delete":"حذف","modal.close":"إغلاق","modal.share":"مشاركة",
    "share.native":"مشاركة عبر الجهاز","share.whatsapp":"واتساب","share.telegram":"تيليجرام","share.facebook":"فيسبوك","share.instagram":"إنستجرام","share.youtube":"يوتيوب","share.copyLink":"نسخ التوصية والرابط",
    "share.withImage":"مشاركة بالصورة","share.openImage":"فتح/حفظ الصورة",
    "toast.linkCopied":"تم نسخ التوصية والرابط","toast.copiedForInstagram":"تم نسخ التوصية والرابط — افتحي إنستجرام وألصقيها في منشور أو ستوري","toast.copiedForYoutube":"تم نسخ التوصية والرابط — افتحي يوتيوب وألصقيها في الوصف أو التعليق",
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
    "dash.catTitle":"تصنيفات وخدمات العناية","dash.addCategory":"+ إضافة تصنيف","dash.addServiceToCat":"+ إضافة خدمة",
    "dash.dragToReorder":"اسحب لإعادة الترتيب","dash.moveUp":"نقل لأعلى","dash.moveDown":"نقل لأسفل",
    "dash.catEmpty":"لا توجد خدمات في هذا التصنيف بعد",
    "dash.noCategories":"لا توجد تصنيفات بعد — أضيفي تصنيفًا أولًا",
    "ba.modalAddTitle":"إضافة نتيجة جديدة","ba.modalEditTitle":"تعديل النتيجة",
    "ba.titleAr":"عنوان الحالة (عربي)","ba.titleEn":"عنوان الحالة (إنجليزي)",
    "ba.imageUpload":"صورة قبل وبعد",
    "ba.cropTitle":"ضبط الصورة","ba.cropHint":"اسحبي الصورة واستخدمي شريط التكبير لضبط الإطار، ثم اضغطي حفظ",
    "ba.cropZoom":"تكبير/تصغير","ba.cropApply":"حفظ","ba.cropReselect":"اختيار صورة أخرى",
    "cert.modalAddTitle":"إضافة شهادة جديدة","cert.modalEditTitle":"تعديل الشهادة",
    "cert.title":"عنوان الشهادة","cert.issuer":"الجهة المانحة","cert.upload":"صورة الشهادة (اختياري)",
    "cat.modalAddTitle":"إضافة تصنيف جديد","cat.modalEditTitle":"تعديل التصنيف",
    "cat.nameAr":"اسم التصنيف (عربي)","cat.nameEn":"اسم التصنيف (إنجليزي)",
    "cat.descAr":"وصف مختصر (عربي)","cat.descEn":"وصف مختصر (إنجليزي)",
    "toast.trustSaved":"تم حفظ الثقة والإنجازات","toast.baSaved":"تم حفظ النتيجة","toast.baDeleted":"تم حذف النتيجة",
    "toast.certSaved":"تم حفظ الشهادة","toast.certDeleted":"تم حذف الشهادة",
    "toast.categorySaved":"تم حفظ التصنيف","toast.categoryDeleted":"تم حذف التصنيف",
    "toast.categoryHasServices":"لا يمكن حذف تصنيف يحتوي على خدمات، يرجى نقل أو حذف خدماته أولاً",
    "toast.categoryLastOne":"يجب أن يبقى تصنيف واحد على الأقل",
    "toast.needCategoryFirst":"يرجى إضافة تصنيف أولًا قبل إضافة خدمة",
    "toast.cloudSaveFailed":"تعذّر الحفظ في قاعدة البيانات السحابية — تحقق من الاتصال وحاول مجددًا",
    "toast.cloudDeleteFailed":"تعذّر الحذف من قاعدة البيانات السحابية",
    "toast.uploadFailed":"فشل رفع الصورة إلى التخزين السحابي",
    "cv.certifications":"الشهادات","cv.certNutrition":"التغذية وعلوم الحميات","cv.certAesthetics":"التجميل والعناية بالبشرة",
    "cv.certFitness":"اللياقة والرياضة","cv.certManagement":"الإدارة",
    "cv.techSkills":"المهارات التقنية","cv.personalSkills":"المهارات الشخصية","cv.personalData":"البيانات الشخصية",
    "cv.placeholder":"سيتم إضافة هذا المحتوى من لوحة التحكم قريبًا"
  },
  en: {
    "brand":"Heathy Glow Center",
    "doctor.name":"Dr. Naglaa Ibrahim Elsayed",
    "nav.dashboard":"Dashboard","nav.book":"Book Now",
    "hero.heading":"Your True Beauty Starts From Within.. Welcome to Healthy Glow",
    "hero.bodyP1":"At Heathy Glow Center, we don't just offer cosmetic sessions—we provide truly integrated care. Backed by certified medical and training expertise combining clinical nutrition, skin sciences, and physical fitness, our programs are designed to help you reach a healthier, more radiant version of yourself.",
    "hero.bodyP2":"We use the latest certified devices and the highest sterilization standards, offering tailored plans (nutrition, skincare, or body sculpting & slimming) under specialist supervision to ensure your health and beauty.",
    "hero.ctaPrimary":"Book Your Free Consultation","hero.ctaGhost":"Explore Our Services",
    "hero.yearsLabel":"Years of Experience","hero.casesLabel":"Successful Cases","hero.ratingLabel":"Client Rating",
    "pill.sterile":"Full Sterilization","pill.devices":"Certified Devices","pill.consult":"Initial Consultation",
    "ba.eyebrow":"Real Results","ba.title":"Before & After",
    "ba.before":"Before","ba.after":"After","ba.case1":"Skin brightening & tone evening","ba.case2":"Radiance & skin firming",
    "cred.eyebrow":"Trust","cred.title":"Credentials & Achievements",
    "cred.years":"Years of Experience","cred.cases":"Successful Cases","cred.rating":"Rating out of 5","cred.sterile":"Full Sterilization",
    "cred.cert1":"Certified in aesthetic medicine & dermatology","cred.cert2":"Member of the beauty & skincare association","cred.cert3":"Advanced training on modern cosmetic devices",
    "book.eyebrow":"Quick Booking","book.title":"Book Your Appointment Now","book.sub":"Pick the service and time that suits you — you'll be redirected to WhatsApp to confirm",
    "book.categoryLabel":"Category","book.serviceLabel":"Service","book.dayLabel":"Date","book.timeLabel":"Time","book.submit":"Confirm Booking via WhatsApp",
    "book.priceLabel":"Price","book.customTimePlaceholder":"Specify your preferred time",
    "book.timeCustomOption":"Other time (specify below)",
    "info.locationTitle":"Location","info.locationValue":"Cairo, Egypt — full address confirmed via WhatsApp",
    "info.hoursTitle":"Working Hours","info.whatsappTitle":"Direct Contact",
    "footer.tagline":"Caring for Your Health & Beauty is Our Priority","footer.cv":"CV",
    "dash.back":"Back to site","dash.title":"Dashboard","dash.addNew":"+ Add New Service","dash.editSettings":"Edit Location & Hours",
    "dash.statServices":"Total Services","dash.statCases":"Successful Cases","dash.statRating":"Average Rating","dash.statMode":"Data Mode",
    "dash.listTitle":"Services List","dash.colName":"Name","dash.colPrice":"Price","dash.colDuration":"Duration",
    "modal.addTitle":"Add New Service","modal.editTitle":"Edit Service",
    "modal.nameAr":"Service name (Arabic)","modal.nameEn":"Service name (English)",
    "modal.descAr":"Short card summary (Arabic)","modal.descEn":"Short card summary (English)",
    "modal.detailsAr":"Full detailed article (Arabic)","modal.detailsEn":"Full detailed article (English)",
    "modal.price":"Base price (EGP)","modal.duration":"Duration (e.g. 45 min)","modal.discount":"Discount % (1-100, leave blank for none)",
    "modal.upload":"Upload service image — auto-compressed (WebP)",
    "modal.category":"Category",
    "modal.cancel":"Cancel","modal.save":"Save","modal.delete":"Delete","modal.close":"Close","modal.share":"Share",
    "share.native":"Share via device","share.whatsapp":"WhatsApp","share.telegram":"Telegram","share.facebook":"Facebook","share.instagram":"Instagram","share.youtube":"YouTube","share.copyLink":"Copy Recommendation & Link",
    "share.withImage":"Share with Image","share.openImage":"Open Image",
    "toast.linkCopied":"Recommendation & link copied","toast.copiedForInstagram":"Recommendation & link copied — open Instagram and paste into a post or story","toast.copiedForYoutube":"Recommendation & link copied — open YouTube and paste into a description or comment",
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
    "dash.catTitle":"Service Categories","dash.addCategory":"+ Add Category","dash.addServiceToCat":"+ Add Service",
    "dash.dragToReorder":"Drag to reorder","dash.moveUp":"Move up","dash.moveDown":"Move down",
    "dash.catEmpty":"No services in this category yet",
    "dash.noCategories":"No categories yet — add one first",
    "ba.modalAddTitle":"Add New Result","ba.modalEditTitle":"Edit Result",
    "ba.titleAr":"Case title (Arabic)","ba.titleEn":"Case title (English)",
    "ba.imageUpload":"Before & After photo",
    "ba.cropTitle":"Adjust Photo","ba.cropHint":"Drag the image and use the zoom slider to frame it, then press Save",
    "ba.cropZoom":"Zoom","ba.cropApply":"Save","ba.cropReselect":"Choose another photo",
    "cert.modalAddTitle":"Add New Certificate","cert.modalEditTitle":"Edit Certificate",
    "cert.title":"Certificate title","cert.issuer":"Issuing body","cert.upload":"Certificate image (optional)",
    "cat.modalAddTitle":"Add New Category","cat.modalEditTitle":"Edit Category",
    "cat.nameAr":"Category name (Arabic)","cat.nameEn":"Category name (English)",
    "cat.descAr":"Short description (Arabic)","cat.descEn":"Short description (English)",
    "toast.trustSaved":"Trust & credentials saved","toast.baSaved":"Result saved","toast.baDeleted":"Result deleted",
    "toast.certSaved":"Certificate saved","toast.certDeleted":"Certificate deleted",
    "toast.categorySaved":"Category saved","toast.categoryDeleted":"Category deleted",
    "toast.categoryHasServices":"Can't delete a category that still has services — move or delete them first",
    "toast.categoryLastOne":"At least one category must remain",
    "toast.needCategoryFirst":"Please add a category before adding a service",
    "toast.cloudSaveFailed":"Could not save to the cloud database — check your connection and try again",
    "toast.cloudDeleteFailed":"Could not delete from the cloud database",
    "toast.uploadFailed":"Image upload to cloud storage failed",
    "cv.certifications":"Certifications","cv.certNutrition":"Nutrition & Dietetics","cv.certAesthetics":"Aesthetics & Skin Care",
    "cv.certFitness":"Fitness & Sports","cv.certManagement":"Management",
    "cv.techSkills":"Technical Skills","cv.personalSkills":"Personal Skills","cv.personalData":"Personal Data",
    "cv.placeholder":"This content will be added from the Dashboard soon"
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

const DEFAULT_CATEGORIES = [
  {id:'cat_default', name_ar:'العناية بالبشرة والتجميل', name_en:'Skincare & Aesthetics', desc_ar:'جلسات تجميلية وعلاجية متكاملة للعناية الكاملة ببشرتك', desc_en:'Comprehensive cosmetic and therapeutic sessions for complete skin care', sort_order:0}
];

const DEFAULT_SERVICES = [
  {id:'d1', categoryId:'cat_default', name_ar:'تنظيف بشرة عميق', name_en:'Deep Facial Cleansing', desc_ar:'تنظيف وتقشير لبشرة نضرة وخالية من الشوائب', desc_en:'Deep cleansing & exfoliation for fresh, clear skin', details_ar:'', details_en:'', price:450, discount:0, duration_ar:'45 دقيقة', duration_en:'45 min', sort_order:0},
  {id:'d2', categoryId:'cat_default', name_ar:'هيدرافيشل', name_en:'HydraFacial', desc_ar:'ترطيب وتجديد الخلايا بتقنية الهيدرافيشل الحديثة', desc_en:'Hydration & cell renewal with modern HydraFacial tech', details_ar:'', details_en:'', price:900, discount:10, duration_ar:'60 دقيقة', duration_en:'60 min', sort_order:1},
  {id:'d3', categoryId:'cat_default', name_ar:'تقشير كيميائي', name_en:'Chemical Peel', desc_ar:'تفتيح وتوحيد لون البشرة وتقليل التصبغات', desc_en:'Brightening, even tone & pigmentation reduction', details_ar:'', details_en:'', price:600, discount:0, duration_ar:'30 دقيقة', duration_en:'30 min', sort_order:2},
  {id:'d4', categoryId:'cat_default', name_ar:'شد البشرة بالراديو فريكونسي', name_en:'RF Skin Tightening', desc_ar:'شد وتجديد نضارة البشرة دون جراحة', desc_en:'Non-surgical skin tightening & rejuvenation', details_ar:'', details_en:'', price:1200, discount:15, duration_ar:'50 دقيقة', duration_en:'50 min', sort_order:3},
  {id:'d5', categoryId:'cat_default', name_ar:'ميزوثيرابي للوجه', name_en:'Facial Mesotherapy', desc_ar:'تغذية البشرة بالفيتامينات لإشراقة فورية', desc_en:'Vitamin infusion for instant skin radiance', details_ar:'', details_en:'', price:750, discount:0, duration_ar:'40 دقيقة', duration_en:'40 min', sort_order:4},
  {id:'d6', categoryId:'cat_default', name_ar:'جلسة نضارة بالليزر', name_en:'Laser Glow Session', desc_ar:'تحسين ملمس البشرة ومعالجة آثار الحبوب', desc_en:'Improves skin texture and treats acne marks', details_ar:'', details_en:'', price:1000, discount:0, duration_ar:'55 دقيقة', duration_en:'55 min', sort_order:5}
];

/* Seed before/after results — illustrative placeholders until real,
   approved client photos are uploaded from the Dashboard. */
const DEFAULT_BA_RESULTS = [
  {id:'ba1', title_ar:'تفتيح البشرة وتوحيد اللون', title_en:'Skin brightening & tone evening', beforeUrl:null, afterUrl:null, imageUrl:null},
  {id:'ba2', title_ar:'نضارة وشد البشرة', title_en:'Radiance & skin firming', beforeUrl:null, afterUrl:null, imageUrl:null}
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

/* Structured CV content for the footer "CV" modal. Placeholder sections
   are kept clearly marked until the real content is supplied, then this
   object is the only thing that needs updating. */
const CV_CONTENT = {
  ar: {
    certSections: [
      {key:'cv.certNutrition', items:[
        'دبلومة التغذية الشاملة (الإكلينيكية، الرياضية، تغذية الأطفال، إدارة السمنة) | EIF للتدريب والاستشارات',
        'دبلومة مهنية في إدارة التغذية العلاجية | أكاديمية السادات للعلوم الإدارية',
        'دورة تدريبية في إدارة السمنة ونقص الوزن | مركز التدريب والبحوث، مجلس الوحدة الاقتصادية العربية',
        'شهادة خبرة عملية في التغذية العلاجية (72 ساعة تدريبية مع أطباء) | EIF للتدريب والاستشارات'
      ]},
      {key:'cv.certAesthetics', items:[
        'دبلومة مهنية في العناية بالبشرة (بتقدير: امتياز) | معهد الفيحاء، دبي (2025)',
        'شهادة حضور - مؤتمر ملتقى خبراء التجميل | القاهرة (2024)'
      ]},
      {key:'cv.certFitness', items:[
        'الدورة الأساسية للمدربين (تخصص اللياقة البدنية) | النقابة العامة للمهن الرياضية (2022)',
        'رخصة مدرب لياقة بدنية | نقابة المهن الرياضية المصرية'
      ]},
      {key:'cv.certManagement', items:[
        'شهادة في إدارة الموارد البشرية (HRM) | مركز علوم الحاسب وتكنولوجيا المعلومات للتدريب'
      ]}
    ],
    techSkills: [
      'تخطيط التغذية الإكلينيكية والرياضية',
      'الميزوثيرابي وإجراءات التجميل',
      'تصميم البرامج الرياضية وتحليل تكوين الجسم',
      'إدارة الأمراض المزمنة (السكري، ارتفاع ضغط الدم)',
      'إدارة تشغيل الصالات الرياضية ومراكز العناية بالصحة',
      'أدوات تقييم العملاء ومتابعة التقدم'
    ],
    personalSkills: [
      'مهارات تواصل وتعامل ممتازة',
      'قيادة قوية وإدارة فرق العمل',
      'تحفيز العملاء وبناء العلاقات',
      'تحليل وحل المشكلات مع الاهتمام بالتفاصيل',
      'المبادرة والقدرة على تعدد المهام بفعالية',
      'أخلاقيات مهنية ونزاهة عالية'
    ],
    personalData: [
      'الجنسية: مصرية',
      'الحالة الاجتماعية: آنسة'
    ]
  },
  en: {
    certSections: [
      {key:'cv.certNutrition', items:[
        'Total Nutrition Diploma (Clinical, Sports, Pediatric, Obesity Management) | EIF Training & Consulting',
        'Professional Diploma in Therapeutic Nutrition Management | Sadat Academy for Management Sciences',
        'Training Course in Obesity & Underweight Management | Training & Research Center, Council of Arab Economic Unity',
        'Practical Therapeutic Nutrition Experience Certificate (72 training hours with physicians) | EIF Training & Consulting'
      ]},
      {key:'cv.certAesthetics', items:[
        'Professional Diploma in Skin Care (Grade: Excellence) | Al-Fayhaa Institute, Dubai (2025)',
        'Certificate of Attendance - Beauty Experts Assembly Conference | Cairo (2024)'
      ]},
      {key:'cv.certFitness', items:[
        'Basic Course for Trainers (Physical Fitness Specialization) | General Syndicate for Sports Professions (2022)',
        'Fitness Instructor License | Egyptian Sports Professions Syndicate'
      ]},
      {key:'cv.certManagement', items:[
        'Certificate in Human Resource Management (HRM) | Training Center of Computer Sciences & IT'
      ]}
    ],
    techSkills: [
      'Clinical & Sports Nutrition Planning',
      'Mesotherapy & Aesthetic Procedures',
      'Fitness Program & Body Composition Design',
      'Chronic Disease (Diabetes, Hypertension) Management',
      'Gym & Wellness Center Operations Management',
      'Client Assessment & Progress Monitoring Tools'
    ],
    personalSkills: [
      'Excellent Communication & Interpersonal Abilities',
      'Strong Leadership & Team Management',
      'Client Motivation & Relationship Building',
      'Analytical Problem-Solving & Detail-Oriented',
      'Proactive & Able to Multitask Effectively',
      'Professional Ethics & High Integrity'
    ],
    personalData: [
      'Nationality: Egyptian',
      'Marital Status: Single'
    ]
  }
};

let lang = 'ar';
let sbClient = null; // Supabase client, created only if CONFIG has credentials

const state = {
  categories: [],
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
  editingCategoryId: null,
  uploadedImageDataUrl: null,
  uploadedBaImageUrl: null,
  uploadedCertUrl: null,
  categoriesLoaded: false,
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

/* Legacy/local-fallback ids (e.g. "cert_1", "ba_1", "cat_default",
   timestamps) are never valid Postgres uuids. Any id reaching Supabase
   must pass this check, or an update()/delete().eq('id', id) call
   throws 22P02 "invalid input syntax for type uuid". */
function isValidUuid(id){
  return typeof id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

/* Always derive display order from sort_order (never from array/insert
   order), so both drag-and-drop and Move Up/Down just change this one
   number and every render stays in sync automatically. */
function sortByOrder(arr){
  return [...arr].sort((a,b)=>(a.sort_order ?? 0) - (b.sort_order ?? 0));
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
  renderCertCarousel();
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

/* ===================== services render (grouped by category) ===================== */
function buildServiceCard(svc){
  const name = lang==='ar' ? svc.name_ar : svc.name_en;
  const desc = lang==='ar' ? svc.desc_ar : svc.desc_en;
  const duration = lang==='ar' ? svc.duration_ar : svc.duration_en;
  const final = discountedPrice(svc);
  const hasDiscount = final < svc.price;
  const card = document.createElement('div');
  card.className = 'svc-card' + (state.selectedServiceId===svc.id ? ' selected':'');
  card.addEventListener('click', ()=>openServiceDetailModal(svc.id));
  const currency = lang==='ar' ? 'ج.م' : 'EGP';
  card.innerHTML = `
    <img class="svc-thumb" src="${escapeHtml(svc.imageUrl || PLACEHOLDER_IMG)}" alt="">
    <div class="svc-body">
      <h3>${escapeHtml(name||'')}</h3>
      <p>${escapeHtml(desc||'')}</p>
    </div>
    <div class="svc-meta">
      <div class="svc-price-wrap">
        <span class="svc-price">${final} ${currency}</span>
        ${hasDiscount ? `<span class="svc-price-original">${svc.price} ${currency}</span><span class="svc-discount-badge">-${svc.discount}%</span>` : ``}
      </div>
      <span class="svc-duration">${escapeHtml(duration||'')}</span>
    </div>`;
  return card;
}

function renderServices(){
  const container = document.getElementById('serviceCategories');
  if(!container) return;
  container.innerHTML = '';
  const usedCategoryIds = new Set(state.categories.map(c=>c.id));
  sortByOrder(state.categories).forEach(cat=>{
    const svcs = sortByOrder(state.services.filter(s=>s.categoryId===cat.id));
    if(!svcs.length) return;
    const name = lang==='ar' ? cat.name_ar : cat.name_en;
    const desc = lang==='ar' ? cat.desc_ar : cat.desc_en;
    const block = document.createElement('div');
    block.className = 'svc-category-block';
    block.innerHTML = `<div class="svc-category-head"><h3>${escapeHtml(name||'')}</h3>${desc?`<p>${escapeHtml(desc)}</p>`:''}</div>`;
    const grid = document.createElement('div');
    grid.className = 'svc-grid';
    svcs.forEach(svc=>grid.appendChild(buildServiceCard(svc)));
    block.appendChild(grid);
    container.appendChild(block);
  });
  // services left over from a removed/unknown category still show, grouped together
  const orphans = state.services.filter(s=>!usedCategoryIds.has(s.categoryId));
  if(orphans.length){
    const block = document.createElement('div');
    block.className = 'svc-category-block';
    const grid = document.createElement('div');
    grid.className = 'svc-grid';
    orphans.forEach(svc=>grid.appendChild(buildServiceCard(svc)));
    block.appendChild(grid);
    container.appendChild(block);
  }
}

function chooseServiceForBooking(id){
  state.selectedServiceId = id;
  renderServices();
  const svc = state.services.find(s=>s.id===id);
  const catSel = document.getElementById('bookCategory');
  if(svc && catSel) catSel.value = svc.categoryId;
  renderBookServiceOptions();
  scrollToBooking();
}

/* ---- service detail "mini-article" modal ---- */
function openServiceDetailModal(id){
  const svc = state.services.find(s=>s.id===id);
  if(!svc) return;
  const cat = state.categories.find(c=>c.id===svc.categoryId);
  const name = lang==='ar' ? svc.name_ar : svc.name_en;
  const catName = cat ? (lang==='ar' ? cat.name_ar : cat.name_en) : '';
  const duration = lang==='ar' ? svc.duration_ar : svc.duration_en;
  const details = (lang==='ar' ? svc.details_ar : svc.details_en) || '';
  const shortDesc = lang==='ar' ? svc.desc_ar : svc.desc_en;
  const final = discountedPrice(svc);
  const hasDiscount = final < svc.price;
  const currency = lang==='ar' ? 'ج.م' : 'EGP';

  const paragraphs = details.trim()
    ? details.split(/\n+/).filter(p=>p.trim()).map(p=>`<p>${escapeHtml(p)}</p>`).join('')
    : `<p>${escapeHtml(shortDesc||'')}</p>`;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'svcDetailOverlay';
  overlay.innerHTML = `
    <div class="modal modal-wide svc-detail-modal">
      <img class="svc-detail-img" src="${escapeHtml(svc.imageUrl || PLACEHOLDER_IMG)}" alt="">
      ${catName ? `<span class="svc-detail-badge">${escapeHtml(catName)}</span>` : ''}
      <h3>${escapeHtml(name||'')}</h3>
      <div class="svc-detail-meta">
        <span class="svc-price">${final} ${currency}</span>
        ${hasDiscount ? `<span class="svc-price-original">${svc.price} ${currency}</span><span class="svc-discount-badge">-${svc.discount}%</span>` : ''}
        <span class="svc-duration">${escapeHtml(duration||'')}</span>
      </div>
      <div class="svc-detail-article">${paragraphs}</div>
      <div class="modal-actions svc-detail-actions">
        <button class="btn-cancel" id="svcDetailCloseBtn">${t('modal.close')}</button>
        <button class="btn-share" id="svcDetailShareBtn" type="button" aria-haspopup="true" aria-expanded="false"
          data-share-id="${escapeHtml(svc.id)}">
          <svg viewBox="0 0 24 24" fill="none" width="17" height="17"><circle cx="18" cy="5" r="2.6" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="12" r="2.6" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="19" r="2.6" stroke="currentColor" stroke-width="1.8"/><path d="M8.3 10.7l7.4-4.2M8.3 13.3l7.4 4.2" stroke="currentColor" stroke-width="1.8"/></svg>
          <span>${t('modal.share')}</span>
        </button>
        <button class="btn-save" id="svcDetailBookBtn">${t('book.title')}</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  document.getElementById('svcDetailCloseBtn').addEventListener('click', ()=>{ closeShareMenu(); overlay.remove(); });
  document.getElementById('svcDetailBookBtn').addEventListener('click', ()=>{
    closeShareMenu();
    overlay.remove();
    chooseServiceForBooking(svc.id);
  });
  overlay.querySelector('.modal').addEventListener('scroll', closeShareMenu);
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay){ closeShareMenu(); overlay.remove(); } });
}

/* ---- share menu: a single popover appended to <body>, positioned with
   getBoundingClientRect so it is never clipped by the modal's own
   overflow:auto scroll box, and bound once via document-level event
   delegation so it keeps working no matter how many times the Service
   Detail modal (and its Share button) gets re-rendered. ---- */
let activeShareMenu = null;

function closeShareMenu(){
  if(activeShareMenu){
    if(activeShareMenu.btn) activeShareMenu.btn.setAttribute('aria-expanded','false');
    activeShareMenu.menu.remove();
    activeShareMenu = null;
  }
}

/* Builds the deep link for a service and the polished recommendation
   message used by every share target, in the active language. */
function buildShareMessage(svc){
  const link = `${CONFIG.SITE_URL}?service=${encodeURIComponent(svc.id)}`;
  const name = lang==='ar' ? svc.name_ar : svc.name_en;
  const shortDesc = (lang==='ar' ? svc.desc_ar : svc.desc_en) || '';
  const duration = lang==='ar' ? svc.duration_ar : svc.duration_en;
  const final = discountedPrice(svc);
  const hasDiscount = final < svc.price;

  let text;
  if(lang==='ar'){
    text = `نرشّح لك ${name} من مركز هيلثي جلو — ${shortDesc}.`
      + (duration ? `\nالمدة: ${duration}` : '')
      + `\nالسعر: ${final} ج.م` + (hasDiscount ? ` (بعد خصم ${svc.discount}% من ${svc.price} ج.م)` : '')
      + `\nالتفاصيل والحجز: ${link}`;
  } else {
    text = `I recommend ${name} at Heathy Glow Center — ${shortDesc}.`
      + (duration ? `\nDuration: ${duration}` : '')
      + `\nPrice: ${final} EGP` + (hasDiscount ? ` (${svc.discount}% off ${svc.price} EGP)` : '')
      + `\nDetails & booking: ${link}`;
  }
  return {text, link, name};
}

function getShareItems(svc){
  const {text, link, name} = buildShareMessage(svc);
  const encodedText = encodeURIComponent(text);
  const encodedLink = encodeURIComponent(link);
  const items = [];
  if(navigator.share){
    items.push({key:'native', label:t('share.native'), icon:'📱', action:()=>{
      navigator.share({title:name, text, url:link}).catch(()=>{});
    }});
  }
  if(svc.imageUrl){
    items.push({key:'shareImage', label:t('share.withImage'), icon:'🖼️', action: async ()=>{
      const fallbackShare = ()=>{
        if(navigator.share){
          navigator.share({title:name, text, url:link}).catch(()=>{
            copyTextToClipboard(text);
            showToast(t('toast.linkCopied'));
          });
        } else {
          copyTextToClipboard(text);
          showToast(t('toast.linkCopied'));
        }
      };
      try{
        const resp = await fetch(svc.imageUrl);
        const blob = await resp.blob();
        const ext = (blob.type.split('/')[1] || 'jpg').split('+')[0];
        const file = new File([blob], `service.${ext}`, {type: blob.type || 'image/jpeg'});
        if(navigator.canShare && navigator.canShare({files:[file]})){
          await navigator.share({files:[file], title:name, text});
        } else {
          fallbackShare();
        }
      }catch(err){
        console.error('Image share failed:', err);
        fallbackShare();
      }
    }});
    items.push({key:'openImage', label:t('share.openImage'), icon:'🔍', action:()=>{
      window.open(svc.imageUrl, '_blank', 'noopener');
    }});
  }
  items.push(
    {key:'whatsapp', label:t('share.whatsapp'), icon:'🟢', action:()=>{
      window.open(`https://wa.me/?text=${encodedText}`, '_blank', 'noopener');
    }},
    {key:'telegram', label:t('share.telegram'), icon:'🔵', action:()=>{
      window.open(`https://t.me/share/url?url=${encodedLink}&text=${encodedText}`, '_blank', 'noopener');
    }},
    {key:'facebook', label:t('share.facebook'), icon:'🔷', action:()=>{
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedLink}`, '_blank', 'noopener');
    }},
    {key:'instagram', label:t('share.instagram'), icon:'📷', action:()=>{
      copyTextToClipboard(text);
      showToast(t('toast.copiedForInstagram'));
      window.open('https://www.instagram.com/', '_blank', 'noopener');
    }},
    {key:'youtube', label:t('share.youtube'), icon:'▶️', action:()=>{
      copyTextToClipboard(text);
      showToast(t('toast.copiedForYoutube'));
      window.open('https://www.youtube.com/', '_blank', 'noopener');
    }},
    {key:'copy', label:t('share.copyLink'), icon:'🔗', action:()=>{
      copyTextToClipboard(text);
      showToast(t('toast.linkCopied'));
    }}
  );
  return items;
}

function openShareMenuFor(btn){
  closeShareMenu();
  const svc = state.services.find(s=>s.id===btn.dataset.shareId);
  if(!svc) return;
  const items = getShareItems(svc);

  const menu = document.createElement('div');
  menu.className = 'share-menu';
  menu.innerHTML = items.map((i,idx)=>`<button type="button" class="share-menu-item" data-idx="${idx}"><span class="share-menu-icon">${i.icon}</span><span>${escapeHtml(i.label)}</span></button>`).join('');
  document.body.appendChild(menu);

  const rect = btn.getBoundingClientRect();
  const menuRect = menu.getBoundingClientRect();
  let top = rect.top - menuRect.height - 10;
  if(top < 8) top = Math.min(rect.bottom + 10, window.innerHeight - menuRect.height - 8);
  let left = rect.left + rect.width/2 - menuRect.width/2;
  left = Math.max(8, Math.min(left, window.innerWidth - menuRect.width - 8));
  menu.style.top = `${Math.max(8, top)}px`;
  menu.style.left = `${left}px`;

  menu.querySelectorAll('.share-menu-item').forEach(itemBtn=>{
    itemBtn.addEventListener('click', (e)=>{
      e.stopPropagation();
      items[Number(itemBtn.dataset.idx)].action();
      closeShareMenu();
    });
  });

  btn.setAttribute('aria-expanded','true');
  activeShareMenu = {menu, btn};
}

function copyTextToClipboard(text){
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).catch(()=>fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text){
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try{ document.execCommand('copy'); }catch(e){}
  ta.remove();
}

/* ===================== booking options ===================== */
function renderBookCategoryOptions(){
  const catSel = document.getElementById('bookCategory');
  const prev = catSel.value;
  catSel.innerHTML = '';
  sortByOrder(state.categories).forEach(cat=>{
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = lang==='ar' ? cat.name_ar : cat.name_en;
    catSel.appendChild(opt);
  });
  if(prev && state.categories.some(c=>c.id===prev)) catSel.value = prev;
  catSel.onchange = ()=>{
    state.selectedServiceId = null;
    renderBookServiceOptions();
    renderServices();
  };
}

function renderBookServiceOptions(){
  const catSel = document.getElementById('bookCategory');
  const svcSel = document.getElementById('bookService');
  let activeCategoryId = catSel.value;
  if(!activeCategoryId){
    const svc = state.selectedServiceId ? state.services.find(s=>s.id===state.selectedServiceId) : null;
    activeCategoryId = svc ? svc.categoryId : (state.categories[0] && state.categories[0].id);
    if(activeCategoryId) catSel.value = activeCategoryId;
  }
  svcSel.innerHTML = '';
  sortByOrder(state.services.filter(s=>s.categoryId===activeCategoryId)).forEach(svc=>{
    const opt = document.createElement('option');
    opt.value = svc.id;
    opt.textContent = lang==='ar' ? svc.name_ar : svc.name_en;
    svcSel.appendChild(opt);
  });
  if(state.selectedServiceId && Array.from(svcSel.options).some(o=>o.value===state.selectedServiceId)){
    svcSel.value = state.selectedServiceId;
  } else if(svcSel.options.length){
    svcSel.selectedIndex = 0;
    state.selectedServiceId = svcSel.value;
  } else {
    state.selectedServiceId = null;
  }
  svcSel.onchange = ()=>{ state.selectedServiceId = svcSel.value; renderServices(); renderPriceSummary(); };
  renderPriceSummary();
}

function renderBookingOptions(){
  renderBookCategoryOptions();
  renderBookServiceOptions();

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
    ? `مرحبًا، أرغب في حجز موعد في مركز هيلثي جلو\nالخدمة: ${name}\nالسعر: ${priceLine}\nالمدة: ${duration}\nالتاريخ: ${dateLabel}\nالوقت: ${timeVal}`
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
    // New items store one pre-combined, cropped before/after image (r.imageUrl).
    // Legacy items saved before this change only have separate beforeUrl/afterUrl,
    // so they keep rendering as the old split card.
    card.innerHTML = r.imageUrl ? `
      <div class="ba-single"><img class="ba-img" src="${escapeHtml(r.imageUrl)}" alt=""></div>
      <div class="ba-label">${escapeHtml(title||'')}</div>` : `
      <div class="ba-split">
        <div class="ba-half before"><span class="ba-tag" data-i18n="ba.before">${t('ba.before')}</span><img class="ba-img" src="${escapeHtml(r.beforeUrl || PLACEHOLDER_BA_IMG)}" alt=""></div>
        <div class="ba-half after"><span class="ba-tag" data-i18n="ba.after">${t('ba.after')}</span><img class="ba-img" src="${escapeHtml(r.afterUrl || PLACEHOLDER_BA_IMG)}" alt=""></div>
      </div>
      <div class="ba-label">${escapeHtml(title||'')}</div>`;
    grid.appendChild(card);
  });
}

/* ===================== trust stats + certificates marquee (front) ===================== */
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

function renderCertCarousel(){
  const track = document.getElementById('certTrack');
  if(!track) return;
  track.innerHTML = '';
  state.certificates.forEach((c, idx)=>{
    const title = lang==='ar' ? c.title_ar : c.title_en;
    const card = document.createElement('div');
    card.className = 'cert-card-lg';
    const thumb = c.imageUrl
      ? `<img src="${escapeHtml(c.imageUrl)}" alt="">`
      : `<div class="cert-icon-lg">🎓</div>`;
    card.innerHTML = `<div class="cert-card-img">${thumb}</div><b>${escapeHtml(title||'')}</b>`;
    card.addEventListener('click', ()=>openCertLightbox(idx));
    track.appendChild(card);
  });
}

function scrollCertCarousel(dir){
  const viewport = document.getElementById('certViewport');
  if(!viewport) return;
  const card = viewport.querySelector('.cert-card-lg');
  const step = card ? card.getBoundingClientRect().width + 22 : 300;
  viewport.scrollBy({left: dir * step * (lang==='ar' ? -1 : 1), behavior:'smooth'});
}

/* ---- certificate fullscreen lightbox viewer ---- */
let certLightboxIndex = 0;
function openCertLightbox(index){
  if(!state.certificates.length) return;
  certLightboxIndex = index;
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.id = 'certLightboxOverlay';
  overlay.innerHTML = `
    <button class="lightbox-close" id="lightboxCloseBtn" aria-label="${t('modal.close')}">&times;</button>
    <button class="lightbox-arrow lightbox-arrow-prev" id="lightboxPrevBtn" aria-label="Previous">&lsaquo;</button>
    <div class="lightbox-body">
      <img id="lightboxImg" src="" alt="">
      <div class="lightbox-caption" id="lightboxCaption"></div>
    </div>
    <button class="lightbox-arrow lightbox-arrow-next" id="lightboxNextBtn" aria-label="Next">&rsaquo;</button>`;
  document.body.appendChild(overlay);

  const renderCurrent = ()=>{
    const c = state.certificates[certLightboxIndex];
    const title = lang==='ar' ? c.title_ar : c.title_en;
    document.getElementById('lightboxImg').src = c.imageUrl || PLACEHOLDER_BA_IMG;
    document.getElementById('lightboxCaption').textContent = title || '';
  };
  renderCurrent();

  document.getElementById('lightboxCloseBtn').addEventListener('click', closeCertLightbox);
  document.getElementById('lightboxPrevBtn').addEventListener('click', ()=>{
    certLightboxIndex = (certLightboxIndex - 1 + state.certificates.length) % state.certificates.length;
    renderCurrent();
  });
  document.getElementById('lightboxNextBtn').addEventListener('click', ()=>{
    certLightboxIndex = (certLightboxIndex + 1) % state.certificates.length;
    renderCurrent();
  });
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) closeCertLightbox(); });
}

function closeCertLightbox(){
  const overlay = document.getElementById('certLightboxOverlay');
  if(overlay) overlay.remove();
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
  renderCategoryDashboard();
}

function renderCategoryDashboard(){
  const container = document.getElementById('dashCategoryList');
  if(!container) return;
  container.innerHTML = '';
  const sortedCats = sortByOrder(state.categories);
  sortedCats.forEach((cat, catIdx)=>{
    const name = lang==='ar' ? cat.name_ar : cat.name_en;
    const desc = lang==='ar' ? cat.desc_ar : cat.desc_en;
    const svcs = sortByOrder(state.services.filter(s=>s.categoryId===cat.id));
    const block = document.createElement('div');
    block.className = 'cat-block';
    block.setAttribute('data-cat-id', cat.id);
    block.innerHTML = `
      <div class="cat-block-head">
        <div class="cat-block-title-row">
          <div class="order-ctrl">
            <span class="drag-handle" title="${t('dash.dragToReorder')}">⠿</span>
            <button type="button" class="ord-btn" data-act="catUp" ${catIdx===0?'disabled':''} aria-label="${t('dash.moveUp')}">↑</button>
            <button type="button" class="ord-btn" data-act="catDown" ${catIdx===sortedCats.length-1?'disabled':''} aria-label="${t('dash.moveDown')}">↓</button>
          </div>
          <div><h4>${escapeHtml(name||'')}</h4>${desc?`<p>${escapeHtml(desc)}</p>`:''}</div>
        </div>
        <div class="cat-block-actions">
          <button class="edit-btn" data-act="editCat">${t('edit')}</button>
          <button class="btn-primary small" data-act="addSvc">${t('dash.addServiceToCat')}</button>
        </div>
      </div>
      <div class="dash-row head">
        <span></span><span></span><span>${t('dash.colName')}</span><span>${t('dash.colPrice')}</span><span class="col-dur">${t('dash.colDuration')}</span><span class="col-edit"></span>
      </div>
      <div class="cat-svc-list" data-cat-id="${cat.id}"></div>`;
    block.querySelector('[data-act="editCat"]').addEventListener('click', ()=>openCategoryModal(cat.id));
    block.querySelector('[data-act="addSvc"]').addEventListener('click', ()=>openServiceModal(null, cat.id));
    block.querySelector('[data-act="catUp"]').addEventListener('click', ()=>moveCategory(cat.id, -1));
    block.querySelector('[data-act="catDown"]').addEventListener('click', ()=>moveCategory(cat.id, 1));

    const handle = block.querySelector('.drag-handle');
    handle.addEventListener('mousedown', ()=>{ block.draggable = true; });
    handle.addEventListener('touchstart', ()=>{ block.draggable = true; }, {passive:true});
    block.addEventListener('dragstart', ()=>{ block.classList.add('dragging'); });
    block.addEventListener('dragend', ()=>{ block.draggable = false; block.classList.remove('dragging'); });

    const list = block.querySelector('.cat-svc-list');
    if(!svcs.length){
      list.innerHTML = `<div class="cat-empty">${t('dash.catEmpty')}</div>`;
    } else {
      svcs.forEach((svc, svcIdx)=>{
        const name2 = lang==='ar' ? svc.name_ar : svc.name_en;
        const duration = lang==='ar' ? svc.duration_ar : svc.duration_en;
        const final = discountedPrice(svc);
        const currency = lang==='ar' ? 'ج.م' : 'EGP';
        const row = document.createElement('div');
        row.className = 'dash-row';
        row.setAttribute('data-svc-id', svc.id);
        row.innerHTML = `
          <div class="order-ctrl">
            <span class="drag-handle" title="${t('dash.dragToReorder')}">⠿</span>
            <button type="button" class="ord-btn" data-act="svcUp" ${svcIdx===0?'disabled':''} aria-label="${t('dash.moveUp')}">↑</button>
            <button type="button" class="ord-btn" data-act="svcDown" ${svcIdx===svcs.length-1?'disabled':''} aria-label="${t('dash.moveDown')}">↓</button>
          </div>
          <img src="${escapeHtml(svc.imageUrl || PLACEHOLDER_IMG)}" alt="">
          <span>${escapeHtml(name2||'')}</span>
          <span>${final} ${currency}${final<svc.price?` <small style="opacity:.6;text-decoration:line-through">${svc.price}</small>`:''}</span>
          <span class="col-dur">${escapeHtml(duration||'')}</span>
          <span class="col-edit"><button class="edit-btn">${t('edit')}</button></span>`;
        row.querySelector('.edit-btn').addEventListener('click', ()=>openServiceModal(svc.id));
        row.querySelector('[data-act="svcUp"]').addEventListener('click', ()=>moveService(svc.id, -1));
        row.querySelector('[data-act="svcDown"]').addEventListener('click', ()=>moveService(svc.id, 1));
        const svcHandle = row.querySelector('.drag-handle');
        svcHandle.addEventListener('mousedown', ()=>{ row.draggable = true; });
        svcHandle.addEventListener('touchstart', ()=>{ row.draggable = true; }, {passive:true});
        row.addEventListener('dragstart', ()=>{ row.classList.add('dragging'); });
        row.addEventListener('dragend', ()=>{ row.draggable = false; row.classList.remove('dragging'); });
        list.appendChild(row);
      });
      enableSortable(list, '.dash-row[data-svc-id]', ()=>{
        const orderedIds = Array.from(list.querySelectorAll('.dash-row[data-svc-id]')).map(el=>el.getAttribute('data-svc-id'));
        applyServiceOrder(cat.id, orderedIds);
      });
    }
    container.appendChild(block);
  });
  enableSortable(container, '.cat-block', ()=>{
    const orderedIds = Array.from(container.querySelectorAll('.cat-block')).map(el=>el.getAttribute('data-cat-id'));
    applyCategoryOrder(orderedIds);
  });
}

/* ---- generic drag-and-drop list reordering (desktop; mobile uses the
   Move Up/Down buttons instead, since native HTML5 drag doesn't fire on
   touch in most mobile browsers) ---- */
function getDragAfterElement(container, y, itemSelector){
  const els = [...container.querySelectorAll(itemSelector)].filter(el=>!el.classList.contains('dragging'));
  return els.reduce((closest, child)=>{
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height/2;
    if(offset < 0 && offset > closest.offset) return {offset, element: child};
    return closest;
  }, {offset:-Infinity, element:null}).element;
}

function enableSortable(container, itemSelector, onReordered){
  container.addEventListener('dragover', (e)=>{
    const dragging = container.querySelector(itemSelector + '.dragging');
    if(!dragging || dragging.parentElement !== container) return;
    e.preventDefault();
    const after = getDragAfterElement(container, e.clientY, itemSelector);
    if(after == null) container.appendChild(dragging);
    else container.insertBefore(dragging, after);
  });
  container.addEventListener('drop', (e)=>{
    const dragging = container.querySelector(itemSelector + '.dragging');
    if(!dragging || dragging.parentElement !== container) return;
    e.preventDefault();
    onReordered();
  });
}

/* Reordering persists to an integer "sort_order" column on the
   "categories" and "services" Supabase tables. If that column doesn't
   exist yet, every update below fails silently (caught, logged as a
   warning) and the new order simply stays local-only — add the column
   with: alter table categories add column sort_order integer default 0;
   alter table services add column sort_order integer default 0; */

/* ---- reorder: categories ---- */
function moveCategory(id, dir){
  const sorted = sortByOrder(state.categories);
  const idx = sorted.findIndex(c=>c.id===id);
  const swapIdx = idx + dir;
  if(idx<0 || swapIdx<0 || swapIdx>=sorted.length) return;
  const a = sorted[idx], b = sorted[swapIdx];
  const tmp = a.sort_order ?? idx;
  a.sort_order = b.sort_order ?? swapIdx;
  b.sort_order = tmp;
  persistCategoryOrder();
  renderCategoryDashboard();
  renderServices();
  renderBookCategoryOptions();
}

function applyCategoryOrder(orderedIds){
  orderedIds.forEach((id, i)=>{
    const cat = state.categories.find(c=>c.id===id);
    if(cat) cat.sort_order = i;
  });
  persistCategoryOrder();
  renderCategoryDashboard();
  renderServices();
  renderBookCategoryOptions();
}

async function persistCategoryOrder(){
  persistCategoriesLocal();
  if(state.dataMode === 'supabase' && sbClient){
    try{
      const results = await Promise.allSettled(
        state.categories.filter(c=>isValidUuid(c.id)).map(c=>
          sbClient.from('categories').update({sort_order: c.sort_order}).eq('id', c.id)
        )
      );
      if(results.some(r=>r.status==='rejected' || (r.value && r.value.error))){
        console.warn('Category sort_order not saved to Supabase (column may be missing) — kept locally only.');
      }
    }catch(e){
      console.warn('Category sort_order save failed — kept locally only:', e);
    }
  }
}

/* ---- reorder: services within a category ---- */
function moveService(id, dir){
  const svc = state.services.find(s=>s.id===id);
  if(!svc) return;
  const siblings = sortByOrder(state.services.filter(s=>s.categoryId===svc.categoryId));
  const idx = siblings.findIndex(s=>s.id===id);
  const swapIdx = idx + dir;
  if(idx<0 || swapIdx<0 || swapIdx>=siblings.length) return;
  const a = siblings[idx], b = siblings[swapIdx];
  const tmp = a.sort_order ?? idx;
  a.sort_order = b.sort_order ?? swapIdx;
  b.sort_order = tmp;
  persistServiceOrder(svc.categoryId);
  renderCategoryDashboard();
  renderServices();
  renderBookServiceOptions();
}

function applyServiceOrder(categoryId, orderedIds){
  orderedIds.forEach((id, i)=>{
    const svc = state.services.find(s=>s.id===id);
    if(svc) svc.sort_order = i;
  });
  persistServiceOrder(categoryId);
  renderCategoryDashboard();
  renderServices();
  renderBookServiceOptions();
}

async function persistServiceOrder(categoryId){
  persistLocal();
  if(state.dataMode === 'supabase' && sbClient){
    try{
      const subset = state.services.filter(s=>s.categoryId===categoryId);
      const results = await Promise.allSettled(
        subset.filter(s=>isValidUuid(s.id)).map(s=>
          sbClient.from('services').update({sort_order: s.sort_order}).eq('id', s.id)
        )
      );
      if(results.some(r=>r.status==='rejected' || (r.value && r.value.error))){
        console.warn('Service sort_order not saved to Supabase (column may be missing) — kept locally only.');
      }
    }catch(e){
      console.warn('Service sort_order save failed — kept locally only:', e);
    }
  }
}

function renderBaDashboard(){
  const list = document.getElementById('dashBaList');
  if(!list) return;
  list.innerHTML = '';
  state.baResults.forEach(r=>{
    const title = lang==='ar' ? r.title_ar : r.title_en;
    const row = document.createElement('div');
    row.className = r.imageUrl ? 'ba-dash-row ba-dash-row-single' : 'ba-dash-row';
    row.innerHTML = r.imageUrl ? `
      <img src="${escapeHtml(r.imageUrl)}" alt="">
      <span>${escapeHtml(title||'')}</span>
      <button class="edit-btn">${t('edit')}</button>` : `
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
function openServiceModal(serviceId, presetCategoryId){
  if(!state.categories.length){ showToast(t('toast.needCategoryFirst')); return; }
  state.editingServiceId = serviceId;
  state.uploadedImageDataUrl = null;
  const svc = serviceId ? state.services.find(s=>s.id===serviceId) : null;
  const activeCategoryId = svc ? svc.categoryId : (presetCategoryId || (state.categories[0] && state.categories[0].id));

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'svcModalOverlay';
  overlay.innerHTML = `
    <div class="modal modal-wide">
      <h3>${svc ? t('modal.editTitle') : t('modal.addTitle')}</h3>
      <div class="upload-box" id="uploadBox">
        <img src="${escapeHtml((svc && svc.imageUrl) || PLACEHOLDER_IMG)}" id="uploadPreview"><br>
        <span id="uploadLabel">${t('modal.upload')}</span>
        <input type="file" accept="image/*" id="fileInput" style="display:none">
      </div>
      <div class="field"><label>${t('modal.category')}</label>
        <select id="f_category">
          ${state.categories.map(c=>`<option value="${c.id}" ${activeCategoryId===c.id?'selected':''}>${escapeHtml(lang==='ar'?c.name_ar:c.name_en)}</option>`).join('')}
        </select>
      </div>
      <div class="field"><label>${t('modal.nameAr')}</label><input id="f_name_ar" value="${svc?escapeHtml(svc.name_ar||''):''}"></div>
      <div class="field"><label>${t('modal.nameEn')}</label><input id="f_name_en" value="${svc?escapeHtml(svc.name_en||''):''}"></div>
      <div class="field"><label>${t('modal.descAr')}</label><input id="f_desc_ar" value="${svc?escapeHtml(svc.desc_ar||''):''}"></div>
      <div class="field"><label>${t('modal.descEn')}</label><input id="f_desc_en" value="${svc?escapeHtml(svc.desc_en||''):''}"></div>
      <div class="field"><label>${t('modal.detailsAr')}</label><textarea id="f_details_ar" rows="5">${svc?escapeHtml(svc.details_ar||''):''}</textarea></div>
      <div class="field"><label>${t('modal.detailsEn')}</label><textarea id="f_details_en" rows="5">${svc?escapeHtml(svc.details_en||''):''}</textarea></div>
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
/* Ultra-light client-side compression: resizes to at most maxDim on the
   longer side, then re-encodes as WebP, stepping the quality down further
   if the result is still large, so even multi-megabyte photos end up as
   small, fast-loading files before upload. */
function compressToWebp(file, maxDim = 1100, startQuality = 0.65){
  const TARGET_BYTES = 300 * 1024; // ~300KB ultra-light target
  const QUALITY_STEPS = [startQuality, 0.5, 0.35, 0.22];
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

      let step = 0;
      const tryEncode = ()=>{
        canvas.toBlob(blob=>{
          if(!blob){ reject('no blob'); return; }
          if(blob.size <= TARGET_BYTES || step >= QUALITY_STEPS.length - 1){
            resolve(blob);
          } else {
            step++;
            tryEncode();
          }
        }, 'image/webp', QUALITY_STEPS[step]);
      };
      tryEncode();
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

/* Uploads a compressed image blob to the Supabase Storage "media" bucket
   and returns its public URL, so it is visible to every visitor (not
   just this browser). When Supabase isn't configured (local/offline
   demo mode) it falls back to a local data-URL preview, which is only
   ever visible in this browser. A real Supabase upload failure throws,
   so the caller can surface a clear error instead of silently losing
   the image. */
async function uploadImage(compressed, folder, filenameHint){
  if(state.dataMode === 'supabase' && sbClient){
    const uid = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const path = `${folder}/${uid}-${filenameHint||'img'}.webp`;
    const { error } = await sbClient.storage.from(CONFIG.STORAGE_BUCKET).upload(path, compressed, {contentType:'image/webp', upsert:true});
    if(error){
      console.error('Supabase storage upload failed:', error);
      throw error;
    }
    const { data: pub } = sbClient.storage.from(CONFIG.STORAGE_BUCKET).getPublicUrl(path);
    return pub.publicUrl;
  }
  return await blobToDataUrl(compressed);
}

function readyLabel(sizeBytes){
  const kb = Math.max(1, Math.round(sizeBytes / 1024));
  return (lang==='ar' ? `جاهز للحفظ ✓ (${kb} ك.ب)` : `Ready ✓ (${kb} KB)`);
}

async function handleImageUpload(e){
  const file = e.target.files[0];
  if(!file) return;
  const label = document.getElementById('uploadLabel');
  label.textContent = lang==='ar' ? 'جارِ المعالجة...' : 'Processing...';
  try{
    const compressed = await compressToWebp(file);
    state.uploadedImageDataUrl = await uploadImage(compressed, 'services', 'svc');
    document.getElementById('uploadPreview').src = state.uploadedImageDataUrl;
    label.textContent = readyLabel(compressed.size);
  }catch(err){
    console.error('Service image upload failed:', err);
    label.textContent = lang==='ar' ? 'فشل رفع الصورة' : 'Upload failed';
    showToast(t('toast.uploadFailed'));
  }
}

/* ---- persistence: Supabase (if configured) or localStorage ---- */
function initSupabase(){
  if(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY && window.supabase){
    sbClient = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
    state.dataMode = 'supabase';
  } else {
    state.dataMode = 'local';
  }
}

/* Reads a localStorage cache, falling back to the given defaults. Used
   whenever Supabase is unconfigured, offline, or errors on a request —
   so visitors always see the last known content instead of a blank
   or reset site. */
function cacheOrDefault(key, defaults){
  const cached = localStorage.getItem(key);
  return cached ? JSON.parse(cached) : defaults.slice();
}

/* On a brand-new Supabase database the categories/services tables are
   empty. Rather than showing the hard-coded DEFAULT_CATEGORIES (whose
   id "cat_default" is not a valid uuid) as if it were real, live data,
   we insert it once so it gets a real uuid — otherwise the very first
   service anyone adds would silently fail to save (invalid category_id
   for the uuid foreign key) while looking like it worked locally. */
async function seedDefaultCategories(){
  const seed = DEFAULT_CATEGORIES[0];
  const { data, error } = await sbClient.from('categories').insert({
    name_ar: seed.name_ar, name_en: seed.name_en, desc_ar: seed.desc_ar, desc_en: seed.desc_en
  }).select().single();
  if(error || !data){
    console.error('Supabase category seed failed:', error);
    return DEFAULT_CATEGORIES.slice();
  }
  return [{id: data.id, name_ar: data.name_ar, name_en: data.name_en, desc_ar: data.desc_ar, desc_en: data.desc_en, sort_order: data.sort_order ?? 0}];
}

async function loadCategories(){
  if(state.categoriesLoaded) return;
  state.categoriesLoaded = true;

  if(state.dataMode === 'supabase' && sbClient){
    const { data, error } = await sbClient.from('categories').select('*').order('created_at', {ascending:true});
    if(error){
      console.error('Supabase categories load failed:', error);
      state.categories = cacheOrDefault('hgc_categories', DEFAULT_CATEGORIES);
    } else if(data && data.length){
      state.categories = data.map((row,i)=>({id:row.id, name_ar:row.name_ar, name_en:row.name_en, desc_ar:row.desc_ar, desc_en:row.desc_en, sort_order: row.sort_order ?? i}));
    } else {
      state.categories = await seedDefaultCategories();
    }
  } else {
    state.categories = cacheOrDefault('hgc_categories', DEFAULT_CATEGORIES);
  }
  if(!state.categories.length) state.categories = DEFAULT_CATEGORIES.slice();
  persistCategoriesLocal();
  applyLang();
}

/* Seeds the default demo services, tied to the real category uuid
   seeded above (never to the placeholder "cat_default"). */
async function seedDefaultServices(categoryId){
  if(!categoryId) return DEFAULT_SERVICES.slice();
  const rows = DEFAULT_SERVICES.map(s=>({
    category_id: categoryId, name_ar: s.name_ar, name_en: s.name_en, desc_ar: s.desc_ar, desc_en: s.desc_en,
    details_ar: s.details_ar || '', details_en: s.details_en || '',
    price: s.price, discount: s.discount || 0, duration_ar: s.duration_ar, duration_en: s.duration_en, image_url: null
  }));
  const { data, error } = await sbClient.from('services').insert(rows).select();
  if(error || !data){
    console.error('Supabase services seed failed:', error);
    return DEFAULT_SERVICES.slice();
  }
  return data.map((row,i)=>({
    id: row.id, categoryId: row.category_id, name_ar: row.name_ar, name_en: row.name_en,
    desc_ar: row.desc_ar, desc_en: row.desc_en, details_ar: row.details_ar || '', details_en: row.details_en || '',
    price: row.price, discount: row.discount || 0, duration_ar: row.duration_ar, duration_en: row.duration_en, imageUrl: row.image_url,
    sort_order: row.sort_order ?? i
  }));
}

async function loadServices(){
  if(state.servicesLoaded) return; // guard against duplicate fetches on load
  state.servicesLoaded = true;

  const mapRow = (row,i)=>({
    id: row.id, categoryId: row.category_id, name_ar: row.name_ar, name_en: row.name_en,
    desc_ar: row.desc_ar, desc_en: row.desc_en, details_ar: row.details_ar || '', details_en: row.details_en || '',
    price: row.price, discount: row.discount || 0,
    duration_ar: row.duration_ar, duration_en: row.duration_en,
    imageUrl: row.image_url,
    sort_order: row.sort_order ?? i
  });

  if(state.dataMode === 'supabase' && sbClient){
    const { data, error } = await sbClient.from('services').select('*').order('created_at', {ascending:true});
    if(error){
      console.error('Supabase services load failed:', error);
      state.services = cacheOrDefault('hgc_services', DEFAULT_SERVICES);
    } else if(data && data.length){
      state.services = data.map(mapRow);
    } else {
      // loadCategories() runs first in init(), so state.categories is
      // already the real, seeded list by the time we get here.
      state.services = await seedDefaultServices(state.categories[0] && state.categories[0].id);
    }
  } else {
    state.services = cacheOrDefault('hgc_services', DEFAULT_SERVICES);
  }
  if(state.services.length) state.selectedServiceId = state.services[0].id;
  persistLocal();
  applyLang();
  openServiceFromDeepLink();
}

/* Opens the Service Detail modal straight away when the page was loaded
   from a shared link such as https://heathyglow.github.io/?service=<id>. */
function openServiceFromDeepLink(){
  if(state._deepLinkHandled) return;
  state._deepLinkHandled = true;
  const serviceId = new URLSearchParams(location.search).get('service');
  if(!serviceId) return;
  if(!state.services.some(s=>s.id===serviceId)) return;
  chooseServiceForBooking(serviceId);
  openServiceDetailModal(serviceId);
}

async function loadSettings(){
  if(state.settingsLoaded) return; // guard against duplicate fetches on load
  state.settingsLoaded = true;

  const fallback = {address: CONFIG.CLINIC_ADDRESS, mapsUrl: CONFIG.CLINIC_MAPS_URL, hours: JSON.parse(JSON.stringify(CONFIG.WORKING_HOURS))};

  const cachedSettings = localStorage.getItem('hgc_settings');
  const cachedOrFallback = cachedSettings ? JSON.parse(cachedSettings) : fallback;

  if(state.dataMode === 'supabase' && sbClient){
    const { data, error } = await sbClient.from('settings').select('*').eq('id', 1).maybeSingle();
    if(error){
      console.error('Supabase settings load failed:', error);
      state.settings = cachedOrFallback;
    } else {
      state.settings = data ? {address: data.address || fallback.address, mapsUrl: data.maps_url || fallback.mapsUrl, hours: data.hours || fallback.hours} : fallback;
    }
  } else {
    state.settings = cachedOrFallback;
  }
  persistSettingsLocal();
  renderInfoBox();
}

async function loadBaResults(){
  if(state.baLoaded) return; // guard against duplicate fetches on load
  state.baLoaded = true;

  if(state.dataMode === 'supabase' && sbClient){
    const { data, error } = await sbClient.from('before_after').select('*').order('created_at', {ascending:true});
    if(error){
      console.error('Supabase before_after load failed:', error);
      state.baResults = cacheOrDefault('hgc_ba_results', DEFAULT_BA_RESULTS);
    } else {
      state.baResults = (data && data.length) ? data.map(row=>({id:row.id, title_ar:row.title_ar, title_en:row.title_en, beforeUrl:row.before_url, afterUrl:row.after_url, imageUrl:row.image_url || null})) : DEFAULT_BA_RESULTS.slice();
    }
  } else {
    state.baResults = cacheOrDefault('hgc_ba_results', DEFAULT_BA_RESULTS);
  }
  persistBaLocal();
  renderBeforeAfter();
  renderBaDashboard();
}

async function loadCertificates(){
  if(state.certLoaded) return; // guard against duplicate fetches on load
  state.certLoaded = true;

  if(state.dataMode === 'supabase' && sbClient){
    const { data, error } = await sbClient.from('certificates').select('*').order('created_at', {ascending:true});
    if(error){
      console.error('Supabase certificates load failed:', error);
      state.certificates = cacheOrDefault('hgc_certificates', DEFAULT_CERTIFICATES);
    } else {
      state.certificates = (data && data.length) ? data.map(row=>({id:row.id, title_ar:row.title_ar, title_en:row.title_en, issuer_ar:row.issuer_ar, issuer_en:row.issuer_en, imageUrl:row.image_url})) : DEFAULT_CERTIFICATES.slice();
    }
  } else {
    state.certificates = cacheOrDefault('hgc_certificates', DEFAULT_CERTIFICATES);
  }
  persistCertLocal();
  renderCertCarousel();
  renderCertDashboard();
}

async function loadTrust(){
  if(state.trustLoaded) return; // guard against duplicate fetches on load
  state.trustLoaded = true;

  const cachedTrust = localStorage.getItem('hgc_trust');
  const cachedOrDefaultTrust = cachedTrust ? JSON.parse(cachedTrust) : {...CONFIG.DEFAULT_TRUST};

  if(state.dataMode === 'supabase' && sbClient){
    const { data, error } = await sbClient.from('trust_settings').select('*').eq('id', 1).maybeSingle();
    if(error){
      console.error('Supabase trust_settings load failed:', error);
      state.trust = cachedOrDefaultTrust;
    } else {
      state.trust = data ? {years:data.years, cases:data.cases, rating:data.rating} : {...CONFIG.DEFAULT_TRUST};
    }
  } else {
    state.trust = cachedOrDefaultTrust;
  }
  try{ localStorage.setItem('hgc_trust', JSON.stringify(state.trust)); }catch(e){}
  renderTrustFront();
}

/* Local cache writers — these always run, Supabase or not, so the site
   still has recent content to show on the next load if Supabase is
   briefly unreachable. */
function persistCategoriesLocal(){
  try{ localStorage.setItem('hgc_categories', JSON.stringify(state.categories)); }catch(e){}
}
function persistLocal(){
  try{ localStorage.setItem('hgc_services', JSON.stringify(state.services)); }catch(e){}
}
function persistSettingsLocal(){
  try{ localStorage.setItem('hgc_settings', JSON.stringify(state.settings)); }catch(e){}
}
function persistBaLocal(){
  try{ localStorage.setItem('hgc_ba_results', JSON.stringify(state.baResults)); }catch(e){}
}
function persistCertLocal(){
  try{ localStorage.setItem('hgc_certificates', JSON.stringify(state.certificates)); }catch(e){}
}

async function saveService(){
  const discountVal = Number(document.getElementById('f_discount').value) || 0;
  const data = {
    categoryId: document.getElementById('f_category').value,
    name_ar: document.getElementById('f_name_ar').value.trim(),
    name_en: document.getElementById('f_name_en').value.trim(),
    desc_ar: document.getElementById('f_desc_ar').value.trim(),
    desc_en: document.getElementById('f_desc_en').value.trim(),
    details_ar: document.getElementById('f_details_ar').value.trim(),
    details_en: document.getElementById('f_details_en').value.trim(),
    price: Number(document.getElementById('f_price').value) || 0,
    discount: Math.max(0, Math.min(100, discountVal)),
    duration_ar: document.getElementById('f_duration_ar').value.trim(),
    duration_en: document.getElementById('f_duration_en').value.trim()
  };
  if(state.uploadedImageDataUrl) data.imageUrl = state.uploadedImageDataUrl;

  const editingId = state.editingServiceId;
  const isRealEdit = editingId && isValidUuid(editingId);

  if(isRealEdit){
    const idx = state.services.findIndex(s=>s.id===editingId);
    if(state.dataMode === 'supabase' && sbClient){
      const { error } = await sbClient.from('services').update({
        category_id:data.categoryId, name_ar:data.name_ar, name_en:data.name_en, desc_ar:data.desc_ar, desc_en:data.desc_en,
        details_ar:data.details_ar, details_en:data.details_en,
        price:data.price, discount:data.discount, duration_ar:data.duration_ar, duration_en:data.duration_en,
        image_url:data.imageUrl || (idx>-1 ? state.services[idx].imageUrl : null) || null
      }).eq('id', editingId);
      if(error){
        console.error('Supabase service update failed:', error);
        showToast(t('toast.cloudSaveFailed'));
        return;
      }
    }
    if(idx>-1) state.services[idx] = {...state.services[idx], ...data};
  } else {
    // New item, or editing a legacy non-uuid fallback/demo item: insert
    // fresh (never send the invalid id to Supabase).
    let newSvc;
    if(state.dataMode === 'supabase' && sbClient){
      const { data: inserted, error } = await sbClient.from('services').insert({
        category_id:data.categoryId, name_ar:data.name_ar, name_en:data.name_en, desc_ar:data.desc_ar, desc_en:data.desc_en,
        details_ar:data.details_ar, details_en:data.details_en,
        price:data.price, discount:data.discount, duration_ar:data.duration_ar, duration_en:data.duration_en,
        image_url:data.imageUrl || null
      }).select().single();
      if(error || !inserted){
        console.error('Supabase service insert failed:', error);
        showToast(t('toast.cloudSaveFailed'));
        return;
      }
      newSvc = {id: inserted.id, ...data};
    } else {
      newSvc = {id: 's_' + Date.now(), ...data};
    }
    const siblingMax = state.services.filter(s=>s.categoryId===data.categoryId).reduce((m,s)=>Math.max(m, s.sort_order ?? 0), -1);
    newSvc.sort_order = siblingMax + 1;
    if(editingId){
      const idx = state.services.findIndex(s=>s.id===editingId);
      if(idx>-1) state.services[idx] = newSvc; else state.services.push(newSvc);
    } else {
      state.services.push(newSvc);
    }
  }
  persistLocal();
  closeServiceModal();
  applyLang();
  showToast(t('toast.saved'));
}

async function deleteService(id){
  if(state.dataMode === 'supabase' && sbClient && isValidUuid(id)){
    const { error } = await sbClient.from('services').delete().eq('id', id);
    if(error){
      console.error('Supabase service delete failed:', error);
      showToast(t('toast.cloudDeleteFailed'));
      return;
    }
  }
  state.services = state.services.filter(s=>s.id!==id);
  persistLocal();
  closeServiceModal();
  applyLang();
  showToast(t('toast.deleted'));
}

/* ---- category add/edit modal ---- */
function openCategoryModal(categoryId){
  state.editingCategoryId = categoryId;
  const cat = categoryId ? state.categories.find(c=>c.id===categoryId) : null;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'catModalOverlay';
  overlay.innerHTML = `
    <div class="modal">
      <h3>${cat ? t('cat.modalEditTitle') : t('cat.modalAddTitle')}</h3>
      <div class="field"><label>${t('cat.nameAr')}</label><input id="cat_name_ar" value="${cat?escapeHtml(cat.name_ar||''):''}"></div>
      <div class="field"><label>${t('cat.nameEn')}</label><input id="cat_name_en" value="${cat?escapeHtml(cat.name_en||''):''}"></div>
      <div class="field"><label>${t('cat.descAr')}</label><input id="cat_desc_ar" value="${cat?escapeHtml(cat.desc_ar||''):''}"></div>
      <div class="field"><label>${t('cat.descEn')}</label><input id="cat_desc_en" value="${cat?escapeHtml(cat.desc_en||''):''}"></div>
      <div class="modal-actions">
        <button class="btn-cancel" id="catBtnCancel">${t('modal.cancel')}</button>
        <button class="btn-save" id="catBtnSave">${t('modal.save')}</button>
      </div>
      ${cat ? `<div class="modal-actions"><button class="del-btn" id="catBtnDelete" style="flex:1">${t('modal.delete')}</button></div>` : ''}
    </div>`;
  document.body.appendChild(overlay);

  document.getElementById('catBtnCancel').addEventListener('click', closeCategoryModal);
  document.getElementById('catBtnSave').addEventListener('click', saveCategory);
  const delBtn = document.getElementById('catBtnDelete');
  if(delBtn) delBtn.addEventListener('click', ()=>deleteCategory(categoryId));
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) closeCategoryModal(); });
}

function closeCategoryModal(){
  const overlay = document.getElementById('catModalOverlay');
  if(overlay) overlay.remove();
}

async function saveCategory(){
  const data = {
    name_ar: document.getElementById('cat_name_ar').value.trim(),
    name_en: document.getElementById('cat_name_en').value.trim(),
    desc_ar: document.getElementById('cat_desc_ar').value.trim(),
    desc_en: document.getElementById('cat_desc_en').value.trim()
  };

  const editingId = state.editingCategoryId;
  const isRealEdit = editingId && isValidUuid(editingId);

  if(isRealEdit){
    if(state.dataMode === 'supabase' && sbClient){
      const { error } = await sbClient.from('categories').update(data).eq('id', editingId);
      if(error){
        console.error('Supabase category update failed:', error);
        showToast(t('toast.cloudSaveFailed'));
        return;
      }
    }
    const idx = state.categories.findIndex(c=>c.id===editingId);
    if(idx>-1) state.categories[idx] = {...state.categories[idx], ...data};
  } else {
    // New item, or editing a legacy non-uuid fallback/demo item: insert
    // fresh (never send the invalid id to Supabase) and let it assign
    // a real uuid, then swap the legacy row for the real one.
    let newCat;
    if(state.dataMode === 'supabase' && sbClient){
      const { data: inserted, error } = await sbClient.from('categories').insert(data).select().single();
      if(error || !inserted){
        console.error('Supabase category insert failed:', error);
        showToast(t('toast.cloudSaveFailed'));
        return;
      }
      newCat = {id: inserted.id, name_ar: inserted.name_ar, name_en: inserted.name_en, desc_ar: inserted.desc_ar, desc_en: inserted.desc_en};
    } else {
      newCat = {id: 'cat_' + Date.now(), ...data};
    }
    const maxOrder = state.categories.reduce((m,c)=>Math.max(m, c.sort_order ?? 0), -1);
    newCat.sort_order = maxOrder + 1;
    if(editingId){
      const idx = state.categories.findIndex(c=>c.id===editingId);
      if(idx>-1) state.categories[idx] = newCat; else state.categories.push(newCat);
    } else {
      state.categories.push(newCat);
    }
  }
  persistCategoriesLocal();
  closeCategoryModal();
  applyLang();
  showToast(t('toast.categorySaved'));
}

async function deleteCategory(id){
  if(state.categories.length <= 1){ showToast(t('toast.categoryLastOne')); return; }
  const hasServices = state.services.some(s=>s.categoryId===id);
  if(hasServices){ showToast(t('toast.categoryHasServices')); return; }
  if(state.dataMode === 'supabase' && sbClient && isValidUuid(id)){
    const { error } = await sbClient.from('categories').delete().eq('id', id);
    if(error){
      console.error('Supabase category delete failed:', error);
      showToast(t('toast.cloudDeleteFailed'));
      return;
    }
  }
  state.categories = state.categories.filter(c=>c.id!==id);
  persistCategoriesLocal();
  closeCategoryModal();
  applyLang();
  showToast(t('toast.categoryDeleted'));
}

/* ---- before/after result add/edit modal ---- */
function openBaModal(resultId){
  state.editingBaId = resultId;
  state.uploadedBaImageUrl = null;
  const r = resultId ? state.baResults.find(x=>x.id===resultId) : null;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'baModalOverlay';
  overlay.innerHTML = `
    <div class="modal">
      <h3>${r ? t('ba.modalEditTitle') : t('ba.modalAddTitle')}</h3>
      <div class="field"><label>${t('ba.titleAr')}</label><input id="ba_title_ar" value="${r?escapeHtml(r.title_ar||''):''}"></div>
      <div class="field"><label>${t('ba.titleEn')}</label><input id="ba_title_en" value="${r?escapeHtml(r.title_en||''):''}"></div>
      <div class="field"><label>${t('ba.imageUpload')}</label>
        <div class="upload-box" id="baImageBox">
          <img src="${escapeHtml((r && r.imageUrl) || PLACEHOLDER_BA_IMG)}" id="baImagePreview"><br>
          <span id="baImageLabel">${t('modal.upload')}</span>
          <input type="file" accept="image/*" id="baImageFile" style="display:none">
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" id="baBtnCancel">${t('modal.cancel')}</button>
        <button class="btn-save" id="baBtnSave">${t('modal.save')}</button>
      </div>
      ${r ? `<div class="modal-actions"><button class="del-btn" id="baBtnDelete" style="flex:1">${t('modal.delete')}</button></div>` : ''}
    </div>`;
  document.body.appendChild(overlay);

  document.getElementById('baImageBox').addEventListener('click', ()=>document.getElementById('baImageFile').click());
  document.getElementById('baImageFile').addEventListener('change', handleBaImageUpload);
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

/* Interactive crop/frame tool: lets the admin drag and zoom the selected
   photo inside a fixed 4:3 frame before it's compressed and uploaded.
   Resolves with the cropped Blob, or null if the admin cancelled/reselects. */
function openCropModal(file){
  return new Promise((resolve)=>{
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'cropModalOverlay';
    overlay.innerHTML = `
      <div class="modal modal-wide">
        <h3>${t('ba.cropTitle')}</h3>
        <div class="crop-stage" id="cropStage"><img id="cropImg" draggable="false" alt=""></div>
        <div class="crop-zoom-row">
          <span>−</span><input type="range" id="cropZoomRange" min="1" max="3" step="0.01" value="1"><span>+</span>
        </div>
        <div class="crop-hint">${t('ba.cropHint')}</div>
        <div class="modal-actions">
          <button class="btn-cancel" id="cropBtnCancel">${t('ba.cropReselect')}</button>
          <button class="btn-save" id="cropBtnApply">${t('ba.cropApply')}</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    const stage = document.getElementById('cropStage');
    const imgEl = document.getElementById('cropImg');
    const zoomRange = document.getElementById('cropZoomRange');
    const objUrl = URL.createObjectURL(file);
    let natW = 0, natH = 0, baseScale = 1, zoom = 1, tx = 0, ty = 0, frameW = 0, frameH = 0;
    let dragging = false, startX = 0, startY = 0, startTx = 0, startTy = 0;

    const clampPan = ()=>{
      const scale = baseScale * zoom;
      const dispW = natW * scale, dispH = natH * scale;
      tx = Math.max(Math.min(0, frameW - dispW), Math.min(0, tx));
      ty = Math.max(Math.min(0, frameH - dispH), Math.min(0, ty));
    };
    const applyTransform = ()=>{
      const scale = baseScale * zoom;
      imgEl.style.width = (natW * scale) + 'px';
      imgEl.style.height = (natH * scale) + 'px';
      imgEl.style.transform = `translate(${tx}px, ${ty}px)`;
    };
    const cleanup = ()=>{
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      URL.revokeObjectURL(objUrl);
      overlay.remove();
    };
    const finishCancel = ()=>{ cleanup(); resolve(null); };

    imgEl.onload = ()=>{
      natW = imgEl.naturalWidth; natH = imgEl.naturalHeight;
      const rect = stage.getBoundingClientRect();
      frameW = rect.width; frameH = rect.height;
      baseScale = Math.max(frameW / natW, frameH / natH);
      zoom = 1;
      tx = (frameW - natW * baseScale) / 2;
      ty = (frameH - natH * baseScale) / 2;
      clampPan();
      applyTransform();
    };
    imgEl.src = objUrl;

    const onDown = (e)=>{
      dragging = true;
      startX = e.clientX; startY = e.clientY;
      startTx = tx; startTy = ty;
    };
    const onMove = (e)=>{
      if(!dragging) return;
      tx = startTx + (e.clientX - startX);
      ty = startTy + (e.clientY - startY);
      clampPan();
      applyTransform();
    };
    const onUp = ()=>{ dragging = false; };

    stage.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    zoomRange.addEventListener('input', ()=>{
      zoom = parseFloat(zoomRange.value);
      clampPan();
      applyTransform();
    });

    document.getElementById('cropBtnCancel').addEventListener('click', finishCancel);
    overlay.addEventListener('click', (e)=>{ if(e.target === overlay) finishCancel(); });

    document.getElementById('cropBtnApply').addEventListener('click', ()=>{
      const scale = baseScale * zoom;
      const sx = -tx / scale, sy = -ty / scale;
      const sw = frameW / scale, sh = frameH / scale;
      const outW = 1200, outH = 900; // fixed 4:3, matches the .crop-stage / .ba-single frame
      const canvas = document.createElement('canvas');
      canvas.width = outW; canvas.height = outH;
      canvas.getContext('2d').drawImage(imgEl, sx, sy, sw, sh, 0, 0, outW, outH);
      canvas.toBlob(blob=>{
        cleanup();
        resolve(blob);
      }, 'image/png', 1);
    });
  });
}

async function handleBaImageUpload(e){
  const file = e.target.files[0];
  if(!file) return;
  const cropped = await openCropModal(file);
  e.target.value = '';
  if(!cropped) return;

  const label = document.getElementById('baImageLabel');
  const preview = document.getElementById('baImagePreview');
  label.textContent = lang==='ar' ? 'جارِ المعالجة...' : 'Processing...';
  try{
    const compressed = await compressToWebp(cropped);
    const url = await uploadImage(compressed, 'before_after', 'combined');
    state.uploadedBaImageUrl = url;
    preview.src = url;
    label.textContent = readyLabel(compressed.size);
  }catch(err){
    console.error('Before/After image upload failed:', err);
    label.textContent = lang==='ar' ? 'فشل رفع الصورة' : 'Upload failed';
    showToast(t('toast.uploadFailed'));
  }
}

async function saveBa(){
  const data = {
    title_ar: document.getElementById('ba_title_ar').value.trim(),
    title_en: document.getElementById('ba_title_en').value.trim()
  };
  if(state.uploadedBaImageUrl) data.imageUrl = state.uploadedBaImageUrl;

  const editingId = state.editingBaId;
  const isRealEdit = editingId && isValidUuid(editingId);

  if(isRealEdit){
    const idx = state.baResults.findIndex(x=>x.id===editingId);
    if(state.dataMode === 'supabase' && sbClient){
      const payload = {title_ar:data.title_ar, title_en:data.title_en};
      if(data.imageUrl) payload.image_url = data.imageUrl;
      const { error } = await sbClient.from('before_after').update(payload).eq('id', editingId);
      if(error){
        console.error('Supabase before/after update failed:', error);
        showToast(t('toast.cloudSaveFailed'));
        return;
      }
    }
    if(idx>-1) state.baResults[idx] = {...state.baResults[idx], ...data};
  } else {
    // New item, or editing a legacy non-uuid fallback/demo item: insert
    // fresh (never send the invalid id to Supabase).
    let newItem;
    if(state.dataMode === 'supabase' && sbClient){
      const payload = {title_ar:data.title_ar, title_en:data.title_en};
      if(data.imageUrl) payload.image_url = data.imageUrl;
      const { data: inserted, error } = await sbClient.from('before_after').insert(payload).select().single();
      if(error || !inserted){
        console.error('Supabase before/after insert failed:', error);
        showToast(t('toast.cloudSaveFailed'));
        return;
      }
      newItem = {id: inserted.id, title_ar:data.title_ar, title_en:data.title_en, imageUrl:data.imageUrl || null, beforeUrl:null, afterUrl:null};
    } else {
      newItem = {id: 'ba_' + Date.now(), title_ar:data.title_ar, title_en:data.title_en, imageUrl:data.imageUrl || null, beforeUrl:null, afterUrl:null};
    }
    if(editingId){
      const idx = state.baResults.findIndex(x=>x.id===editingId);
      if(idx>-1) state.baResults[idx] = newItem; else state.baResults.push(newItem);
    } else {
      state.baResults.push(newItem);
    }
  }
  persistBaLocal();
  closeBaModal();
  applyLang();
  showToast(t('toast.baSaved'));
}

async function deleteBa(id){
  if(state.dataMode === 'supabase' && sbClient && isValidUuid(id)){
    const { error } = await sbClient.from('before_after').delete().eq('id', id);
    if(error){
      console.error('Supabase before/after delete failed:', error);
      showToast(t('toast.cloudDeleteFailed'));
      return;
    }
  }
  state.baResults = state.baResults.filter(x=>x.id!==id);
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
    const compressed = await compressToWebp(file);
    const url = await uploadImage(compressed, 'certificates', 'cert');
    state.uploadedCertUrl = url;
    document.getElementById('certPreview').src = url;
    label.textContent = readyLabel(compressed.size);
  }catch(err){
    console.error('Certificate image upload failed:', err);
    label.textContent = lang==='ar' ? 'فشل رفع الصورة' : 'Upload failed';
    showToast(t('toast.uploadFailed'));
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

  const editingId = state.editingCertId;
  const isRealEdit = editingId && isValidUuid(editingId);

  if(isRealEdit){
    const idx = state.certificates.findIndex(x=>x.id===editingId);
    if(state.dataMode === 'supabase' && sbClient){
      const { error } = await sbClient.from('certificates').update({
        title_ar:data.title_ar, title_en:data.title_en, issuer_ar:data.issuer_ar, issuer_en:data.issuer_en,
        image_url:data.imageUrl || (idx>-1 ? state.certificates[idx].imageUrl : null) || null
      }).eq('id', editingId);
      if(error){
        console.error('Supabase certificate update failed:', error);
        showToast(t('toast.cloudSaveFailed'));
        return;
      }
    }
    if(idx>-1) state.certificates[idx] = {...state.certificates[idx], ...data};
  } else {
    // New item, or editing a legacy non-uuid fallback/demo item: insert
    // fresh (never send the invalid id to Supabase).
    let newItem;
    if(state.dataMode === 'supabase' && sbClient){
      const { data: inserted, error } = await sbClient.from('certificates').insert({
        title_ar:data.title_ar, title_en:data.title_en, issuer_ar:data.issuer_ar, issuer_en:data.issuer_en,
        image_url:data.imageUrl || null
      }).select().single();
      if(error || !inserted){
        console.error('Supabase certificate insert failed:', error);
        showToast(t('toast.cloudSaveFailed'));
        return;
      }
      newItem = {id: inserted.id, ...data};
    } else {
      newItem = {id: 'cert_' + Date.now(), ...data};
    }
    if(editingId){
      const idx = state.certificates.findIndex(x=>x.id===editingId);
      if(idx>-1) state.certificates[idx] = newItem; else state.certificates.push(newItem);
    } else {
      state.certificates.push(newItem);
    }
  }
  persistCertLocal();
  closeCertModal();
  applyLang();
  showToast(t('toast.certSaved'));
}

async function deleteCert(id){
  if(state.dataMode === 'supabase' && sbClient && isValidUuid(id)){
    const { error } = await sbClient.from('certificates').delete().eq('id', id);
    if(error){
      console.error('Supabase certificate delete failed:', error);
      showToast(t('toast.cloudDeleteFailed'));
      return;
    }
  }
  state.certificates = state.certificates.filter(x=>x.id!==id);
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
  if(state.dataMode === 'supabase' && sbClient){
    const { error } = await sbClient.from('trust_settings').upsert({id:1, years:trust.years, cases:trust.cases, rating:trust.rating});
    if(error){
      console.error('Supabase trust_settings save failed:', error);
      showToast(t('toast.cloudSaveFailed'));
      return;
    }
  }
  state.trust = trust;
  try{ localStorage.setItem('hgc_trust', JSON.stringify(trust)); }catch(e){}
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
  if(state.dataMode === 'supabase' && sbClient){
    const { error } = await sbClient.from('settings').upsert({id:1, address, maps_url:mapsUrl, hours});
    if(error){
      console.error('Supabase settings save failed:', error);
      showToast(t('toast.cloudSaveFailed'));
      return;
    }
  }
  state.settings = {address, mapsUrl, hours};
  persistSettingsLocal();
  overlay.remove();
  renderInfoBox();
  showToast(t('toast.settingsSaved'));
}

/* ===================== footer CV modal ===================== */
function openCvModal(){
  const data = CV_CONTENT[lang];
  const certHtml = data.certSections.map(sec=>{
    const items = sec.items.length
      ? `<ul>${sec.items.map(i=>`<li>${escapeHtml(i)}</li>`).join('')}</ul>`
      : `<p style="margin:0;color:var(--text-soft);font-size:.82rem">${t('cv.placeholder')}</p>`;
    return `<div class="cv-subgroup"><b>${escapeHtml(t(sec.key))}</b>${items}</div>`;
  }).join('');

  const listOrPlaceholder = (items)=> items.length
    ? `<ul>${items.map(i=>`<li>${escapeHtml(i)}</li>`).join('')}</ul>`
    : `<p style="margin:0;color:var(--text-soft);font-size:.82rem">${t('cv.placeholder')}</p>`;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'cvModalOverlay';
  overlay.innerHTML = `
    <div class="modal modal-wide">
      <h3>${escapeHtml(t('doctor.name'))}</h3>
      <div class="cv-section">
        <h4>${t('cv.certifications')}</h4>
        ${certHtml}
      </div>
      <div class="cv-section">
        <h4>${t('cv.techSkills')}</h4>
        ${listOrPlaceholder(data.techSkills)}
      </div>
      <div class="cv-section">
        <h4>${t('cv.personalSkills')}</h4>
        ${listOrPlaceholder(data.personalSkills)}
      </div>
      <div class="cv-section">
        <h4>${t('cv.personalData')}</h4>
        ${listOrPlaceholder(data.personalData)}
      </div>
      <div class="modal-actions">
        <button class="btn-save" id="cvBtnClose" style="flex:1">${t('modal.close')}</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  document.getElementById('cvBtnClose').addEventListener('click', ()=>overlay.remove());
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) overlay.remove(); });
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
  document.getElementById('dashSettingsBtn').addEventListener('click', openSettingsModal);
  document.getElementById('dashAddCatBtn').addEventListener('click', ()=>openCategoryModal(null));
  document.getElementById('dashAddBaBtn').addEventListener('click', ()=>openBaModal(null));
  document.getElementById('dashAddCertBtn').addEventListener('click', ()=>openCertModal(null));
  document.getElementById('dashSaveTrustBtn').addEventListener('click', saveTrust);
  document.getElementById('certPrevBtn').addEventListener('click', ()=>scrollCertCarousel(-1));
  document.getElementById('certNextBtn').addEventListener('click', ()=>scrollCertCarousel(1));
  document.getElementById('bookNavBtn').addEventListener('click', scrollToBooking);
  document.getElementById('heroBookBtn').addEventListener('click', scrollToBooking);
  document.getElementById('heroServicesBtn').addEventListener('click', scrollToServices);
  document.getElementById('waSubmitBtn').addEventListener('click', sendWhatsApp);
  document.getElementById('bookDate').addEventListener('change', renderPriceSummary);
  document.getElementById('cvBtn').addEventListener('click', openCvModal);

  /* Delegated on document (bound once): the Share button and its popover
     are re-created every time openServiceDetailModal() runs, so a direct
     listener attached inside that function would need re-binding on every
     open. Delegation guarantees it always fires, regardless of how the
     modal content was rendered. */
  document.addEventListener('click', (e)=>{
    const shareBtn = e.target.closest('#svcDetailShareBtn');
    if(shareBtn){
      e.stopPropagation();
      if(activeShareMenu && activeShareMenu.btn === shareBtn){
        closeShareMenu();
      } else {
        openShareMenuFor(shareBtn);
      }
      return;
    }
    if(activeShareMenu && !activeShareMenu.menu.contains(e.target)){
      closeShareMenu();
    }
  });
  window.addEventListener('resize', closeShareMenu);
}

async function init(){
  bindEvents();
  initSupabase();
  await loadCategories(); // must resolve first: loadServices() seeds
  await loadServices();   // default services against the real category uuid
  loadSettings();     // single call, guarded against re-entry
  loadBaResults();    // single call, guarded against re-entry
  loadCertificates(); // single call, guarded against re-entry
  loadTrust();        // single call, guarded against re-entry
}

document.addEventListener('DOMContentLoaded', init);
