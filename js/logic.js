/* Reglas del entrenador. Funciones puras: reciben los datos guardados y devuelven qué toca. */
(function(root){
const N=typeof module!=='undefined';
const T=N?require('./data-train.js'):{EX,MUS,SES,TPL,KEEP,WK};
const F=N?require('./data-food.js'):{ING,SEC,REC,MENU,SLOT,SORD,SIX,ALE,CORTO};
const L={};
const DN=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
const MN=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
L.DN=DN;L.MN=MN;
const pad=n=>String(n).padStart(2,'0');
L.iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
L.date=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)};
L.add=(s,n)=>{const d=L.date(s);d.setDate(d.getDate()+n);return L.iso(d)};
L.dow=s=>(L.date(s).getDay()+6)%7;
L.mon=s=>L.add(s,-L.dow(s));
L.diff=(a,b)=>Math.round((L.date(b)-L.date(a))/864e5);
L.long=s=>{const d=L.date(s);return DN[L.dow(s)]+' '+d.getDate()+' de '+MN[d.getMonth()]};
L.short=s=>{const d=L.date(s);return d.getDate()+' '+MN[d.getMonth()].slice(0,3)};
L.num=(n,d=1)=>{const f=10**d;return String(Math.round(n*f)/f).replace('.',',')};
L.parse=v=>{const n=parseFloat(String(v??'').replace(',','.').trim());return Number.isFinite(n)?n:null};
L.cap=s=>s?s[0].toUpperCase()+s.slice(1):'';
L.DEF={start:'2027-01-11',noches:[3,5],fondo:7,no:[],days:[0,1,2,3,5],hour:{},h0:'18:00',goal:75,height:178,age:25,easy:9,run:'cinta',place:'vilna',two:{d:0,c:1,n:0,s:0},other:1,shops:1,w0:80,adj:0,freezer:1,voz:0};
L.cfg=docs=>{const c=docs.config||{};const o={...L.DEF,...c};o.two={...L.DEF.two,...(c.two||{})};o.hour={...(c.hour||{})};if(!Array.isArray(o.no))o.no=[];if(!Array.isArray(o.days)||o.days.length<3)o.days=L.DEF.days;o.days=[...o.days].sort((a,b)=>a-b);return o};
/* Memoria: mientras no cambie ningún dato, no se recalcula. La app sube L.rev en cada guardado; en las pruebas no se usa. */
L.rev=0;L.live=false;const mem=new WeakMap();
const memo=(docs,key,f)=>{if(!L.live)return f();let c=mem.get(docs);if(!c||c.rev!==L.rev){c={rev:L.rev,m:new Map()};mem.set(docs,c)}if(!c.m.has(key))c.m.set(key,f());return c.m.get(key)};
const all=(docs,p)=>memo(docs,'all'+p,()=>Object.keys(docs).filter(k=>k.startsWith(p)&&docs[k]&&!docs[k].del).sort().map(k=>({id:k,...docs[k]})));
L.all=all;
L.sessions=docs=>all(docs,'s-');
L.on=(docs,d)=>L.sessions(docs).filter(s=>s.d===d);
/* Los paseos de recuperación se guardan, pero no cuentan como entreno */
L.doneList=docs=>memo(docs,'done',()=>L.sessions(docs).filter(s=>s.done&&!T.SES[s.t]?.rec));

/* ---------- vida real: fiestas, viajes, exámenes, sueño ---------- */
/* e-FECHA {f noche fuera 1 tranquila 2 fuerte, fp prevista, z dormí poco, c cansado, g agujetas, t poco tiempo, ok me encuentro bien}
   v-ID {k viaje|exam|malo, a desde, b hasta, gym, n sitio} */
const evs=docs=>all(docs,'v-');
const rg=(docs,k,d)=>evs(docs).find(v=>v.k===k&&v.a<=d&&(!v.b||d<=v.b));
L.trip=(docs,d)=>rg(docs,'viaje',d);
L.trips=docs=>evs(docs).filter(v=>v.k==='viaje').sort((x,y)=>x.a<y.a?-1:1);
const chk=(docs,d)=>{const e=docs['e-'+d];return e&&!e.del?e:{}};
L.chk=chk;
L.ctx=(docs,d)=>memo(docs,'ctx'+d,()=>{
  const e=chk(docs,d),p=chk(docs,L.add(d,-1)),c={party:e.f||0,after:Math.max(0,(p.f||0)-(e.ok?1:0)),sleep:!!e.z,tired:!!e.c,mild:!!e.m,sore:e.g||[],short:!!e.t,trip:rg(docs,'viaje',d)||null,exam:rg(docs,'exam',d)||null,sick:rg(docs,'malo',d)||null};
  const back=evs(docs).find(v=>v.k==='malo'&&v.b&&v.b<d&&L.diff(v.b,d)<=2&&L.diff(v.a,v.b)>=1);c.back=!!back;
  if(c.exam)c.short=true;
  c.mode=c.sick?'malo':c.trip&&!c.trip.gym?'viaje':c.after>=2?'rec':c.after===1||c.sleep||c.tired||c.mild||c.back?'suave':'normal';
  return c;
});

/* ---------- semana ---------- */
L.tpl=cfg=>T.TPL[Math.min(6,Math.max(3,cfg.days.length))];
L.firstMon=cfg=>L.dow(cfg.start)===0?cfg.start:L.add(L.mon(cfg.start),7);
const need=n=>Math.ceil(n*.6);
L.weekDone=(docs,mon)=>{const end=L.add(mon,6);return L.doneList(docs).filter(s=>s.d>=mon&&s.d<=end)};
/* Lo que se le puede pedir a cada semana. Con viajes o noches fuertes, se pide menos; si no caben ni dos entrenos, está en pausa */
L.info=(docs,cfg,mon)=>memo(docs,'info'+mon+cfg.start+cfg.days,()=>{
  let free=0,exam=false,out=0,party=0;
  for(let i=0;i<7;i++){const d=L.add(mon,i);if(d<cfg.start)continue;const c=L.ctx(docs,d);if(c.exam)exam=true;if(c.party)party++;if(c.mode==='viaje')out++;if(!['malo','rec','viaje'].includes(c.mode))free++}
  let g=Math.min(L.tpl(cfg).length,free===7?6:free);if(exam)g=Math.min(g,3);
  const done=L.weekDone(docs,mon).length,pause=g<=1;
  return{g,need:pause?0:need(g),done,pause,out,party,exam,ok:!pause&&done>=need(g),full:g>=3&&done>=g};
});
/* En qué semana del plan estás: solo avanza si cumpliste lo que se podía. Las semanas en pausa ni suman ni restan; tras dos seguidas se retrocede una */
L.planWeek=(docs,cfg,monday,today)=>{
  const first=L.firstMon(cfg),cur=L.mon(today||monday);let w=1,m=first,p=0;
  while(m<monday){
    const f=L.info(docs,cfg,m);
    if(f.pause)p++;else{if(p>1)w=Math.max(1,w-1);p=0;if(m>=cur||f.ok)w++}
    m=L.add(m,7);
  }
  return p>1?Math.max(1,w-1):w;
};
L.wk=w=>T.WK[(w-1)%12];
L.cyc=w=>Math.floor((w-1)/12)+1;
const clash=(a,b)=>!!a&&!!b&&((a==='L'&&b==='R2')||(a==='R2'&&b==='L')||(a==='P'&&b==='A')||(a==='A'&&b==='P'));
/* Cuánto cuesta poner cada sesión en cada día. Gana el reparto más barato de toda la semana. */
const DROP={P:30,T:28,L:27,R2:17,R3:15,A:9},NOCHE={L:4,A:3,P:2,T:2,R2:2,R3:1},SUAVE={L:6,A:5,R2:4,P:1.5,T:1.5,R3:1};
const ZONA={pierna:{L:9,R2:9,A:5,R3:4},pecho:{P:9,A:6},espalda:{T:9,A:4}};
const put=(o,t,cfg,bi,mid,late)=>{
  const c=o.cx,m=c.mode;if(m==='malo'||m==='rec')return 1e9;
  if(m==='viaje')return 1e9;
  let x=0;if(!cfg.days.includes(o.i)){if(mid)return 1e9;x+=5}
  if(bi[t]!=null&&bi[t]!==o.i)x+=.5+.15*Math.abs(bi[t]-o.i);
  if(c.party)x+=NOCHE[t]*(c.party===1?.4:1);
  if(m==='suave')x+=SUAVE[t];
  if(late&&bi[t]!=null&&bi[t]<late.i&&late.miss)x+=(DROP[t]>20?1.6:.5)*(o.i-late.i);
  c.sore.forEach(z=>{x+=(ZONA[z]||{})[t]||0});
  if(c.trip)x+=1;
  return x;
};
const pair=(a,b)=>clash(a,b)?12:a==='L'&&b==='R3'?1:0;
const racha=(n,bk)=>n>=7?40:n===6?12:n===5?(bk?12:3):n===4&&bk?8:0;
function reparto(out,pend,free,cfg,bi,mid,prev0,run0,exam,late){
  const isF=new Set(free.map(o=>o.i)),bk=out.some(o=>o.cx.back),N=pend.length,seen=new Map(),drop=t=>exam?({R2:4,R3:4,A:1}[t]??DROP[t]):DROP[t];
  const go=(i,mask,prev,run)=>{
    if(i===7){let c=0;for(let k=0;k<N;k++)if(!(mask>>k&1))c+=drop(pend[k]);return[c,null]}
    const key=i+'|'+mask+'|'+prev+'|'+run;if(seen.has(key))return seen.get(key);
    const o=out[i];let best;
    if(!isF.has(i)){const t=(o.state==='done'||o.state==='plan')&&!T.SES[o.type]?.rec?o.type:null,r=go(i+1,mask,t,t?run+1:0);best=[r[0]+(t&&prev?pair(prev,t):0),[null,r]]}
    else{
      const r0=go(i+1,mask,null,0);best=[r0[0],[null,r0]];
      for(let k=0;k<N;k++){if(mask>>k&1)continue;const c=put(o,pend[k],cfg,bi,mid,late);if(c>=1e8)continue;const r=go(i+1,mask|1<<k,pend[k],run+1),tot=c+pair(prev,pend[k])+racha(run+1,bk)+r[0];if(tot<best[0]-1e-9)best=[tot,[k,r]]}
    }
    seen.set(key,best);return best;
  };
  let r=go(0,0,prev0,run0);const asg={},used=new Set();
  for(let i=0;i<7;i++){const[k,nx]=r[1];if(k!=null){asg[i]=pend[k];used.add(k)}r=nx}
  return{asg,left:pend.filter((_,k)=>!used.has(k))};
}
L.week=(docs,cfg,monday,today)=>memo(docs,'wk'+monday+today+cfg.start+cfg.days,()=>week(docs,cfg,monday,today));
const VIA=['VT','R1','VL','R1'];
function week(docs,cfg,monday,today){
  const tpl=L.tpl(cfg),cur=L.mon(today),base={},bi={};cfg.days.slice(0,6).forEach((d,i)=>{if(tpl[i]){base[d]=tpl[i];bi[tpl[i]]=d}});
  const out=[...Array(7)].map((_,i)=>{const date=L.add(monday,i),ss=L.on(docs,date),day=docs['d-'+date]||{};
    return{date,i,cx:L.ctx(docs,date),base:date>=cfg.start?base[i]||null:null,sessions:ss,done:ss.filter(s=>s.done),skip:!!day.skip&&!day.del,pick:!day.del&&day.pick||null,type:null,state:'rest'}});
  const off=o=>({malo:'malo',viaje:'trip',rec:'rec'})[o.cx.mode];
  const past=o=>{if(o.done.length){o.type=(o.done.find(s=>!T.SES[s.t]?.rec)||o.done[0]).t;o.state='done'}else if(off(o)){o.state=off(o)}else if(o.base){o.type=o.base;o.state='miss'}};
  out.dropped=[];
  if(monday<cur){out.forEach(past);return out}
  const from=monday>cur?monday:today;
  const have=[];out.forEach(o=>o.done.forEach(s=>have.push(s.as||s.t)));
  const pend=tpl.slice();have.forEach(t=>{const k=pend.indexOf(t);if(k>=0)pend.splice(k,1)});
  const mid=cfg.start>monday;
  out.forEach(o=>{if(o.date<from||o.done.length)past(o);else if(o.skip)o.state='skip'});
  const free=out.filter(o=>o.date>=from&&!o.done.length&&!o.skip&&o.date>=cfg.start);
  // sesión ya abierta o elegida a mano
  free.forEach(o=>{const op=o.sessions.find(s=>!s.done),t=op?op.t:o.pick;if(t){o.type=t;o.state='plan';o.fixed=1;const k=pend.indexOf(op?.as||t);if(k>=0)pend.splice(k,1)}});
  // qué hiciste justo antes del lunes, para no encadenar demasiado
  let run0=0,prev0=null;for(let d=L.add(monday,-1),n=0;n<4;n++,d=L.add(d,-1)){const s=L.doneList(docs).find(x=>x.d===d);if(!s)break;if(!n)prev0=s.t;run0++}
  const exam=out.some(o=>o.cx.exam),R=reparto(out,pend,free.filter(o=>!o.fixed),cfg,bi,mid,prev0,run0,exam,{i:L.diff(monday,from),miss:from>monday});
  free.forEach(o=>{
    if(o.fixed)return;const t=R.asg[o.i];
    if(t){o.type=t;o.state='plan';if(o.cx.mode==='suave'&&t==='R2'){o.type='R1';o.as='R2'}return}
    const m=off(o);if(!m)return;o.state=m;
    if(m==='rec')o.type='REC';
    if(m==='trip'){const v=o.cx.trip,n=L.diff(v.a,o.date),len=v.b?L.diff(v.a,v.b)+1:99;if(len>=3&&n>=1&&n<len-1&&n%2===1&&o.cx.after<2){o.type=VIA[(n-1)/2%4];o.state='plan';o.opt=1}}
  });
  out.dropped=mid?[]:R.left;
  out.forEach(o=>{if(o.state==='plan')o.why=why(o,out,docs,cfg,today)});
  return out;
}
const QUE={rec:'te tocaba recuperarte',malo:'estabas malo',trip:'estabas de viaje',skip:'no podías',miss:'no entrenaste'};
function why(o,wk,docs,cfg,today){
  const s=T.SES[o.type],c=o.cx,p=[];
  if(o.pick&&!o.sessions.length)return'La has elegido tú.';
  if(o.opt)return o.type==='R1'?'Opcional. Correr es la mejor forma de ver una ciudad nueva. Media hora y a desayunar.':'Opcional. '+s.w;
  if(c.after===1)p.push('Anoche saliste tranquilo. Entrenas, con una serie menos y un 10 % menos de peso.');
  else if(c.sleep)p.push('Has dormido poco. Va la versión suave. Si puedes, hazla por la mañana: con sueño se rinde peor cuanto más tarde.');
  else if(c.mild)p.push('Con mocos o garganta se puede entrenar suave. Si te baja al pecho o tienes fiebre, para.');
  else if(c.back)p.push('Vienes de estar malo. Dos días suaves y vuelves a lo normal.');
  else if(c.tired)p.push('Vas cansado. Una serie menos por ejercicio y un 10 % menos de peso.');
  if(o.as==='R2')p.push('Las series se cambian por un rodaje suave, que hoy te sienta mejor.');
  if(c.sore.length)p.push(`Con agujetas en ${c.sore.map(z=>z==='pierna'?'las piernas':z==='pecho'?'el pecho':'la espalda').join(' y ')}, hoy trabaja otra cosa.`);
  if(c.short)p.push(c.exam?'Estás de exámenes. Solo lo principal, en media hora.':'Vas con prisa. Solo lo principal, en media hora.');
  if(c.party)p.push(c.party===2?'Esta noche sales. Entrena antes de cenar y mañana descansas sin deberle nada al plan.':'Esta noche sales tranquilo. Entrena antes y mañana va suave.');
  if(p.length)return p.join(' ');
  if(o.base!==o.type){
    const f=wk.find(x=>x.base===(o.as||o.type));
    if(f&&f.date<o.date&&f.date>=cfg.start&&f.state!=='plan'&&f.state!=='done')return`Viene del ${DN[f.i]}, que ${QUE[f.state]||'no cabía'}. ${s.w}`;
    if(f&&f.date<o.date&&f.state==='done')return`Queda pendiente de esta semana. ${s.w}`;
    if(f&&f.date<o.date&&f.state==='plan')return`Cambia de día para que las piernas y el pecho descansen entre medias. ${s.w}`;
    if(f&&f.date>o.date){const n=wk.slice(o.i+1).find(x=>['rec','trip','malo','skip'].includes(x.state)||x.cx.party);return n?`Se adelanta porque el ${DN[n.i]} ${n.cx.party&&n.state!=='rec'?'sales':n.state==='trip'?'estás de viaje':n.state==='rec'?'toca recuperarte':'no puedes'}. ${s.w}`:'Se adelanta para que todo encaje esta semana. '+s.w}
  }
  return s.w;
}
/* Qué cambia entre dos repartos de la misma semana */
L.cambios=(a,b,from)=>b.map((o,i)=>[a[i],o]).filter(([x,y])=>y.date>=from&&!y.done.length&&(x.state!==y.state||x.type!==y.type||x.cx.mode!==y.cx.mode&&(x.state==='plan'||y.state==='plan')||x.cx.short!==y.cx.short&&y.state==='plan')).map(([x,y])=>({date:y.date,a:x,b:y}));
/* Siguiente entreno a partir de una fecha (excluida) */
L.next=(docs,cfg,today,from)=>{
  for(let m=L.mon(from),n=0;n<3;n++,m=L.add(m,7)){
    const w=L.week(docs,cfg,m,today);const o=w.find(x=>x.date>from&&x.state==='plan');
    if(o)return o;
  }
  return null;
};
L.hour=(cfg,date)=>cfg.hour[L.dow(date)]||cfg.h0;
L.plus=(hm,min)=>{const[a,b]=hm.split(':').map(Number);const t=(a*60+b+Math.round(min))%1440;return pad(Math.floor(t/60))+':'+pad(t%60)};

/* ---------- fuerza ---------- */
const setsDone=x=>(x.sets||[]).filter(s=>s.ok);
L.setsDone=setsDone;
L.last=(docs,id,v,before,sid)=>{
  const ss=L.doneList(docs).filter(s=>s.d<=before&&s.id!==sid);let soft=null,dAny=null;
  for(let i=ss.length-1;i>=0;i--){const x=(ss[i].x||[]).find(e=>e.id===id&&(e.v||0)===(v||0)&&setsDone(e).length);if(!x)continue;dAny=dAny||ss[i].d;const o={d:ss[i].d,dAny,sets:setsDone(x)};
    if(L.wk(ss[i].w||1).s<0||ss[i].soft){soft=soft||o;continue}return o} // los pesos de descarga o de un día flojo no cuentan como punto de partida
  return soft;
};
const half=(v,i)=>Math.max(0,Math.round(v/i)*i);
L.nsets=(id,w,docs)=>{
  const e=T.EX[id],k=L.wk(w);let n=e.s;
  if(n===1)return 1;if(k.s<0)n=Math.max(2,n-1);else if(e.k)n+=k.s;
  if(docs&&L.tired(docs))n=Math.max(2,n-1);
  return n;
};
/* Dos entrenos de fuerza seguidos acabando reventado: una serie menos */
L.tired=docs=>{const f=L.doneList(docs).filter(s=>T.SES[s.t]?.f).slice(-2);return f.length===2&&f.every(s=>s.eff===3)};
/* Doble progresión: primero suben las repeticiones, después el peso. Si una vez no llegas, repites. Si no llegas dos seguidas, un 10 % menos */
const redondeaPeso=(kg,paso=2.5)=>Math.round(kg/paso)*paso;
L.siguiente=(series,{repMin=8,repMax=12,paso=2.5,fallosSeguidos=0}={})=>{
  if(!series||!series.length)return{accion:'empezar',peso:null,reps:repMin};
  const peso=Math.max(...series.map(s=>s.peso)),utiles=series.filter(s=>s.peso===peso),peor=Math.min(...utiles.map(s=>s.reps));
  if(utiles.length===series.length&&peor>=repMax)return{accion:'subir peso',peso:peso+paso,reps:repMin};
  if(peor<repMin)return fallosSeguidos>=1?{accion:'bajar peso',peso:Math.max(paso,redondeaPeso(peso*.9,paso)),reps:repMin}:{accion:'repetir',peso,reps:repMin};
  return{accion:'subir reps',peso,reps:Math.min(repMax,peor+1)};
};
/* ¿También te quedaste corto con ese peso la vez anterior? */
const fallo=(docs,id,v,last,K,lo,sid)=>{const a=L.last(docs,id,v,L.add(last.d,-1),sid);return a&&a.sets.some(s=>s.k===K)&&Math.min(...a.sets.filter(s=>s.k===K).map(s=>s.r||0))<lo?1:0};
L.suggest=(docs,id,v,w,before,sid)=>{
  const e=T.EX[id],k=L.wk(w),[lo,hi]=e.r,u=e.t?'segundos':'repeticiones',last=L.last(docs,id,v,before,sid);
  if(!last)return{k:null,r:lo,why:e.bw?`Haz ${lo} ${u} por serie y guarda ${k.rir} de margen.`.replace('segundos por serie y guarda '+k.rir+' de margen','segundos por serie con buena postura'):e.t?`Primera vez. Coge un peso que aguantes ${lo} segundos justos.`:`Primera vez. Empieza ligero y sube hasta un peso con el que te sobren ${k.rir} repeticiones.`,first:1};
  const kg=last.sets.map(s=>s.k).filter(x=>x!=null),K=kg.length?Math.max(...kg):null,R=last.sets.filter(s=>K==null||s.k===K||s.k==null).map(s=>s.r||0),mn=Math.min(...R);
  const was=`${last.sets.length} × ${mn}${K?` con ${L.num(K,2)} kg`:e.t?' s':''}`;
  const gap=L.diff(last.dAny,before);
  if(gap>=14){const f=gap>=28?.8:.9;return{k:K?half(K*f,e.i||1):K,r:e.bw?Math.max(lo,Math.round(mn*f)):lo,why:`Llevas ${gap} días sin hacerlo. Vuelve con un ${f===.8?20:10} % menos. En un par de sesiones estás donde estabas.`}}
  if(k.s<0)return{k:K?half(K*.9,e.i||1):K,r:lo,why:`Semana de descarga. La última vez, ${was}. Hoy más ligero.`};
  if(K!=null&&e.i){
    const g=L.siguiente(last.sets.map(q=>({peso:q.k||0,reps:q.r||0})),{repMin:lo,repMax:hi,paso:e.i,fallosSeguidos:fallo(docs,id,v,last,K,lo,sid)}),kk=L.num(g.peso,2);
    if(g.accion==='subir peso')return{k:g.peso,r:lo,why:`La última vez, ${was}. Te toca subir a ${kk} kg.`,up:1};
    if(g.accion==='repetir')return{k:K,r:lo,why:`La última vez, ${was}. Repite el peso y busca ${lo} ${u} en todas.`};
    if(g.accion==='bajar peso')return{k:g.peso,r:lo,why:`Dos veces seguidas por debajo de ${lo} con ${L.num(K,2)} kg. Baja a ${kk} kg y hazlo limpio.`};
    if(!e.t)return{k:K,r:g.reps,why:g.reps>mn?`La última vez, ${was}. Mismo peso y una repetición más.`:`La última vez, ${was}. Haz todas las series con ${kk} kg.`};
  }
  if(mn>=hi)return{k:K,r:e.bw?mn+(e.t?5:1):hi,why:`La última vez, ${was}. Hoy busca ${e.t?'5 segundos':'una repetición'} más.`};
  return{k:K,r:Math.min(hi,mn+(e.t?5:1)),why:`La última vez, ${was}. Mismo peso y ${e.t?'5 segundos':'una repetición'} más.`.replace(e.bw&&!K?'Mismo peso y':'###',e.bw&&!K?'Hoy':'')};
};
/* La sugerencia tal y como toca hoy: en un día flojo, un 10 % menos */
L.sug=(docs,x,s,sid)=>{const g=L.suggest(docs,x.id,x.v||0,s.w,s.d,sid),e=T.EX[x.id];if(!s.soft||g.first)return g;return{k:g.k?half((g.up?g.k-(e.i||0):g.k)*.9,e.i||1):g.k,r:e.r[0],why:`Versión suave de lo que tocaba${g.k?`: ${L.num(half((g.up?g.k-(e.i||0):g.k)*.9,e.i||1),2)} kg en vez de ${L.num(g.k,2)}`:''}. No cuenta para subir ni para bajar.`}};
/* Discos por lado con una barra de 20 kg. null si no sale exacto */
L.plates=kg=>{if(kg==null||kg<20)return null;let r=(kg-20)/2;const o=[];for(const p of[25,20,15,10,5,2.5,1.25])while(r>=p-.001){o.push(p);r-=p}return r<.01?o:null};
/* Series de aproximación antes de la primera de verdad */
L.ramp=(kg,inc,bar)=>{if(!kg||kg<(bar?30:14))return[];const o=[];for(const[p,r]of kg>=60?[[.4,8],[.6,5],[.8,3]]:[[.5,8],[.75,4]]){let k=Math.round(kg*p/inc)*inc;if(bar)k=Math.max(20,k);if(k<kg&&!o.some(x=>x[0]===k))o.push([k,r])}return o};
/* Días desde que trabajaste cada músculo: 1 cargado, .5 a medias, 0 listo */
L.fresh=(docs,today)=>{const o={};L.doneList(docs).filter(s=>s.d<=today&&L.diff(s.d,today)<=2).forEach(s=>(s.x||[]).forEach(x=>{if(setsDone(x).length<2)return;const d=L.diff(s.d,today),m=T.EX[x.id].m;o[m]=Math.max(o[m]||0,d<=0?1:d===1?.7:.4)}));return o};
/* Mapa de actividad: una casilla por día */
L.heat=(docs,today,weeks)=>{const m0=L.add(L.mon(today),-7*(weeks-1)),by={};L.doneList(docs).forEach(s=>{by[s.d]=(by[s.d]||0)+(s.x||[]).reduce((a,x)=>a+setsDone(x).length,0)+(s.run?.min||0)/3});return[...Array(weeks)].map((_,w)=>[...Array(7)].map((_,i)=>{const d=L.add(m0,w*7+i),v=by[d]||0;return{d,n:!v?0:v<9?1:v<16?2:3,f:d>today}}))};
/* Lo que se quedó sin hacer en el último entreno de fuerza (hombro incluido) */
L.carry=(docs,date,type,sid)=>{
  if(!T.SES[type]?.f||T.SES[type].home)return[];
  const ss=L.doneList(docs).filter(s=>s.d<=date&&s.id!==sid&&T.SES[s.t]?.f&&!T.SES[s.t].home);
  const s=ss[ss.length-1];if(!s||s.short||s.soft||L.diff(s.d,date)>4||s.t===type)return[];
  const mine=new Set([...T.SES[type].x,...T.SES[type].e]),trains=new Set(T.SES[type].x.map(i=>T.EX[i].m));
  const hit=new Set(s.x.filter(x=>setsDone(x).length).map(x=>T.EX[x.id].m));
  const out=[],seen=new Set();
  for(const x of s.x){const e=T.EX[x.id];if(setsDone(x).length||hit.has(e.m)||seen.has(e.m)||mine.has(x.id)||x.g==='c'||trains.has(e.m)||(x.g==='o'&&e.m!=='hombro'))continue;seen.add(e.m);out.push({id:x.id,from:s.d})}
  return out.slice(0,2);
};
L.build=(docs,cfg,type,date,today)=>{
  const w=L.planWeek(docs,cfg,L.mon(date),today||date),S=T.SES[type],x=[],cx=L.ctx(docs,date),soft=cx.mode==='suave'&&!S.home,short=cx.short&&!!S.q,flag={...(soft?{soft:1}:{}),...(short?{short:1}:{}),...(S.r&&(soft||cx.short)?{cut:.7}:{}),...(type==='R3'?{lk:L.larga(docs,cfg,date,w)}:{})};
  const mk=(id,g,extra)=>{const v=(cfg.v||{})[id]||0,sg=L.sug(docs,{id,v},{w,d:date,...flag}),n=T.EX[id].s===1?1:Math.max(2,L.nsets(id,w,docs)-(soft?1:0));x.push({id,v,g,...extra,sets:[...Array(n)].map(()=>({k:sg.k,r:sg.r}))})};
  (short?S.q:S.x).forEach(id=>mk(id,'m'));
  if(!soft&&!short){L.carry(docs,date,type).forEach(c=>mk(c.id,'c',{from:c.from}));S.e.forEach(id=>mk(id,'o'))}
  return{d:date,t:type,w,x,...flag};
};
L.exMin=x=>{const e=T.EX[x.id];return x.sets.length*((e.t?e.r[1]:45)+e.d)/60+(e.bw?.5:2)};
L.mins=(s,cfg)=>{
  const S=T.SES[s.t];let a=0,b=0;
  (s.x||[]).forEach(x=>{if(x.g==='o')b+=L.exMin(x);else a+=L.exMin(x)});
  if(S.r)a+=L.segs(s.t,s.w,cfg,s.cut,s.lk).reduce((t,g)=>t+g.min,0);else if(S.rec)a+=30;else if(!S.home)a+=s.short?5:8;
  if(s.short)a*=.85;
  const r5=n=>Math.round(n/5)*5;return{main:r5(a),opt:r5(b)};
};

/* ---------- carrera ---------- */
/* Tirada larga, en km. Parte de lo que ya corres (cfg.fondo) y crece según el plan, sin pasar de un 10 % más que tu carrera más larga de los últimos 30 días */
const medio=v=>Math.round(v*2)/2;
L.maxRun=(docs,d,n=30)=>L.doneList(docs).filter(s=>s.run?.km&&s.d<d&&L.diff(s.d,d)<=n).reduce((a,s)=>Math.max(a,s.run.km),0);
L.larga=(docs,cfg,date,w)=>{
  const k=L.wk(w),plan=cfg.fondo*k.k*(1+.15*(L.cyc(w)-1)),m=L.maxRun(docs,date),nuevo=L.diff(cfg.start,date)<30,ref=nuevo?Math.max(m,cfg.fondo):m||Math.max(5,cfg.fondo*.8);
  const quiere=k.s<0||k.f==='Prueba'?plan:Math.max(plan,m*.9);
  return Math.max(4,medio(Math.min(quiere,ref*1.1)));
};
L.segs=(t,w,cfg,cut,lk)=>{
  const k=L.wk(w),e=cfg.easy,r=medio,c=cut||1;
  if(t==='R1')return[{n:'Calienta',min:5,v:r(e-1),z:0},{n:'Ritmo cómodo',min:Math.round(27*c),v:e,z:1},{n:'Afloja',min:3,v:r(e-1.5),z:0}];
  if(t==='R3'){
    const km=(lk||medio(cfg.fondo*k.k))*c,ac=c<1?0:k.ac,v0=r(e-.5),v2=r(e+1),v3=r(e-1.5),min=Math.max(8,Math.round((km-v0*5/60-v2*ac/60-v3*3/60)/e*60));
    return[{n:'Calienta',min:5,v:v0,z:0},{n:'Ritmo cómodo',min,v:e,z:1},...(ac?[{n:'Acelera',min:ac,v:v2,z:2}]:[]),{n:'Afloja',min:3,v:v3,z:0}];
  }
  if(k.f==='Prueba')return[{n:'Calienta',min:10,v:r(e-.5),z:0},{n:'10 km a tope',min:Math.round(600/(e+1.2)),v:r(e+1.2),z:2,test:1},{n:'Vuelve a la calma',min:5,v:r(e-2),z:0}];
  const[n,on,off]=k.i,hard=r(e+(on<=1?3:on<=2?2.5:on<=4?2:on<=6?1.5:1)),soft=Math.max(5.5,r(e-2.5));
  const out=[{n:'Calienta',min:10,v:r(e-.5),z:0}];
  for(let i=1;i<=n;i++){out.push({n:`Fuerte ${i} de ${n}`,min:on,v:hard,z:2});if(i<n)out.push({n:'Recupera',min:off,v:soft,z:0})}
  out.push({n:'Vuelve a la calma',min:5,v:r(e-1.5),z:0});
  return out;
};
L.km=segs=>segs.reduce((s,g)=>s+g.v*g.min/60,0);
L.pace=v=>{const t=Math.round(3600/v);return Math.floor(t/60)+':'+pad(t%60)};

/* ---------- cuerpo ---------- */
L.body=docs=>all(docs,'b-');
L.weight=(docs,cfg,today)=>{
  const b=L.body(docs).filter(x=>x.kg);if(!b.length)return cfg.w0;
  const last=b[b.length-1].d,w=b.filter(x=>L.diff(x.d,last)<7);return w.reduce((s,x)=>s+x.kg,0)/w.length;
};
L.trend=(docs)=>{
  const b=L.body(docs).filter(x=>x.kg);if(b.length<3)return null;
  const end=b[b.length-1].d,win=b.filter(x=>L.diff(x.d,end)<=21);
  const span=L.diff(win[0].d,end);if(win.length<3||span<12)return null;
  const mx=win.reduce((s,x)=>s+L.diff(win[0].d,x.d),0)/win.length,my=win.reduce((s,x)=>s+x.kg,0)/win.length;
  let a=0,c=0;win.forEach(x=>{const dx=L.diff(win[0].d,x.d)-mx;a+=dx*(x.kg-my);c+=dx*dx});
  const wk=a/c*7,cm=b.filter(x=>x.cm&&L.diff(x.d,end)<=28);
  return{wk,pct:wk/my*100,avg:my,cm:cm.length>1?cm[cm.length-1].cm-cm[0].cm:null,end};
};
L.kcal=(docs,cfg,today)=>{
  // el recorte nunca pasa del 15 % de lo que gastas ni baja del metabolismo basal
  const w=L.weight(docs,cfg,today),bmr=10*w+6.25*cfg.height-5*cfg.age+5,n=cfg.days.length,maint=bmr*(1.45+n*.02);
  const cut=w>cfg.goal+.5?400:w>cfg.goal?200:0;
  return{w,maint,cut,...((v=>({base:Math.round(Math.max(bmr,maint*.85,v)/50)*50,tope:v<maint*.85-25}))(maint-cut+(cfg.adj||0))),prot:Math.round(w*1.8/5)*5};
};
/* La cena que ya se cocinó en la comida del día anterior */
L.leftover=(docs,cfg,d)=>{const a=L.menu(docs,cfg,L.add(d,-1)).c,b=L.menu(docs,cfg,d).n;return a.r===b.r&&!a.no&&!b.no&&L.add(d,-1)>=cfg.start};
/* Carne o pescado congelado que hace falta mañana */
L.thaw=(docs,cfg,date,today)=>{
  const t=L.add(date,1),mon=L.mon(t),part=cfg.shops==2&&L.dow(t)>3?2:1,ps=all(docs,'p-').filter(p=>p.w===`c-${mon}-${part}`&&p.items);
  if(!ps.length||!cfg.freezer)return[];const buy=L.iso(new Date(ps[0].done)),o=[];
  const m=L.day(docs,cfg,t,today).sl.filter(x=>!(x.s==='n'&&L.leftover(docs,cfg,t))),nx=L.add(t,1);if(L.leftover(docs,cfg,nx)){const e=L.day(docs,cfg,nx,today).sl.find(x=>x.s==='n');m.push({...e,s:'c'})}
  m.forEach(x=>{if(x.no||x.ok)return;for(const i in x.amt)if(F.ING[i].z&&L.diff(buy,t)>F.ING[i].d&&ps.some(p=>p.items[i])){const y=o.find(z=>z.i===i&&z.s===x.s);y?y.g+=x.amt[i].all:o.push({i,g:x.amt[i].all,s:x.s})}});
  return o;
};
const RAW={L:150,R3:150,A:100,P:50,T:50,R2:50,R1:0,H:0,VT:0,VL:0,REC:-150};
L.dayTarget=(docs,cfg,date,today,wk)=>{
  const k=L.kcal(docs,cfg,today),t=L.tpl(cfg),mean=(t.reduce((s,x)=>s+RAW[x],0)-200*(7-t.length))/7;
  const w=wk||L.week(docs,cfg,L.mon(date),today),o=w[L.dow(date)],type=o.type&&(o.state==='plan'||o.state==='done')?o.type:null;
  // los kilómetros de más se comen: unas 60 kcal por kilómetro por encima de lo que ya cuenta el plan
  let ex=0;if(type&&T.SES[type].r){const done=(o.done||[]).find(s=>s.run?.km),pw=L.planWeek(docs,cfg,L.mon(date),today),km=done?done.run.km:L.km(L.segs(type,pw,cfg,o.cx.mode==='suave'||o.cx.short?.7:1,type==='R3'?L.larga(docs,cfg,date,pw):0));ex=Math.max(0,km-(type==='R3'?5:4))*60}
  return{kcal:Math.round(Math.max(10*k.w+6.25*cfg.height-5*cfg.age+5,k.base+(type?RAW[type]??0:-200)+ex-mean)/50)*50,prot:k.prot,type};
};
/* Cuándo llegas a la meta: con tu ritmo real si hay datos, si no a medio kilo por semana desde el inicio */
L.eta=(docs,cfg,today)=>{
  const w=L.weight(docs,cfg,today),t=L.trend(docs);if(w<=cfg.goal)return null;
  const real=t&&t.wk<-.1,wk=(w-cfg.goal)/(real?-t.wk:.5);if(wk>104)return null;
  return{d:L.add(real||today>cfg.start?today:cfg.start,Math.round(wk*7)),real};
};
L.advice=(docs,cfg)=>{
  const t=L.trend(docs);if(!t)return null;
  const w=L.weight(docs,cfg);
  if(w<=cfg.goal)return{t:'Has llegado a tu meta. A partir de aquí toca mantener la comida y seguir subiendo pesos.'};
  if(cfg.adjAt&&L.diff(cfg.adjAt,t.end)<14)return{t:'Cambiaste las calorías hace poco. Dale dos semanas antes de tocar nada más.'};
  if(t.pct<-1)return{t:`Bajas ${L.num(-t.wk,1)} kg por semana. Es demasiado rápido y puedes perder músculo. Come 200 kcal más.`,adj:200};
  if(t.pct>-.2){
    if(t.cm!=null&&t.cm<=-1)return{t:'El peso casi no se mueve, pero la cintura baja. Estás cambiando grasa por músculo. No toques nada.'};
    if(L.kcal(docs,cfg,t.end).base-150<L.kcal(docs,cfg,t.end).maint*.85)return{t:'El peso lleva dos semanas casi parado, y comer menos ya no toca. Anda 25 minutos más al día.'};
    return{t:'El peso lleva dos semanas casi parado. Quita 150 kcal al día (unos 40 g de arroz en seco) o anda 25 minutos más.',adj:-150};
  }
  return{t:`Bajas ${L.num(-t.wk,1)} kg por semana. Es el ritmo bueno para perder grasa sin perder músculo.`,ok:1};
};

/* ---------- comida ---------- */
L.mac=(ings)=>{let k=0,p=0,c=0;for(const i in ings){const g=F.ING[i],f=g.un==='ud'?ings[i]:ings[i]/100;k+=g.k*f;p+=g.p*f;if(g.c)c+=g.k*f}return{k,p,c}};
/* Ingredientes que no puede o no quiere comer, y recetas que le valen */
L.veto=cfg=>{const o=new Set();(cfg.no||[]).forEach(x=>F.ALE[x]?F.ALE[x][1].forEach(i=>o.add(i)):o.add(x));return o};
L.vale=(r,cfg,v)=>{const q=v||L.veto(cfg);return!q.size||!Object.keys(F.REC[r].i).some(i=>q.has(i))};
/* Si la receta del menú lleva algo que no come, entra la más parecida en calorías entre las que valen, y va rotando */
const sirve=(r,s,date,cfg)=>{const v=L.veto(cfg);if(!v.size||(F.REC[r]&&L.vale(r,cfg,v)))return r;const k=L.mac((F.REC[r]||F.REC.arroz3).i).k,l=Object.keys(F.REC).filter(x=>F.REC[x].w.includes(s)&&L.vale(x,cfg,v)).sort((a,b)=>Math.abs(L.mac(F.REC[a].i).k-k)-Math.abs(L.mac(F.REC[b].i).k-k)).slice(0,4);return l.length?l[Math.abs(L.diff('2027-01-11',date))%l.length]:null};
L.menuIdx=date=>{const w=Math.floor(L.diff('2027-01-11',L.mon(date))/7);return((w%4)+4)%4};
/* De viaje no se cocina en casa: el día que sales, desde la comida; el que vuelves, hasta la cena */
const fuera=(docs,d,s)=>{const v=L.trip(docs,d);if(!v)return 0;if(v.a===v.b)return s==='c'||s==='s'?1:0;if(d===v.a)return s==='d'?0:1;if(d===v.b)return s==='n'?0:1;return 1};
L.menu=(docs,cfg,date)=>{
  const def=F.MENU[L.menuIdx(date)][L.dow(date)],m=docs['m-'+date]||{},o={};
  F.SORD.forEach(s=>{const x=(m.sl||{})[s]||{};const r0=x.r&&F.REC[x.r]?x.r:def[F.SIX[s]],r1=sirve(r0,s,date,cfg);o[s]={s,r:r1||r0,...(r1?{}:{nada:1}),q:x.q||(cfg.two[s]?2:1),ok:x.ok||0,no:!r1?1:x.no!=null?x.no:fuera(docs,date,s)}});
  o.extra=m.ex||[];return o;
};
L.factor=(docs,cfg,date,today,wk)=>{
  const m=L.menu(docs,cfg,date),t=L.dayTarget(docs,cfg,date,today,wk);let k=0,c=0;
  F.SORD.forEach(s=>{if(m[s].no)return;const a=L.mac(F.REC[m[s].r].i);k+=a.k;c+=a.c});
  if(!c)return 1;
  return Math.min(1.5,Math.max(.7,(t.kcal-(k-c))/c));
};
/* Gramos de una comida: tu ración (hidratos ajustados al día) y la de la otra persona */
L.amt=(r,f,q,cfg)=>{
  const o={};for(const i in F.REC[r].i){const g=F.ING[i],b=F.REC[r].i[i];let me=b;if(g.c)me=Math.round(b*f/5)*5;
    let ot=q>1?b*(cfg.other||1):0;if(g.un==='ud')ot=Math.round(ot);o[i]={me,ot,all:me+ot}}
  return o;
};
L.day=(docs,cfg,date,today,wk)=>{
  const m=L.menu(docs,cfg,date),f=L.factor(docs,cfg,date,today,wk),t=L.dayTarget(docs,cfg,date,today,wk);
  let k=0,p=0,ek=0,ep=0;const sl=F.SORD.map(s=>{const a=L.amt(m[s].r,f,m[s].q,cfg),me={};for(const i in a)me[i]=a[i].me;const c=L.mac(me);
    if(!m[s].no){k+=c.k;p+=c.p;if(m[s].ok){ek+=c.k;ep+=c.p}}return{...m[s],amt:a,k:c.k,p:c.p}});
  m.extra.forEach(x=>{ek+=x.k||0;k+=x.k||0;ep+=x.p||0;p+=x.p||0});
  return{date,sl,f,t,k,p,ek,ep,extra:m.extra};
};
/* Lo que hay en casa = lo comprado menos lo cocinado. Los días pasados cuentan como cocinados salvo que digas que no. */
L.stock=(docs,cfg,today,upto)=>{
  const ev=[],base=(docs.stock||{}).q||{};
  const ps=all(docs,'p-').filter(p=>p.items);ps.forEach((p,n)=>{const wm=/^c-(\d{4}-\d\d-\d\d)-(\d)$/.exec(p.w||''),ws=wm?L.date(L.add(wm[1],L.window(cfg,wm[1],wm[2])[0])).getTime()-432e5:0;
    for(const i in p.items){ev.push([base[i]&&base[i].at>p.done?p.done:Math.max(p.done,ws),i,p.items[i]]);
    // lo fresco que sobra se da por perdido antes de la compra siguiente
    const G=F.ING[i],life=G.q?6.9:G.z&&!cfg.freezer?G.d+1:0;if(life){const at=p.done+life*864e5,end=L.date(upto&&upto>today?upto:today).getTime()+(upto?432e5:0);if(at<=end&&!ps.slice(n+1).some(z=>z.items[i]&&z.done<at))ev.push([at,i,0,'set'])}}});
  const buys=ps.map(p=>p.done);
  const from=Math.min(...buys,...Object.values(base).map(b=>b.at||Infinity));
  if(Number.isFinite(from)){
    let d=L.iso(new Date(from)),n=0;const cache={};if(d<cfg.start)d=cfg.start;
    while(d<=(upto&&upto>today?upto:today)&&n++<150){
      const w=cache[L.mon(d)]||(cache[L.mon(d)]=L.week(docs,cfg,L.mon(d),today));
      const D=L.day(docs,cfg,d,today,w),hrs={d:9,c:14,s:18,n:21};
      D.sl.forEach(x=>{if(x.no)return;if(d>=today&&!x.ok&&!(upto&&d<=upto))return;
        const at=x.ok||(L.date(d).getTime()+(hrs[x.s]-12)*36e5);
        for(const i in x.amt)ev.push([at,i,-x.amt[i].all])});
      d=L.add(d,1);
    }
  }
  for(const i in base)ev.push([base[i].at,i,base[i].g,'set']);
  ev.sort((a,b)=>a[0]-b[0]);
  const q={};ev.forEach(([t,i,g,set])=>{q[i]=set?g:Math.max(0,(q[i]||0)+g)});
  return q;
};
/* Lo fresco de la última compra que conviene gastar ya */
L.old=(docs,cfg,today)=>{const o={};all(docs,'p-').filter(p=>p.items).forEach(p=>{for(const i in p.items){const n=L.diff(L.iso(new Date(p.done)),today);if(F.ING[i].q&&n>=4&&n<7)o[i]=7-n;else if(F.ING[i].q&&n<4)delete o[i]}});return o};
/* Antes de un viaje: lo fresco que se quedaría en casa */
L.leave=(docs,cfg,today)=>{
  const v=L.trips(docs).find(x=>x.a>=today&&L.diff(today,x.a)<=3);if(!v||(v.b&&L.diff(v.a,v.b)<2))return null;
  const st=L.stock(docs,cfg,today,v.a>today?L.add(v.a,-1):null),o=[];
  for(const i in st){const G=F.ING[i];if(!G||st[i]<(G.un==='ud'?1:40)||!(G.q||G.z||G.s==='nevera'||G.s==='pan'||i==='platano'))continue;o.push({i,g:st[i],ice:!!(cfg.freezer&&(G.z||G.s==='pan'||i==='platano')),long:i==='huevo'||i==='duro'})}
  return{v,l:o.filter(x=>!x.long)};
};
L.window=(cfg,mon,part)=>cfg.shops==2?(part==2?[4,6]:[0,3]):[0,6];
/* Días de esa semana en los que comes algo en casa */
L.casa=(docs,cfg,mon,part)=>{const[a,b]=L.window(cfg,mon,part||1),o=[];for(let i=a;i<=b;i++){const d=L.add(mon,i),m=L.menu(docs,cfg,d);if(F.SORD.some(s=>!m[s].no))o.push(d)}return o};
/* El día de antes de empezar la semana; si vuelves de un viaje entre medias, el día que vuelves */
L.diaCompra=(docs,cfg,mon,part)=>{const d0=part==2?L.add(mon,3):L.add(mon,-1),f=L.casa(docs,cfg,mon,part).find(d=>!L.trip(docs,d)||L.trip(docs,d).b===d)||L.casa(docs,cfg,mon,part)[0];if(!f)return d0;const v=L.trips(docs).filter(x=>x.b&&x.b>=d0&&x.b<=f&&x.a<=f).pop();return v?v.b:d0};
L.shop=(docs,cfg,mon,part,today)=>{
  const id=`c-${mon}-${part}`,doc=docs[id]&&!docs[id].del?docs[id]:{},[a,b]=L.window(cfg,mon,part);
  const bought=all(docs,'p-').filter(p=>p.w===id&&p.items),plan=L.diaCompra(docs,cfg,mon,part),buy=bought.length?L.iso(new Date(bought[0].done)):plan<today?today:plan;
  const have=L.stock(docs,cfg,today,L.add(mon,a)>today?L.add(mon,a-1):null),need={},use={},wk=L.week(docs,cfg,mon,today),rs=new Set();
  for(let i=a;i<=b;i++){const d=L.add(mon,i);if(d<today)continue;
    const D=L.day(docs,cfg,d,today,wk);
    const lo=L.leftover(docs,cfg,d);
    D.sl.forEach(x=>{if(x.no||x.ok)return;rs.add(x.r);const cd=x.s==='n'&&lo?L.add(d,-1):d;for(const g in x.amt){need[g]=(need[g]||0)+x.amt[g].all;(use[g]=use[g]||[]).push({d,cd,s:x.s,r:x.r,g:x.amt[g].all})}})}
  const pk=(cfg.pack||{}),items=[],home=[],pantry=[];
  for(const g in need){
    const G=F.ING[g],u=pk[g]||G.u,h=have[g]||0,miss=Math.max(0,need[g]-h);
    if(G.b){pantry.push({g,need:need[g],have:h,use:use[g]});continue}
    const tol=G.un==='ud'?.01:.1,packs=miss/u<=tol?0:Math.max(1,Math.ceil(miss/u-tol));
    const it={g,need:need[g],have:h,miss,packs,u,use:use[g],left:Math.max(0,h+packs*u-need[g]),in:(doc.cart||{})[g]||(docs['x-'+g]||{}).w===id?1:0,eur:(docs['x-'+g]||{}).eur||0};
    if(G.z){const late=use[g].filter(x=>L.diff(buy,x.cd)>G.d);if(late.length)it.freeze=late;it.fz=late.reduce((a,x)=>a+x.g,0)+(it.left>40?it.left:0)}
    (packs?items:home).push(it);
  }
  const ord=Object.keys(F.SEC);items.sort((x,y)=>ord.indexOf(F.ING[x.g].s)-ord.indexOf(F.ING[y.g].s)||F.ING[x.g].n.localeCompare(F.ING[y.g].n));
  return{id,doc,buy,casa:L.casa(docs,cfg,mon,part),bought,items,home,pantry,cfg,total:L.total(items),extra:(doc.extra||[]).concat(all(docs,'y-').filter(y=>y.w===id)),recipes:rs,have,from:L.add(mon,a),to:L.add(mon,b)};
};
/* Lo que cuesta la lista, solo con los precios que ha metido él */
L.total=items=>{const p=items.filter(x=>x.eur);return{eur:Math.round(p.reduce((a,x)=>a+x.eur*x.packs,0)*100)/100,con:p.length,sin:items.length-p.length}};
/* Qué te falta para una receta contando lo que hay o sobra */
L.missing=(r,left,q)=>{const o=[];for(const i in F.REC[r].i){const G=F.ING[i];if(G.b)continue;const n=F.REC[r].i[i]*(q||1);if((left[i]||0)<n*.85)o.push(i)}return o};
L.ideas=(shop,n=3)=>{
  const left={...shop.have};shop.home.concat(shop.items).forEach(x=>{left[x.g]=Math.max(0,x.left)});
  return Object.keys(F.REC).filter(r=>/[cn]/.test(F.REC[r].w)&&!shop.recipes.has(r)&&L.vale(r,shop.cfg||{})).map(r=>{const m=L.missing(r,left,1);const have=Object.keys(F.REC[r].i).filter(i=>!F.ING[i].b&&!m.includes(i));return{r,m,have}})
    .filter(x=>x.have.length>=2).sort((a,b)=>a.m.length-b.m.length||b.have.length-a.have.length).slice(0,n);
};
L.qty=(g,v)=>{const G=F.ING[g];if(G.un==='ud')return Math.round(v)+(G.un1?'':'');if(G.un==='ml')return v>=1000?L.num(v/1000,1)+' l':Math.round(v)+' ml';return v>=1000?L.num(v/1000,2)+' kg':Math.round(v)+' g'};

/* ---------- motivación ---------- */
const rm=(k,r)=>r<=1?k:k*(1+r/30);
/* Máximo estimado (Epley). Por encima de 10 repeticiones no es fiable y no se enseña */
L.rm1=(k,r)=>!(k>0)||!(r>=1)||r>10?null:rm(k,r);
/* Series de una lista de ejercicios por músculo: el principal cuenta 1 y los que ayudan, media */
L.porMusculo=(l,n)=>{const o={};l.forEach(x=>{const e=T.EX[x.id],q=n(x);if(!q)return;o[e.m]=(o[e.m]||0)+q;(e.m2||[]).forEach(m=>{o[m]=(o[m]||0)+q/2})});return o};
L.lift=(docs,id)=>{const o=[];L.doneList(docs).forEach(s=>(s.x||[]).forEach(x=>{if(x.id!==id||(x.v||0)!==0||L.wk(s.w||1).s<0||s.soft)return;const st=setsDone(x).filter(y=>y.k);if(st.length){const b=st.reduce((a,y)=>rm(y.k,y.r||1)>rm(a.k,a.r||1)?y:a);o.push({d:s.d,k:b.k,r:b.r,e:L.rm1(b.k,b.r||1)})}}));return o};
L.prs=(docs,s)=>{const o=[];(s.x||[]).forEach(x=>{const st=setsDone(x).filter(y=>y.k);if(!st.length)return;const now=Math.max(...st.map(y=>rm(y.k,y.r||1)));let old=0;L.doneList(docs).forEach(z=>{if(z.id===s.id||z.d>s.d)return;(z.x||[]).forEach(a=>{if(a.id===x.id&&(a.v||0)===(x.v||0))setsDone(a).forEach(y=>{if(y.k)old=Math.max(old,rm(y.k,y.r||1))})})});
  if(old&&now>old*1.001){const b=st.reduce((a,y)=>rm(y.k,y.r||1)>rm(a.k,a.r||1)?y:a);o.push({id:x.id,v:x.v,k:b.k,r:b.r})}});return o};
L.vol=s=>(s.x||[]).reduce((a,x)=>a+(T.EX[x.id]?.t?0:setsDone(x).reduce((b,y)=>b+(y.k||0)*(y.r||0),0)),0);
L.burn=(s,kg)=>{let k=0;if(s.run?.km)k+=s.run.km*kg;const n=(s.x||[]).reduce((a,x)=>a+setsDone(x).length,0);k+=n*2.6/60*4*kg;return Math.round(k/10)*10};
L.streak=(docs,cfg,today)=>{
  let m=L.mon(today),c=L.info(docs,cfg,m).ok?1:0;m=L.add(m,-7);
  while(m>=L.mon(cfg.start)){const f=L.info(docs,cfg,m);if(f.ok)c++;else if(!f.pause)break;m=L.add(m,-7)}return c;
};
L.stats=(docs,cfg,today)=>{
  const s=L.doneList(docs),km=s.reduce((a,x)=>a+(x.run?.km||0),0),vol=s.reduce((a,x)=>a+L.vol(x),0),b=L.body(docs);
  const kg=b.filter(x=>x.kg),cm=b.filter(x=>x.cm);let full=0;
  for(let m=L.mon(cfg.start);m<=L.mon(today);m=L.add(m,7))if(L.info(docs,cfg,m).full)full++;
  let best=0,run=0,cur=0;for(let m=L.mon(cfg.start);m<=L.mon(today);m=L.add(m,7)){const f=L.info(docs,cfg,m);if(f.ok){cur++;best=Math.max(best,cur)}else if(m<L.mon(today)&&!f.pause)cur=0}
  s.forEach(x=>{run=Math.max(run,x.run?.min||0)});
  const top=id=>Math.max(0,...L.lift(docs,id).map(x=>x.k));
  const first=id=>L.lift(docs,id)[0]?.k||0;
  return{n:s.length,km,vol,full,best,run,runk:Math.round(Math.max(0,...s.map(x=>x.run?.km||0))*10+.01)/10,sub:s.some(x=>x.run?.km>=9.9&&x.run.min/x.run.km*10<60)?1:0,lost:kg.length?Math.max(0,(cfg.w0)-L.weight(docs,cfg)):0,cm:cm.length>1?Math.max(0,cm[0].cm-cm[cm.length-1].cm):0,top,first,pr:s.reduce((a,x)=>a+(x.pr||0),0),cook:all(docs,'m-').reduce((a,m)=>a+Object.values(m.sl||{}).filter(x=>x.ok).length,0)};
};
/* Retos: uno por semana, sacado de lo que toca esa semana */
const RETOS=['km','core','menu','todo','rec','opt','peso'];
L.reto=(docs,cfg,mon,today)=>{
  const nf=L.info(docs,cfg,mon);if(nf.out>=3){const v=L.sessions(docs).filter(s=>s.done&&s.d>=mon&&s.d<=L.add(mon,6)&&L.trip(docs,s.d)).length;return{t:'Muévete 2 días estando fuera',g:2,v,ok:v>=2}}
  const i=Math.max(0,Math.round(L.diff(L.mon(cfg.start),mon)/7)),k=RETOS[i%RETOS.length],s=L.weekDone(docs,mon),tpl=L.tpl(cfg),w=L.planWeek(docs,cfg,mon,today||mon),end=L.add(mon,6);
  const cnt=f=>s.reduce((a,x)=>a+f(x),0);let t,g,v;
  if(k==='km'){g=Math.max(5,Math.floor(tpl.filter(x=>T.SES[x].r).reduce((a,x)=>a+L.km(L.segs(x,w,cfg,1,x==='R3'?L.larga(docs,cfg,mon,w):0)),0)));t=`Corre ${g} km`;v=cnt(x=>x.run?.km||0)}
  else if(k==='core'){g=10;t='Haz 10 series de abdomen';v=cnt(x=>(x.x||[]).filter(e=>T.EX[e.id].m==='core').reduce((a,e)=>a+setsDone(e).length,0))}
  else if(k==='menu'){g=12;t='Cumple 12 comidas del menú';v=0;for(let d=mon;d<=end;d=L.add(d,1))v+=Object.values((docs['m-'+d]||{}).sl||{}).filter(x=>x.ok).length}
  else if(k==='todo'){g=Math.max(2,nf.g);t=`Haz los ${g} entrenos`;v=s.length}
  else if(k==='rec'){g=3;t='Bate 3 récords';v=cnt(x=>x.pr||0)}
  else if(k==='opt'){g=2;t='Haz lo opcional 2 días';v=s.filter(x=>(x.x||[]).some(e=>e.g==='o'&&setsDone(e).length)).length}
  else{g=2;t='Pésate 2 días';v=L.body(docs).filter(b=>b.d>=mon&&b.d<=end&&b.kg).length}
  return{t,g,v,ok:v>=g-.001};
};
/* Adónde llegas en 12 semanas: dónde estás ahora y dónde acaba el plan */
L.metas=(docs,cfg,today)=>{
  const run=L.maxRun(docs,L.add(today,1),400)||0,o=[],w=L.weight(docs,cfg,today),r10=L.doneList(docs).filter(s=>s.run?.km>=9.9).map(s=>s.run.min/s.run.km*10).sort((a,b)=>a-b)[0];
  const tope=medio(cfg.fondo*2);o.push({k:'larga',n:'Tirada larga',de:cfg.fondo,v:Math.max(run,cfg.fondo),a:tope,u:'km'});
  // sin 10 km corridos, se calcula con la fórmula de Riegel a partir de tu mejor carrera
  const rie=(m,km)=>m*(10/km)**1.06,ini=Math.round(rie(cfg.fondo/9*60,cfg.fondo)),es=Math.min(ini,...L.doneList(docs).filter(s=>s.run?.km>=3).map(s=>Math.round(rie(s.run.min,s.run.km))));
  o.push({k:'diez',n:'10 km',de:ini,v:r10?Math.min(Math.round(r10),ini):es,a:59,u:'min',est:!r10});
  o.push({k:'peso',n:'Peso',de:cfg.w0,v:w,a:cfg.goal,u:'kg'});
  ['banca','senta'].forEach(i=>{const l=L.lift(docs,i);if(l.length){const a=l[0].k,b=l.reduce((p,q)=>q.k>p.k?q:p).k;o.push({k:i,n:T.EX[i].n,de:a,v:b,a:medio(Math.ceil(a*1.25/2.5)*2.5),u:'kg'})}});
  return o.map(x=>({...x,f:x.de===x.a?1:Math.max(0,Math.min(1,(x.v-x.de)/(x.a-x.de)))}));
};
/* Los próximos días en corto: es lo que leen el widget del móvil y el seguimiento, que no tienen la app abierta */
L.resumen=(docs,cfg,today,n=14)=>{
  const d0=today<cfg.start?cfg.start:today,dias=[];
  for(let i=0;i<n;i++){
    const d=L.add(d0,i),o=L.week(docs,cfg,L.mon(d),today)[L.dow(d)],m=L.menu(docs,cfg,d),v=o.cx.trip,ty=o.done.length?(o.done.find(s=>!T.SES[s.t].rec)||o.done[0]).t:o.state==='plan'?o.type:null,s=ty&&!o.done.length?L.build(docs,cfg,ty,d,today):null;
    const que=ty?T.SES[ty].n:o.state==='trip'?('Viaje'+(v&&v.n?' a '+v.n:'')).slice(0,20).trim():o.state==='rec'?'Recupera de anoche':o.state==='malo'?'Reposo, a curarte':'Día libre, descansa';
    const cu=s?(T.SES[ty].r?L.num(s.lk&&!s.cut?s.lk:Math.round(L.km(L.segs(s.t,s.w,cfg,s.cut,s.lk))*10)/10,1)+' km':L.mins(s,cfg).main+' minutos'):'';
    dias.push({d,tipo:ty||o.state,que,cuanto:cu,hora:s&&!o.opt?L.hour(cfg,d):'',come:F.SORD.map(k=>m[k].no?'':F.CORTO[m[k].r]||F.REC[m[k].r].n)});
  }
  /* Semana pasada y esta, con lo hecho y lo que falta: solo lo lee el seguimiento */
  const EST={done:'hecho',plan:'pendiente',miss:'perdido',trip:'viaje',malo:'malo',rec:'recuperar',skip:'no puede',rest:'libre'},mon=L.mon(today);
  const semana=[L.add(mon,-7),mon].flatMap(m=>L.week(docs,cfg,m,today)).filter(o=>o.date>=cfg.start).map(o=>({d:o.date,que:o.type?T.SES[o.type].n:'',estado:o.opt&&o.state==='plan'?'opcional':EST[o.state]||o.state}));
  return{inicio:cfg.start,dias,semana};
};
/* Puntos y niveles */
const NIV=['Calentando','En marcha','Constante','Duro','Fondista','Fuerte','Híbrido','Imparable','Veterano','A tope','Élite','Leyenda'];
const lim=n=>125*(n-1)*(n+2);
L.level=(docs,cfg,today)=>{
  let p=0;L.doneList(docs).forEach(s=>{p+=100+(s.run?.km||0)*10+Math.min(5,s.pr||0)*15});
  p+=40*L.sessions(docs).filter(s=>s.done&&T.SES[s.t]?.rec).length;
  all(docs,'m-').forEach(m=>{p+=5*Object.values(m.sl||{}).filter(x=>x.ok).length});p+=10*L.body(docs).length;
  for(let m=L.mon(cfg.start);m<=L.mon(today);m=L.add(m,7)){if(L.info(docs,cfg,m).full)p+=150;if(L.reto(docs,cfg,m,today).ok)p+=200}
  let n=1;while(p>=lim(n+1))n++;
  return{n,name:NIV[Math.min(n,NIV.length)-1],p:Math.round(p),from:lim(n),to:lim(n+1)};
};
/* Resumen de un mes, AAAA-MM */
L.month=(docs,cfg,ym)=>{
  const s=L.doneList(docs).filter(x=>x.d.slice(0,7)===ym),b=L.body(docs).filter(x=>x.kg&&x.d.slice(0,7)===ym),cnt={};
  s.forEach(x=>(x.x||[]).forEach(e=>{const n=setsDone(e).length;if(n)cnt[T.EX[e.id].m]=(cnt[T.EX[e.id].m]||0)+n}));
  let best=null;['banca','senta','rumano','remo','jalon'].forEach(id=>{const l=L.lift(docs,id);const inn=l.filter(x=>x.d.slice(0,7)===ym);if(!inn.length)return;const pre=l.filter(x=>x.d.slice(0,7)<ym).pop()||inn[0],z=inn[inn.length-1],up=z.k-pre.k;if(up>0&&(!best||up>best.up))best={id,up,k:z.k}});
  return{n:s.length,km:s.reduce((a,x)=>a+(x.run?.km||0),0),vol:s.reduce((a,x)=>a+L.vol(x),0),pr:s.reduce((a,x)=>a+(x.pr||0),0),burn:s.reduce((a,x)=>a+L.burn(x,L.weight(docs,cfg)),0),
    cook:all(docs,'m-').filter(m=>m.id.slice(2,9)===ym).reduce((a,m)=>a+Object.values(m.sl||{}).filter(x=>x.ok).length,0),dkg:b.length>1?b[b.length-1].kg-b[0].kg:null,eur:all(docs,'p-').filter(p=>p.eur&&p.d.slice(0,7)===ym).reduce((a,p)=>a+p.eur,0),mus:cnt,best};
};
/* Minutos que pide un paso de receta */
const NUM={un:1,dos:2,tres:3,cinco:5};
L.stepMin=t=>{const o=[];const re=/(\d+)(?: o (\d+))? min(?:utos?)?|\b(un|dos|tres|cinco) minutos?\b/gi;let m;while(m=re.exec(t))o.push(m[3]?NUM[m[3].toLowerCase()]:+(m[2]||m[1]));return[...new Set(o)].filter(x=>x>0&&x<=60)};
/* Viajes ya empezados con lo que se movió en cada uno */
L.sellos=(docs,today)=>L.trips(docs).filter(v=>v.a<=today).map(v=>{const s=L.doneList(docs).filter(x=>x.d>=v.a&&(!v.b||x.d<=v.b));return{...v,ses:s.length,km:s.reduce((a,x)=>a+(x.run?.km||0),0)}});
/* ¿Te está costando salir? Entrenos por semana con y sin noches fuera */
L.balance=(docs,cfg,today)=>{const a=[],b=[];let bien=0;for(let m=L.firstMon(cfg);m<L.mon(today);m=L.add(m,7)){const f=L.info(docs,cfg,m);if(f.pause||f.out>=3)continue;(f.party?a:b).push(f.done);if(f.party&&f.ok)bien++}const md=x=>x.length?x.reduce((p,q)=>p+q,0)/x.length:0;return{con:md(a),sin:md(b),na:a.length,nb:b.length,bien}};
L.medals=(docs,cfg,today)=>{
  const ve=L.sellos(docs,today),vuelta=L.trips(docs).filter(v=>v.b&&v.b<today&&L.diff(v.a,v.b)>=3&&L.doneList(docs).some(s=>s.d>v.b&&L.diff(v.b,s.d)<=3)).length,eq=L.balance(docs,cfg,today).bien;
  const s=L.stats(docs,cfg,today),up=id=>s.top(id)-s.first(id);
  return[
   ['1','Primer entreno','Termina una sesión',s.n,1],
   ['5','Semana entera','Haz todas las sesiones de una semana',s.full,1],
   ['10','Diez entrenos','Llega a 10 sesiones',s.n,10],
   ['+5','Banca arriba','Sube 5 kg en press de banca',up('banca'),5],
   ['4','Un mes sin fallar','4 semanas seguidas cumpliendo',s.best,4],
   ['25','Veinticinco','Llega a 25 sesiones',s.n,25],
   ['50','50 km','Suma 50 km corriendo',s.km,50],
   ['−2','Dos kilos menos','Baja 2 kg de media',s.lost,2],
   ['+20','Pierna fuerte','Sube 20 kg en sentadilla',up('senta'),20],
   ['60′','Una hora corriendo','Corre 60 minutos seguidos',s.run,60],
   ['30','Cocinillas','Marca 30 comidas del menú',s.cook,30],
   ['−4','Cintura','Pierde 4 cm de cintura',s.cm,4],
   ['100','100 km','Suma 100 km corriendo',s.km,100],
   ['50','Medio centenar','Llega a 50 sesiones',s.n,50],
   ['12','Plan completo','12 semanas seguidas cumpliendo',s.best,12],
   ['3','Viajero','Entrena en 3 viajes distintos',ve.filter(v=>v.ses).length,3],
   ['+1','Buena vuelta','Entrena en los 3 días siguientes a un viaje largo',vuelta,1],
   ['=','Equilibrio','4 semanas saliendo y cumpliendo',eq,4],
   ['10','Diez kilómetros','Corre 10 km seguidos',s.runk>=9.9?Math.max(10,s.runk):s.runk,10],
   ['<60','Menos de una hora','Baja de 60 minutos en 10 km',s.sub,1],
   ['14','Catorce','Haz una tirada de 14 km',s.runk>=13.8?Math.max(14,s.runk):s.runk,14]
  ].map(([b,n,q,v,g],i)=>({i,b,n,q,v,g,ok:v>=g}));
};
root.L=L;if(N)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
