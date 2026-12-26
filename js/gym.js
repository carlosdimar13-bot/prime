/* Modo gimnasio: un ejercicio por pantalla, dos números y un botón grande. */
const total=s=>{const x=s.x.filter(e=>e.g!=='o'||L.setsDone(e).length),a=x.reduce((t,e)=>t+e.sets.length,0),b=x.reduce((t,e)=>t+L.setsDone(e).length,0),r=SES[s.t].r?1:0;return[b+(r&&s.run?1:0),a+r]};
const mmss=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const lleno=x=>L.setsDone(x).length>=x.sets.length;
/* En qué pantalla estás: correr, calentar, un ejercicio o el final */
function paso(s){
  const S=SES[s.t],p=ui.open;
  if(p==='fin'||p==='cal'||p==='run')return p;
  if(p!=null&&s.x[+p])return+p;
  if(S.r&&!s.run)return'run';
  if(!S.r&&!s.x.some(x=>L.setsDone(x).length))return'cal';
  const i=s.x.findIndex(x=>!lleno(x)&&x.g!=='o');return i<0?'fin':i;
}
function vGym(id,s){
  const S=SES[s.t],p=paso(s),k=TC[s.t],pg=s.x.map((x,i)=>x.g==='o'&&!L.setsDone(x).length&&i!==p?'':`<i style="flex:${x.sets.length}" class="${i===p?'cur':''}"><u style="width:${L.setsDone(x).length/x.sets.length*100}%"></u></i>`).join('');
  const cab=`<div class="gcab"><button class="ico" data-a="leave" aria-label="Salir sin terminar">${ico('x')}</button><div class="gpr" role="img" aria-label="${total(s)[0]} de ${total(s)[1]} series hechas">${S.r?`<i style="flex:3" class="${p==='run'?'cur':''}"><u style="width:${s.run?100:0}%"></u></i>`:''}${pg}</div><button class="ico" data-a="sheet" data-k="lista" aria-label="Ver todos los ejercicios">${ico('lista')}</button></div>`;
  return`<div class="gy ${p==='cal'||p==='fin'||(p==='run'&&s.run)?'claro':''} ${p==='run'&&run&&run.id===id?'corre':''} k-${k}" id="gy">${cab}${p==='run'?gRun(id,s):p==='cal'?gCal(id,s):p==='fin'?gFin(id,s):gEx(id,s,p)}</div>`;
}
function gCal(id,s){
  const S=SES[s.t],e0=s.x[0],sg=L.sug(D(),e0,s),e=EX[e0.id],bar=(e.b||[]).includes(e0.v||0),rp=e.k?L.ramp(sg.k,e.i||2.5,bar):[],q=S.rec?['Sal a andar media hora','A paso normal y con luz del día. Al volver, estiras.']:S.home?['Calienta 2 minutos','Círculos de hombros y de cadera, y unas sentadillas lentas.']:['Calienta 5 minutos','Cinta suave o remo, hasta que notes calor.'];
  return`<div class="gtop"><div class="gsol">${S.rec?sol('',''):disco(s.t,{a:S.n})}</div></div><div class="gbot"><h1>${q[0]}</h1><p>${q[1]}</p>${rp.length?`<p class="mut">Luego, dos series ligeras de ${exN(e0).toLowerCase()}: ${rp.map(([a,b])=>`${n1(a,2)} kg × ${b}`).join(' y ')}.</p>`:''}${s.soft||s.short?`<p class="mut">${s.soft?'Hoy va la versión suave: una serie menos y un 10 % menos de peso.':'Hoy va la versión corta, solo lo que más cuenta.'}</p>`:''}${s.d!==today()?`<p class="mut">Estás apuntando el ${L.long(s.d)}.</p>`:''}<button class="gok" data-a="open" data-v="0">${S.rec?'Ya he vuelto':'Listo'}</button></div>`;
}
function gFin(id,s){
  const op=s.x.findIndex(x=>x.g==='o'&&!lleno(x)),mn=s.x.filter(x=>x.g==='o'&&!lleno(x)).reduce((a,x)=>a+L.exMin(x),0),falta=s.x.filter(x=>x.g!=='o'&&!lleno(x)).length,[a,b]=total(s);
  return`<div class="gtop"><div class="gsol">${disco(s.t,{a:SES[s.t].n,b:falta?`${a} de ${b}`:'hecho'})}<span class="hub">${falta?'':ico('ok')}</span></div></div><div class="gbot"><h1>${falta?'¿Lo dejas aquí?':'Hecho'}</h1><p>${falta?`Te ${falta===1?'queda':'quedan'} ${pl(falta,'ejercicio','ejercicios')}.`:op>=0?`¿Te da tiempo a ${exN(s.x[op]).toLowerCase()}? Son ${Math.max(5,Math.round(mn/5)*5)} minutos más.`:'No queda nada. A estirar y a comer.'}</p>${op>=0&&!falta?`<button class="gse" data-a="open" data-v="${op}">Sí, seguir</button>`:falta?`<button class="gse" data-a="open" data-v="${s.x.findIndex(x=>x.g!=='o'&&!lleno(x))}">Seguir</button>`:''}<button class="gok" data-a="sheet" data-k="fin" data-v="${id}">Terminar</button></div>`;
}
/* Discos por lado, dibujados en la barra */
function load(x){
  const e=EX[x.id],bar=(e.b||[]).includes(x.v||0),j=x.sets.findIndex(t=>!t.ok),k=x.sets[j<0?0:Math.min(ui.serie??j,x.sets.length-1)].k,p=bar&&k!=null?L.plates(k):null;
  return`<div id="ld" class="ld">${bar?(k==null||k<=20?'<span>La barra sola, 20 kg</span>':p?`${barra(p)}<span>Por lado: <b>${p.map(v=>n1(v,2)).join(' + ')}</b></span>`:'<span>Con barra de 20 kg no sale exacto</span>'):''}</div>`;
}
const arts={};
function drawArt(){document.querySelectorAll('[data-art]').forEach(async el=>{const k=el.dataset.art;if(!k||el.firstChild)return;try{arts[k]=arts[k]||fetch('art/'+k+'.json').then(r=>{if(!r.ok)throw 0;return r.json()});const f=await arts[k];if(!el.isConnected||el.firstChild)return;const m=el.classList.contains('am');el.innerHTML=`<svg viewBox="0 0 512 512" aria-hidden="true">${(m?f.slice(0,1):f).map((d,i)=>`<path class="f${i} ${!m&&f.length>1?'mv':''}" d="${h(d)}"/>`).join('')}</svg>`}catch{delete arts[k]}})}
const antesTxt=(x,s)=>{const l=L.last(D(),x.id,x.v||0,s.d,ui.work);return l?`La última vez: ${l.sets.map(t=>t.k?`${n1(t.k,2)} × ${t.r}`:t.r+(EX[x.id].t?' s':'')).join(', ')}`:''};
function gEx(id,s,i){
  const x=s.x[i],e=EX[x.id],ok=lleno(x),und=x.sets.findIndex(t=>!t.ok),j=Math.min(ui.serie??(und<0?x.sets.length-1:und),x.sets.length-1),t=x.sets[j],sg=L.sug(D(),x,s,s.id),pr=s.x.findIndex((y,q)=>q>i&&!lleno(y)&&y.g!=='o'),paso1=(k,v,u,st,lb)=>`<div class="stp2"><button data-m="${k}" data-d="-${st}" aria-label="Menos ${lb}">${ico('men')}</button><label><input id="${k}-${i}-${j}" data-i="${k}" data-x="${i}" data-j="${j}" inputmode="${k==='k'?'decimal':'numeric'}" autocomplete="off" aria-label="${lb}, serie ${j+1}" value="${v}" placeholder="0"><small>${u}</small></label><button data-m="${k}" data-d="${st}" aria-label="Más ${lb}">${ico('mas')}</button></div>`;
  return`<div class="gtop" data-sw="${i}"><div class="gart" data-art="${(ART[x.id]||[])[x.v||0]||''}" role="img" aria-label="${h(exN(x))}, inicio y final"></div>
   <button class="gay" data-a="tec" aria-label="Cómo se hace">?</button><div class="gcue" ${ui.tec?'':'hidden'}><p>${e.q}</p><a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('técnica '+exN(x))}">Ver un vídeo</a></div>
   <div class="gdes" id="gdes" ${rest?'':'hidden'}><i id="g-f"></i><p id="g-x">${rest?h(rest.txt):''}</p><b id="g-t">${rest?mmss((rest.end-Date.now())/1000):''}</b><div><button data-a="r15">+15 s</button><button data-a="rend">Saltar</button></div></div></div>
  <div class="gbot"><h1>${h(exN(x))}</h1><div class="gser" role="group" aria-label="Series">${x.sets.map((q,n)=>`<button data-a="serie" data-v="${n}" class="${q.ok?'ok':''}" aria-pressed="${n===j}" aria-label="Serie ${n+1}${q.ok?', hecha':''}">${q.ok?ico('ok'):n+1}</button>`).join('')}<span class="mut">${x.g==='o'?'Opcional':x.g==='c'?'Pendiente del '+L.DN[L.dow(x.from)]:`de ${rng(e)}`}</span></div>
  <div class="gnum ${e.bw?'uno':''}">${e.bw?'':paso1('k',t.k==null?'':n1(t.k,2),'kg',e.i||2.5,'kilos')}${paso1('r',t.r??'',e.t?'segundos':'reps',e.t?5:1,e.t?'segundos':'repeticiones')}</div>
  ${load(x)}<p class="mut gwhy">${h(n0(x)?antesTxt(x,s)||sg.why:sg.why)}</p>
  ${t.ok?`<button class="gse" data-a="set" data-x="${i}" data-j="${j}">Quitar la marca</button>`:''}${ok?`<button class="gok" data-a="open" data-v="${pr<0?(s.x.some((y,q)=>q!==i&&!lleno(y)&&y.g!=='o')?s.x.findIndex((y,q)=>q!==i&&!lleno(y)&&y.g!=='o'):'fin'):pr}">Siguiente</button>`:t.ok?'':`<button class="gok" data-a="set" data-x="${i}" data-j="${j}">Serie ${j+1} hecha</button>`}</div>`;
}
const n0=x=>L.setsDone(x).length>0;
/* carrera guiada */
const runPos=()=>{if(!run)return null;const s=get(run.id);if(!s)return null;const g=L.segs(s.t,s.w,C(),s.cut,s.lk),el=(run.acc+(run.at?Date.now()-run.at:0))/1000;let t=el;for(let i=0;i<g.length;i++){const m=g[i].min*60;if(t<m)return{g,i,left:m-t,el};t-=m}return{g,i:-1,left:0,el}};
function gRun(id,s){
  const c=C(),g=L.segs(s.t,s.w,c,s.cut,s.lk),tot=g.reduce((a,x)=>a+x.min,0),on=run&&run.id===id,uni=c.run==='cinta'?'km/h':'min/km',vel=v=>c.run==='cinta'?n1(v):L.pace(v);
  if(s.run)return`<div class="gtop"><div class="gsol">${disco(s.t,{a:SES[s.t].n,b:n1(s.run.km)+' km'})}<span class="hub">${ico('ok')}</span></div></div><div class="gbot"><h1>${n1(s.run.km)} km en ${s.run.min} min</h1><button class="gse" data-a="runundo" data-v="${id}">Corregir</button><button class="gok" data-a="open" data-v="${s.x.length?0:'fin'}">${s.x.length?'Ahora, abdomen':'Seguir'}</button></div>`;
  if(!on)return`<div class="gtop gr1"><h1>${SES[s.t].n}</h1><p>${Math.round(tot)} min, ${n1(L.km(g))} km</p>${profile(g)}</div><div class="gbot">${c.fuera?'':segs('where',[['cinta','En cinta'],['calle','En la calle']],c.run)}<div class="stp2 an"><button data-a="easy" data-v="-0.5" aria-label="Más despacio">${ico('men')}</button><label><b>${vel(c.easy)}</b><small>${uni}, ritmo de charla</small></label><button data-a="easy" data-v="0.5" aria-label="Más rápido">${ico('mas')}</button></div>${voice()?segs('voz',[[0,'Pitidos'],[1,'Voz']],c.voz?1:0):''}<p class="mut">${c.run==='cinta'?'Cinta al 1 % de inclinación. Si no puedes hablar, baja el ritmo.':c.place==='vilna'&&today()>=c.start?'Con hielo o por debajo de 10 bajo cero, mejor cinta.':'Si no puedes hablar, baja el ritmo.'}</p><button class="gse" data-a="runman" data-v="${id}">Ya he corrido</button><button class="gok" data-a="rungo" data-v="${id}">Empezar a correr</button></div>`;
  const p=runPos(),x=g[p.i],nx=g[p.i+1];
  if(p.i<0)return`<div class="gco"><h1>Carrera terminada</h1>${profile(g)}<button class="gok" data-a="runend" data-v="${id}">Guardar</button></div>`;
  return`<div class="gco z${x.z}"><h1 class="gn">${x.n}</h1><div class="gv">${vel(x.v)}<small>${uni}</small></div><div class="gt" id="rs-t">${mmss(p.left)}</div><p class="gx">${nx?`Luego, ${nx.n.toLowerCase().replace(/ \d+ de \d+/,'')} a ${speed(nx.v,c)}`:'Último tramo'}</p>${profile(g,p.i)}<div class="gbs"><button class="gse" data-a="runskip">Saltar</button><button class="gok" data-a="runpause">${run.at?'Pausa':'Seguir'}</button><button class="gse" data-a="runend" data-v="${id}">Parar</button></div></div>`;
}
/* Mantener pulsado + o − sigue sumando */
let hold=null;const suma=b=>{const inp=b.parentNode.querySelector('input');if(!inp)return;const v=L.parse(inp.value),k=b.dataset.m,e=EX[get(ui.work).x[+inp.dataset.x].id],st=+b.dataset.d,ini=k==='k'?((e.b||[]).includes(get(ui.work).x[+inp.dataset.x].v||0)?20:Math.max(5,(e.i||2)*3)):e.r[0];const n=v==null?ini:Math.max(k==='k'?0:1,Math.round((v+st)*100)/100);inp.value=n1(n,2);inp.dispatchEvent(new Event('input',{bubbles:true}));toque(8)};
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-m]');if(!b)return;e.preventDefault();suma(b);clearTimeout(hold);const rep=ms=>{hold=setTimeout(()=>{suma(b);rep(Math.max(60,ms*.82))},ms)};rep(420)});
['pointerup','pointercancel','pointerleave'].forEach(k=>document.addEventListener(k,()=>clearTimeout(hold)));
document.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b&&e.detail===0)suma(b)});
/* Deslizar el dibujo pasa de ejercicio */
let sx=null;document.addEventListener('touchstart',e=>{const t=e.target.closest('[data-sw]');sx=t?{x:e.touches[0].clientX,y:e.touches[0].clientY,i:+t.dataset.sw}:null},{passive:true});
document.addEventListener('touchend',e=>{if(!sx)return;const dx=e.changedTouches[0].clientX-sx.x,dy=e.changedTouches[0].clientY-sx.y,s=get(ui.work);if(s&&Math.abs(dx)>60&&Math.abs(dy)<60){const n=sx.i+(dx<0?1:-1);if(s.x[n]){ui.serie=null;ui.open=n;pasa(()=>render(),dx<0?'sig':'ant')}}sx=null},{passive:true});
