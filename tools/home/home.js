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

/* Sunday to Thursday, 5 to 9 pm in Kuwait (UTC+3 all year), at least 3 hours ahead: the app's rules */
const H=36e5,loc=AR?'ar-KW-u-nu-latn':'en-GB';
const f=(d,o)=>new Intl.DateTimeFormat(loc,{timeZone:'Asia/Kuwait',...o}).format(d);
const clock=m=>`${Math.floor(m/60)-12}:${String(m%60).padStart(2,'0')}`;
const today=Math.floor((Date.now()+3*H)/(24*H))*24*H-3*H,open=[];
for(let i=0;i<=14;i++){
  const day=today+i*24*H;if(new Date(day+3*H).getUTCDay()>4)continue;
  const s=[];for(let m=17*60;m<21*60;m+=30)if(day+m*6e4>=Date.now()+3*H)s.push(m);
  if(s.length)open.push({day,s});
}
days.innerHTML=open.map((o,i)=>opt('day',i,`${f(o.day,{weekday:'long'})}<b>${f(o.day,{day:'numeric'}).replace(/\D/g,'')}</b>${f(o.day,{month:'long'})}`)).join('');
function slots(i){days.querySelectorAll('input')[i].checked=true;times.innerHTML=open[i].s.map(m=>opt('time',m,clock(m))).join('')}
days.addEventListener('change',e=>slots(+e.target.value));slots(0);

form.addEventListener('input',e=>{const x=e.target.closest('fieldset,.f');if(x)$('.err',x).textContent=''});
form.addEventListener('submit',e=>{
  e.preventDefault();
  const v=n=>(form.elements[n]?.value||'').trim(),bad=[];
  const need=(id,ok,msg)=>{$(id).textContent=ok?'':msg;if(!ok)bad.push(id)};
  need('#eTopic',v('topic'),D.t.eTopic);need('#eTime',v('time'),D.t.eTime);need('#eName',v('name').length>1,D.t.eName);
  need('#eNote',v('kind')==='consult'||v('note').length>4,D.t.eIssue);
  if(bad.length){const b=$(bad[0]).closest('fieldset,.f');b.scrollIntoView({block:'center'});$('input,textarea',b).focus({preventScroll:true});return}
  const d=open[+v('day')].day,when=`${f(d,{weekday:'long'})} ${f(d,{day:'numeric',month:'long'})}${AR?'، ':', '}${clock(+v('time'))} ${AR?'مساءً':'PM'}`;
  const text=[D.t[v('kind')==='consult'?'msgConsult':'msgMaint'],`${D.t.mTopic}: ${v('topic')}`,`${D.t.mWhen}: ${when}`,`${D.t.mName}: ${v('name')}`,v('note')&&`${D.t.mNote}: ${v('note')}`].filter(Boolean).join('\n');
  const url='https://wa.me/96560625335?text='+encodeURIComponent(text);
  $('#sentLink').href=url;$('#sent').hidden=false;
  window.open(url,'_blank','noopener');$('#sent').scrollIntoView({block:'nearest'});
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
