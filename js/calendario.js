/* Calendario: aquí se ponen los viajes, las fiestas y los exámenes. Todo lo demás se ordena a partir de esto. */
const mesDe=d=>d.slice(0,7),mesMas=(m,n)=>{const[y,x]=m.split('-').map(Number),d=new Date(y,x-1+n,1);return L.iso(d).slice(0,7)};
const APA={cal:[['mes','Mes'],['plan','Las 12 semanas']],comida:[['menu','Menú'],['recetas','Recetas']],compra:[['lista','Lista'],['casa','En casa'],['gasto','Gastos']],progreso:[['res','Resumen'],['cuerpo','Cuerpo'],['marcas','Marcas'],['med','Medallas']]};
const apa=t=>{const k=(ui.ap||{})[t];return APA[t].some(x=>x[0]===k)?k:APA[t][0][0]};
/* Todas las pestañas llevan los apartados en el mismo sitio y con la misma forma */
const apas=t=>`<div class="wrap"><div class="apa" role="tablist">${APA[t].map(([k,n])=>`<button role="tab" data-a="apa" data-v="${k}" aria-selected="${apa(t)===k}">${n}</button>`).join('')}</div></div>`;
const calD=()=>ui.cd||(today()<C().start?C().start:today());
function vCal(){return apas('cal')+(apa('cal')==='mes'?vMes():vPlan())}
function vMes(){
  const c=C(),t=today(),d=calD(),m=ui.mes||mesDe(d),p=m+'-01',ini=L.mon(p),fin=L.add(mesMas(m,1)+'-01',-1),n=Math.round((L.diff(ini,L.mon(fin))+7)/7),R=ui.rg;
  const evs=L.all(D(),'v-').filter(v=>v.k!=='malo'||v.b),sem=[...Array(n)].map((_,i)=>L.add(ini,i*7));
  const fila=mon=>{
    const w=L.week(D(),c,mon,t),fi=L.add(mon,6),sh=mon>=L.mon(c.start)&&mon>=L.add(L.mon(t),-7)?L.diaCompra(D(),c,mon,1):null,sh2=L.diaCompra(D(),c,L.add(mon,7),1),hayS=x=>L.casa(D(),c,x,1).length>1,hecho=x=>L.all(D(),'p-').some(y=>y.items&&y.w===`c-${x}-1`);
    const buy=new Set();if(sh&&sh>=mon&&sh>=t&&hayS(mon)&&!hecho(mon))buy.add(sh);if(L.add(mon,7)>=L.mon(c.start)&&sh2<=fi&&sh2>=t&&hayS(L.add(mon,7))&&!hecho(L.add(mon,7)))buy.add(sh2);
    const cel=w.map(o=>{const x=dia(o),dentro=mesDe(o.date)===m,ty=o.done.length?(o.done.find(s=>!SES[s.t].rec)||o.done[0]).t:o.state==='plan'?o.type:null,rg=R&&o.date===R.a,cx=o.cx;
      const mk=ty&&!SES[ty].rec&&!(o.opt&&!o.done.length)?`<i class="cdi ${TC[ty]} ${o.done.length?'on':''}">${o.done.length?ico('ok'):''}</i>`:o.state==='rec'?'<i class="cdi rec"></i>':o.state==='malo'?'<i class="cdi malo"></i>':'';
      return`<button data-a="cd" data-v="${o.date}" class="${dentro?'':'fue'} ${o.date===t?'hoy':''} ${rg?'ini':''}" aria-pressed="${o.date===d&&!R}" aria-label="${L.long(o.date)}: ${h(x.n)}${cx.party?', sales':''}${buy.has(o.date)?', compra':''}"><b>${L.date(o.date).getDate()}</b>${mk}<span class="cic">${buy.has(o.date)?ico('compra'):''}${cx.party?'<em></em>':''}</span></button>`}).join('');
    const ban=evs.filter(v=>v.a<=fi&&(v.b||v.a)>=mon).map((v,k)=>{const a=Math.max(0,L.diff(mon,v.a)),b=Math.min(6,L.diff(mon,v.b||v.a));return`<span class="ban ${v.k}" style="left:calc(${a}/7*100% + ${v.a>=mon?3:0}px);width:calc(${b-a+1}/7*100% - ${(v.a>=mon?3:0)+((v.b||v.a)<=fi?3:0)}px)">${b===a?ico(v.k==='viaje'?'avion':v.k==='exam'?'libro':'termo'):h(v.k==='viaje'?v.n||'Viaje':v.k==='exam'?'Exámenes':'Malo')}</span>`}).join('');
    return`<div class="csem">${cel}${ban}</div>`};
  return`<div class="wrap"><div class="cab"><button class="ico" data-a="mes" data-v="${mesMas(m,-1)}" aria-label="Mes anterior">${ico('izq')}</button><p class="sem">${L.cap(L.MN[+m.slice(5)-1])} ${m.slice(0,4)}</p><button class="ico" data-a="mes" data-v="${mesMas(m,1)}" aria-label="Mes siguiente">${ico('der')}</button></div>
  <div class="cal ${R?'rango':''}"><div class="cdn">${DAY1.map(x=>`<span>${x}</span>`).join('')}</div>${sem.map(fila).join('')}</div>
  ${R?`<div class="ask"><h2>${R.k==='viaje'?'¿Qué día vuelves?':'¿Cuál es el último día?'}</h2><p>${R.k==='viaje'?'Sales':'Empiezas'} ${cuando(R.a)}. Tócalo en el calendario.</p><button class="lk" data-a="rgno">Cancelar</button></div>`:panel(d)}</div>`;
}
/* Lo que pasa ese día, qué puedes ponerle y cómo queda su semana */
function panel(d){
  const c=C(),t=today(),{o,w}=dayInfo(d),x=dia(o),cx=o.cx,mon=L.mon(d),fut=d>=t,e=chkD(d),sk=get('d-'+d)?.skip,nf=L.info(D(),c,mon),nd=w.filter(real).length;
  const B=(a,ic,n,on)=>`<button class="ti ${on?'on':''}" ${a} aria-pressed="${!!on}">${ico(ic)}<span>${n}</span></button>`;
  const s=x.s,det=x.done?sesFacts(s).slice(0,2).map(([a,b])=>`${a} ${b.split(',')[0]}`).join(', '):s?`${L.hour(c,d)}, ${L.mins(s,c).main} min${SES[s.t].r?`, ${kmS(s)} km`:''}`:'';
  const fl=[];
  if(cx.trip)fl.push(['avion','De viaje'+(cx.trip.n?' en '+h(cx.trip.n):''),L.cap(tramo(cx.trip)),`data-a="sheet" data-k="rango" data-r="viaje" data-id="${cx.trip.id}"`]);
  if(cx.exam)fl.push(['libro','Exámenes',L.cap(tramo(cx.exam)),`data-a="sheet" data-k="rango" data-r="exam" data-id="${cx.exam.id}"`]);
  if(cx.party&&fut)fl.push(['nota',cx.party===2?'Sales de fiesta':'Sales tranquilo','El entreno se mueve si hace falta',`data-a="sheet" data-k="noche" data-d="${d}"`]);
  const W=resCompra(mon);
  return`<section class="pan"><h2>${L.cap(L.long(d))}</h2>${s||x.done?`<button class="fil" data-a="ir" data-v="${d}"><i class="pt ${x.c} ${x.done?'on':''}">${x.done?ico('ok'):''}</i><span><b>${SES[s.t].n}</b><small>${det}</small></span>${ico('der')}</button>`:cx.trip?'':`<p class="mut">${o.state==='miss'?SES[o.type].n+', sin hacer':o.state==='rec'?'Recuperar de la noche':o.state==='malo'?'Reposo':d<c.start?'El plan aún no ha empezado':'Descanso'}</p>`}
  ${fl.map(([i,a,b,q])=>`<button class="fil" ${q}><i class="fic">${ico(i)}</i><span><b>${a}</b><small>${b}</small></span>${ico('der')}</button>`).join('')}
  ${fut?`<div class="tis">${B(cx.trip?`data-a="sheet" data-k="rango" data-r="viaje" data-id="${cx.trip.id}"`:`data-a="rgi" data-v="viaje" data-d="${d}"`,'avion','Viaje',cx.trip)}${B(`data-a="sheet" data-k="noche" data-d="${d}"`,'nota','Salgo',cx.party)}${B(cx.exam?`data-a="sheet" data-k="rango" data-r="exam" data-id="${cx.exam.id}"`:`data-a="rgi" data-v="exam" data-d="${d}"`,'libro','Exámenes',cx.exam)}${B(`data-a="nopuedo" data-d="${d}"`,'x','No puedo',sk)}</div>`:''}</section>
  ${L.add(mon,6)>=c.start&&L.add(mon,6)>=t?`<section class="sec"><h2>${mon===L.mon(t)?'Esta semana':'Esa semana'}</h2><button class="fil" data-a="ir" data-v="${d}"><i class="fic">${ico('hoy')}</i><span><b>${nf.pause?'En pausa':`${nf.g} ${nf.g===1?'entreno':'entrenos'}`}</b><small>${nf.pause?'No rompe la racha':`${nd?`${nd} hechos. `:''}${weekTxt(d,c)}`}${w.dropped?.length?`. ${fueraTx(w.dropped)}`:''}</small></span>${ico('der')}</button>${W}</section>`:''}
  ${proximos()}`;
}
/* Días de esa semana que duermes y comes en casa. Si solo queda el día de ida o el de vuelta, cuenta ese */
const enCasa=mon=>{const c=C(),t=today(),l=L.casa(D(),c,mon,1).filter(d=>d>=mon&&d<=L.add(mon,6)&&d>=c.start&&d>=t),s=l.filter(d=>!L.trip(D(),d));return s.length?s:l};
/* La compra de una semana, en una línea: qué día y para cuántos días */
function resCompra(mon){
  const c=C(),t=today(),S=L.shop(D(),c,mon,1,t),nd=enCasa(mon).length;if(!nd)return`<div class="fil"><i class="fic">${ico('compra')}</i><span><b>No hay compra</b><small>Estás fuera toda la semana</small></span></div>`;
  const cerca=L.diff(L.mon(t<c.start?c.start:t),mon)<=7;
  return`<button class="fil" ${cerca?`data-a="acompra" data-v="${mon}"`:'disabled'}><i class="fic">${ico('compra')}</i><span><b>${S.bought.length?'Compra hecha':`Compra ${S.buy<=t?'cuanto antes':cuando(S.buy)}`}</b><small>${S.buy>t&&L.trips(D()).some(v=>v.b===S.buy)?'Al volver, ':''}${pl(S.items.length,'cosa','cosas')} para ${nd===7?'toda la semana':pl(nd,'día en casa','días en casa')}</small></span>${cerca?ico('der'):''}</button>`;
}
function proximos(){
  const t=today(),l=L.all(D(),'v-').filter(v=>(v.k==='viaje'||v.k==='exam')&&(!v.b||v.b>=t)).sort((a,b)=>a.a<b.a?-1:1);
  return l.length?`<section class="sec"><h2>Lo que viene</h2>${l.map(v=>{const n=L.diff(t,v.a);return`<button class="fil" data-a="sheet" data-k="rango" data-r="${v.k}" data-id="${v.id}"><i class="fic ${v.k}">${ico(v.k==='viaje'?'avion':'libro')}</i><span><b>${v.k==='viaje'?h(v.n||'Viaje'):'Exámenes'}</b><small>${L.cap(tramo(v))}</small></span><em>${n<=0?'ahora':n===1?'mañana':`en ${n} días`}</em></button>`}).join('')}<form class="add" data-f="oido" style="margin-top:12px"><input id="oc" autocomplete="off" maxlength="160" enterkeyhint="send" aria-label="Escribe un viaje, una noche o un examen" placeholder="Me voy a Riga del 21 al 24"><button class="btn" aria-label="Añadir">${ico('mas')}</button></form></section>`:`<section class="sec"><h2>Lo que viene</h2><p class="mut">Aún no hay viajes. Toca el día que sales, luego Viaje, y luego el día que vuelves. O escríbelo aquí.</p><form class="add" data-f="oido" style="margin-top:12px"><input id="oc" autocomplete="off" maxlength="160" enterkeyhint="send" aria-label="Escribe un viaje, una noche o un examen" placeholder="Me voy a Riga del 21 al 24"><button class="btn" aria-label="Añadir">${ico('mas')}</button></form></section>`;
}
function vPlan(){
  const c=C(),t=today(),mon=L.mon(t<c.start?c.start:t),pw=L.planWeek(D(),c,mon,t),i12=(pw-1)%12,sel=ui.pw??i12,sk=WK[sel],km=i=>Math.round(c.fondo*WK[i].k*2)/2,mx=Math.max(...WK.map((_,i)=>km(i)));
  const r2=L.segs('R2',sel+1,c),r3=L.segs('R3',sel+1,c),f=r2.filter(x=>x.z===2);
  return`<div class="wrap"><section class="sec pri"><h2>Tirada larga, en km</h2><div class="w12">${WK.map((x,i)=>`<button data-a="pw" data-v="${i}" class="${i<i12?'past':i===i12?'cur':''} ${i===sel?'sel':''}" aria-label="Semana ${i+1}, ${n1(km(i))} km"><b>${n1(km(i))}</b><i style="height:${Math.round(km(i)/mx*110)}px"></i>${i+1}</button>`).join('')}</div></section>
  <section class="sec"><div class="cab" style="margin-top:-14px"><button class="ico" data-a="pw" data-v="${sel-1}" ${sel?'':'disabled'} aria-label="Semana anterior">${ico('izq')}</button><h2 class="sem">Semana ${sel+1}, ${sk.f.toLowerCase()}</h2><button class="ico" data-a="pw" data-v="${sel+1}" ${sel<11?'':'disabled'} aria-label="Semana siguiente">${ico('der')}</button></div><p>${sk.t}</p>
  <div class="fil"><i class="pt verde"></i><span><b>${sk.f==='Prueba'?'Test de 10 km':`${f.length} × ${n1(f[0].min)} min a ${speed(f[0].v,c)}`}</b><small>${n1(L.km(r2))} km en total</small></span></div>
  <div class="fil"><i class="pt verde"></i><span><b>Tirada de ${n1(km(sel))} km</b><small>${sk.ac?`Los últimos ${sk.ac} min, a ${speed(L.segs('R3',sel+1,c).find(x=>x.z===2)?.v||c.easy,c)}`:`A ${speed(c.easy,c)}`}, ${Math.round(r3.reduce((a,x)=>a+x.min,0))} min</small></span></div>
  <div class="fil"><i class="pt rojo"></i><span><b>Tres días de pesas</b><small>${sk.s>0?'Una serie más en lo principal':sk.s<0?'Una serie menos y menos peso':'Series normales'}. Deja ${pl(sk.rir,'repetición','repeticiones')} en la recámara</small></span></div></section>
  <p class="mut" style="margin-top:22px">Pasas de semana con ${Math.ceil(c.days.length*.6)} de ${c.days.length} entrenos. Si no llegas, la repites. Los viajes la dejan en pausa. La tirada nunca sube más de un 10 % sobre tu carrera más larga del último mes, que es lo que evita lesiones.</p></div>`;
}
