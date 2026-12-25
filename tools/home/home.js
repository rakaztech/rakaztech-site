(()=>{
const D=JSON.parse(document.getElementById('data').textContent),AR=document.documentElement.lang==='ar';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* hero: goes through the projects once, then rests on the first */
const slides=$$('.slide'),dots=$$('.dots button'),name=$('#nowName'),kind=$('#nowKind');
let at=0,turns=0,timer,seen=true;
function show(i){
  i=(i+slides.length)%slides.length;
  slides.forEach((s,k)=>{s.classList.toggle('out',k===at&&k!==i);s.classList.toggle('on',k===i);s.tabIndex=-1});
  dots.forEach((d,k)=>d.setAttribute('aria-pressed',k===i));
  at=i;const w=D.hero[i];
  document.documentElement.style.setProperty('--field',`var(--${w.field})`);name.textContent=w.name;kind.textContent=w.kind;
  $$('img[data-src]',slides[(i+1)%slides.length]).forEach(m=>{m.src=m.dataset.src;m.removeAttribute('data-src')});
  $$('img[data-src]',slides[i]).forEach(m=>{m.src=m.dataset.src;m.removeAttribute('data-src')});
}
function next(){clearTimeout(timer);if(still||turns>=slides.length)return;timer=setTimeout(()=>{if(seen&&!document.hidden){turns++;show(at+1)}next()},3800)}
const stop=()=>{turns=slides.length;clearTimeout(timer)};
dots.forEach((d,i)=>d.addEventListener('click',()=>{stop();show(i)}));
let x0=null;const st=$('.stages');
st.addEventListener('pointerdown',e=>{x0=e.clientX});
st.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40){stop();show(at+((dx>0)===AR?1:-1))}});
st.addEventListener('dragstart',e=>e.preventDefault());
show(0);next();

/* header and booking bar */
const head=$('header'),bar=$('.bar'),book=$('#book');let bookSeen=false;
const paint=()=>{head.classList.toggle('past',!seen);bar.classList.toggle('on',!seen&&!bookSeen)};
new IntersectionObserver(([e])=>{seen=e.isIntersecting;paint()},{rootMargin:'-64px 0px 0px'}).observe($('.edge'));
new IntersectionObserver(([e])=>{bookSeen=e.isIntersecting||e.boundingClientRect.top<0;paint()}).observe(book);

/* services: one open at a time, and the line you tapped stays where it was */
const cats=$$('.cat');
if(matchMedia('(max-width:700px)').matches&&!location.hash.startsWith('#s-'))cats[0].open=false;
cats.forEach(c=>$('summary',c).addEventListener('click',()=>{
  if(c.open)return;const y=c.getBoundingClientRect().top;
  cats.forEach(o=>{if(o!==c)o.open=false});
  scrollBy({top:c.getBoundingClientRect().top-y,behavior:'instant'});
}));

/* dialogs */
const menu=$('#menu'),finder=$('#finder');
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>{menu.close();document.getElementById(b.dataset.open).showModal()}));
[menu,finder].forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close],a'))d.close()}));

/* booking */
const form=$('form'),fk=$('#topics'),days=$('#days'),times=$('#times');
const opt=(n,v,html)=>`<label class="opt"><input type="radio" name="${n}" value="${esc(v)}"><span>${html}</span></label>`;
function topics(k,extra){
  const list=[...D.topics[k]];if(extra&&!list.includes(extra))list.unshift(extra);
  fk.innerHTML=list.map(t=>opt('topic',t,esc(t))).join('');
  if(extra)$$('input',fk).find(i=>i.value===extra).checked=true;
  $('#topicLab').textContent=D.t[k==='consult'?'topicConsult':'topicMaint'];
  $('#noteLab').textContent=D.t[k==='consult'?'note':'issue'];
}
function start(k,topic){form.kind.value=k;topics(k,topic);$$('.err').forEach(e=>e.textContent='')}
$$('input[name=kind]').forEach(i=>i.addEventListener('change',()=>topics(i.value)));
document.addEventListener('click',e=>{const b=e.target.closest('[data-kind],[data-topic]');if(b)start(b.dataset.kind||'consult',b.dataset.topic)});
start('consult');

/* Times come from the booking server the app uses, so both show the same free times.
   If it cannot be reached, the form offers the usual hours and sends the request by WhatsApp. */
const API='https://rakaz-bookings.rakaztech.workers.dev/app/',KEY='rakaz-booking';
const H=36e5,loc=AR?'ar-KW-u-nu-latn':'en-GB';
const f=(d,o)=>new Intl.DateTimeFormat(loc,{timeZone:'Asia/Kuwait',...o}).format(d);
const clock=m=>`${Math.floor(m/60)-12}:${String(m%60).padStart(2,'0')}`;
const ms=s=>Date.parse(s+':00+03:00');
const label=s=>{const d=ms(s),m=+s.slice(11,13)*60+ +s.slice(14);return `${f(d,{weekday:'long'})} ${f(d,{day:'numeric',month:'long'})}${AR?'، ':', '}${clock(m)} ${AR?'مساءً':'PM'}`};
async function api(path,o={}){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);
  try{const r=await fetch(API+path,{...o,signal:c.signal});return{body:await r.json(),status:r.status}}catch{return{status:0}}finally{clearTimeout(t)}
}
/* Sunday to Thursday, 5 to 9 pm, at least 3 hours ahead: the server's own rules */
function usual(){
  const l=[],now=Date.now(),day=Math.floor((now+3*H)/(24*H))*24*H;
  for(let i=0;i<=14;i++){const d=new Date(day+i*24*H);if(d.getUTCDay()>4)continue;
    for(let m=17*60;m<21*60;m+=30)if(+d-3*H+m*6e4>=now+3*H)l.push(`${d.toISOString().slice(0,10)}T${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`)}
  return l;
}
let open=[],live=true;
function draw(list){
  const had=form.elements.time?.value,date=open[+form.elements.day?.value]?.d;open=[];
  list.forEach(s=>{const d=s.slice(0,10);if(open.at(-1)?.d!==d)open.push({d,s:[]});open.at(-1).s.push(s)});
  days.innerHTML=open.map((o,i)=>opt('day',i,`${f(ms(o.s[0]),{weekday:'long'})}<b>${f(ms(o.s[0]),{day:'numeric'}).replace(/\D/g,'')}</b>${f(ms(o.s[0]),{month:'long'})}`)).join('');
  times.innerHTML='';$('#eTime').textContent=open.length?'':D.t.eFull;if(!open.length)return;
  slots(Math.max(0,open.findIndex(o=>o.d===date)));
  const same=$$('input',times).find(i=>i.value===had);if(same)same.checked=true;
}
function slots(i){days.querySelectorAll('input')[i].checked=true;times.innerHTML=open[i].s.map(s=>opt('time',s,clock(+s.slice(11,13)*60+ +s.slice(14)))).join('')}
days.addEventListener('change',e=>slots(+e.target.value));
async function refresh(){
  const r=await api('slots');live=r.status===200&&Array.isArray(r.body.slots);
  $('#send').textContent=D.t[live?'send':'sendWa'];$('#bookSub').textContent=D.t[live?'bookSub':'subWa'];if(live)draw(r.body.slots);return live;
}
draw(usual());
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();refresh()}},{rootMargin:'1600px 0px'}).observe(book);

/* the booking this browser made */
const done=$('#done'),undo=$('#undo');let mine=null;
const keep=v=>{mine=v;try{v?localStorage.setItem(KEY,JSON.stringify(v)):localStorage.removeItem(KEY)}catch{}};
function card(){
  form.hidden=!!mine;done.hidden=!mine;if(!mine)return;
  $('#doneH').textContent=D.t[mine.kind==='maintenance'?'okMaint':'okConsult'];$('#doneWhen').textContent=label(mine.start);$('#doneSub').hidden=mine.kind==='maintenance';
  undo.textContent=D.t.cancel;delete undo.dataset.sure;$('#eUndo').textContent='';
}
const auth=()=>({headers:{Authorization:'Bearer '+mine.token}});
try{mine=JSON.parse(localStorage.getItem(KEY))}catch{}
if(mine&&!(ms(mine.start)>Date.now()))keep(null);
if(mine){card();api('bookings/'+mine.id,auth()).then(r=>{if(r.status===404||r.body?.status==='cancelled'){keep(null);card()}})}
undo.addEventListener('click',async()=>{
  if(!undo.dataset.sure){undo.dataset.sure=1;undo.textContent=D.t.sure;return}
  undo.disabled=true;const r=await api(`bookings/${mine.id}/cancel`,{method:'POST',...auth()});undo.disabled=false;
  if(r.status!==200&&r.status!==404){card();$('#eUndo').textContent=D.t.eCancel;return}
  keep(null);card();await refresh();$('#sentText').textContent=D.t.cancelled;$('#sentLink').hidden=true;$('#sent').hidden=false;form.scrollIntoView({block:'start'});
});

form.addEventListener('input',e=>{const x=e.target.closest('fieldset,.f');const m=x&&$('.err',x);if(m)m.textContent='';$('#sent').hidden=true});
const v=n=>(form.elements[n]?.value||'').trim();
const phone=()=>v('phone').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'').replace(/^(00)?965(?=\d{8}$)/,'');
const flag=(id,msg)=>{$(id).textContent=msg;const b=$(id).closest('fieldset,.f');b.scrollIntoView({block:'center'});$('input,textarea',b)?.focus({preventScroll:true})};
function whatsapp(why){
  const text=[D.t[v('kind')==='consult'?'msgConsult':'msgMaint'],`${D.t.mTopic}: ${v('topic')}`,`${D.t.mWhen}: ${label(v('time'))}`,`${D.t.mName}: ${v('name')}`,`${D.t.mPhone}: ${phone()}`,v('note')&&`${D.t.mNote}: ${v('note')}`].filter(Boolean).join('\n');
  const url='https://wa.me/96560625335?text='+encodeURIComponent(text);
  $('#sentLink').href=url;$('#sentLink').hidden=false;$('#sentText').textContent=why||D.t.sent;$('#sentLink').textContent=D.t[why?'sendWa':'sentLink'];$('#sent').hidden=false;
  if(!why)window.open(url,'_blank','noopener');$('#sent').scrollIntoView({block:'nearest'});
}
form.addEventListener('submit',async e=>{
  e.preventDefault();const send=$('#send');if(send.disabled)return;
  const bad=[],need=(id,ok,msg)=>{$(id).textContent=ok?'':msg;if(!ok)bad.push([id,msg])};
  need('#eTopic',v('topic'),D.t.eTopic);need('#eTime',v('time'),open.length?D.t.eTime:D.t.eFull);need('#eName',v('name').length>1,D.t.eName);
  need('#ePhone',/^[24569]\d{7}$/.test(phone()),D.t.ePhone);need('#eNote',v('kind')==='consult'||v('note').length>4,D.t.eIssue);
  if(bad.length)return flag(...bad[0]);
  if(!live)return whatsapp();
  const kind=v('kind'),start=v('time'),maint=kind==='maintenance';
  send.disabled=true;send.textContent=D.t.busy;
  const r=await api('bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,via:maint?'':D.t.via,topic:v('topic'),issue:maint?v('note'):'',note:maint?'':v('note'),start,name:v('name'),phone:phone()})});
  send.disabled=false;send.textContent=D.t.send;
  if(r.status===201){keep({id:r.body.id,token:r.body.token,start:r.body.start,kind});card();$('#doneH').focus({preventScroll:true});done.scrollIntoView({block:'center'});return}
  if(r.body?.error==='slot_taken'){await refresh();return flag('#eTime',D.t.eTaken)}
  if(r.body?.error==='has_appointment')return flag('#ePhone',D.t.eHas);
  if(r.body?.error==='invalid_phone')return flag('#ePhone',D.t.ePhone);
  whatsapp(D.t.eDown);
});

/* what suits me */
const MAP={rest:{pres:'re-1',sell:'re-2',ops:'re-1',grow:'re-3'},salon:{pres:'sa-1',sell:'sa-1',ops:'sy-1',grow:'sa-2'},home:{pres:'st-r',sell:'st-r',ops:'st-r',grow:'st-c'},co:{pres:'web-2',sell:'st-1',ops:'sy-1',grow:'so-2'},idea:{pres:'web-1',sell:'st-1',ops:'sy-1',grow:'so-1'}};
finder.addEventListener('change',()=>{
  const a=$('[name=act]:checked')?.value,g=$('[name=goal]:checked')?.value;
  if(a)$('#goals').hidden=false;if(!a||!g)return;
  const src=document.getElementById(MAP[a][g]),out=$('#answer');
  out.innerHTML=`<div class="answer" style="--c:${src.closest('.cat').style.getPropertyValue('--c')}"><p>${esc(D.t.suggest)}</p><h3>${$('h4',src).innerHTML}</h3>${$('.cost',src).outerHTML}<p>${$$('li',src).map(l=>l.innerHTML).join(AR?'، ':', ')}</p><a class="btn night" href="#book" data-topic="${esc($('h4',src).textContent)}">${esc(D.t.bookConsult)}</a></div>`;
  out.scrollIntoView({block:'end',behavior:still?'auto':'smooth'});
});
})();
