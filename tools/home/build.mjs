// Builds rakaztech.com's home page in Arabic (index.html) and English (en/index.html).
// Edit catalog.json (services, prices, FAQ), home.css, home.js or the text below, then run: node tools/home/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const here = new URL('./', import.meta.url), root = new URL('../../', here);
const read = (f) => readFileSync(new URL(f, here), 'utf8');
const { categories, faq } = JSON.parse(read('catalog.json'));
const css = read('home.css'), js = read('home.js');

const FIELD = { web: 'lilac', store: 'sand', rest: 'amber', salon: 'rose', social: 'lime', sys: 'mint', extra: 'stone' };
const phone = (img, w, x, y, a) => ({ img, w, x, y, a, h: 2.12 });
const screen = (img, w, x, y, a) => ({ img, w, x, y, a, h: 0.64, s: true });
const phones = (id) => [phone(`${id}-back`, 46, 23, 12, 9), phone(id, 50, -14, 5, -4)];
const mixed = (id) => [screen(`${id}-back`, 80, -13, 3, -5), phone(id, 50, 16, 5, -4)];
const APPLE = 'https://apps.apple.com/kw/app/';
const work = [
  { id: 'padel', field: 'lime', name: ['بادل يارد', 'Padel Yard'], kind: ['تطبيق حجز ملاعب', 'Court booking app'], devs: phones('padel'),
    about: ['حجز ملاعب ودفع فوري، مباريات مفتوحة، أكاديمية وبطولات.', 'Court booking with instant payment, open matches, an academy and tournaments.'],
    links: [['App Store', APPLE + 'padel-yard/id6836940955'], ['Google Play', 'https://play.google.com/store/apps/details?id=com.rakaztech.padelyard']] },
  { id: 'aura', field: 'sand', name: ['AuraHome', 'AuraHome'], kind: ['متجر إلكتروني', 'Online store'], devs: mixed('aura'),
    about: ['متجر ديكور منزلي فاخر، عربي وإنجليزي، ودفع إلكتروني.', 'A luxury home décor store in Arabic and English with online payment.'],
    links: [[['زور المتجر', 'Visit the store'], 'https://aurahomekw.net']] },
  { id: 'rabsha', field: 'amber', name: ['ربشة', 'Rabsha'], kind: ['تطبيق ألعاب جماعية', 'Party games app'], devs: mixed('rabsha'),
    about: ['ست ألعاب للربع بتطبيق واحد، منها المافيا وتحدّي الديوانية. من التليفون والتلفزيون.', 'Six party games in one app, including Mafia and Diwaniya Challenge. On your phone and TV.'],
    links: [['App Store', APPLE + 'id6847832364'], [['العب من المتصفح', 'Play in the browser'], 'https://rabsha.rakaztech.com']] },
  { id: 'sayyer', field: 'stone', name: ['سيّر', 'SAYYER'], kind: ['تطبيق دليل الكويت', 'Kuwait guide app'], devs: phones('sayyer'),
    about: ['دليل الكويت: أكثر من 500 مطعم وكافيه ومكان، بأقسام وخريطة.', 'A Kuwait guide with more than 500 restaurants, cafés and places, by category and on a map.'],
    links: [['App Store', APPLE + 'id6838959116'], ['Google Play', 'https://play.google.com/store/apps/details?id=com.rakaztech.pov'], [['شوف الدليل', 'See the guide'], 'https://sayyer.rakaztech.com']] },
  { id: 'erp', field: 'mint', name: ['نظام المبيعات والمحاسبة', 'Sales and accounting system'], kind: ['نظام شركات، تحت الإنشاء', 'Business system, in development'],
    devs: [screen('erp-back', 80, -13, 3, -5), screen('erp', 84, 5, 24, 3)],
    about: ['كاشير ومخزون ومحاسبة بنظام واحد. تحت الإنشاء، وأول شركة عليه طاقة المستقبل.', 'POS, inventory and accounting in one system. In development, starting with Future Energy.'], links: [] },
];
const heroWork = ['padel', 'aura', 'rabsha', 'sayyer', 'erp'].map((id) => work.find((w) => w.id === id));

const topics = {
  consult: [['موقع', 'Website'], ['متجر إلكتروني', 'Online store'], ['مطعم أو كافيه', 'Restaurant or café'], ['صالون أو عيادة', 'Salon or clinic'], ['سوشال ميديا', 'Social media'], ['نظام أو تطبيق', 'System or app'], ['أبي نصيحتكم', 'I need your advice']],
  maintenance: [['موقع', 'Website'], ['متجر إلكتروني', 'Online store'], ['تطبيق', 'App'], ['نظام', 'System'], ['نظام المطعم', 'Restaurant system'], ['حساب سوشال', 'Social media account'], ['شي ثاني', 'Something else']],
};
const T = {
  title: ['ركاز تك | مواقع، متاجر، أنظمة وتطبيقات في الكويت', 'Rakaz Tech | Websites, stores, systems and apps in Kuwait'],
  desc: ['ركاز تك شركة تقنية كويتية: مواقع، متاجر إلكترونية، تطبيقات، أنظمة مبيعات وحجوزات، وسوشال ميديا. الأسعار واضحة واستشارتك الأولى مجانية.', 'Rakaz Tech is a Kuwaiti technology company: websites, online stores, apps, sales and booking systems, and social media. Clear prices and a free first consultation.'],
  h1: ['نبني أساس<br>شغلك الرقمي', 'We build your<br>digital foundation'],
  sub: ['مواقع ومتاجر وتطبيقات وأنظمة، من شركة كويتية.', 'Websites, stores, apps and systems, from a Kuwaiti company.'],
  bookFree: ['احجز استشارتك المجانية', 'Book your free consultation'], seeWork: ['شوف أعمالنا', 'See our work'],
  skip: ['تخطى للمحتوى', 'Skip to content'], services: ['الخدمات والأسعار', 'Services and prices'], work: ['أعمالنا', 'Our work'], how: ['شلون نشتغل', 'How we work'], faqNav: ['الأسئلة', 'FAQ'],
  book: ['احجز موعد', 'Book'], menu: ['القائمة', 'Menu'], close: ['إغلاق', 'Close'], home: ['الرئيسية', 'Home'], projects: ['اختر المشروع', 'Choose a project'],
  first: ['أول استشارة علينا', 'Your first consultation is on us'], firstSub: ['30 دقيقة بمكتبنا نفهم فيها مشروعك.<br>الأحد للخميس، من 5 إلى 9 مساءً.', '30 minutes at our office to understand your project.<br>Sunday to Thursday, 5 to 9 PM.'], bookTime: ['احجز موعدك', 'Book your time'],
  maint: ['موعد صيانة', 'Maintenance'], maintSub: ['خلل بموقعك أو نظامك', 'An issue with your site or system'], fit: ['شنو يناسبني؟', 'What suits me?'], fitSub: ['سؤالين ونرشح لك', 'Two questions, one answer'],
  whatWeDo: ['شنو نسوي', 'What we do'], from: ['من', 'From'], kwd: ['د.ك', 'KWD'], pick: ['احجز استشارة', 'Book a consultation'], fine: ['أسعار افتتاح. الدفع 50% مقدم و50% عند التسليم.', 'Launch prices. Payment is 50% upfront and 50% on delivery.'],
  appH: ['ركاز بتليفونك', 'Rakaz on your phone'], appP: ['احجز موعدك، وشوف مواعيدك وكل الأسعار من التطبيق.', 'Book, keep track of your appointments and see every price in the app.'], appB: ['حمّله من App Store', 'Get it on the App Store'],
  faqH: ['الأسئلة الشائعة', 'Common questions'],
  bookSub: ['اختر الوقت اللي يناسبك، وينحجز لك على طول.', 'Choose a time that suits you and it is booked right away.'], office: ['مكتب ركاز تك، بادل يارد، أبو الحصانية', 'Rakaz Tech office, Padel Yard, Abu Al Hasaniya'], map: ['افتح الموقع بالخريطة', 'Open in Google Maps'], wa: ['أو كلمنا على الواتساب', 'Or message us on WhatsApp'],
  kind: ['نوع الموعد', 'Appointment type'], kConsult: ['استشارة مجانية', 'Free consultation'], kMaint: ['صيانة', 'Maintenance'], time: ['اليوم والوقت (مساءً)', 'Day and time (PM)'], name: ['اسمك', 'Your name'], phone: ['رقم تليفونك', 'Your phone number'], send: ['احجز الموعد', 'Book the appointment'],
  sent: ['جهزنا رسالتك بالواتساب. اضغط إرسال هناك عشان يوصلنا طلبك.', 'Your WhatsApp message is ready. Press send there so your request reaches us.'], sentLink: ['ما انفتح؟ افتحه من هني', 'Did not open? Open it here'],
  doneSub: ['ننطرك بمكتبنا ببادل يارد، أبو الحصانية.', 'See you at our office in Padel Yard, Abu Al Hasaniya.'], change: ['كلمنا على الواتساب', 'Message us on WhatsApp'], cancel: ['إلغاء الموعد', 'Cancel appointment'],
  nojs: ['للحجز، كلمنا على الواتساب 60625335.', 'To book, message us on WhatsApp at +965 60625335.'],
  q1: ['شنو نشاطك؟', 'What is your business?'], q2: ['شنو أهم شي الحين؟', 'What matters most right now?'],
  legal: ['شركة ركاز تك الذكية لبيع البرمجيات غير المعدة بناءا على طلب، الكويت', 'Rakaz Tech Smart Software Sales Company, Kuwait'], cr: ['سجل تجاري', 'Commercial register'], lic: ['رخصة أعمال حرة', 'Freelance licence'], privacy: ['سياسة الخصوصية', 'Privacy policy'], email: ['الإيميل', 'Email'], ig: ['انستقرام', 'Instagram'], tt: ['تيك توك', 'TikTok'], whats: ['واتساب', 'WhatsApp'],
};
const formText = {
  via: ['حضوري بالمكتب', 'حضوري بالمكتب'],
  send: T.send, cancel: T.cancel, sent: T.sent, sentLink: T.sentLink, bookSub: T.bookSub, subWa: ['اختر الوقت، ونأكد لك الموعد على الواتساب.', 'Choose a time and we will confirm it on WhatsApp.'], sendWa: ['أرسل الطلب بالواتساب', 'Send request on WhatsApp'], busy: ['نحجز لك الموعد', 'Booking your time'],
  ePhone: ['اكتب رقم كويتي من 8 أرقام', 'Enter an 8-digit Kuwait number.'], eTaken: ['انحجز هالوقت قبل شوي. اختر وقت ثاني.', 'That time was just taken. Choose another one.'], eHas: ['عندك موعد جاي على هالرقم. إذا تبي تغيره كلمنا على الواتساب.', 'This number already has an upcoming appointment. To change it, message us on WhatsApp.'], eFull: ['كل المواعيد محجوزة الحين. كلمنا على الواتساب ونرتب لك وقت.', 'Every time is taken right now. Message us on WhatsApp and we will arrange one.'], eDown: ['ما قدرنا نأكد الحجز من هني.', 'We could not confirm the booking here.'],
  okConsult: ['استشارتك محجوزة', 'Your consultation is booked'], okMaint: ['موعد الصيانة محجوز', 'Your maintenance visit is booked'], sure: ['متأكد؟ اضغط مرة ثانية للإلغاء', 'Sure? Press again to cancel'], cancelled: ['انلغى موعدك. تقدر تختر وقت ثاني.', 'Your appointment is cancelled. You can choose another time.'], eCancel: ['ما قدرنا نلغيه الحين. جرب مرة ثانية أو كلمنا على الواتساب.', 'We could not cancel it. Try again or message us on WhatsApp.'], mPhone: ['التليفون', 'Phone'],
  topicConsult: ['عن شنو الاستشارة؟', 'What is the consultation about?'], topicMaint: ['شنو اللي يحتاج صيانة؟', 'What needs maintenance?'], note: ['شي تحب نعرفه؟ (اختياري)', 'Anything we should know? (optional)'], issue: ['شنو المشكلة؟', 'What is the problem?'],
  eTopic: ['اختر من القائمة عشان نجهز لك', 'Choose an option so we can prepare for you.'], eTime: ['اختر وقت عشان نكمل', 'Choose a time to continue.'], eName: ['اكتب اسمك', 'Enter your name.'], eIssue: ['اكتب لنا المشكلة بجملة وحدة على الأقل', 'Describe the problem in at least one sentence.'],
  msgConsult: ['هلا ركاز تك، أبي أحجز استشارة مجانية', 'Hello Rakaz Tech, I would like to book a free consultation'], msgMaint: ['هلا ركاز تك، أبي موعد صيانة', 'Hello Rakaz Tech, I need a maintenance appointment'],
  mTopic: ['الموضوع', 'Topic'], mWhen: ['الوقت', 'Time'], mName: ['الاسم', 'Name'], mNote: ['ملاحظة', 'Note'], suggest: ['نرشح لك', 'We recommend'], bookConsult: ['احجز استشارة', 'Book a consultation'],
};
const steps = [
  [['نسمع فكرتك', 'We listen'], ['استشارة مجانية نفهم فيها شغلك وهدفك.', 'A free consultation to understand your business and goal.']],
  [['نصمم ونعرض', 'We design'], ['تشوف نموذج وتعدل عليه قبل البناء.', 'You see a sample and adjust it before we build.']],
  [['نبني ونختبر', 'We build and test'], ['نجرب كل شي على التليفون والكمبيوتر.', 'We try everything on phone and computer.']],
  [['نطلق وندعمك', 'We launch and support'], ['ونظل معاك بعد التسليم.', 'And we stay with you after delivery.']],
];
const acts = [['rest', 'مطعم أو كافيه', 'Restaurant or café'], ['salon', 'صالون أو عيادة', 'Salon or clinic'], ['home', 'مشروع منزلي', 'Home business'], ['co', 'شركة أو مكتب', 'Company or office'], ['idea', 'فكرة جديدة', 'New idea']];
const goals = [['pres', 'ناس تعرفني أونلاين', 'Be found online'], ['sell', 'أبيع وأستقبل طلبات', 'Sell and take orders'], ['ops', 'أنظم شغلي من الداخل', 'Organize my operations'], ['grow', 'أزيد زباين', 'Get more customers']];

const LOGO = `<svg viewBox="36 26 480 146" aria-hidden="true"><g fill="currentColor"><path d="M40 30h46c22 0 36 13 36 32 0 15-8 26-22 30l26 28H99L76 95H62v25H40zM62 50v26h22c10 0 16-5 16-13s-6-13-16-13z"/><path d="M168 30h22l40 90h-24l-27-64-27 64h-24z"/><path d="M246 30h22v38l36-38h28l-40 41 43 49h-29l-38-44v44h-22z"/><path d="M372 30h22l40 90h-24l-27-64-27 64h-24z"/><path d="M440 30h72v18l-46 52h46v20h-74v-18l46-52h-44z"/><path d="M430 146h20v4h-8v18h-4v-18h-8zM457 146h15v4h-11v5h10v4h-10v5h11v4h-15zM497 151c-6-8-18-5-18 6s12 14 18 6l-3-3c-4 5-11 3-11-3s7-8 11-3zM503 146h4v9h8v-9h4v22h-4v-9h-8v9h-4z" transform="translate(-7 0)"/></g><rect x="374" y="88" width="18" height="18" rx="4" fill="#2D7CFF"/></svg>`;
const PLUS = '<svg class="plus ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v16M2 10h16"/></svg>';
const CLOSE = '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg>';

function page(l) {
  const ar = l === 0, t = (p) => p[l], x = Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v[l]]));
  const url = ar ? 'https://rakaztech.com/' : 'https://rakaztech.com/en/', other = ar ? '/en/' : '/';
  const dev = (d, lazy, hold) => `<div class="dev${d.s ? ' s' : ''}" style="--w:${d.w};--x:${d.x};--y:${d.y};--a:${d.a}deg"><img ${hold ? 'data-src' : 'src'}="/assets/home/${d.img}.webp" alt="" width="600" height="${600 * d.h}"${lazy ? ' loading="lazy"' : ''} decoding="async"></div>`;
  const stage = (devs, lazy, hold) => `<div class="stage" aria-hidden="true">${devs.map((d) => dev(d, lazy, hold)).join('')}</div>`;
  const fromPrice = (c) => { const all = c.packages.filter((p) => p.price), once = all.filter((p) => !p.unit); return Math.min(...(once.length ? once : all).map((p) => p.price)); };
  const cost = (p) => p.price ? `<div class="cost">${p.from ? `<span>${x.from}</span>` : ''}<b>${p.price.toLocaleString('en')}</b><span>${x.kwd}${p.unit ? (ar ? ` بال${t(p.unit)}` : ` / ${t(p.unit)}`) : ''}</span></div>` : `<div class="cost"><b class="word">${t(p.label)}</b></div>`;
  const pkg = (p) => `<article class="pkg" id="${p.id}"><h4>${t(p.name)}</h4>${p.tag ? `<span class="tag">${t(p.tag)}</span>` : ''}${cost(p)}<ul>${p.points.map((i) => `<li>${t(i)}</li>`).join('')}</ul>${p.note ? `<small>${t(p.note)}</small>` : ''}<a class="pick" href="#book" data-topic="${t(p.name)}"><span>${x.pick}</span></a></article>`;
  const radio = (n, v, s, on) => `<label class="opt"><input type="radio" name="${n}" value="${v}"${on ? ' checked' : ''}><span>${s}</span></label>`;
  const ext = 'target="_blank" rel="noopener"';
  const wa = `https://wa.me/96560625335?text=${encodeURIComponent(ar ? 'هلا ركاز تك' : 'Hello Rakaz Tech')}`;
  const data = { t: Object.fromEntries(Object.entries(formText).map(([k, v]) => [k, v[l]])), topics: Object.fromEntries(Object.entries(topics).map(([k, v]) => [k, v.map(t)])), hero: heroWork.map((w) => ({ field: w.field, name: t(w.name), kind: t(w.kind) })) };
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': 'https://rakaztech.com/#org', name: 'ركاز تك', alternateName: 'Rakaz Tech', url: 'https://rakaztech.com/', logo: 'https://rakaztech.com/assets/icon-512.png', image: 'https://rakaztech.com/assets/home/og.jpg', email: 'hello@rakaztech.com', telephone: '+96560625335', areaServed: { '@type': 'Country', name: 'Kuwait' }, sameAs: ['https://instagram.com/rakaztech', 'https://www.tiktok.com/@rakaztech.kw'] },
    { '@type': 'WebSite', '@id': 'https://rakaztech.com/#site', url: 'https://rakaztech.com/', name: 'ركاز تك', inLanguage: ['ar-KW', 'en'], publisher: { '@id': 'https://rakaztech.com/#org' } }] };
  const nav = [['#services', x.services], ['#work', x.work], ['#how', x.how], ['#faq', x.faqNav]];
  return `<!doctype html>
<html lang="${ar ? 'ar' : 'en'}" dir="${ar ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${x.title}</title>
<meta name="description" content="${x.desc}">
<meta property="og:title" content="${ar ? 'ركاز تك' : 'Rakaz Tech'}">
<meta property="og:description" content="${x.desc}">
<meta property="og:image" content="https://rakaztech.com/assets/home/og.jpg">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ركاز تك | Rakaz Tech">
<meta property="og:locale" content="${ar ? 'ar_KW' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="ar" href="https://rakaztech.com/">
<link rel="alternate" hreflang="en" href="https://rakaztech.com/en/">
<link rel="alternate" hreflang="x-default" href="https://rakaztech.com/">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<meta name="theme-color" content="#D2EE62">
<link rel="icon" href="/assets/home/icon.png">
<link rel="apple-touch-icon" href="/assets/home/apple-touch-icon.png">
<link rel="preload" as="image" href="/assets/home/padel.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Readex+Pro:wght@400;500;600;700&family=Sora:wght@600;700&display=swap" rel="stylesheet">
<style>
${css}</style>
</head>
<body>
<a class="vh" href="#main">${x.skip}</a>
<header><div class="wrap">
  <a class="logo" href="#top" aria-label="Rakaz Tech">${LOGO}</a>
  <nav aria-label="${x.menu}">${nav.map(([h, s]) => `<a href="${h}">${s}</a>`).join('')}</nav>
  <a class="lang" href="${other}" lang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'العربية'}</a>
  <a class="btn" href="#book" data-kind="consult">${x.book}</a>
  <button class="burger" type="button" data-open="menu" aria-label="${x.menu}"><svg class="ico" width="26" height="20" viewBox="0 0 26 20" aria-hidden="true"><path d="M2 4h22M2 10h22M2 16h22"/></svg></button>
</div></header>

<div class="hero" id="top"><div class="wrap">
  <div class="say">
    <h1>${x.h1}</h1>
    <p>${x.sub}</p>
    <div class="acts"><a class="btn night" href="#book" data-kind="consult">${x.bookFree}</a><a class="btn line" href="#work">${x.seeWork}</a></div>
    <div class="now"><div><b id="nowName">${t(heroWork[0].name)}</b><span id="nowKind">${t(heroWork[0].kind)}</span></div>
    <div class="dots" role="group" aria-label="${x.projects}">${heroWork.map((w, i) => `<button type="button" aria-pressed="${!i}" aria-label="${t(w.name)}"><i></i></button>`).join('')}</div></div>
  </div>
  <div class="stages">${heroWork.map((w, i) => `<div class="slide${i ? '' : ' on'}">${stage(w.devs, false, i > 0)}</div>`).join('')}</div>
</div><span class="edge" style="position:absolute;inset:0 0 34px;pointer-events:none"></span></div>

<main id="main">
<section class="quick wrap">
  <div class="first"><h2>${x.first}</h2><p>${x.firstSub}</p><a class="btn" href="#book" data-kind="consult">${x.bookTime}</a></div>
  <a class="tile" href="#book" data-kind="maintenance"><svg class="ico" viewBox="0 0 32 32" aria-hidden="true"><path d="M20.5 6.2a6.5 6.5 0 0 0-8 8.4L4.6 22.500a3.4 3.4 0 0 0 4.900 4.900l7.900-7.900a6.500 6.500 0 0 0 8.400-8l-4 4-4.300-1-1-4.300z"/></svg><b>${x.maint}</b><span>${x.maintSub}</span></a>
  <button class="tile" type="button" data-open="finder"><svg class="ico" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12"/><path d="M21 11l-3 7-7 3 3-7z"/></svg><b>${x.fit}</b><span>${x.fitSub}</span></button>
</section>

<section class="wrap" id="services">
  <h2 class="h2">${x.whatWeDo}</h2>
  <div class="svc">
${categories.map((c, i) => `  <details class="cat" id="s-${c.id}" style="--c:var(--${FIELD[c.id]})"${i ? '' : ' open'}><summary><i class="px"></i><h3>${t(c.name)}</h3><span class="from">${x.from} <b>${fromPrice(c)}</b> ${x.kwd}</span>${PLUS}</summary>
    <div class="pane"><p>${t(c.sub)}</p><div class="pkgs">${c.packages.map(pkg).join('\n')}</div></div></details>`).join('\n')}
  </div>
  <p class="fine">${x.fine}</p>
</section>

<section class="wrap" id="work">
  <h2 class="h2">${x.work}</h2>
  <div class="works">
${work.map((w) => `  <article class="work" style="--c:var(--${w.field})"><div class="wt"><h3>${t(w.name)}</h3><p>${t(w.about)}</p>${w.links.length ? `<div class="links">${w.links.map(([s, h]) => `<a href="${h}" ${ext}>${Array.isArray(s) ? t(s) : s}</a>`).join('')}</div>` : ''}</div>${stage(w.devs, true)}</article>`).join('\n')}
  </div>
</section>

<section class="wrap" id="how">
  <h2 class="h2">${x.how}</h2>
  <ol class="steps">${steps.map(([h, p], i) => `<li><b aria-hidden="true">${i + 1}</b><h3>${t(h)}</h3><p>${t(p)}</p></li>`).join('')}</ol>
</section>

<section class="wrap" id="app"><div class="app">
  <div><h2 class="h2">${x.appH}</h2><p>${x.appP}</p><a class="btn night" href="${APPLE}rakaz-tech/id6829939380" ${ext}>${x.appB}</a></div>
  ${stage([phone('app-services', 42, 21, 13, 7), phone('app-home', 46, -15, 6, -4)], true)}
</div></section>

<section class="wrap faq" id="faq">
  <h2 class="h2">${x.faqH}</h2>
  <div>${faq.map(([q, a]) => `<details><summary>${t(q)}${PLUS}</summary><p>${t(a)}</p></details>`).join('\n')}</div>
</section>

<section class="wrap book" id="book">
  <div class="side"><h2 class="h2">${x.bookTime}</h2><p id="bookSub">${x.bookSub}</p>
    <address>${x.office}<br><a href="https://www.google.com/maps/search/?api=1&amp;query=PADEL+YARD+ACADEMY&amp;query_place_id=ChIJsZrv4CMLzz8ROSS0-Wzq5ps" ${ext}>${x.map}</a></address>
    <a class="wa" href="${wa}" ${ext}>${x.wa}</a></div>
  <form novalidate>
    <noscript><p>${x.nojs}</p></noscript>
    <fieldset><legend>${x.kind}</legend><div class="opts kinds">${radio('kind', 'consult', x.kConsult, true)}${radio('kind', 'maintenance', x.kMaint)}</div></fieldset>
    <fieldset><legend id="topicLab">${t(formText.topicConsult)}</legend><div class="opts" id="topics"></div><p class="err" id="eTopic" role="alert"></p></fieldset>
    <fieldset><legend>${x.time}</legend><div class="opts days" id="days"></div><div class="opts times" id="times"></div><p class="err" id="eTime" role="alert"></p></fieldset>
    <div class="f"><label class="lab" for="name">${x.name}</label><input type="text" id="name" name="name" autocomplete="name" maxlength="60"><p class="err" id="eName" role="alert"></p></div>
    <div class="f"><label class="lab" for="phone">${x.phone}</label><input type="tel" id="phone" name="phone" autocomplete="tel-national" inputmode="numeric" maxlength="16" dir="ltr"><p class="err" id="ePhone" role="alert"></p></div>
    <div class="f"><label class="lab" for="note" id="noteLab">${t(formText.note)}</label><textarea id="note" name="note" maxlength="500"></textarea><p class="err" id="eNote" role="alert"></p></div>
    <div><button class="btn" type="submit" id="send">${x.send}</button></div>
    <p class="sent" id="sent" role="status" hidden><span id="sentText">${x.sent}</span> <a id="sentLink" href="${wa}" ${ext}>${x.sentLink}</a></p>
  </form>
  <div class="done" id="done" hidden>
    <h3 id="doneH" tabindex="-1"></h3><p class="when" id="doneWhen"></p>
    <p id="doneSub">${x.doneSub}</p>
    <div class="acts"><a class="btn" href="${wa}" ${ext}>${x.change}</a><button class="btn line" type="button" id="undo">${x.cancel}</button></div>
    <p class="err" id="eUndo" role="alert"></p>
  </div>
</section>
</main>

<footer><div class="wrap">
  <span class="logo" style="direction:${ar ? 'rtl' : 'ltr'}">${LOGO}</span>
  <ul><li><a href="${wa}" ${ext}>${x.whats}</a></li><li><a href="https://instagram.com/rakaztech" ${ext}>${x.ig}</a></li><li><a href="https://www.tiktok.com/@rakaztech.kw" ${ext}>${x.tt}</a></li><li><a href="mailto:hello@rakaztech.com">${x.email}</a></li><li><a href="/privacy.html">${x.privacy}</a></li></ul>
  <p>${x.legal}<br>${x.cr} <span class="ltr">557929</span>${ar ? '،' : ','} ${x.lic} <span class="ltr">2026/21377</span></p>
</div></footer>

<a class="bar" href="#book" data-kind="consult">${x.bookFree}</a>

<dialog id="menu" aria-label="${x.menu}">
  <div class="top"><span class="logo">${LOGO}</span><button class="x" type="button" data-close aria-label="${x.close}">${CLOSE}</button></div>
  <a class="row" href="#top">${x.home}</a>${nav.map(([h, s]) => `<a class="row" href="${h}">${s}</a>`).join('')}
  <button class="row" type="button" data-open="finder">${x.fit}</button><a class="row" href="${other}" lang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'العربية'}</a>
  <a class="btn go" href="#book" data-kind="consult">${x.bookFree}</a>
</dialog>
<dialog id="finder" aria-labelledby="fitH">
  <div class="top"><h2 id="fitH">${x.fit}</h2><button class="x" type="button" data-close aria-label="${x.close}">${CLOSE}</button></div>
  <fieldset><legend>${x.q1}</legend><div class="opts">${acts.map((a) => radio('act', a[0], a[l + 1])).join('')}</div></fieldset>
  <fieldset id="goals" hidden><legend>${x.q2}</legend><div class="opts">${goals.map((a) => radio('goal', a[0], a[l + 1])).join('')}</div></fieldset>
  <div id="answer" aria-live="polite"></div>
</dialog>
<script type="application/json" id="data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script>
${js}</script>
</body>
</html>
`;
}
mkdirSync(new URL('en/', root), { recursive: true });
writeFileSync(new URL('index.html', root), page(0));
writeFileSync(new URL('en/index.html', root), page(1));
