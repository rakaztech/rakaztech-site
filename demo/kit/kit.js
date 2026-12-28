// Shared sample kit: every page sets window.C (company data), this file draws it in Arabic and English.
// ?n=Office name shows a company's typed name on a shared sample that has no logo
const typed = new URLSearchParams(location.search).get('n');
if (typed && C.named) C.name = [typed.slice(0, 60), typed.slice(0, 60)];
let L = new URLSearchParams(location.search).get('l') === 'en' ? 'en' : 'ar';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const raw = x => Array.isArray(x) ? x[L === 'ar' ? 0 : 1] : x;
// keep Latin numbers and prices in order inside Arabic text
const t = x => { const s = esc(raw(x)); return L === 'ar' ? s.replace(/(?<![A-Za-z\d])\d+(?:[.,:\/-]\d+)*%?/g, '<span class="n">$&</span>') : s; };
const U = (a, e) => L === 'ar' ? a : e;
const WA = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3.500 20.500l1.300-4.400A8.500 8.500 0 1 1 8 19.300zM9 8.200c-.6 3 3.600 7.300 6.600 6.800l.7-1.700-2.100-1-1 .9c-1-.4-1.900-1.300-2.300-2.300l.9-1-.9-2.100z"/></svg>';
const CALL = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6.500 3.500h3l1.500 4-2 1.500a12 12 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A17 17 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200z"/></svg>';
const TICK = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
const phone = C.phone.replace(/(\d{4})(\d{4})/, '$1 $2');
const wa = m => 'https://wa.me/965' + C.phone + '?text=' + encodeURIComponent(m);
const hello = () => U('السلام عليكم، ', 'Hello, ');
const state = {}; let timers = [];

const radios = (k, items, cls = 'opts') => `<div class="${cls}">` + items.map((o, i) => `<label class="o1"><input type="radio" name="${k}" value="${i}"${(state[k] ?? 0) == i ? ' checked' : ''}><span>${cls === 'days' ? o : `<div>${o}</div>`}</span></label>`).join('') + '</div>';
const field = (label, html) => `<fieldset><legend>${label}</legend>${html}</fieldset>`;

function days() {
  const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kuwait' })), out = [];
  while (out.length < 7) { d.setDate(d.getDate() + 1); if (!(C.off || []).includes(d.getDay())) out.push(new Date(d)); }
  return out;
}
const dayName = (d, w = 'long') => d.toLocaleDateString(L === 'ar' ? 'ar-KW' : 'en-GB', { weekday: w });
const slot = h => { const m = h % 1 ? ':30' : ':00', x = Math.floor(h); return `${x % 12 || 12}${m} ` + (x < 12 ? U('ص', 'AM') : U('م', 'PM')); };

// demo payment step: choice of method, then a pretend confirmation. No card fields, nothing is charged.
const payHtml = () => !C.pay ? '' : `<div class="pay">${field(U('طريقة الدفع', 'Payment method'), radios('pay', [U('كي-نت', 'KNET'), U('فيزا', 'Visa'), 'Apple Pay', 'Google Pay']))}<button class="btn" id="paid" type="button">${t(C.pay)}</button><p id="ok" role="status"></p></div>`;
const payWire = () => { const b = $('#paid'); if (!b) return; $$('[name=pay]').forEach(x => x.onchange = () => { state.pay = +x.value; });
  b.onclick = () => { b.disabled = true; $('#ok').innerHTML = `<i>${TICK}</i>${U('تجربة ناجحة، وما انسحب أي مبلغ.', 'Demo payment done. Nothing was charged.')}`; }; };

const tools = {
  // appointment or request form, with an optional progress tracker after it
  book(T) {
    const D = T.slots ? days() : [];
    return `<div class="grid"><form class="l" id="f">${T.q.map((q, i) => field(t(q.label), radios('q' + i, q.opts.map(t)))).join('')}
      ${T.slots ? field(U('اليوم', 'Day'), radios('day', D.map(d => `${dayName(d, L === 'ar' ? 'long' : 'short')}<b class="n">${d.getDate()}</b>`), 'days')) + field(U('الوقت', 'Time'), radios('slot', T.slots.map(h => t(slot(h))))) : ''}</form>
      <div class="tk"><div class="hd"><span>${t(T.card)}</span></div><div class="bd"><dl id="sum" aria-live="polite"></dl>${payHtml()}<a class="btn${C.pay ? ' o' : ''}" id="go" target="_blank" rel="noopener">${WA}<span>${U('أرسل واتساب', 'Send on WhatsApp')}</span></a><small>${T.slots ? U('الأوقات هني للتجربة، وتنربط بجدولكم الفعلي.', 'Times shown are for the demo and link to your real schedule.') : U('تقدر تعدل الرسالة قبل الإرسال.', 'You can edit the message before sending.')}</small></div></div></div>
      ${T.track ? `<div class="trk"><div><h2>${t(T.track.title)}</h2><p class="lead">${t(T.track.sub)}</p><button class="btn o" id="play" type="button" style="margin-top:20px">${U('جرّب المتابعة', 'Play the demo')}</button></div><ol class="st">${T.track.steps.map((s, i) => `<li class="${i ? '' : 'c'}"><i>${TICK}</i><b>${t(s)}</b></li>`).join('')}</ol></div>` : ''}`;
  },
  // digital queue
  queue(T) {
    return `<div class="grid"><div class="l">${field(t(T.q.label), radios('q0', T.q.opts.map(t)))}<ol class="how">${T.how.map(h => `<li><p>${t(h)}</p></li>`).join('')}</ol></div><div class="ph" id="ph" aria-live="polite"></div></div>`;
  },
  // QR menu, then the customer's own phone works as the pager
  menu(T) {
    return `<div class="grid"><div class="l"><div class="mn">${T.items.map((p, i) => `<div>${p.img ? `<img src="${p.img}" alt="" loading="lazy">` : ''}<p><b>${t(p.name)}</b>${p.d ? `<small>${t(p.d)}</small>` : ''}${p.price ? `<em>${t(p.price)} ${U('د.ك', 'KD')}</em>` : ''}</p><button class="ad" type="button" data-i="${i}" aria-label="${U('أضف', 'Add')} ${esc(raw(p.name))}"></button></div>`).join('')}</div></div><div class="ph" id="ph" aria-live="polite"></div></div>`;
  },
  // available staff: search by job and experience only
  staff(T) {
    return `<div class="fl">${field(t(T.job.label), radios('job', [U('الكل', 'All'), ...T.job.opts.map(t)]))}${field(t(T.exp.label), radios('exp', [U('الكل', 'All'), ...T.exp.opts.map(t)]))}</div><div class="wk" id="wk" aria-live="polite"></div>`;
  },
  // product shop with a basket
  store(T) {
    return `<div class="pr">${T.items.map((p, i) => `<article><img src="${p.img}" alt="${esc(raw(p.name))}" loading="lazy"><h3>${t(p.name)}</h3><p class="p">${p.price ? t(p.price) + ' ' + U('د.ك', 'KD') : U('السعر عند الطلب', 'Price on request')}</p><div data-i="${i}"></div></article>`).join('')}</div>
      <div class="tk" style="margin-top:30px;max-width:520px"><div class="hd"><span>${U('سلتك', 'Your basket')}</span><span id="tot"></span></div><div class="bd"><dl id="sum" aria-live="polite"></dl>${payHtml()}<a class="btn${C.pay ? ' o' : ''}" id="go" target="_blank" rel="noopener">${WA}<span>${U('أرسل الطلب', 'Send the order')}</span></a></div></div>`;
  }
};

const wire = {
  book(T) {
    const f = $('#f'), D = T.slots ? days() : [];
    const up = () => {
      const v = k => { const i = f.elements[k]; return i ? +i.value : 0; };
      const rows = T.q.map((q, i) => { state['q' + i] = v('q' + i); return [raw(q.short || q.label), raw(q.opts[v('q' + i)])]; });
      if (T.slots) { state.day = v('day'); state.slot = v('slot'); const d = D[v('day')]; rows.push([U('الموعد', 'When'), `${dayName(d)} ${d.getDate()}/${d.getMonth() + 1}` + U('، ', ', ') + slot(T.slots[v('slot')])]); }
      $('#sum').innerHTML = rows.map(r => `<div><dt>${t(r[0])}</dt><dd>${t(r[1])}</dd></div>`).join('');
      $('#go').href = wa(hello() + raw(T.ask) + '\n' + rows.map(r => `${r[0]}: ${r[1]}`).join('\n'));
    };
    f.onchange = up; f.onsubmit = e => e.preventDefault(); up();
    if (T.track) $('#play').onclick = () => {
      timers.forEach(clearTimeout); const li = $$('.st li');
      li.forEach((_, n) => timers.push(setTimeout(() => li.forEach((x, k) => x.className = k < n || n === li.length - 1 && k === n ? 'd' : k === n ? 'c' : ''), n * 1300)));
    };
  },
  queue(T) {
    const box = $('#ph'), logo = `<img class="lg" src="${C.logo}" alt="${esc(raw(C.name))}">`, num = 47;
    $$('[name=q0]').forEach(x => x.onchange = () => { state.q0 = +x.value; start(); });
    const start = () => { timers.forEach(clearTimeout); box.className = 'ph'; box.innerHTML = `${logo}<h3>${t(T.head)}</h3><p>${t(T.q.opts[state.q0 || 0])}</p><button class="btn" type="button">${U('خذ رقمك', 'Take a number')}</button>`; box.querySelector('button').onclick = run; };
    const run = () => {
      const show = n => {
        if (n) box.innerHTML = `${logo}<p>${U('رقمك', 'Your number')}</p><div class="big n">${num}</div><p>${U('جدامك', 'Ahead of you')} <b class="n">${n}</b></p><div class="bar1"><i style="transform:scaleX(${(4 - n) / 4})"></i></div><p>${n === 1 ? U('قرب دورك، ارجع لنا', 'Almost your turn, head back') : U('خذ راحتك، نطرش لك تنبيه', 'Relax, we will alert you')}</p>`;
        else { box.className = 'ph on buzz'; box.innerHTML = `<p>${U('رقم', 'Number')}</p><div class="big n">${num}</div><h2>${t(T.done)}</h2><button class="btn" type="button">${U('جرّب مرة ثانية', 'Try again')}</button>`; box.querySelector('button').onclick = start; if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
      };
      [4, 3, 2, 1, 0].forEach((n, i) => timers.push(setTimeout(() => show(n), i * 1500)));
    };
    start();
  },
  menu(T) {
    const cart = state.cart ??= T.items.map(() => 0), box = $('#ph'), num = 27, logo = `<img class="lg" src="${C.logo}" alt="${esc(raw(C.name))}">`;
    const basket = () => {
      timers.forEach(clearTimeout); box.className = 'ph';
      const got = T.items.map((p, i) => [p, cart[i]]).filter(x => x[1]), sum = got.every(([p]) => p.price) ? got.reduce((a, [p, n]) => a + p.price * n, 0) : 0;
      box.innerHTML = logo + (got.length ? `<ul class="bk">${got.map(([p, n]) => `<li><span>${t(p.name)}</span><b class="n">× ${n}</b></li>`).join('')}</ul>${sum ? `<p>${U('المجموع', 'Total')} <b>${t(sum.toFixed(3))} ${U('د.ك', 'KD')}</b></p>` : ''}<button class="btn" type="button">${U('أرسل الطلب', 'Send the order')}</button>` : `<h3>${t(T.head)}</h3><p>${U('ضيف صنف من المنيو وجرّب البيجر.', 'Add an item from the menu to try the pager.')}</p>`);
      const b = box.querySelector('button'); if (b) b.onclick = run;
    };
    const run = () => {
      const steps = [U('استلمنا طلبك', 'Order received'), U('قاعدين نجهزه', 'Preparing it now'), U('قرب يجهز', 'Almost ready')];
      steps.forEach((x, k) => timers.push(setTimeout(() => { box.innerHTML = `${logo}<p>${U('طلب رقم', 'Order number')}</p><div class="big n">${num}</div><h3>${x}</h3><div class="bar1"><i style="transform:scaleX(${(k + 1) / 4})"></i></div><p>${U('خذ راحتك، تليفونك ينبهك.', 'Relax, your phone will alert you.')}</p>`; }, k * 1700)));
      timers.push(setTimeout(() => {
        box.className = 'ph on buzz'; box.innerHTML = `<p>${U('طلب رقم', 'Order number')}</p><div class="big n">${num}</div><h2>${t(T.done)}</h2><button class="btn" type="button">${U('جرّب مرة ثانية', 'Try again')}</button>`;
        box.querySelector('button').onclick = () => { cart.fill(0); show(); }; if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
      }, 5300));
    };
    const show = () => { $$('.ad').forEach(b => { const n = cart[b.dataset.i]; b.innerHTML = n ? `<span class="n">${n}</span>` : '+'; b.classList.toggle('on', !!n); }); const sum = cart.reduce((a, n) => a + n, 0), go = $('.bar .btn'); go.href = sum ? '#ph' : '#tool'; go.innerHTML = sum ? U('شوف طلبك ', 'View order ') + `<span class="n">(${sum})</span>` : t(T.cta); basket(); };
    $$('.ad').forEach(b => b.onclick = () => { cart[b.dataset.i]++; show(); }); show();
  },
  staff(T) {
    const up = () => {
      const j = +$('[name=job]:checked').value, e = +$('[name=exp]:checked').value; state.job = j; state.exp = e;
      const got = T.items.filter(x => (!j || x.jobs.includes(j - 1)) && (!e || x.exp === e - 1));
      const row = (a, b, v) => `<div><dt>${U(a, b)}</dt><dd>${t(v)}</dd></div>`;
      $('#wk').innerHTML = got.map(x => `<article><div class="wh"><i>${esc(raw(x.name)[0])}</i><div><h3>${t(x.name)}</h3><p>${x.jobs.map(k => t(T.job.opts[k])).join(U('، ', ', '))}</p></div></div><dl>${row('الخبرة', 'Experience', x.years)}${row('اللغات', 'Languages', x.lang)}${row('المهارات', 'Skills', x.skills)}${row('التوفر', 'Available', x.when)}</dl><a class="btn" target="_blank" rel="noopener" href="${wa(hello() + U('أبي أطلب مقابلة، ملف رقم ', 'I would like to request an interview, file no. ') + x.no)}">${WA}<span>${U('اطلب مقابلة', 'Request an interview')}</span></a><small>${U('ملف رقم', 'File no.')} <span class="n">${x.no}</span></small></article>`).join('') || `<p>${U('ما في ملف بهالاختيار الحين. جرّب خبرة ثانية.', 'No file matches right now. Try another experience level.')}</p>`;
    };
    $$('[name=job],[name=exp]').forEach(x => x.onchange = up); up();
  },
  store(T) {
    const cart = state.cart ??= T.items.map((_, i) => i === 0 ? 1 : 0);
    const up = () => {
      T.items.forEach((p, i) => {
        const b = $(`[data-i="${i}"]`);
        b.innerHTML = cart[i] ? `<div class="qty"><button type="button" aria-label="${U('زيد', 'Add one')}">+</button><b class="n">${cart[i]}</b><button type="button" aria-label="${U('نقص', 'Remove one')}">−</button></div>` : `<button class="btn" style="width:100%" type="button">${U('أضف للسلة', 'Add')}</button>`;
        const k = b.querySelectorAll('button'); k[0].onclick = () => { cart[i]++; up(); }; if (k[1]) k[1].onclick = () => { cart[i]--; up(); };
      });
      const got = T.items.map((p, i) => [p, cart[i]]).filter(x => x[1]), dp = T.dp || 0, open = got.some(([p]) => !p.price),
        sum = got.reduce((s, [p, n]) => s + (open ? 1 : p.price) * n, 0), total = open ? sum + ' ' + U('قطعة', sum === 1 ? 'piece' : 'pieces') : sum.toFixed(dp) + ' ' + U('د.ك', 'KD');
      $('#tot').textContent = got.length ? total : '';
      $('#sum').innerHTML = got.map(([p, n]) => `<div><dt>${t(p.name)}</dt><dd class="n">× ${n}</dd></div>`).join('') || `<p style="padding:14px 0">${U('السلة فاضية، اختر منتج من فوق.', 'Your basket is empty. Pick an item above.')}</p>`;
      const g = $('#go'); g.style.display = got.length ? '' : 'none';
      g.href = wa(hello() + U('أبي أطلب:', 'I would like to order:') + '\n' + got.map(([p, n]) => `${raw(p.name)} × ${n}`).join('\n') + '\n' + U('المجموع: ', 'Total: ') + total);
    }; up();
  }
};

function draw() {
  timers.forEach(clearTimeout); timers = [];
  document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.body.style.setProperty('--ori', L === 'ar' ? 'right' : 'left');
  document.title = raw(C.name) + ' | ' + raw(C.h1);
  const H = C.hero, T = C.tool, cta = `<div class="acts"><a class="btn" href="#tool">${t(T.cta)}</a><a class="btn o" href="tel:+965${C.phone}">${CALL}<span class="n">${phone}</span></a></div>`;
  const tx = `<div><h1>${t(C.h1)}</h1><p class="sub">${t(C.sub)}</p>${cta}</div>`, alt = esc(raw(C.alt || C.name));
  const hero = H.kind === 'photo' ? `<img src="${H.img}" alt="${alt}" fetchpriority="high"><div class="wrap">${tx}</div>` : `<div class="wrap">${tx}${H.img ? `<div class="im"><img src="${H.img}" alt="${alt}" fetchpriority="high"></div>` : ''}</div>`;
  document.body.innerHTML = `<header class="wrap top">${C.logo ? `<img src="${C.logo}" alt="${esc(raw(C.name))}">` : `<b class="nm">${esc(raw(C.name))}</b>`}<button class="lang" type="button" lang="${U('en', 'ar')}">${U('English', 'عربي')}</button></header>
  <main><div class="hero ${H.kind}">${hero}</div>
  <section class="tool" id="tool"><div class="wrap"><h2>${t(T.title)}</h2><p class="lead">${t(T.sub)}</p>${tools[T.type](T)}</div></section>
  <section><div class="wrap"><h2>${t(C.svcTitle)}</h2><ul class="sv ${C.svc.every(s => !s.d) ? 'chips' : ''}">${C.svc.map(s => `<li><b>${t(s.t || s)}</b>${s.d ? `<p>${t(s.d)}</p>` : ''}</li>`).join('')}</ul>
  ${C.pics ? `<div class="gl">${C.pics.map(p => `<figure class="${p.w ? 'w' : ''}"><img src="${p.src}" alt="${esc(raw(p.alt))}" loading="lazy"></figure>`).join('')}</div>` : ''}</div></section>
  <section class="ct"><div class="wrap"><h2>${U('تواصل معنا', 'Contact us')}</h2><dl>${C.info.map(r => `<div><dt>${t(r[0])}</dt><dd>${t(r[1])}</dd></div>`).join('')}<div><dt>${U('التليفون', 'Phone')}</dt><dd><a class="n" href="tel:+965${C.phone}">${phone}</a></dd></div>${C.ig ? `<div><dt>${U('انستقرام', 'Instagram')}</dt><dd><a class="n" href="https://www.instagram.com/${C.ig}/" target="_blank" rel="noopener">@${C.ig}</a></dd></div>` : ''}</dl></div></section></main>
  <footer><a class="rkz" href="https://rakaztech.com" target="_blank" rel="noopener" aria-label="Powered by Rakaz Tech"><span>Powered by</span><img src="../kit/rkz.png" alt="Rakaz Tech"></a><p>${C.note ? t(C.note) : U('نموذج للمعاينة، مو الموقع الرسمي للشركة.', 'Preview only, not the official website of the company.')}</p></footer>
  <nav class="bar" aria-label="${U('تواصل سريع', 'Quick contact')}"><a class="btn" href="#tool">${t(T.cta)}</a><a class="btn o" href="tel:+965${C.phone}">${CALL}<span>${U('اتصل', 'Call')}</span></a></nav>`;
  $('.lang').onclick = () => { L = L === 'ar' ? 'en' : 'ar'; draw(); scrollTo(0, 0); };
  wire[T.type](T); payWire();
}
draw();
