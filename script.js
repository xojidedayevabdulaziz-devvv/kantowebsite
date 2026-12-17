(()=>{
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const eo=t=>1-Math.pow(1-t,3);
const win=(p,a,b,c,d)=>p<a||p>d?0:p<b?(p-a)/(b-a):p<=c?1:1-(p-c)/(d-c);
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={
 get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};

const LABELS=[
 {id:'design',n:'Dizayn',c:'#ff4d8d'},{id:'code',n:'Kod',c:'#27e0ff'},{id:'bug',n:'Xato',c:'#ff5d5d'},
 {id:'mkt',n:'Marketing',c:'#ffb23d'},{id:'res',n:'Tadqiqot',c:'#7c5cff'},{id:'doc',n:'Hujjat',c:'#c6ff3d'}
];
const PRI=[{n:'Past',c:'#8b95a8'},{n:"O'rta",c:'#27e0ff'},{n:'Yuqori',c:'#ffb23d'},{n:'Shoshilinch',c:'#ff4d4d'}];
const COLORS=['#8b95a8','#27e0ff','#7c5cff','#ff4d8d','#ffb23d','#c6ff3d','#ff5d5d','#3dffb0'];
const BGS=['#131a2a','#241545','#0b3140','#3b1228','#1d3410','#3a270b'];
const lab=id=>LABELS.find(l=>l.id===id);

const pad=n=>String(n).padStart(2,'0');
const fmt=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>fmt(new Date());
const dayOff=n=>{const d=new Date();d.setDate(d.getDate()+n);return fmt(d)};
const MON=['yan','fev','mar','apr','may','iyn','iyl','avg','sen','okt','noy','dek'];
const niceDate=s=>{const p=s.split('-');return p.length<3?s:(+p[2])+' '+MON[+p[1]-1]};

const K=(t,o={})=>({id:uid(),t,d:o.d||'',l:o.l||[],p:o.p||0,due:o.due||'',cl:(o.cl||[]).map(x=>({id:uid(),t:x[0],x:!!x[1]})),who:o.who||''});
const COL=(t,c,cards=[])=>({id:uid(),t,c,cards});

function template(key){
 if(key==='sprint')return[
  COL('Backlog','#8b95a8',[K('Bildirishnomalar tizimi',{l:['code'],p:1}),K('Foydalanuvchi profili sahifasi',{l:['design','code'],p:1}),K('API hujjatlari',{l:['doc']})]),
  COL('Sprint','#7c5cff',[K('Parolni tiklash',{l:['code'],p:2,due:dayOff(3),who:'AA'}),K('Landing animatsiyalari',{l:['design'],p:2,due:dayOff(5)})]),
  COL('Jarayonda','#27e0ff',[K("To'lov integratsiyasi",{l:['code'],p:3,due:dayOff(1),who:'JO',cl:[['Kalitlarni olish',1],['Webhook yozish',1],['Test qilish',0]]})]),
  COL('Tekshiruv','#ffb23d',[K('Mobil menyu xatosi',{l:['bug','code'],p:3,due:dayOff(-1),who:'MA'})]),
  COL('Tayyor','#c6ff3d',[K('Login sahifasi',{l:['code'],who:'AA'}),K('Rang palitrasi',{l:['design']})])];
 if(key==='content')return[
  COL("G'oyalar",'#8b95a8',[K("Kanban haqida qisqa video",{l:['mkt'],p:1}),K('10 ta unumdorlik maslahati',{l:['mkt','res']}),K('Mijoz hikoyasi',{l:['mkt']})]),
  COL('Yozilmoqda','#27e0ff',[K('Blog: Vazifalarni boshqarish',{l:['doc'],p:2,due:dayOff(2),cl:[['Reja',1],['Qoralama',0],['Tahrir',0]]})]),
  COL('Dizayn','#ff4d8d',[K('Instagram karusel',{l:['design'],p:2,due:dayOff(4)})]),
  COL('Nashr etilgan','#c6ff3d',[K('Yangi funksiyalar e\'loni',{l:['mkt']}),K('Haftalik digest',{l:['doc']})])];
 if(key==='study')return[
  COL("O'qish kerak",'#8b95a8',[K('JavaScript: closures',{l:['code']}),K('CSS Grid chuqur',{l:['design']}),K('Algoritmlar: grafiklar',{l:['res'],p:1}),K('HTTP protokoli',{l:['doc']})]),
  COL("O'qilmoqda",'#27e0ff',[K('React: hooklar',{l:['code'],p:2,cl:[['useState',1],['useEffect',1],['useRef',0],['Custom hook',0]]}),K('SQL: JOIN',{l:['code'],p:1})]),
  COL('Takrorlash','#ffb23d',[K('Git buyruqlari',{l:['doc']})]),
  COL("O'zlashtirdim",'#c6ff3d',[K('HTML asoslari',{l:['doc']})])];
 if(key==='launch')return[
  COL('Tadqiqot','#7c5cff',[K('Raqobatchilar tahlili',{l:['res'],p:2,due:dayOff(2)}),K('Foydalanuvchi intervyulari',{l:['res'],p:1})]),
  COL('Qurilish','#27e0ff',[K('MVP funksiyalari',{l:['code'],p:3,due:dayOff(6),cl:[['Autentifikatsiya',1],['Doska',1],['Eksport',0]]}),K('Brend va logotip',{l:['design']}),K('Landing sahifa',{l:['design','code'],p:2})]),
  COL('Sinov','#ffb23d',[K('Beta foydalanuvchilar',{l:['mkt']})]),
  COL('Ishga tushirish','#c6ff3d',[])];
 return[COL('Rejalar','#8b95a8'),COL('Jarayonda','#27e0ff'),COL('Tayyor','#c6ff3d')];
}
const TPLN={blank:"Yangi doska",sprint:'Sprint',content:'Kontent reja',study:"O'qish rejasi",launch:'Mahsulot ishga tushirish'};

function seed(){
 const cols=[
  COL('Rejalar','#8b95a8',[
   K('Logotip variantlari',{l:['design'],p:2,due:dayOff(4),who:'AA',d:'Uchta yo\'nalishda: geometrik, qo\'lyozma va monogram.'}),
   K("Mijozlar so'rovi",{l:['res'],p:1,due:dayOff(7),cl:[['Savollarni yozish',1],['Havolani yuborish',0],['Natijalarni tahlil qilish',0]]}),
   K('Narx jadvali',{l:['doc','mkt'],p:1}),
   K('Landing matni',{l:['mkt'],due:dayOff(2),who:'MA'})]),
  COL('Jarayonda','#27e0ff',[
   K('Login sahifa',{l:['code'],p:2,due:dayOff(1),who:'JO',cl:[['Forma maketi',1],['Validatsiya',1],['Xato xabarlari',0]]}),
   K('Mobil menyu',{l:['code','design'],p:3,due:dayOff(-1),who:'AA',d:'Burger tugma animatsiyasi va menyu yopilishi.'}),
   K('Hero animatsiya',{l:['design'],p:2,who:'MA'})]),
  COL('Tekshiruv','#ffb23d',[
   K("To'lov integratsiyasi",{l:['code'],p:3,due:dayOff(2),who:'JO',cl:[['Kalitlar',1],['Webhook',1],['Test',1]]})]),
  COL('Tayyor','#c6ff3d',[
   K('Domen ulandi',{l:['doc']}),
   K('SEO sozlamalari',{l:['mkt'],who:'MA'}),
   K('Xato #214 tuzatildi',{l:['bug','code'],p:3,who:'JO'}),
   K('Sayt tezligi 98 ball',{l:['code'],p:1})])
 ];
 const id=uid();
 return{boards:[{id,n:'Veb-sayt loyihasi',bg:0,cols}],cur:id};
}

let S=store.get('kanto-v1',null);
if(!S||!Array.isArray(S.boards)||!S.boards.length)S=seed();
if(!S.boards.find(b=>b.id===S.cur))S.cur=S.boards[0].id;
let hist=[];
const B=()=>S.boards.find(b=>b.id===S.cur);

const cols=$('#cols'),wrap=$('#boardwrap'),studio=$('#studio'),toastEl=$('#toast');
let filt={q:'',labels:new Set(),over:false};
let saveT=0;

function save(){
 store.set('kanto-v1',S);
 updateStats();
 const s=$('#sbSaved');
 if(s){s.classList.remove('pulse');void s.offsetWidth;s.classList.add('pulse')}
}
function snap(){
 hist.push(JSON.stringify(S));
 if(hist.length>40)hist.shift();
 $('#undoBtn').disabled=!hist.length;
}
function undo(){
 if(!hist.length){toast('Qaytariladigan o\'zgarish yo\'q');return}
 S=JSON.parse(hist.pop());
 if(!S.boards.find(b=>b.id===S.cur))S.cur=S.boards[0].id;
 store.set('kanto-v1',S);
 $('#undoBtn').disabled=!hist.length;
 renderAll(false);
 toast('Orqaga qaytarildi');
}
let toastTm=0;
function toast(msg,undoable){
 $('#toastT').textContent=msg;
 const b=$('#toastB');
 b.hidden=!undoable;
 toastEl.classList.add('open');
 clearTimeout(toastTm);
 toastTm=setTimeout(()=>toastEl.classList.remove('open'),undoable?5200:2400);
}
$('#toastB').addEventListener('click',()=>{toastEl.classList.remove('open');undo()});

const lastCol=b=>b.cols[b.cols.length-1];
const isOver=(c,b,col)=>!!c.due&&c.due<today()&&col!==lastCol(b);

function stats(b=B()){
 let total=0,done=0,over=0,todo=0;
 const pr=[0,0,0,0];
 b.cols.forEach((col,i)=>{
  col.cards.forEach(c=>{
   total++;pr[c.p]++;
   if(i===b.cols.length-1&&b.cols.length>1)done++;
   else if(i===0&&b.cols.length>2)todo++;
   if(isOver(c,b,col)&&b.cols.length>1)over++;
  });
 });
 const doing=total-done-todo;
 return{total,done,todo,doing,over,pr,pct:total?Math.round(done/total*100):0};
}

function tween(el,to){
 if(!el)return;
 const from=+el.dataset.v||0;
 if(from===to){el.textContent=to;return}
 el.dataset.v=to;
 const t0=performance.now(),dur=1100;
 const step=t=>{
  const k=eo(clamp((t-t0)/dur));
  el.textContent=Math.round(lerp(from,to,k));
  if(k<1)requestAnimationFrame(step);
 };
 requestAnimationFrame(step);
}
function updateStats(){
 const b=B(),s=stats(b);
 $('#navPct').textContent=s.pct+'%';
 $('#pillRing').style.setProperty('--p',s.pct);
 $('#sbDone').textContent=s.done;
 $('#sbTotal').textContent=s.total;
 $('#sbBar').style.width=s.pct+'%';
 $('#sbOver').textContent=s.over?s.over+' ta muddati o\'tgan':'';
 tween($('[data-n=total]'),s.total);
 tween($('[data-n=doing]'),s.doing);
 tween($('[data-n=done]'),s.done);
 tween($('[data-n=over]'),s.over);
 tween($('[data-n=boards]'),S.boards.length);
 tween($('[data-n=cols]'),b.cols.length);
 tween($('#donutPct'),s.pct);
 $('#donutFg').style.strokeDashoffset=314.16*(1-s.pct/100);
 const mx=Math.max(1,...s.pr);
 s.pr.forEach((n,i)=>{$('#pr'+i).style.width=(n/mx*100)+'%';$('#pn'+i).textContent=n});
}

const ICON={
 flag:'<svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
 cal:'<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
 chk:'<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>',
 dots:'<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>',
 grip:'<svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.4" fill="currentColor"/><circle cx="15" cy="6" r="1.4" fill="currentColor"/><circle cx="9" cy="12" r="1.4" fill="currentColor"/><circle cx="15" cy="12" r="1.4" fill="currentColor"/><circle cx="9" cy="18" r="1.4" fill="currentColor"/><circle cx="15" cy="18" r="1.4" fill="currentColor"/></svg>',
 plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 pen:'<svg viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg>',
 trash:'<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
 clear:'<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>'
};

function matches(c,b,col){
 if(filt.q){
  const q=filt.q.toLowerCase();
  const hay=(c.t+' '+c.d+' '+c.who+' '+c.l.map(i=>(lab(i)||{}).n).join(' ')+' '+c.cl.map(x=>x.t).join(' ')).toLowerCase();
  if(!hay.includes(q))return false;
 }
 if(filt.labels.size&&!c.l.some(l=>filt.labels.has(l)))return false;
 if(filt.over&&!isOver(c,b,col))return false;
 return true;
}

function cardHTML(c,b,col,ci,j){
 const lb=c.l.map(lab).filter(Boolean);
 const done=c.cl.filter(x=>x.x).length;
 const od=isOver(c,b,col);
 const pct=c.cl.length?Math.round(done/c.cl.length*100):0;
 const hide=matches(c,b,col)?'':' is-hide';
 const meta=
  (c.p>0?`<span class="chip chip--p" style="--c:${PRI[c.p].c}">${ICON.flag}${PRI[c.p].n}</span>`:'')+
  (c.due?`<span class="chip${od?' chip--od':''}">${ICON.cal}${niceDate(c.due)}</span>`:'')+
  (c.cl.length?`<span class="chip${done===c.cl.length?' chip--ok':''}">${ICON.chk}${done}/${c.cl.length}</span>`:'')+
  (c.who?`<span class="av">${esc(c.who.slice(0,2).toUpperCase())}</span>`:'');
 return`<article class="card${hide}" data-id="${c.id}" tabindex="0" style="--j:${j}">`+
  (lb.length?`<div class="card__labels">${lb.map(l=>`<i style="--c:${l.c}" title="${l.n}"></i>`).join('')}</div>`:'')+
  `<h4 class="card__t">${esc(c.t)}</h4>`+
  (c.d?`<p class="card__d">${esc(c.d)}</p>`:'')+
  `<div class="card__m">${meta}</div>`+
  (c.cl.length?`<div class="card__bar"><b style="width:${pct}%"></b></div>`:'')+
  `</article>`;
}
function colHTML(col,b,ci){
 const vis=col.cards.filter(c=>matches(c,b,col)).length;
 const cnt=(filt.q||filt.labels.size||filt.over)?vis+'/'+col.cards.length:col.cards.length;
 return`<section class="col" data-col="${col.id}" style="--c:${col.c};--i:${ci}">`+
  `<header class="col__head"><span class="col__grip" data-grip title="Ustunni sudrang">${ICON.grip}</span>`+
  `<h3 class="col__t" data-a="rename" title="Nomini o'zgartirish">${esc(col.t)}</h3>`+
  `<span class="col__n">${cnt}</span>`+
  `<button class="col__menu" data-a="colmenu" aria-label="Ustun menyusi">${ICON.dots}</button></header>`+
  `<div class="col__list">${col.cards.map((c,j)=>cardHTML(c,b,col,ci,j)).join('')}</div>`+
  `<div class="col__foot"><button class="addc" data-a="addcard">${ICON.plus}Vazifa qo'shish</button></div>`+
  `</section>`;
}
function renderFilters(){
 const b=B();
 const used=new Set();
 b.cols.forEach(c=>c.cards.forEach(k=>k.l.forEach(l=>used.add(l))));
 $('#flt').innerHTML=
  `<button class="chipb${!filt.labels.size&&!filt.over?' on':''}" data-a="fall">Hammasi</button>`+
  LABELS.map(l=>`<button class="chipb${filt.labels.has(l.id)?' on':''}" style="--c:${l.c}" data-a="flab" data-id="${l.id}"><i></i>${l.n}</button>`).join('')+
  `<button class="chipb${filt.over?' on':''}" style="--c:#ff5d5d" data-a="fover"><i></i>Muddati o'tgan</button>`;
}
function renderBoard(anim){
 const b=B();
 const sc=wrap.scrollLeft;
 const tops={};
 $$('.col',cols).forEach(c=>{const l=$('.col__list',c);if(l)tops[c.dataset.col]=l.scrollTop});
 cols.classList.toggle('anim',!!anim);
 cols.innerHTML=b.cols.map((c,i)=>colHTML(c,b,i)).join('')+
  `<button class="addcol" data-a="addcol">${ICON.plus}Yangi ustun</button>`;
 wrap.scrollLeft=sc;
 $$('.col',cols).forEach(c=>{const l=$('.col__list',c);if(l&&tops[c.dataset.col])l.scrollTop=tops[c.dataset.col]});
 if(anim)setTimeout(()=>cols.classList.remove('anim'),2400);
 $('#bname').textContent=b.n;
 studio.dataset.bg=b.bg||0;
 $$('#bgs button').forEach((x,i)=>x.classList.toggle('on',i===(b.bg||0)));
 renderFilters();
 updateStats();
}
function renderAll(anim){
 renderBoard(anim);
 renderBMenu();
}
$('#bgs').innerHTML=BGS.map((c,i)=>`<button style="--s:${c}" data-bg="${i}" aria-label="Fon ${i+1}"></button>`).join('');

function renderBMenu(){
 $('#bmenu').innerHTML=S.boards.map(b=>{
  const n=b.cols.reduce((a,c)=>a+c.cards.length,0);
  return`<div class="bm${b.id===S.cur?' on':''}" data-bid="${b.id}"><span class="bm__d"></span><b>${esc(b.n)}</b><em>${n}</em>`+
   `<button data-a="bren" data-bid="${b.id}" aria-label="Nomini o'zgartirish">${ICON.pen}</button>`+
   `<button data-a="bdel" data-bid="${b.id}" aria-label="O'chirish">${ICON.trash}</button></div>`;
 }).join('')+`<button class="bm__new" data-a="bnew">${ICON.plus}Yangi doska</button>`;
}

function flip(els,fn){
 const first=new Map(els.map(e=>[e,e.getBoundingClientRect()]));
 fn();
 els.forEach(e=>{
  const a=first.get(e),r=e.getBoundingClientRect();
  const dx=a.left-r.left,dy=a.top-r.top;
  if(dx||dy)e.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:340,easing:'cubic-bezier(.22,.8,.2,1)'});
 });
}

let D=null,lastDrag=0;
cols.addEventListener('pointerdown',e=>{
 if(e.button>0||D)return;
 if(e.target.closest('button,input,textarea,select,.comp'))return;
 const grip=e.target.closest('[data-grip]');
 const card=grip?null:e.target.closest('.card');
 const colEl=grip?grip.closest('.col'):null;
 const el=card||colEl;
 if(!el)return;
 D={type:card?'card':'col',el,x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY,pid:e.pointerId,touch:e.pointerType==='touch',on:false,timer:0,list:null};
 if(D.touch)D.timer=setTimeout(()=>{if(D&&!D.on)startDrag()},240);
});
addEventListener('pointermove',e=>{
 if(!D||e.pointerId!==D.pid)return;
 D.cx=e.clientX;D.cy=e.clientY;
 if(!D.on){
  const dist=Math.hypot(e.clientX-D.x,e.clientY-D.y);
  if(D.touch){if(dist>9){clearTimeout(D.timer);D=null}return}
  if(dist>5)startDrag();else return;
 }
 moveGhost();
});
addEventListener('pointerup',e=>{if(D&&e.pointerId===D.pid)endDrag(true)});
addEventListener('pointercancel',e=>{if(D&&e.pointerId===D.pid)endDrag(false)});
addEventListener('touchmove',e=>{if(D&&D.on)e.preventDefault()},{passive:false});
addEventListener('contextmenu',e=>{if(D&&D.on)e.preventDefault()});

function startDrag(){
 clearTimeout(D.timer);
 D.on=true;
 const r=D.el.getBoundingClientRect();
 D.ox=D.x-r.left;D.oy=D.y-r.top;
 const g=D.el.cloneNode(true);
 g.classList.add('ghost');
 g.style.width=r.width+'px';
 g.style.height=r.height+'px';
 document.body.appendChild(g);
 D.g=g;
 D.el.classList.add('is-drag');
 document.body.classList.add('dragging');
 D.raf=requestAnimationFrame(tick);
 moveGhost();
}
function moveGhost(){
 const rot=D.type==='card'?2.5:1.2;
 D.g.style.transform=`translate3d(${D.cx-D.ox}px,${D.cy-D.oy}px,0) rotate(${rot}deg) scale(1.03)`;
}
function tick(){
 if(!D||!D.on)return;
 autoscroll();
 place();
 D.raf=requestAnimationFrame(tick);
}
function autoscroll(){
 const br=wrap.getBoundingClientRect();
 const edge=70;
 if(D.cx<br.left+edge)wrap.scrollLeft-=clamp((br.left+edge-D.cx)/edge)*18;
 else if(D.cx>br.right-edge)wrap.scrollLeft+=clamp((D.cx-(br.right-edge))/edge)*18;
 if(D.type==='card'&&D.list){
  const lr=D.list.getBoundingClientRect();
  if(D.cy<lr.top+50)D.list.scrollTop-=clamp((lr.top+50-D.cy)/50)*14;
  else if(D.cy>lr.bottom-50)D.list.scrollTop+=clamp((D.cy-(lr.bottom-50))/50)*14;
 }
 if(D.cy<60)scrollBy(0,-14);
 else if(D.cy>innerHeight-60)scrollBy(0,14);
}
function place(){
 const all=$$('.col',cols);
 if(D.type==='card'){
  let target=null,best=1e9;
  for(const c of all){
   const r=c.getBoundingClientRect();
   if(D.cx>=r.left&&D.cx<=r.right){target=c;break}
   const d=Math.min(Math.abs(D.cx-r.left),Math.abs(D.cx-r.right));
   if(d<best){best=d;target=c}
  }
  if(!target)return;
  const list=$('.col__list',target);
  D.list=list;
  const items=$$('.card:not(.is-drag):not(.is-hide)',list);
  let ref=null;
  for(const it of items){
   const r=it.getBoundingClientRect();
   if(D.cy<r.top+r.height/2){ref=it;break}
  }
  const same=D.el.parentNode===list&&(ref?D.el.nextElementSibling===ref:!D.el.nextElementSibling);
  if(same)return;
  const movers=$$('.card',cols).filter(c=>c!==D.el);
  flip(movers,()=>list.insertBefore(D.el,ref));
 }else{
  const sibs=all.filter(c=>c!==D.el);
  let ref=null;
  for(const s of sibs){
   const r=s.getBoundingClientRect();
   if(D.cx<r.left+r.width/2){ref=s;break}
  }
  const end=$('.addcol',cols);
  const next=ref||end;
  if(D.el.nextElementSibling===next)return;
  flip(sibs,()=>cols.insertBefore(D.el,next));
 }
}
function endDrag(ok){
 const d=D;
 D=null;
 if(!d)return;
 clearTimeout(d.timer);
 if(!d.on)return;
 cancelAnimationFrame(d.raf);
 lastDrag=Date.now();
 const r=d.el.getBoundingClientRect();
 d.g.style.transition='transform .34s cubic-bezier(.22,.8,.2,1)';
 d.g.style.transform=`translate3d(${r.left}px,${r.top}px,0) rotate(0deg) scale(1)`;
 setTimeout(()=>{
  d.g.remove();
  d.el.classList.remove('is-drag');
  document.body.classList.remove('dragging');
  if(ok)syncFromDOM();else renderBoard(false);
 },340);
}
function syncFromDOM(){
 const b=B();
 const cm=new Map(b.cols.map(c=>[c.id,c]));
 const km=new Map();
 b.cols.forEach(c=>c.cards.forEach(k=>km.set(k.id,k)));
 const next=[];
 $$('.col',cols).forEach(ce=>{
  const c=cm.get(ce.dataset.col);
  if(!c)return;
  next.push({...c,cards:$$('.card',ce).map(x=>km.get(x.dataset.id)).filter(Boolean)});
 });
 if(JSON.stringify(b.cols)!==JSON.stringify(next)){
  snap();
  b.cols=next;
  save();
 }
 renderBoard(false);
 renderBMenu();
}
addEventListener('keydown',e=>{
 if(e.key==='Escape'&&D&&D.on){endDrag(false)}
});

function openComposer(colId){
 const ce=$(`.col[data-col="${colId}"]`,cols);
 if(!ce)return;
 const foot=$('.col__foot',ce);
 foot.innerHTML=`<div class="comp"><textarea rows="2" placeholder="Vazifa nomini yozing, Enter bosing" maxlength="200"></textarea><div class="comp__b"><button class="btn btn--sm" data-a="cadd">Qo'shish</button><button class="ib" data-a="ccancel" aria-label="Bekor qilish">${ICON.x}</button></div></div>`;
 const ta=$('textarea',foot);
 ta.focus();
 const l=$('.col__list',ce);
 l.scrollTop=l.scrollHeight;
}
function addCard(colId,text){
 const t=text.trim();
 if(!t)return false;
 const col=B().cols.find(c=>c.id===colId);
 if(!col)return false;
 snap();
 col.cards.push(K(t));
 save();
 return true;
}
cols.addEventListener('keydown',e=>{
 const ta=e.target.closest('.comp textarea');
 if(ta){
  const colId=ta.closest('.col').dataset.col;
  if(e.key==='Enter'&&!e.shiftKey){
   e.preventDefault();
   if(addCard(colId,ta.value)){renderBoard(false);openComposer(colId)}
  }else if(e.key==='Escape'){renderBoard(false)}
  return;
 }
 const cardEl=e.target.closest('.card');
 if(cardEl&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openCard(cardEl.dataset.id)}
});

function startRename(h){
 const ce=h.closest('.col');
 const col=B().cols.find(c=>c.id===ce.dataset.col);
 const inp=document.createElement('input');
 inp.className='col__tin';
 inp.value=col.t;
 inp.maxLength=40;
 h.replaceWith(inp);
 inp.focus();inp.select();
 let fin=false;
 const done=ok=>{
  if(fin)return;fin=true;
  const v=inp.value.trim();
  if(ok&&v&&v!==col.t){snap();col.t=v;save()}
  renderBoard(false);
 };
 inp.addEventListener('keydown',e=>{if(e.key==='Enter')done(true);else if(e.key==='Escape')done(false)});
 inp.addEventListener('blur',()=>done(true));
}

const ctx=$('#ctx');
function closeCtx(){ctx.classList.remove('open')}
function openColMenu(btn){
 const ce=btn.closest('.col');
 const col=B().cols.find(c=>c.id===ce.dataset.col);
 ctx.innerHTML=
  `<button data-a="m-ren">${ICON.pen}Nomini o'zgartirish</button>`+
  `<div class="ctx__c">${COLORS.map(c=>`<button style="--c:${c}" class="${c===col.c?'on':''}" data-a="m-col" data-c="${c}" aria-label="Rang"></button>`).join('')}</div><hr>`+
  `<button data-a="m-clr">${ICON.clear}Kartalarni tozalash</button>`+
  `<button class="dng" data-a="m-del">${ICON.trash}Ustunni o'chirish</button>`;
 ctx.dataset.col=col.id;
 const r=btn.getBoundingClientRect();
 ctx.style.left=Math.max(8,Math.min(innerWidth-228,r.right-210))+'px';
 ctx.style.top=Math.min(innerHeight-260,r.bottom+6)+'px';
 ctx.classList.add('open');
}
ctx.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');
 if(!b)return;
 const id=ctx.dataset.col;
 const bd=B();
 const col=bd.cols.find(c=>c.id===id);
 if(!col)return;
 const a=b.dataset.a;
 if(a==='m-col'){snap();col.c=b.dataset.c;save();renderBoard(false);closeCtx();return}
 if(a==='m-ren'){closeCtx();const h=$(`.col[data-col="${id}"] .col__t`,cols);if(h)startRename(h);return}
 if(a==='m-clr'){
  if(!col.cards.length){closeCtx();return}
  snap();col.cards=[];save();renderBoard(false);renderBMenu();closeCtx();toast('Kartalar tozalandi',true);return;
 }
 if(a==='m-del'){
  snap();bd.cols=bd.cols.filter(c=>c.id!==id);save();renderBoard(false);renderBMenu();closeCtx();toast('Ustun o\'chirildi',true);
 }
});
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('#ctx,[data-a=colmenu]'))closeCtx();
 if(!e.target.closest('#bmenu,#bsel'))$('#bmenu').classList.remove('open');
});

cols.addEventListener('click',e=>{
 const a=e.target.closest('[data-a]');
 if(a){
  const act=a.dataset.a;
  const ce=a.closest('.col');
  if(act==='rename'){startRename(a);return}
  if(act==='colmenu'){openColMenu(a);return}
  if(act==='addcard'){openComposer(ce.dataset.col);return}
  if(act==='ccancel'){renderBoard(false);return}
  if(act==='cadd'){
   const ta=$('textarea',ce);
   if(addCard(ce.dataset.col,ta.value)){renderBoard(false);openComposer(ce.dataset.col)}
   else ta.focus();
   return;
  }
  if(act==='addcol'){newColumn();return}
 }
 const card=e.target.closest('.card');
 if(card&&Date.now()-lastDrag>200)openCard(card.dataset.id);
});

function newColumn(){
 const b=B();
 snap();
 const col=COL('Yangi ustun',COLORS[b.cols.length%COLORS.length]);
 b.cols.push(col);
 save();
 renderBoard(false);
 requestAnimationFrame(()=>{
  wrap.scrollTo({left:wrap.scrollWidth,behavior:'smooth'});
  const h=$(`.col[data-col="${col.id}"] .col__t`,cols);
  if(h)startRename(h);
 });
}

const modal=$('#modal'),sheet=$('#sheet');
let cur=null;
function findCard(id){
 const b=B();
 for(const col of b.cols){const c=col.cards.find(k=>k.id===id);if(c)return{c,col}}
 return null;
}
function ckHTML(c){
 const done=c.cl.filter(x=>x.x).length;
 const pct=c.cl.length?Math.round(done/c.cl.length*100):0;
 return(c.cl.length?`<div class="ck__bar"><b style="width:${pct}%"></b></div>`:'')+
  `<div class="ck">`+c.cl.map(x=>`<div class="ck__r" data-ck="${x.id}"><input type="checkbox" ${x.x?'checked':''} data-f="ckx"><input class="ck__t" value="${esc(x.t)}" data-f="ckt" maxlength="120"><button data-a="ckdel" aria-label="O'chirish">${ICON.x}</button></div>`).join('')+`</div>`+
  `<input class="fld ck__add" data-f="ckadd" placeholder="Yangi band qo'shish va Enter bosing" maxlength="120">`;
}
function sheetHTML(c,col){
 const b=B();
 return`<div class="sh__top"><span>Ustun: <b>${esc(col.t)}</b></span><button class="ib" data-a="mclose" aria-label="Yopish">${ICON.x}</button></div>`+
 `<div class="sh"><div class="sh__l">`+
  `<input class="ttl" data-f="t" value="${esc(c.t)}" maxlength="200" placeholder="Vazifa nomi">`+
  `<label class="lbl">Tavsif</label><textarea class="ta" data-f="d" placeholder="Batafsil yozing">${esc(c.d)}</textarea>`+
  `<label class="lbl">Checklist</label><div id="ckBox">${ckHTML(c)}</div>`+
 `</div><div class="sh__r">`+
  `<div><label class="lbl">Ustun</label><select class="fld" data-f="col">${b.cols.map(x=>`<option value="${x.id}"${x.id===col.id?' selected':''}>${esc(x.t)}</option>`).join('')}</select></div>`+
  `<div><label class="lbl">Muhimlik</label><div class="seg">${PRI.map((p,i)=>`<button data-a="pri" data-v="${i}" style="--c:${p.c}" class="${c.p===i?'on':''}">${p.n}</button>`).join('')}</div></div>`+
  `<div><label class="lbl">Muddat</label><input class="fld" type="date" data-f="due" value="${c.due}"></div>`+
  `<div><label class="lbl">Yorliqlar</label><div class="lbs">${LABELS.map(l=>`<button class="chipb${c.l.includes(l.id)?' on':''}" style="--c:${l.c}" data-a="lab" data-id="${l.id}"><i></i>${l.n}</button>`).join('')}</div></div>`+
  `<div><label class="lbl">Mas'ul (ism yoki bosh harflar)</label><input class="fld" data-f="who" value="${esc(c.who)}" maxlength="24" placeholder="Masalan: AA"></div>`+
  `<div class="sh__a"><button class="btn btn--ghost btn--sm" data-a="dup">Nusxa</button><button class="btn btn--dng btn--sm" data-a="del">O'chirish</button></div>`+
 `</div></div>`;
}
function openCard(id){
 const f=findCard(id);
 if(!f)return;
 snap();
 cur={id,col:f.col.id};
 sheet.innerHTML=sheetHTML(f.c,f.col);
 modal.classList.add('open');
 document.body.classList.add('lock');
 setTimeout(()=>{const t=$('.ttl',sheet);if(t&&innerWidth>700)t.focus()},350);
}
function closeCard(){
 if(!cur)return;
 const f=findCard(cur.id);
 if(f&&!f.c.t.trim())f.c.t='Nomsiz vazifa';
 cur=null;
 modal.classList.remove('open');
 document.body.classList.remove('lock');
 save();
 renderBoard(false);
 renderBMenu();
}
modal.addEventListener('pointerdown',e=>{if(e.target===modal)closeCard()});
sheet.addEventListener('input',e=>{
 const t=e.target;
 const f=t.dataset.f;
 if(!f||!cur)return;
 const r=findCard(cur.id);
 if(!r)return;
 if(f==='t')r.c.t=t.value;
 else if(f==='d')r.c.d=t.value;
 else if(f==='due')r.c.due=t.value;
 else if(f==='who')r.c.who=t.value;
 else if(f==='ckt'){const it=r.c.cl.find(x=>x.id===t.closest('.ck__r').dataset.ck);if(it)it.t=t.value}
 store.set('kanto-v1',S);
});
sheet.addEventListener('change',e=>{
 const t=e.target;
 const f=t.dataset.f;
 if(!f||!cur)return;
 const r=findCard(cur.id);
 if(!r)return;
 if(f==='col'){
  const to=B().cols.find(c=>c.id===t.value);
  if(to&&to.id!==r.col.id){
   r.col.cards=r.col.cards.filter(k=>k.id!==r.c.id);
   to.cards.push(r.c);
   cur.col=to.id;
   $('.sh__top span b',sheet).textContent=to.t;
  }
 }else if(f==='ckx'){
  const it=r.c.cl.find(x=>x.id===t.closest('.ck__r').dataset.ck);
  if(it){it.x=t.checked;$('#ckBox',sheet).innerHTML=ckHTML(r.c)}
 }
 save();
});
sheet.addEventListener('keydown',e=>{
 const t=e.target;
 if(t.dataset.f==='ckadd'&&e.key==='Enter'){
  e.preventDefault();
  const v=t.value.trim();
  if(!v)return;
  const r=findCard(cur.id);
  r.c.cl.push({id:uid(),t:v,x:false});
  $('#ckBox',sheet).innerHTML=ckHTML(r.c);
  $('.ck__add',sheet).focus();
  save();
 }else if(t.dataset.f==='ckt'&&e.key==='Enter'){t.blur()}
});
sheet.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');
 if(!b||!cur)return;
 const a=b.dataset.a;
 const r=findCard(cur.id);
 if(!r)return;
 if(a==='mclose'){closeCard();return}
 if(a==='pri'){r.c.p=+b.dataset.v;$$('.seg button',sheet).forEach(x=>x.classList.toggle('on',x===b));save();return}
 if(a==='lab'){
  const id=b.dataset.id,i=r.c.l.indexOf(id);
  if(i>-1)r.c.l.splice(i,1);else r.c.l.push(id);
  b.classList.toggle('on');save();return;
 }
 if(a==='ckdel'){
  r.c.cl=r.c.cl.filter(x=>x.id!==b.closest('.ck__r').dataset.ck);
  $('#ckBox',sheet).innerHTML=ckHTML(r.c);save();return;
 }
 if(a==='dup'){
  const n=JSON.parse(JSON.stringify(r.c));
  n.id=uid();n.t=n.t+' (nusxa)';n.cl.forEach(x=>x.id=uid());
  const i=r.col.cards.indexOf(r.c);
  r.col.cards.splice(i+1,0,n);
  closeCard();toast('Nusxa yaratildi',true);return;
 }
 if(a==='del'){
  r.col.cards=r.col.cards.filter(k=>k.id!==r.c.id);
  closeCard();toast('Vazifa o\'chirildi',true);
 }
});

let bmodalMode=null,bmodalTpl='blank';
const bmodal=$('#bmodal'),bsheet=$('#bsheet');
function openBModal(mode,bid){
 bmodalMode=mode==='new'?{type:'new'}:{type:'ren',id:bid};
 bmodalTpl='blank';
 const b=bid?S.boards.find(x=>x.id===bid):null;
 const tpls=[['blank','Bo\'sh','3 ta ustun'],['sprint','Sprint','5 ta ustun'],['content','Kontent reja','4 ta ustun'],['study',"O'qish rejasi",'4 ta ustun'],['launch','Ishga tushirish','4 ta ustun']];
 bsheet.innerHTML=`<div class="mf"><h3>${mode==='new'?'Yangi doska':'Doska nomi'}</h3><p>${mode==='new'?'Nom bering va shablon tanlang.':'Yangi nomni kiriting.'}</p>`+
  `<input class="fld" id="bnameIn" maxlength="40" placeholder="Doska nomi" value="${b?esc(b.n):''}" style="margin-bottom:14px">`+
  (mode==='new'?`<div class="tg">${tpls.map(t=>`<button data-tpl="${t[0]}" class="${t[0]==='blank'?'on':''}">${t[1]}<small>${t[2]}</small></button>`).join('')}</div>`:'<div style="height:6px"></div>')+
  `<div class="mf__a"><button class="btn btn--ghost btn--sm" data-a="bcancel">Bekor qilish</button><button class="btn btn--sm" data-a="bok">${mode==='new'?'Yaratish':'Saqlash'}</button></div></div>`;
 bmodal.classList.add('open');
 document.body.classList.add('lock');
 setTimeout(()=>$('#bnameIn').focus(),300);
}
function closeBModal(){
 bmodal.classList.remove('open');
 if(!modal.classList.contains('open'))document.body.classList.remove('lock');
}
bmodal.addEventListener('pointerdown',e=>{if(e.target===bmodal)closeBModal()});
bsheet.addEventListener('click',e=>{
 const t=e.target.closest('[data-tpl]');
 if(t){bmodalTpl=t.dataset.tpl;$$('.tg button',bsheet).forEach(x=>x.classList.toggle('on',x===t));return}
 const a=e.target.closest('[data-a]');
 if(!a)return;
 if(a.dataset.a==='bcancel')closeBModal();
 if(a.dataset.a==='bok')confirmBModal();
});
bsheet.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='bnameIn')confirmBModal()});
function confirmBModal(){
 const v=$('#bnameIn').value.trim();
 if(bmodalMode.type==='new'){
  createBoard(bmodalTpl,v||TPLN[bmodalTpl]);
 }else{
  const b=S.boards.find(x=>x.id===bmodalMode.id);
  if(b&&v&&v!==b.n){snap();b.n=v;save();renderAll(false)}
 }
 closeBModal();
}
function createBoard(tpl,name,scroll){
 snap();
 const b={id:uid(),n:name,bg:S.boards.length%BGS.length,cols:template(tpl)};
 S.boards.push(b);
 S.cur=b.id;
 filt={q:'',labels:new Set(),over:false};
 $('#q').value='';
 save();
 renderAll(true);
 toast('Doska yaratildi: '+name);
}

$('#bsel').addEventListener('click',()=>{renderBMenu();$('#bmenu').classList.toggle('open')});
$('#bmenu').addEventListener('click',e=>{
 const a=e.target.closest('[data-a]');
 if(a){
  const act=a.dataset.a;
  if(act==='bnew'){$('#bmenu').classList.remove('open');openBModal('new');return}
  if(act==='bren'){e.stopPropagation();$('#bmenu').classList.remove('open');openBModal('ren',a.dataset.bid);return}
  if(act==='bdel'){
   e.stopPropagation();
   if(S.boards.length<2){toast('Oxirgi doskani o\'chirib bo\'lmaydi');return}
   snap();
   S.boards=S.boards.filter(b=>b.id!==a.dataset.bid);
   if(!S.boards.find(b=>b.id===S.cur))S.cur=S.boards[0].id;
   save();renderAll(true);toast('Doska o\'chirildi',true);return;
  }
 }
 const row=e.target.closest('.bm');
 if(row&&row.dataset.bid!==S.cur){
  S.cur=row.dataset.bid;
  filt={q:'',labels:new Set(),over:false};
  $('#q').value='';
  store.set('kanto-v1',S);
  renderAll(true);
 }
 $('#bmenu').classList.remove('open');
});

$('#bgs').addEventListener('click',e=>{
 const b=e.target.closest('[data-bg]');
 if(!b)return;
 B().bg=+b.dataset.bg;
 save();
 studio.dataset.bg=B().bg;
 $$('#bgs button').forEach(x=>x.classList.toggle('on',x===b));
});

$('#q').addEventListener('input',e=>{filt.q=e.target.value.trim();renderBoard(false)});
$('#flt').addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');
 if(!b)return;
 const a=b.dataset.a;
 if(a==='fall'){filt.labels.clear();filt.over=false}
 if(a==='flab'){const id=b.dataset.id;if(filt.labels.has(id))filt.labels.delete(id);else filt.labels.add(id)}
 if(a==='fover')filt.over=!filt.over;
 renderBoard(false);
});

studio.addEventListener('click',e=>{
 const b=e.target.closest('.tb [data-a]');
 if(!b)return;
 const a=b.dataset.a;
 if(a==='undo')undo();
 if(a==='addcol')newColumn();
 if(a==='export'){
  const blob=new Blob([JSON.stringify(B(),null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const l=document.createElement('a');
  l.href=url;l.download=(B().n.replace(/[^\w\-]+/g,'_')||'doska')+'.json';
  document.body.appendChild(l);l.click();l.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  toast('Doska yuklab olindi');
 }
 if(a==='import')$('#importIn').click();
});
$('#importIn').addEventListener('change',e=>{
 const f=e.target.files[0];
 e.target.value='';
 if(!f)return;
 const rd=new FileReader();
 rd.onload=()=>{
  try{
   const d=JSON.parse(rd.result);
   const src=Array.isArray(d.boards)?d.boards:[d];
   const ok=src.filter(b=>b&&Array.isArray(b.cols));
   if(!ok.length)throw new Error('x');
   snap();
   ok.forEach(b=>{
    S.boards.push({id:uid(),n:String(b.n||'Import').slice(0,40),bg:+b.bg||0,cols:b.cols.map(c=>({id:uid(),t:String(c.t||'Ustun').slice(0,40),c:c.c||'#8b95a8',cards:(c.cards||[]).map(k=>({id:uid(),t:String(k.t||'Vazifa'),d:String(k.d||''),l:Array.isArray(k.l)?k.l.filter(lab):[],p:clamp(+k.p||0,0,3),due:String(k.due||''),who:String(k.who||''),cl:(k.cl||[]).map(x=>({id:uid(),t:String(x.t||''),x:!!x.x}))}))}))});
   });
   S.cur=S.boards[S.boards.length-1].id;
   save();renderAll(true);
   toast('Doska import qilindi');
  }catch(err){toast('Fayl noto\'g\'ri formatda')}
 };
 rd.readAsText(f);
});

addEventListener('keydown',e=>{
 const tag=(e.target.tagName||'').toLowerCase();
 const typing=tag==='input'||tag==='textarea'||tag==='select';
 if(e.key==='Escape'){
  if(bmodal.classList.contains('open'))closeBModal();
  else if(modal.classList.contains('open'))closeCard();
  closeCtx();
  $('#bmenu').classList.remove('open');
  return;
 }
 if(e.key==='/'&&!typing){
  e.preventDefault();
  const q=$('#q');
  const y=studio.getBoundingClientRect();
  if(y.bottom<0||y.top>innerHeight)goTo(studio.offsetTop+$('#app').offsetTop-90,1400);
  setTimeout(()=>q.focus(),y.bottom<0||y.top>innerHeight?1100:0);
 }
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!e.shiftKey){
  if(typing)return;
  e.preventDefault();undo();
 }
});

let autoScroll=0;
function goTo(y,dur){
 const s=scrollY,d=y-s;
 dur=dur||clamp(Math.abs(d)/1.6,900,3600);
 const id=++autoScroll;
 let t0=null;
 const stop=()=>{autoScroll++};
 addEventListener('wheel',stop,{once:true,passive:true});
 addEventListener('touchstart',stop,{once:true,passive:true});
 const step=t=>{
  if(id!==autoScroll)return;
  if(t0===null)t0=t;
  const k=clamp((t-t0)/dur);
  scrollTo(0,s+d*ease(k));
  if(k<1)requestAnimationFrame(step);
 };
 requestAnimationFrame(step);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a)return;
 const h=a.getAttribute('href');
 if(h==='#'||h.length<2)return;
 const el=h==='#top'?null:$(h);
 if(h!=='#top'&&!el)return;
 e.preventDefault();
 const y=el?el.getBoundingClientRect().top+scrollY-(h==='#app'?64:70):0;
 goTo(Math.max(0,y));
 $('#links').classList.remove('open');
 $('#burger').classList.remove('on');
});
$('#burger').addEventListener('click',()=>{$('#links').classList.toggle('open');$('#burger').classList.toggle('on')});

$$('[data-tpl]').forEach(el=>{
 if(el.closest('#bsheet'))return;
 el.addEventListener('click',()=>{
  const k=el.dataset.tpl;
  createBoard(k,TPLN[k]);
  goTo($('#app').getBoundingClientRect().top+scrollY+120);
 });
});

$$('[data-spot]').forEach(el=>{
 el.addEventListener('pointermove',e=>{
  const r=el.getBoundingClientRect();
  el.style.setProperty('--mx',(e.clientX-r.left)+'px');
  el.style.setProperty('--my',(e.clientY-r.top)+'px');
 });
});

$$('.faq__q').forEach(b=>b.addEventListener('click',()=>{
 const it=b.parentNode,open=it.classList.contains('open');
 $$('.faq__i.open').forEach(x=>x.classList.remove('open'));
 if(!open)it.classList.add('open');
}));

const io=new IntersectionObserver(es=>{
 es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}});
},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('[data-r]').forEach(el=>io.observe(el));

const HC=[
 {t:'Logotip variantlari',l:'#ff4d8d',w:'AA',c:0,s:0,sx:-.40,sy:-.30,r:-12,z:120,sc:.8},
 {t:"Mijozlar so'rovi",l:'#7c5cff',w:'MA',c:0,s:1,sx:-.30,sy:.32,r:8,z:-120,sc:.72},
 {t:'Narx jadvali',l:'#c6ff3d',w:'JO',c:0,s:2,sx:-.44,sy:.02,r:-6,z:200,sc:.9},
 {t:'Landing matni',l:'#ffb23d',w:'MA',c:0,s:3,sx:-.18,sy:-.37,r:10,z:-200,sc:.7,mv:{a:.5,b:.62,c:1,s:3}},
 {t:'Login sahifa',l:'#27e0ff',w:'JO',c:1,s:0,sx:.40,sy:-.28,r:9,z:140,sc:.85},
 {t:'Mobil menyu',l:'#27e0ff',w:'AA',c:1,s:1,sx:.32,sy:.34,r:-9,z:-100,sc:.74},
 {t:'Hero animatsiya',l:'#ff4d8d',w:'MA',c:1,s:2,sx:.45,sy:.05,r:6,z:220,sc:.92},
 {t:"To'lov integratsiyasi",l:'#27e0ff',w:'JO',c:1,s:3,sx:.16,sy:.40,r:-7,z:-160,sc:.7,mv:{a:.42,b:.54,c:2,s:3}},
 {t:'Domen ulandi',l:'#c6ff3d',w:'AA',c:2,s:0,sx:-.12,sy:.39,r:5,z:60,sc:.78},
 {t:'SEO sozlamalari',l:'#ffb23d',w:'MA',c:2,s:1,sx:.22,sy:-.38,r:-10,z:-40,sc:.76},
 {t:'Xato #214 tuzatildi',l:'#ff5d5d',w:'JO',c:2,s:2,sx:-.36,sy:.18,r:11,z:90,sc:.8}
];
const HCOL=[{t:'Rejalar',c:'#8b95a8'},{t:'Jarayonda',c:'#27e0ff'},{t:'Tayyor',c:'#c6ff3d'}];
const world=$('#world'),hcards=$('#hcards'),hcolsEl=$('#hcols');
hcolsEl.innerHTML=HCOL.map(c=>`<div class="hcol" style="--c:${c.c}"><div class="hcol__h"><i></i>${c.t}<span>4</span></div></div>`).join('');
hcards.innerHTML=HC.map((c,i)=>`<div class="hc" style="--fd:${-(i*.55).toFixed(2)}s"><div class="hc__in"><div class="hc__lab"><i style="--c:${c.l}"></i></div><div class="hc__t">${esc(c.t)}</div><div class="hc__m"><b style="--c:${c.l}">${c.w}</b><span>${i%3===0?'Yuqori':i%3===1?"O'rta":'Past'}</span></div></div></div>`).join('');
const hcEls=$$('.hc',hcards),hcolEls=$$('.hcol',hcolsEl);
const hcur=$('#hcur'),hhead=$('#hhead'),cue=$('#cue'),portal=$('#portal'),portalIn=$('#portalIn'),portalDark=$('#portalDark');
const caps=$$('#hcap span');
const story=$('#story');
let vw=innerWidth,vh=innerHeight,G={};
function measure(){
 vw=innerWidth;vh=innerHeight;
 const k=clamp((vh-170)/446,.5,1);
 const bw=Math.min(900,vw*.94);
 const colW=bw/3;
 const cw=colW-(vw<640?10:20)*1;
 const ch=(vw<640?76:84)*k;
 const gap=10*k;
 const head=(vw<640?44:58)*k;
 const bh=head+4*(ch+gap)+12*k;
 G={k,bw,colW,cw,ch,gap,head,bh,offY:vw<640?22:26};
 world.style.setProperty('--cw',cw+'px');
 world.style.setProperty('--ch',ch+'px');
 hcolEls.forEach(c=>{c.style.width=(colW-8)+'px';c.style.height=bh+'px';c.style.marginLeft=-(colW-8)/2+'px';c.style.marginTop=-bh/2+'px'});
}
const slot=(c,s)=>({x:(c-1)*G.colW,y:-G.bh/2+G.head+s*(G.ch+G.gap)+G.ch/2+G.offY});
let intro=0,ready=false,pS=0,tpS=0;
function renderHero(p,dt){
 if(ready&&intro<1)intro=Math.min(1,intro+dt/2600);
 const hx=clamp((p-.02)/.16);
 hhead.style.opacity=1-hx;
 hhead.style.transform=`translate3d(0,${-hx*90}px,0)`;
 hhead.style.visibility=hx>=1?'hidden':'visible';
 cue.style.opacity=1-clamp(p/.04);
 world.style.setProperty('--fa',1-clamp((p-.2)/.25));
 const fade=1-clamp((p-.74)/.14);
 const wsc=1+ease(clamp((p-.64)/.3))*.35;
 hcards.style.opacity=fade;
 hcolsEl.style.opacity=fade;
 hcards.style.transform=hcolsEl.style.transform=`scale(${wsc})`;
 for(let i=0;i<HC.length;i++){
  const c=HC[i],el=hcEls[i];
  const ie=eo(clamp((intro-i*.035)/.65));
  const ti=ease(clamp((p-.05-i*.012)/.27));
  const d0=slot(c.c,c.s);
  let dx=d0.x,dy=d0.y,lift=false,tm=0;
  if(c.mv){
   tm=ease(clamp((p-c.mv.a)/(c.mv.b-c.mv.a)));
   const d1=slot(c.mv.c,c.mv.s);
   dx=lerp(d0.x,d1.x,tm);dy=lerp(d0.y,d1.y,tm);
   lift=tm>0&&tm<1;
   el.classList.toggle('done',c.mv.c===2&&tm>=1);
  }
  const sx=c.sx*vw*ie,sy=c.sy*vh*ie;
  let x=lerp(sx,dx,ti),y=lerp(sy,dy,ti);
  const rot=lerp(c.r,0,ti)+(lift?Math.sin(tm*Math.PI)*-4:0);
  const z=lerp(c.z,0,ti);
  const sc=lerp(c.sc*(.5+.5*ie),1,ti)*(lift?1+Math.sin(tm*Math.PI)*.06:1);
  el.style.transform=`translate3d(${x}px,${y}px,${z}px) rotate(${rot}deg) scale(${sc})`;
  el.style.opacity=ie*lerp(.88,1,ti);
  el.classList.toggle('lift',lift);
 }
 const colO=clamp((p-.2)/.16);
 hcolEls.forEach((c,i)=>{
  c.style.opacity=colO*fade;
  c.style.transform=`translate3d(${(i-1)*G.colW}px,${G.offY+(1-colO)*30}px,0)`;
 });
 const ma=HC[7].mv,mb=HC[3].mv;
 const ta=ease(clamp((p-ma.a)/(ma.b-ma.a)));
 const tb=ease(clamp((p-mb.a)/(mb.b-mb.a)));
 const oa=win(p,ma.a-.04,ma.a-.01,ma.b,ma.b+.02);
 const ob=win(p,mb.a-.01,mb.a+.01,mb.b,mb.b+.03);
 const useA=p<(ma.b+mb.a)/2;
 const q0=useA?slot(1,3):slot(0,3),q1=useA?slot(2,3):slot(1,3),tq=useA?ta:tb;
 const cx=lerp(q0.x,q1.x,tq)+G.cw*.22,cy=lerp(q0.y,q1.y,tq)+G.ch*.18;
 hcur.style.opacity=Math.max(oa,ob);
 hcur.style.transform=`translate3d(${cx}px,${cy}px,0) rotate(-6deg)`;
 caps[0].style.opacity=win(p,.2,.26,.36,.42);
 caps[1].style.opacity=win(p,.44,.5,.58,.64);
 caps[2].style.opacity=win(p,.65,.7,.76,.82);
 caps.forEach(c=>c.style.transform=`translateX(-50%) translateY(${(1-parseFloat(c.style.opacity||0))*14}px)`);
 const tp=ease(clamp((p-.76)/.17));
 const R=Math.hypot(vw,vh)*.62;
 portal.style.visibility=tp>0?'visible':'hidden';
 portal.style.clipPath=`circle(${tp*R}px at 50% 56%)`;
 const to=clamp((tp-.5)/.4);
 const dk=clamp((p-.95)/.05);
 portalIn.style.opacity=to*(1-dk);
 portalIn.style.transform=`translate3d(0,${(1-to)*40}px,0)`;
 portalDark.style.opacity=dk;
}

const nav=$('#nav');
const stepsEl=$('#steps'),stepsFill=$('#stepsFill'),stepEls=$$('.step');
let lastT=performance.now(),running=true;
function loop(t){
 const dt=Math.min(64,t-lastT);
 lastT=t;
 const r=story.getBoundingClientRect();
 const max=story.offsetHeight-vh;
 tpS=clamp(-r.top/max);
 pS+=(tpS-pS)*.075;
 if(Math.abs(tpS-pS)<.0002)pS=tpS;
 if(r.bottom>-50&&r.top<vh+50)renderHero(pS,dt);
 else if(ready&&intro<1)intro=1;
 nav.classList.toggle('scr',scrollY>20);
 const sr=stepsEl.getBoundingClientRect();
 const sp=clamp((vh*.7-sr.top)/(sr.height));
 stepsFill.style.transform=`scaleY(${sp})`;
 requestAnimationFrame(loop);
}
let rz=0;
addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{measure()},120)});
measure();
renderAll(true);
$('#undoBtn').disabled=true;
requestAnimationFrame(loop);

const tLoad=performance.now();
setTimeout(()=>{
 $('#loader').classList.add('out');
 document.body.classList.add('ready');
 ready=true;
},Math.max(0,2500-(performance.now()-tLoad)));
})();
