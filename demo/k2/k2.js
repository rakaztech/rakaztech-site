const PHONE=C.phone;const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],H=document.documentElement;
let en=new URLSearchParams(location.search).get('l')=='en';const T=(a,e)=>en?e:a,hooks=[];
function lang(v){en=v;H.lang=en?'en':'ar';H.dir=en?'ltr':'rtl';hooks.forEach(f=>f())}
$$('[data-lang]').forEach(b=>b.onclick=()=>lang(!en));
const wa=t=>window.open('https://wa.me/965'+PHONE+'?text='+encodeURIComponent(t),'_blank','noopener');
let tt;function toast(t){const e=$('.toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2000)}
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target==d||e.target.closest('[data-x]'))d.close()}));
const I={"x": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"m6 6 12 12M18 6 6 18\"/></svg>", "plus": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.200\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg>"};const R=x=>Array.isArray(x)?x[+en]:x,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),pr=(q,n)=>$$(q).forEach((b,i)=>b.setAttribute('aria-pressed',i==n)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wd=(x,l)=>x.toLocaleDateString(en?'en-GB':'ar-u-nu-latn',{weekday:l}),hr=h=>{const m=h%1?':30':':00',x=Math.floor(h);return (x%12||12)+m+' '+(x<12?T('ص','AM'):T('م','PM'))};
const D=[];{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kuwait'}));while(D.length<9){d.setDate(d.getDate()+1);if(!(C.off||[]).includes(d.getDay()))D.push(new Date(d))}}
const TL=C.tool,TY=TL.type,kd=n=>n.toFixed(TL.dp??(n%1?3:0))+' '+T('د.ك','KD');
const dur=T0=>0;
if($('.tabb')&&$('.h'))new IntersectionObserver(e=>$('.tabb').classList.toggle('on',!e[0].isIntersecting),{threshold:.12}).observe($('.h'));
$$('.rail button').forEach((b,i)=>b.onclick=()=>{pr('.rail button',i);const h=$('.h .im img');h.src=b.dataset.s;if(!calm)h.animate([{opacity:.2,transform:'scale(1.07)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})});if($('.rail'))pr('.rail button',0);
$$('.pay button').forEach((b,i)=>b.onclick=()=>pr('.pay button',i));const paid=$('#pay');if(paid)paid.onclick=()=>{$('dialog[open]').close();toast(T('تجربة ناجحة، وما انسحب أي مبلغ','Demo payment done. Nothing was charged'))};
if(TY=='book'){const v=TL.q.map(()=>0);let dy=0,tm=1;const S=TL.slots,cut=o=>{const m=R(o).match(/^(.*?)[،,] ((?:KD )?[\d.]+(?: (?:د\.ك|KD))?)$/);return m&&/KD|د/.test(m[2])?[m[1],m[2]]:[R(o),'']};
 const keep=(e,f)=>{const s=e.scrollLeft;f();e.scrollLeft=s};
 const when=()=>wd(D[dy],'long')+' '+D[dy].getDate()+'/'+(D[dy].getMonth()+1)+T('، ',', ')+hr(S[tm]);
 function dr(){$$('[data-q]').forEach(b=>{const q=+b.dataset.q,o=TL.q[q].opts;b.innerHTML=o.map((x,i)=>{const c=cut(x);return `<button data-i="${i}" aria-pressed="${i==v[q]}"><span>${esc(c[0])}</span>${c[1]?`<em>${esc(c[1])}</em>`:''}</button>`}).join('')});
  if(S){keep($('#days'),()=>$('#days').innerHTML=D.map((x,i)=>`<button aria-pressed="${i==dy}" data-i="${i}">${en?wd(x,'short'):wd(x,'long')}<b>${x.getDate()}</b></button>`).join(''));keep($('#tm'),()=>$('#tm').innerHTML=S.map((h,i)=>`<button aria-pressed="${i==tm}" data-i="${i}">${hr(h)}</button>`).join(''))}}
 hooks.push(dr);$$('[data-q]').forEach(b=>b.onclick=e=>{const t=e.target.closest('button');if(t){v[+b.dataset.q]=+t.dataset.i;dr()}});if(S){$('#days').onclick=e=>{const t=e.target.closest('button');if(t){dy=+t.dataset.i;dr()}};$('#tm').onclick=e=>{const t=e.target.closest('button');if(t){tm=+t.dataset.i;dr()}}}
 $$('[data-sv]').forEach(b=>b.onclick=()=>{const m=b.dataset.sv.split('.');if(m[1]!=''){v[+m[0]]=+m[1];dr()}$('.pn').scrollIntoView({block:'start'})});
 const rows=()=>[...TL.q.map((q,i)=>[R(q.short||q.label),R(q.opts[v[i]])]),...(S?[[T('الموعد','When'),when()]]:[])];
 $('#do').onclick=()=>{$('#pd').innerHTML=rows().map(r=>`<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('');$('#dg').showModal()};
 $('#w').onclick=()=>wa(T('السلام عليكم، ','Hello, ')+R(TL.ask)+'\n'+rows().map(r=>r[0]+': '+r[1]).join('\n'));
}
// progress card: car tracking, queue number or restaurant pager
let pt=[];const dv=$('#dev');if(dv){const st=C.dev;let ph=0;const pg=()=>{$('.st',dv).textContent=R(st[ph]);$$('.steps b',dv).forEach((b,i)=>b.classList.toggle('on',i<=ph));dv.classList.toggle('r',ph==st.length-1);if(ph==st.length-1&&navigator.vibrate)try{navigator.vibrate([200,100,200])}catch(e){}};hooks.push(pg);$('#try').onclick=()=>{pt.forEach(clearTimeout);ph=0;pg();pt=st.slice(1).map((_,i)=>setTimeout(()=>{ph=i+1;pg()},(i+1)*1300))};window.runDev=()=>{$('#dev').scrollIntoView({block:'center'});$('#try').click()}}
const qx=$('#qx');if(qx){let k=0;const f=()=>{qx.innerHTML=TL.q.opts.map((o,i)=>`<button data-i="${i}" aria-pressed="${i==k}">${esc(R(o))}</button>`).join('')};hooks.push(f);qx.onclick=e=>{const t=e.target.closest('button');if(t){k=+t.dataset.i;f()}}}
if(TY=='store'||TY=='menu'){const IT=TL.items,ca={},tot=()=>Object.values(ca).reduce((a,b)=>a+b,0),sz={};let cur=0,z=2;const got=()=>Object.keys(ca).filter(i=>ca[i]);
 function up(){const t=tot();$$('.ct').forEach(x=>x.textContent=t);const p=$('.pill');if(p){p.classList.toggle('on',t>0);$('.stg').classList.toggle('has',t>0&&innerWidth<900)}
  $('#ls').innerHTML=got().map(i=>`<div class="li"><img src="${IT[i].img}" alt=""><div>${esc(R(IT[i].name))}${sz[i]?`<br><small>${T('مقاس','Size')} ${sz[i]}</small>`:''}${IT[i].price?`<br><b>${kd(IT[i].price*ca[i])}</b>`:''}</div><div class="q"><button data-n="1" data-i="${i}" aria-label="+">+</button><b>${ca[i]}</b><button data-n="-1" data-i="${i}" aria-label="-">−</button></div></div>`).join('')||`<p style="padding:10px 0">${T('السلة فاضية.','Your basket is empty.')}</p>`;
  const g=got(),all=g.length&&g.every(i=>IT[i].price);$('#sm').innerHTML=all?`<span>${T('المجموع','Total')}</span><span>${kd(g.reduce((a,i)=>a+IT[i].price*ca[i],0))}</span>`:'';$$('#dg .do,#dg .alt').forEach(b=>b.disabled=!g.length)}
 hooks.push(up);$('#ls').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;ca[b.dataset.i]+=+b.dataset.n;up()};
 $$('[data-bag]').forEach(b=>b.onclick=()=>{up();$('#dg').showModal()});
 const txt=()=>got().map(i=>ca[i]+' × '+R(IT[i].name)+(sz[i]?T(' مقاس ',' size ')+sz[i]:'')).join('\n');
 if(TY=='store'){const pv=$('#pv');const op=()=>{$('#pi').src=IT[cur].img;$('#pn').textContent=R(IT[cur].name);$('#pp').textContent=IT[cur].price?kd(IT[cur].price):T('السعر عند الطلب','Price on request');if($('#sz'))pr('#sz button',z)};
  $$('.p').forEach(p=>p.onclick=()=>{cur=+p.dataset.i;op();pv.showModal()});$$('#sz button').forEach((b,i)=>b.onclick=()=>{z=i;pr('#sz button',i)});
  $('#ad').onclick=()=>{const a=$('#pi').getBoundingClientRect();ca[cur]=(ca[cur]||0)+1;if($('#sz'))sz[cur]=$$('#sz button')[z].textContent;up();pv.close();const go=()=>$('#dg').showModal();if(calm)return go();const f=$('#pi').cloneNode();f.id='';f.className='fly';Object.assign(f.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});document.body.append(f);f.animate([{transform:'none',opacity:1},{transform:`translate(${innerWidth/2-a.left-a.width/2}px,${innerHeight-a.top-a.height*.6}px) scale(.12)`,opacity:.7}],{duration:460,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>{f.remove();go()}};
  $('#w').onclick=()=>wa(T('السلام عليكم، أبي أطلب:','Hello, I would like to order:')+'\n'+txt())}
 else{let k=0;const st=$('.stg'),im=$$('.pl img'),ar=$$('.arc button'),n=IT.length;
  const fit=()=>{const g=$('.gh');g.style.fontSize='100px';const r=document.createRange();r.selectNodeContents(g);const w=r.getBoundingClientRect().width||200;g.style.fontSize=Math.min(100*innerWidth*.92/w,innerWidth<900?165:320)+'px'};
  function show(x){x=(x+n)%n;im.forEach((e,i)=>e.className=i==x?'on':i==k?'off':'');k=x;st.classList.toggle('l',k%2==1);$('.gh').textContent=R(IT[k].w||IT[k].name);fit();$('#nm').textContent=R(IT[k].name);$('#ds').textContent=[IT[k].d?R(IT[k].d):'',IT[k].price?kd(IT[k].price):''].filter(Boolean).join(T('، ',', '));ar.forEach((b,i)=>b.setAttribute('aria-pressed',i==k))}
  ar.forEach((b,i)=>b.onclick=()=>show(i));let sx=null;st.onpointerdown=e=>sx=e.clientX;st.onpointerup=e=>{if(sx!=null&&Math.abs(e.clientX-sx)>45)show(k+((e.clientX<sx)==(H.dir=='ltr')?1:-1));sx=null};st.addEventListener('dragstart',e=>e.preventDefault());document.fonts.ready.then(fit);addEventListener('resize',fit);hooks.push(()=>show(k));
  const add=i=>{ca[i]=(ca[i]||0)+1;up();toast(T('زدناه على طلبك','Added to your order'))};$('.add').onclick=()=>add(k);$$('[data-add]').forEach(b=>b.onclick=()=>add(+b.dataset.add));
  $('#pg1').onclick=()=>{$('#dg').close();runDev()};$('#w').onclick=()=>wa(T('طلب جديد','New order')+($('#tn').value.trim()?' ('+$('#tn').value.trim()+')':'')+'\n'+txt())}
}
const gw=$('.gw');if(gw){const f=()=>{gw.style.fontSize='100px';const r=document.createRange();r.selectNodeContents(gw);gw.style.fontSize=Math.min(100*innerWidth*.93/(r.getBoundingClientRect().width||300),innerHeight*(innerWidth<900?.21:.3))+'px'};document.fonts.ready.then(f);addEventListener('resize',f)}
lang(en);