/* Hoy: la barra de la semana, el disco del día rodando por el suelo y lo que comes. */
const wkNow=()=>L.week(D(),C(),L.mon(today()),today());
function dayInfo(d){const w=L.week(D(),C(),L.mon(d),today());return{w,o:w[L.dow(d)]}}
const muscles=(list,all)=>{const on={};list.forEach(x=>{const m=EX[x.id].m,v=all?x.sets.length:L.setsDone(x).length;if(v)on[m]=1});return on};
const speed=(v,c)=>c.run==='cinta'?`${n1(v)} km/h`:`${L.pace(v)} min/km`;
function weekTxt(d,c){const w=L.planWeek(D(),c,L.mon(d),today()),k=(w-1)%12+1,cy=L.cyc(w);return`Semana ${k} de 12${cy>1?`, vuelta ${cy}`:''}`}
const titHoy=d=>{const n=L.diff(today(),d);return n===0?'Hoy':n===1?'Mañana':n===-1?'Ayer':L.cap(L.DN[L.dow(d)])+' '+L.date(d).getDate()};
const EFF=['','Me sobró','Justo','Reventado'];
const nomD=(t,x)=>SES[t].n;
/* Kilómetros de una sesión de correr. La tirada larga se dice redonda */
const kmS=s=>n1(s.lk&&!s.cut?s.lk:L.km(L.segs(s.t,s.w,C(),s.cut,s.lk)));
/* Cómo se ve un día: dibujo, qué pone en el centro y qué hace al tocarlo */
function dia(o){
  const c=C(),t=today(),d=o.date,open=o.sessions.find(s=>!s.done),last=o.done[o.done.length-1],x=o.cx,sin=d<c.start;
  if(open){const s=open;return{c:TC[s.t],svg:disco(s.t,{a:SES[s.t].n,b:SES[s.t].r?kmS(s)+' km':L.mins(s,c).main+' min'}),hub:'Seguir',act:`data-a="work" data-v="${s.id}"`,n:SES[s.t].n,s}}
  if(last){const s=last,m=s.run?.km?n1(s.run.km)+' km':L.vol(s)?mil(L.vol(s))+' kg':'hecho';return{c:TC[s.t],svg:disco(s.t,{a:SES[s.t].n,b:m}),hub:ico('ok'),ok:1,act:`data-a="sheet" data-k="dhecho" data-d="${d}"`,n:SES[s.t].n+', hecho',s,done:1}}
  if(o.state==='plan'){const s=L.build(D(),c,o.type,d,t),m=L.mins(s,c);return{c:TC[o.type],svg:disco(o.type,{a:SES[o.type].n,b:SES[o.type].r?kmS(s)+' km':m.main+' min'}),hub:d<=t?'Empezar':'Ver',act:d<=t?`data-a="start" data-v="${o.type}" data-d="${d}"`:`data-a="sheet" data-k="det" data-d="${d}"`,n:SES[o.type].n,s,plan:1}}
  if(o.state==='malo')return{c:'blanco',svg:pastilla('A curarte','Día '+(L.diff(x.sick.a,d)+1)),hub:d===t?'Ya estoy<br>bien':'',dos:1,act:d===t?'data-a="cura"':`data-a="sheet" data-k="dia" data-d="${d}"`,n:'Malo, a descansar'};
  if(o.state==='trip'){const v=x.trip,tot=v.b?L.diff(v.a,v.b)+1:0;return{c:'cielo',svg:ventana(v.n||'De viaje',`Día ${L.diff(v.a,d)+1}${tot?' de '+tot:''}`),hub:'',act:d===t?`data-a="sheet" data-k="pick" data-d="${d}"`:`data-a="sheet" data-k="rango" data-r="viaje" data-id="${v.id}"`,n:'De viaje'+(v.n?' en '+v.n:'')}}
  if(o.state==='rec')return{c:'ama',svg:sol('Recupera'),hub:d<=t?'Pasear':'',act:d<=t?`data-a="start" data-v="REC" data-d="${d}"`:`data-a="sheet" data-k="dia" data-d="${d}"`,n:'Recuperar de anoche'};
  if(o.state==='miss')return{c:'blanco',svg:disco(o.type,{a:SES[o.type].n,b:'sin hacer'}),hub:'Apuntar',miss:1,act:`data-a="sheet" data-k="pick" data-d="${d}"`,n:SES[o.type].n+', sin hacer'};
  if(d===t&&t<c.start){const n=L.diff(t,c.start);return{c:'negro',svg:disco('A',{a:n===1?'Falta 1 día':`Faltan ${n} días`,b:'para empezar'}),hub:'Ver',act:`data-a="day" data-v="${c.start}"`,n:`Faltan ${n} días para empezar`,pre:1}}
  return{c:'blanco',svg:luna(o.state==='skip'?'Libre':'Descanso'),hub:'',act:d<=t?`data-a="sheet" data-k="pick" data-d="${d}"`:`data-a="sheet" data-k="dia" data-d="${d}"`,n:o.state==='skip'?'Día libre':'Descanso'};
}
/* La semana es una barra: un hueco por día y un disco por entreno */
function barraSem(w,sel){
  const t=today(),c=C();
  return`<div class="bar7" role="group" aria-label="La semana en la barra">${w.map((o,i)=>{
    const ty=o.done.length?(o.done.find(s=>!SES[s.t].rec)||o.done[0]).t:o.state==='plan'||o.state==='miss'?o.type:null,k=ty?TC[ty]:'',m=ty?L.mins(o.done.length?o.done[0]:L.build(D(),c,ty,o.date,t),c).main:0,H=ty?Math.round(32+Math.min(1,Math.max(0,(m-20)/45))*36):0;
    const mk=ty&&!SES[ty].rec?`<i class="pl ${k} ${o.done.length?'on':o.state==='miss'?'miss':''}" style="height:${H}px"></i>`:o.state==='trip'?`<i class="mn cielo">${ico('avion')}</i>`:o.state==='rec'||ty==='REC'?`<i class="mn sol ${o.done.length?'on':''}">${o.done.length?ico('ok'):''}</i>`:o.state==='malo'?`<i class="mn past"></i>`:'';
    const say=o.done.length?SES[ty].n+', hecho':o.state==='plan'?SES[o.type].n:o.state==='miss'?SES[o.type].n+', sin hacer':({trip:'de viaje',rec:'recuperar',malo:'malo',skip:'libre'})[o.state]||'descanso';
    return`<button data-a="ir" data-v="${o.date}" class="${o.date===t?'hoy':''}" aria-pressed="${o.date===sel}" aria-label="${L.long(o.date)}: ${say}${o.cx.party?', sales por la noche':''}"><span class="hu">${mk}</span><span class="le">${DAY1[i]}${o.cx.party&&o.date>=L.add(t,-1)?'<em></em>':''}</span></button>`}).join('')}</div>`;
}
const segM=(a,b)=>`${a} a ${b}`;
function vHoy(){
  if(ui.work){const s=get(ui.work);if(s&&!s.done)return vGym(ui.work,s);ui.work=null}
  const c=C(),t=today(),d=ui.day||t,{w}=dayInfo(d),mon=L.mon(d),nf=L.info(D(),c,mon),nd=w.filter(real).length;
  return`<div class="hoy"><div class="cab"><button class="ico" data-a="ir" data-v="${L.add(d,-7)}" aria-label="Semana anterior">${ico('izq')}</button><button class="sem" data-a="acal" data-v="${d}">${mon<L.mon(c.start)?L.cap(L.long(d)):weekTxt(d,c)}<small>${mon<L.mon(c.start)?'antes de empezar':nf.pause?'en pausa':`${nd} de ${nf.g} hechos`}</small></button><button class="ico" data-a="ir" data-v="${L.add(d,7)}" aria-label="Semana siguiente">${ico('der')}</button></div>
  ${barraSem(w,d)}
  <div class="caru" id="caru" tabindex="-1">${w.map(o=>{const x=dia(o);return`<div class="sl"><button class="dsk ${x.miss?'miss':''} ${x.done?'hecho':''}" ${x.act} aria-label="${x.hub&&!x.ok?x.hub.replace('<br>',' ')+': ':''}${h(x.n)}, ${L.long(o.date)}">${x.svg}${x.hub?`<span class="hub ${x.dos?'dos':''}">${x.hub}</span>`:''}</button>${o.cx.party&&o.date>=t?bola():''}</div>`}).join('')}</div><div class="suelo" aria-hidden="true"></div>
  <div class="wrap" id="dia">${diaTxt(d)}</div></div>`;
}
/* Lo que cambia al pasar de un día a otro */
function diaTxt(d){
  const c=C(),t=today(),{o}=dayInfo(d),x=dia(o),s=x.s,cambia=o.why&&(o.cx.mode==='suave'||o.cx.short||o.cx.party||o.cx.sore.length||o.base!==o.type)&&!x.done;
  let q='';
  if(s&&!x.done&&!x.pre){const m=L.mins(s,c),h0=L.hour(c,d),n=s.x.filter(e=>e.g!=='o').length;q=`<button class="que" data-a="sheet" data-k="det" data-d="${d}"><b>${d===t&&x.hub==='Seguir'?'A medias':segM(h0,L.plus(h0,m.main))}</b><span>${SES[s.t].r?`${m.main} min a ${speed(c.easy,c)}`:pl(n,'ejercicio','ejercicios')}</span>${ico('der')}</button>`}
  else if(x.done)q=`<button class="que" data-a="sheet" data-k="dhecho" data-d="${d}"><b>Hecho</b><span>${sesFacts(s).slice(0,2).map(([a,b])=>`${a} ${b.split(',')[0]}`).join(', ')}</span>${ico('der')}</button>`;
  else if(x.pre)q=`<button class="que" data-a="sheet" data-k="early"><b>¿Ya tienes ganas?</b><span>Empieza hoy</span>${ico('der')}</button>`;
  const lin=x.pre?'El plan arranca el '+L.long(c.start)+'. Mientras, pon los viajes que ya tengas.':cambia?o.why.replace(SES[o.type]?.w||'~','').trim():o.state==='rec'?'Hoy no toca entrenar. Agua, algo de comer y media hora al sol.':o.state==='malo'?'Reposo hasta que lleves un día entero sin fiebre.':o.state==='trip'?'Anda, come bien y disfruta. El plan te espera.':o.state==='skip'?'Lo de hoy pasa al siguiente hueco.':o.state==='miss'?'No se pierde. Ya está puesto otro día.':!x.done&&!s?'Hoy el trabajo es dormir.':'';
  const pide=d===t?pregunta():'';
  return`${q}${lin?`<p class="lin">${h(lin)}</p>`:''}
  ${pide||(d>=t?`${x.pre?`<button class="cta" data-a="acal" data-v="${c.start}">${ico('cal')}<span>Poner mis viajes en el calendario</span></button>`:`<button class="cta" data-a="sheet" data-k="cuenta" data-d="${d}">${ico('chat')}<span>${d===t?'¿Ha cambiado algo?':'Cambiar este día'}</span></button>`}`:'')}
  ${x.pre?antes(c):tuDia(d,o,x)}`;
}
/* Tu día: una sola lista, en orden. Primero lo que hay que hacer, luego las comidas */
function avisos(d){
  const t=today(),c=C(),o=[];if(d!==t)return o;
  const l=L.sessions(D()).filter(s=>!s.done&&s.d<t&&L.diff(s.d,t)<8&&(s.run||s.x.some(x=>L.setsDone(x).length))).pop();
  if(l)o.push(['reloj','Entreno a medias',`El del ${L.DN[L.dow(l.d)]}. Tócalo para cerrarlo`,`data-a="shut" data-v="${l.id}"`]);
  const v=L.leave(D(),c,t);if(v&&v.l.length)o.push(['avion',`Te vas ${v.v.n?'a '+h(v.v.n)+' ':''}${cuando(v.v.a)}`,'Hay comida en casa que no aguanta','data-a="sheet" data-k="irse"']);
  const W=shopWeek(),S=t>=L.add(c.start,-3)?L.shop(D(),c,W.mon,1,t):null;if(S&&!S.bought.length&&S.items.length>5&&S.buy<=t&&!L.trip(D(),t))o.push(['compra','Hacer la compra',`${S.items.length} cosas`,`data-a="acompra" data-v="${W.mon}"`]);
  const th=L.thaw(D(),c,d,t);if(th.length&&H()>=15)o.push(['copo',`Descongelar ${th.map(y=>`${ING[y.i].n.toLowerCase()}`).join(' y ')}`,'Del congelador a la nevera, para mañana','']);
  const m=L.add(L.mon(t),-7);if(L.dow(t)<=1&&ui.rc!==m&&L.weekDone(D(),m).length)o.push(['flag','La semana pasada',recapTxt(c,m).replace('La semana pasada, ',''),`data-a="rc" data-v="${m}"`]);
  return o;
}
function tuDia(d,o,x){
  const D0=L.day(D(),C(),d,today()),fu=L.trip(D(),d)&&D0.sl.every(m=>m.no),av=avisos(d);if(fu&&!av.length)return'';
  return`<section class="sec"><h2>${d===today()?'Tu día':'Ese día'}</h2><ul class="lst">${av.map(([i,a,b,q])=>`<li><${q?'button':'div'} class="fil" ${q}><i class="fic">${ico(i)}</i><span><b>${a}</b><small>${b}</small></span>${q?ico('der'):''}</${q?'button':'div'}></li>`).join('')}${fu?'':D0.sl.map(m=>`<li class="${m.ok?'ok':''}"><button class="fil" data-a="sheet" data-k="meal" data-d="${d}" data-s="${m.s}">${m.no?plato('',{vacio:1}):plato(m.r,{vacio:m.ok})}<span><b>${m.nada?'Pon algo tuyo':m.no?'Fuera de casa':REC[m.r].n}</b><small>${nomS(m.s)}</small></span></button>${m.no?'':`<button class="chk" data-a="eat" data-d="${d}" data-s="${m.s}" aria-pressed="${!!m.ok}" aria-label="${nomS(m.s)}, ${m.ok?'comida':'marcar como comida'}">${ico('ok')}</button>`}</li>`).join('')}</ul></section>`;
}
function recapTxt(c,m){const s=L.weekDone(D(),m),f=L.info(D(),c,m),km=s.reduce((a,x)=>a+(x.run?.km||0),0),pr=s.reduce((a,x)=>a+(x.pr||0),0);return`La semana pasada, ${f.pause?pl(s.length,'entreno','entrenos')+' en pausa':`${s.length} de ${f.g}`}${km?`, ${n1(km)} km`:''}${pr?` y ${pl(pr,'récord','récords')}`:''}`}
function juego(c){const t=today(),r=L.reto(D(),c,L.mon(t),t);return`<div class="reto"><b>${r.t}</b><i><u style="width:${Math.min(100,r.v/r.g*100)}%"></u></i><small>${r.ok?'Conseguido':`${n1(r.v)} de ${n1(r.g)}`}</small></div>`}
function antes(c){
  const chk=(ok,t,a)=>`<li><button class="row" ${a}><h3>${t}</h3><span class="st ${ok?'done':''}">${ok?ico('ok'):''}</span></button></li>`;
  return`<section class="sec"><h2>Antes del ${L.date(c.start).getDate()} de ${L.MN[+c.start.slice(5,7)-1]}</h2><ul class="ls">${chk(L.body(D()).length>0,'Pesarte y medirte la cintura','data-a="apeso"')}${chk(!!get('config'),'Elegir días y horas','data-a="cfg"')}${chk((get('config')||{}).no!=null,'Decir qué no comes, por alergia o por gusto','data-a="cfg" data-v="cno"')}${chk(L.all(D(),'p-').some(p=>p.items),'Hacer la primera compra','data-a="tab" data-v="compra"')}</ul></section>
  <section class="sec"><h2>Si quieres moverte ya</h2><ul class="ls"><li><button class="row" data-a="start" data-v="H" data-d="${today()}"><h3>Circuito en casa</h3><span class="r">30 min</span></button></li><li><button class="row" data-a="start" data-v="R1" data-d="${today()}"><h3>Rodaje en la calle</h3><span class="r">35 min</span></button></li><li><button class="row" data-a="sheet" data-k="qrun" data-d="${today()}"><h3>Apuntar una carrera de Strava</h3><span class="r">${ico('der')}</span></button></li></ul></section>`;
}
/* detalle de un entreno */
const artMini=(id,v)=>`<span class="am" data-art="${(ART[id]||[])[v||0]||''}"></span>`;
function exList(s){
  const row=x=>{const e=EX[x.id],sg=L.sug(D(),x,s);return`<li><div class="exr">${artMini(x.id,x.v)}<span><h3>${h(exN(x))}</h3><span class="mut">${x.sets.length} × ${rng(e)}${sg.k?`, ${n1(sg.k,2)} kg`:''}</span></span></div></li>`};
  const g=(k,t)=>{const l=s.x.filter(x=>x.g===k);return l.length?`${t?`<h3 class="gr">${t}</h3>`:''}<ul class="ls">${l.map(row).join('')}</ul>`:''};
  const c=s.x.find(x=>x.g==='c');
  return g('m')+g('c',c?`Pendiente del ${L.DN[L.dow(c.from)]}`:'')+g('o','Si te da tiempo');
}
function segList(s,c){
  const g=L.segs(s.t,s.w,c,s.cut,s.lk),r=[];g.forEach(x=>{const n=x.n.replace(/ \d+ de \d+/,''),l=r.find(y=>y.n===n&&y.v===x.v&&y.min===x.min);l?l.c++:r.push({...x,n,c:1})});
  return`${profile(g)}<ul class="ls">${r.map(x=>`<li><div class="row"><h3>${x.c>1?x.c+' × ':''}${x.n}</h3><span class="r">${n1(x.min)} min</span><span class="mut">${speed(x.v,c)}</span></div></li>`).join('')}</ul>${s.x.length?'<h3 class="gr">Después, abdomen</h3>':''}`;
}
function profile(sg,cur){const mx=Math.max(...sg.map(s=>s.v)),tot=sg.reduce((a,s)=>a+s.min,0);return`<div class="prof" role="img" aria-label="Perfil de la carrera, ${pl(sg.length,'tramo','tramos')}">${sg.map((s,i)=>`<i class="z${s.z} ${i===cur?'on':''}" style="flex:${s.min/tot*100};height:${Math.max(18,(s.v-3)/(mx-3)*100)}%"></i>`).join('')}</div>`}
function sesFacts(s){const o=[];const n=(s.x||[]).reduce((a,x)=>a+L.setsDone(x).length,0),v=L.vol(s);if(s.run?.km)o.push([`${n1(s.run.km)} km`,`en ${s.run.min} min`]);if(n)o.push([n,'series']);if(v)o.push([`${mil(v)} kg`,'movidos']);o.push([`${mil(L.burn(s,L.weight(D(),C())))} kcal`,'gastadas, más o menos']);return o}
const setTxt=x=>L.setsDone(x).map(s=>s.k?`${n1(s.k,2)} kg × ${s.r}`:s.r+(EX[x.id].t?' s':'')).join(', ');
const doneList=s=>`<ul class="ls">${s.run?.km?`<li><div class="row"><h3>${SES[s.t].n}</h3><span class="r">${n1(s.run.km)} km</span><span class="mut">${s.run.min} min, a ${L.pace(s.run.km/(s.run.min/60)||1)} min/km</span></div></li>`:''}${(s.x||[]).filter(x=>L.setsDone(x).length).map(x=>`<li><div class="exr">${artMini(x.id,x.v)}<span><h3>${h(exN(x))}</h3><span class="mut">${setTxt(x)}</span></span></div></li>`).join('')}</ul>${s.eff||s.note?`<p class="mut">${s.eff?`Acabaste: ${EFF[s.eff].toLowerCase()}.`:''} ${h(s.note||'')}</p>`:''}`;
/* El disco rueda de verdad: gira lo que avanza dividido entre su perímetro */
function caru(){
  const el=document.getElementById('caru');if(!el)return;const sl=[...el.children],W=sl[0].offsetWidth,d0=ui.day||today(),i0=L.dow(d0),D0=sl[0].firstElementChild.offsetWidth||280,su=el.nextElementSibling;
  const gira=()=>{const x=el.scrollLeft;sl.forEach((s,i)=>{const off=i*W-x;if(Math.abs(off)<W*1.6)s.firstElementChild.style.setProperty('--g',(off/(Math.PI*D0)*360).toFixed(1)+'deg')});su.style.backgroundPositionX=-x+'px'};
  el.scrollLeft=i0*W;gira();let tm,cur=i0;
  el.onscroll=()=>{if(!el.isConnected)return;rodando=true;gira();const i=Math.max(0,Math.min(6,Math.round(el.scrollLeft/W)));if(i!==cur){cur=i;toque(6);const d=L.add(L.mon(d0),i);document.querySelectorAll('.bar7 button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('#tit').textContent=titHoy(d);ui.day=d===today()?null:d;$('#atras').hidden=!ui.day;document.body.classList.toggle('nohoy',!!ui.day);$('#dia').innerHTML=diaTxt(d);keepUI();after(1)}clearTimeout(tm);tm=setTimeout(()=>{rodando=false;if(wait&&!typing()){wait=false;render()}},180)};
}
