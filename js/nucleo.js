/* Base de la app: ayudas, navegación y pintado. */
const $=(q,e=document)=>e.querySelector(q),main=$('#main'),dlg=$('#dlg');
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const now=()=>window.__now?new Date(window.__now):new Date(),today=()=>L.iso(now());
L.live=true;
const D=()=>store.docs,C=()=>{const c=L.cfg(D()),v=L.trip(D(),today());if(v&&!v.gym){c.run='calle';c.fuera=1}else if(!(D().config||{}).run&&today()<c.start)c.run='calle';return c},get=id=>{const d=D()[id];return d&&!d.del?d:null};
const n1=(v,d=1)=>L.num(v,d),mil=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g,'.');
const pl=(n,a,b)=>`${n} ${n===1?a:b}`;
const exN=x=>x.v?EX[x.id].alt[x.v-1]||EX[x.id].n:EX[x.id].n;
const cfgPut=p=>store.put('config',{...(get('config')||{}),...p});
const rng=e=>`${e.r[0]} a ${e.r[1]}${e.t?' s':''}`;
const DAY1=['L','M','X','J','V','S','D'];
let ui={tab:'hoy'};try{ui={...ui,...JSON.parse(localStorage.getItem('mp-ui')||'{}')}}catch{}
if(ui.at!==today())ui={tab:'hoy',rec:ui.rec,rc:ui.rc,sw:ui.sw,ap:{}};
let rest=null,run=null;try{rest=JSON.parse(localStorage.getItem('mp-rest')||'null');run=JSON.parse(localStorage.getItem('mp-run')||'null')}catch{}
const keepUI=()=>{try{localStorage.setItem('mp-ui',JSON.stringify({...ui,at:today()}));localStorage.setItem('mp-rest',JSON.stringify(rest));localStorage.setItem('mp-run',JSON.stringify(run))}catch{}};
const TABS=[['hoy','Hoy'],['cal','Calendario'],['comida','Comer'],['compra','Comprar'],['progreso','Progreso']];
const gym=()=>ui.tab==='hoy'&&ui.work&&get(ui.work)&&!get(ui.work).done;
const movil=()=>matchMedia('(prefers-reduced-motion:no-preference)').matches;
/* Un toque corto en la mano al marcar algo */
const toque=ms=>{try{navigator.userActivation?.hasBeenActive!==false&&navigator.vibrate&&navigator.vibrate(ms||12)}catch{}};

/* Un error se dice en el propio campo: qué falta y cómo arreglarlo */
const mal=(id,m)=>{const e=document.getElementById(id);if(!e)return toast(m);bien(e);e.setAttribute('aria-invalid','true');const p=document.createElement('span');p.className='err';p.id=id+'-e';p.textContent=m;p.setAttribute('role','alert');e.setAttribute('aria-describedby',p.id);e.after(p);e.focus()};
const bien=e=>{if(!e?.id)return;e.removeAttribute('aria-invalid');document.getElementById(e.id+'-e')?.remove()};
document.addEventListener('input',e=>{if(e.target.getAttribute?.('aria-invalid'))bien(e.target)});
let wait=false;
const typing=()=>{const a=document.activeElement;return a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)};
const TIT={cal:'Calendario',comida:'Comer',compra:'Comprar',progreso:'Progreso'};
function render(top){
  const a=document.activeElement,id=a&&main.contains(a)?a.id:null,y=main.dataset.t===ui.tab&&!top?scrollY:0,G=gym();
  main.dataset.t=ui.tab;
  if(!VIEW[ui.tab])ui.tab='cal';
  document.body.className='t-'+ui.tab+(ui.tab==='compra'&&apa('compra')==='lista'?' conc':'')+(G?' gym':'')+(ui.day&&ui.day!==today()?' nohoy':'')+(rest?' resting':'');
  const tb=ui.tab;
  $('#nav').innerHTML=TABS.map(([k,n])=>`<button data-a="tab" data-v="${k}" ${tb===k?'aria-current="page"':''}>${ico(k)}<span>${n}</span></button>`).join('');
  $('#tit').innerHTML=ui.tab==='hoy'?titHoy(ui.day||today()):TIT[ui.tab];$('#atras').hidden=!(ui.tab==='hoy'&&ui.day&&ui.day!==today());
  main.innerHTML=VIEW[ui.tab]();
  scrollTo(0,y);if(id){const e=document.getElementById(id);e&&e.focus({preventScroll:true})}
  keepUI();after();
}
/* Cambiar de pantalla con una transición corta, si el navegador sabe */
const pasa=(f,dir)=>{if(!document.startViewTransition||!movil())return f();document.documentElement.dataset.dir=dir||'';const t=document.startViewTransition(f);t.ready.catch(()=>{});t.finished.catch(()=>{}).finally(()=>{delete document.documentElement.dataset.dir})};
store.on=()=>{if(typing()||rodando){wait=true;return}render();if(dlg.open&&sheet&&SHEET[sheet.k]&&!['fin','win','cfg','buy','spend','extra','run','qrun','stock','item','foto','cook','mes','hecho','rango','oido','agujetas','cuenta'].includes(sheet.k)){drawSheet();liftChart()}};
document.addEventListener('focusout',()=>setTimeout(()=>{if(wait&&!typing()){wait=false;render()}},60));
let rodando=false;
