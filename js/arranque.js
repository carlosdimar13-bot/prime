/* Relojes y arranque. */
setInterval(()=>{
  if(rest){const l=(rest.end-Date.now())/1000;if(l<=0){const late=l<-4;rest=null;if(!late){beep(880,2);say(ck?'Tiempo.':'Siguiente serie.')}ck&&ckTime();document.body.classList.remove('resting');keepUI();if(gym()&&!typing()&&!dlg.open)render()}else{document.body.classList.add('resting');const T=document.getElementById('g-t');if(T){T.textContent=mmss(l);$('#g-f').style.transform=`scaleY(${l/rest.tot})`;$('#g-x').textContent=rest.txt}$('#rnum').textContent=mmss(l);$('#rtxt').textContent=rest.txt;$('#rest .pb i').style.width=l/rest.tot*100+'%';ck&&ckTime(l)}}
  if(run&&run.at){const p=runPos();if(!p){run=null;return}if(p.i!==run.seg){run.seg=p.i;beep(p.i<0?660:p.g[p.i].z===2?1040:620,p.i<0?3:2);say(p.i<0?'Carrera terminada. Buen trabajo.':saySeg(p.g[p.i]));run.w=0;if(p.i<0){run.at=null;run.acc=p.g.reduce((a,x)=>a+x.min,0)*60000;awake(0)}if(!typing())render()}else{const e=document.getElementById('rs-t');if(e)e.textContent=mmss(p.left);if(p.left<=10&&!run.w&&p.g[p.i].min>.5){run.w=1;say('Diez segundos.')}}}
},250);
let dd=today();document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(run?.at||gym())awake(1);if(dd!==today()){dd=today();render()}});
setInterval(()=>{if(dd!==today()&&!typing()){dd=today();render()}},60000);
/* Bajar la hoja con el dedo la cierra */
{let y0=null,dy=0;dlg.addEventListener('touchstart',e=>{y0=dlg.scrollTop<=0&&!e.target.closest('input,textarea,select,.ch')?e.touches[0].clientY:null;dy=0},{passive:true});
dlg.addEventListener('touchmove',e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>0&&dlg.scrollTop<=0)dlg.style.transform=`translateY(${dy}px)`;else dy=0},{passive:true});
dlg.addEventListener('touchend',()=>{if(y0==null)return;y0=null;if(dy>110)closeSheet();dlg.style.transform=''},{passive:true})}
addEventListener('resize',()=>caru());
const boot=d=>{if(d&&d.ui)ui={...ui,...d.ui};if(d&&d.dr)Object.assign(DR,d.dr);store.load();render();store.start();pho.start().then(ok=>ok&&ui.tab==='progreso'&&!typing()&&render());window.claude?.use?.('tts').then(t=>{tts=t}).catch(()=>{})};
window.claude?.hot?.snapshot?.(()=>({ui,dr:DR}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
window.__app={ui:()=>ui,render};

/* Guarda el resumen de los próximos días cuando algo cambia, para el widget y el seguimiento */
let resT;const resume=()=>{clearTimeout(resT);resT=setTimeout(()=>{if(store.mode==='load')return;try{const c=L.cfg(D()),r=L.resumen(D(),c,today()),v=get('resumen');if(!v||JSON.stringify([v.inicio,v.dias,v.semana])!==JSON.stringify([r.inicio,r.dias,r.semana]))store.put('resumen',r)}catch{}},1500)};
{const pinta=render;render=top=>{pinta(top);resume()}}
resume();
