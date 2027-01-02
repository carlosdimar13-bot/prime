/* ---------- acciones ---------- */
let actx=null;const beep=(f=880,n=1)=>{try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();actx.resume();for(let i=0;i<n;i++){const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+i*.28;o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.35,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.24)}}catch{}toque(n>1?[200,100,200]:120)};
/* Golpe de disco contra disco */
const clank=(v=1)=>{try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();actx.resume();const t=actx.currentTime;[[523,.5],[1190,.32],[1873,.22],[2740,.14],[3920,.08]].forEach(([f,a])=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f*(1+Math.random()*.01);g.gain.setValueAtTime(a*.3*v,t);g.gain.exponentialRampToValueAtTime(.0005,t+.12+a*.9*v);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+1)})}catch{}toque(v>.8?[30,40,60]:20)};
let tts=null;const voice=()=>tts||('speechSynthesis'in window&&typeof SpeechSynthesisUtterance!=='undefined');
const say=t=>{if(!C().voz)return;try{if(tts){tts.speak(t,{language:'es-ES'}).catch(()=>{});return}if(voice()){const u=new SpeechSynthesisUtterance(t);u.lang='es-ES';speechSynthesis.cancel();speechSynthesis.speak(u)}}catch{}};
const sayV=v=>C().run==='cinta'?`a ${n1(v).replace(',',' coma ')} kilómetros por hora`:`a ${L.pace(v).replace(/:(\d\d)/,(_,s)=>+s?' minutos '+(+s):' minutos')} el kilómetro`;
const saySeg=x=>`${x.n}. ${pl(x.min,'minuto','minutos').replace('.',',')}, ${sayV(x.v)}.`;
let lock=null;const awake=async on=>{try{if(on&&!lock)lock=await navigator.wakeLock.request('screen');if(!on&&lock){lock.release();lock=null}}catch{lock=null}};
const hideToast=()=>{const e=$('#toast');e.className='';try{e.hidePopover()}catch{}};
let tt;const toast=(m,undo)=>{const e=$('#toast');e.innerHTML=`<span>${h(m)}</span>${undo?'<button data-a="undo">Deshacer</button>':''}`;e.undo=undo;try{e.hidePopover();e.showPopover()}catch{}e.className='on';clearTimeout(tt);tt=setTimeout(hideToast,undo?6000:3000)};
/* Confeti: poco al terminar, más si hay récord o medalla */
const party=big=>{const c=document.getElementById('cfx');if(!c||!window.confetti)return;try{const f=confetti.create(c,{resize:true,disableForReducedMotion:true}),o={colors:['#d5232d','#1b55b8','#ffcb05','#12803f','#ffffff'],ticks:180,scalar:1.05};f({...o,particleCount:big?90:35,spread:big?100:60,origin:{y:.35}});if(big){setTimeout(()=>f({...o,particleCount:60,angle:60,spread:60,origin:{x:0,y:.5}}),350);setTimeout(()=>f({...o,particleCount:60,angle:120,spread:60,origin:{x:1,y:.5}}),550)}}catch{}};
const upS=(id,f)=>{const s=JSON.parse(JSON.stringify(get(id)));f(s);store.put(id,s);return s};
const upM=(d,s,p)=>{const m=JSON.parse(JSON.stringify(get('m-'+d)||{sl:{}}));m.sl=m.sl||{};m.sl[s]={...(m.sl[s]||{}),...p};store.put('m-'+d,m)};
const val=id=>L.parse(document.getElementById(id)?.value);
const setSheet=p=>{Object.assign(sheet,p);const y=dlg.scrollTop;drawSheet();dlg.scrollTop=y};
const both=()=>{render();if(sheet&&dlg.open){const y=dlg.scrollTop;drawSheet();dlg.scrollTop=y}};
function startRest(sec,txt){rest={end:Date.now()+sec*1000,tot:sec,txt};$('#rtxt').textContent=txt}
const A={
tab:b=>pasa(()=>{closeSheet();ui.tab=b.dataset.v;ui.ex=null;ui.st=0;ui.ap={};ui.day=null;ui.rg=null;ui.cd=null;ui.mes=null;render(1)}),
apa:b=>{ui.ap={...(ui.ap||{}),[ui.tab]:b.dataset.v};ui.rg=null;render(1)},
mes:b=>{const a=ui.mes||'';ui.mes=b.dataset.v;if(!ui.rg)ui.cd=mesDe(today())===ui.mes?today():ui.mes+'-01';pasa(()=>render(),b.dataset.v>(a||mesDe(calD()))?'sig':'ant')},
cd:b=>{const d=b.dataset.v,R=ui.rg;toque(8);if(R){const[a,z]=d<R.a?[d,R.a]:[R.a,d];ui.rg=null;ui.cd=a;ui.mes=null;render();return openSheet({k:'rango',r:R.k,x:a,b0:z})}ui.cd=d;ui.mes=mesDe(d);render()},
rgi:b=>{ui.rg={k:b.dataset.v,a:b.dataset.d};render();$('.cal')?.scrollIntoView({block:'center',behavior:movil()?'smooth':'auto'})},rgno:()=>{ui.rg=null;render()},
acal:b=>pasa(()=>{ui.tab='cal';ui.ap={...(ui.ap||{}),cal:'mes'};ui.cd=b.dataset.v||null;ui.mes=ui.cd?mesDe(ui.cd):null;ui.day=null;ui.rg=null;render(1)}),
acompra:b=>{closeSheet();pasa(()=>{ui.tab='compra';ui.ap={...(ui.ap||{}),compra:'lista'};ui.shop=b.dataset.v;ui.day=null;render(1)})},
ir:b=>{const d=b.dataset.v,a=ui.day||today(),v=ui.tab;ui.tab='hoy';ui.day=d===today()?null:d;if(v==='hoy'&&L.mon(a)===L.mon(d)){const el=document.getElementById('caru');if(el&&movil()){el.scrollTo({left:L.dow(d)*el.children[0].offsetWidth,behavior:'smooth'});return}}pasa(()=>render(1),d>a?'sig':'ant')},
atras:()=>{ui.tab='hoy';ui.day=null;pasa(()=>render(1),'ant')},
tec:()=>{ui.tec=!ui.tec;const e=$('.gcue');if(e)e.hidden=!ui.tec},serie:b=>{ui.serie=+b.dataset.v;const p=paso(get(ui.work));ui.open=p;render()},cfg:b=>{openSheet({k:'cfg'});const e=b?.dataset?.v&&document.getElementById(b.dataset.v);if(e)dlg.scrollTop=e.offsetTop-60},close:closeSheet,
sheet:b=>openSheet({...b.dataset}),undo:()=>{const f=$('#toast').undo;hideToast();f&&f()},
day:b=>{closeSheet();ui.tab='hoy';ui.day=b.dataset.v===today()?null:b.dataset.v||null;render(1)},
apeso:()=>pasa(()=>{ui.tab='progreso';ui.ap={progreso:'cuerpo'};ui.day=null;render(1);document.getElementById('bk')?.focus()}),
exsi:b=>{ui.ex=b.dataset.d;render();document.getElementById('en')?.focus()},exno:()=>{ui.ex=null;render()},stsi:()=>{ui.st=1;render();document.getElementById('sg')?.focus()},stno:()=>{ui.st=0;render()},
cno:b=>{const k=b.dataset.v,n=C().no;cfgPut({no:n.includes(k)?n.filter(x=>x!==k):[...n,k]});both()},cnada:()=>{cfgPut({no:[]});both();toast('Apuntado. El menú se queda como está')},
rc:b=>{ui.rc=b.dataset.v;render()},
shut:b=>{upS(b.dataset.v,s=>{s.done=Date.now();s.eff=s.eff||2;s.pr=L.prs(D(),{...s,id:b.dataset.v}).length});render();toast('Guardado')},
qrun:b=>{const m=val('qm'),k=val('qk'),d=b.dataset.d,c=C();if(!m)return mal('qm','Pon los minutos');if(!k)return mal('qk','Pon los kilómetros');const o=dayInfo(d).o,t=o.state!=='done'&&SES[o.type]?.r?o.type:'R1',as=o.as&&o.type===t?{as:o.as}:{},bef=new Set(L.medals(D(),c,today()).filter(x=>x.ok).map(x=>x.i));let id='s-'+d,n=2;while(get(id))id=`s-${d}-${n++}`;store.put(id,{d,t,...as,w:L.planWeek(D(),c,L.mon(d),today()),x:[],run:{min:Math.round(m),km:Math.round(k*100)/100},eff:2,done:Date.now(),pr:0});const md=L.medals(D(),C(),today()).filter(x=>x.ok&&!bef.has(x.i)).map(x=>x.i);render(1);openSheet({k:'win',v:id,pr:[],md,tip:''});if(md.length)party(1)},
pw:b=>{ui.pw=+b.dataset.v;render()},
start:b=>{const{v:t,d}=b.dataset;closeSheet();let id='s-'+d,n=2;while(get(id))id=`s-${d}-${n++}`;const oo=dayInfo(d).o;store.put(id,{...L.build(D(),C(),t,d,today()),...(oo.as&&oo.type===t?{as:oo.as}:{}),start:Date.now()});ui.tab='hoy';ui.day=d===today()?null:d;ui.work=id;ui.open=null;ui.serie=null;ui.tec=false;beep(660);awake(1);pasa(()=>render(1))},
early:()=>{const t=today();cfgPut({start:t});if(dayInfo(t).o.state!=='plan')store.put('d-'+t,{pick:'P'});closeSheet();clank(.8);pasa(()=>render(1))},
unskip:b=>{store.del('d-'+b.dataset.d);render(1)},
bring:b=>{closeSheet();const t=today();store.put('d-'+t,{pick:b.dataset.v});ui.day=null;render(1)},
work:b=>{closeSheet();ui.tab='hoy';ui.work=b.dataset.v;ui.open=null;ui.serie=null;awake(1);render(1)},leave:()=>{ui.work=null;if(!run?.at)awake(0);pasa(()=>render(1));toast('Lo tienes a medias. Sigue cuando quieras')},
open:b=>{const v=b.dataset.v;closeSheet();ui.serie=null;ui.open=/^\d+$/.test(v)?+v:v;pasa(()=>render(1),'sig')},
set:b=>{const i=+b.dataset.x,j=+b.dataset.j,s0=get(ui.work),x0=s0.x[i],e=EX[x0.id];
  if(!x0.sets[j].ok&&!e.bw&&x0.sets[j].k==null){document.getElementById(`k-${i}-${j}`)?.focus();toast('Apunta el peso y te diré cuándo subir');return}
  let on;const s=upS(ui.work,q=>{const t=q.x[i].sets[j];on=!t.ok;t.ok=on?1:0;if(t.r==null)t.r=e.r[0]});ui.serie=null;ui.open=i;
  if(on){const x=s.x[i],nx=x.sets.findIndex(t=>!t.ok);clank(.5);toque(25);
    if(nx>=0){const t=x.sets[nx];startRest(e.d,`Luego, serie ${nx+1} de ${x.sets.length}`)}
    else{let k=s.x.findIndex((y,q)=>q>i&&!lleno(y)&&(y.g!=='o'||x.g==='o'));if(k<0&&x.g!=='o')k=s.x.findIndex(y=>!lleno(y)&&y.g!=='o');rest=null;ui.open=k<0?'fin':k;if(k>=0){startRest(e.d,`Luego, ${exN(s.x[k]).toLowerCase()}`);toast(`${exN(x)}, hecho`)}}
  }render()},
sets:b=>{const i=+b.dataset.x;upS(ui.work,s=>{const t=s.x[i].sets;if(+b.dataset.v>0){const l=t[t.length-1];t.push({k:l.k,r:l.r})}else if(t.length>1)t.pop()});ui.serie=null;ui.open=i;both()},
alt:b=>{const i=+b.dataset.x,v=+b.dataset.v;upS(ui.work,s=>{const x=s.x[i];x.v=v;const g=L.sug(D(),{id:x.id,v},s,ui.work);x.sets.forEach(t=>{if(!t.ok){t.k=g.k;t.r=g.r}});cfgPut({v:{...(C().v||{}),[x.id]:v}})});ui.open=i;closeSheet();render()},
all:b=>{upS(b.dataset.v,s=>{s.x.forEach(x=>{if(x.g!=='o')x.sets.forEach(t=>t.ok=1)});if(SES[s.t].r&&!s.run){const g=L.segs(s.t,s.w,C(),s.cut,s.lk);s.run={min:Math.round(g.reduce((a,x)=>a+x.min,0)),km:Math.round(L.km(g)*10)/10}}});ui.open='fin';rest=null;closeSheet();render()},
kill:b=>{closeSheet();const id=b.dataset.v,old=get(id);store.del(id);ui.work=null;rest=null;run=null;render(1);toast('Entreno borrado',()=>{store.put(id,old);ui.work=id;render()})},
reopen:b=>{closeSheet();const s=upS(b.dataset.v,s=>{s.done=null});ui.work=b.dataset.v;ui.open=s.x.length?0:null;ui.serie=null;render(1)},
r15:()=>{if(rest){rest.end+=15000;rest.tot+=15}},rend:()=>{rest=null;render()},
voz:b=>{cfgPut({voz:+b.dataset.v});render();if(+b.dataset.v)say('Te aviso de cada cambio de ritmo.')},
where:b=>{cfgPut({run:b.dataset.v});render()},easy:b=>{toque(8);cfgPut({easy:Math.min(16,Math.max(6,C().easy+ +b.dataset.v))});render()},
rungo:b=>{run={id:b.dataset.v,acc:0,at:Date.now(),seg:0};awake(1);beep(880,2);{const p=runPos();p&&say(saySeg(p.g[0]))}render()},
runpause:()=>{if(run.at){run.acc+=Date.now()-run.at;run.at=null}else run.at=Date.now();render()},
runskip:()=>{const p=runPos();run.acc+=p.left*1000;run.sk=(run.sk||0)+p.left;run.seg=p.i+1;run.w=0;const x=p.g[p.i+1];say(x?saySeg(x):'Carrera terminada.');if(!x){run.at=null;awake(0)}render()},
runend:b=>{const p=runPos(),g=p.g;let el=p.el-(run.sk||0),t=p.el,km=0;g.forEach(x=>{const m=Math.min(t,x.min*60);if(m>0)km+=x.v*m/3600;t-=x.min*60});if(run.sk)km*=el/p.el;if(run.at){run.acc+=Date.now()-run.at;run.at=null}openSheet({k:'run',v:b.dataset.v,min:Math.max(1,Math.round(el/60)),km:Math.round(km*100)/100})},
runman:b=>openSheet({k:'run',v:b.dataset.v}),
runsave:b=>{const m=val('rm'),k=val('rk');if(!m)return mal('rm','Pon los minutos');if(!k)return mal('rk','Pon los kilómetros');upS(b.dataset.v,s=>{s.run={min:Math.round(m),km:Math.round(k*100)/100}});run=null;closeSheet();ui.open=null;clank(.7);render();toast('Carrera guardada')},
runundo:b=>{upS(b.dataset.v,s=>{s.run=null});render()},
eff:b=>{const f={fm:document.getElementById('fm')?.value,fk:document.getElementById('fk')?.value};setSheet({eff:+b.dataset.v,note:document.getElementById('fn')?.value});for(const i in f){const e=document.getElementById(i);if(e)e.value=f[i]||''}},
finish:b=>{const id=b.dataset.v,c=C(),before=new Set(L.medals(D(),c,today()).filter(m=>m.ok).map(m=>m.i)),fm=val('fm'),fk=val('fk'),note=$('#fn').value.trim(),eff=sheet.eff;let tip='';
  const cur=get(id);if(!cur.x.some(x=>L.setsDone(x).length)&&!cur.run&&!(fm&&fk))return toast('No has marcado nada todavía');
  const pr=L.prs(D(),{...cur,id}),lv=L.level(D(),c,today()).n;
  upS(id,s=>{if(fm&&fk)s.run={min:Math.round(fm),km:Math.round(fk*100)/100};s.eff=eff;s.note=note;s.done=Date.now();s.pr=pr.length});
  if(SES[cur.t].r&&get(id).run){if(eff===1){cfgPut({easy:Math.min(16,Math.round((c.easy+.2)*10)/10)});tip='Te ha sobrado, así que la próxima carrera va un poco más rápida.'}if(eff===3){cfgPut({easy:Math.max(6,Math.round((c.easy-.3)*10)/10)});tip='Bajo un poco el ritmo de la próxima carrera.'}}
  else if(L.tired(D()))tip='Dos días seguidos acabando reventado. En el próximo te quito una serie por ejercicio.';
  ui.work=null;ui.open=null;rest=null;run=null;awake(0);const md=L.medals(D(),C(),today()).filter(m=>m.ok&&!before.has(m.i)).map(m=>m.i);pasa(()=>render(1));clank(1);if(SES[cur.t].rec){closeSheet();return toast('Paseo hecho. 40 puntos')}{const l=L.level(D(),C(),today()),up=l.n>lv?l:null;openSheet({k:'win',v:id,pr,md,tip,up});if(pr.length||md.length||up)party(1)}},
cks:b=>{setSheet({i:(sheet.i||0)+ +b.dataset.v});dlg.scrollTop=0},ckt:b=>{startRest(+b.dataset.v*60,REC[sheet.v].n);awake(1);document.body.classList.add('resting');beep(740);ckTime(+b.dataset.v*60)},ckend:()=>{const{d,s}=sheet;if(d){upM(d,s,{ok:now().getTime(),no:0});toast('Que aproveche. Comida marcada')}awake(0);closeSheet();render()},
food:b=>{const a=ui.food||today();ui.food=b.dataset.v;pasa(()=>render(),b.dataset.v>a?'sig':'ant')},rec:b=>{ui.rec=b.dataset.v;render();main.querySelector('.scroll')?.scrollTo(ui.sx||0,0)},
eat:b=>{const{d,s}=b.dataset,m=L.menu(D(),C(),d)[s];upM(d,s,{ok:m.ok?0:now().getTime(),no:0});toque(20);render()},
cdos:b=>{const d=b.dataset.v;upM(d,'n',{q:L.menu(D(),C(),d).n.q>1?1:2});render()},mq:b=>{upM(sheet.d,sheet.s,{q:+b.dataset.v});both()},mok:()=>{const m=L.menu(D(),C(),sheet.d)[sheet.s];upM(sheet.d,sheet.s,{ok:m.ok?0:now().getTime(),no:0});toque(20);closeSheet();render()},mno:()=>{const m=L.menu(D(),C(),sheet.d)[sheet.s];upM(sheet.d,sheet.s,{no:m.no?0:1,ok:0});closeSheet();render()},
swap:b=>{const{d,s}=sheet;upM(d,s,{r:b.dataset.v,no:0});openSheet({k:'meal',d,s});render()},
rq:b=>setSheet({q:+b.dataset.v}),rs:b=>setSheet({s:b.dataset.v}),
rput:b=>{const d=b.dataset.v,r=sheet.v,s=sheet.s||[...REC[r].w].filter(x=>SLOT[x])[0];upM(d,s,{r,no:0,...(sheet.q?{q:sheet.q}:{})});closeSheet();ui.tab='comida';ui.ap={...(ui.ap||{}),comida:'menu'};ui.food=d;render(1);toast('En el menú. La lista ya está al día')},
exdel:b=>{const id='m-'+b.dataset.d;upS(id,m=>{m.ex.splice(+b.dataset.v,1)});render()},
shop:b=>{ui.shop=b.dataset.v;ui.part=null;render()},part:b=>{ui.part=+b.dataset.v;render()},
cart:b=>{const{v:g,w}=b.dataset,doc=get(w),x=get('x-'+g)||{},on=!(x.w===w||doc?.cart?.[g]);
  if(doc?.cart?.[g])upS(w,c=>{delete c.cart[g]});store.put('x-'+g,{...x,w:on?w:0});toque(15);
  if(on)recien.add(g);else recien.delete(g);clearTimeout(rcT);rcT=setTimeout(()=>{recien.clear();if(ui.tab==='compra'&&!typing()&&!dlg.open)render()},1600);render()},
xok:b=>{const id=b.dataset.v;if(id.startsWith('y-'))upS(id,y=>{y.ok=y.ok?0:1});else upS(b.dataset.w,c=>{const x=c.extra.find(y=>y.id===id);x.ok=x.ok?0:1});render()},xdel:b=>{const id=b.dataset.v;if(id.startsWith('y-')){const o=get(id);store.del(id);render();return toast('Quitado',()=>{store.put(id,o);render()})}upS(b.dataset.w,c=>{c.extra=c.extra.filter(y=>y.id!==id)});render()},
pan:b=>{addX(b.dataset.w,ING[b.dataset.v].n+(C().place==='vilna'?` (${ING[b.dataset.v].lt})`:''));render();toast('Añadido a la lista')},
isave:b=>{const g=b.dataset.v,p=val('ipk'),q=val('ihv'),e=val('ipr');if(!(p>0))return mal('ipk','Pon un tamaño mayor que cero');if(e||get('x-'+g)?.eur)store.put('x-'+g,{...(get('x-'+g)||{}),eur:e||0});if(p>0)cfgPut({pack:{...(C().pack||{}),[g]:p}});setStock(g,q||0);closeSheet();render()},
ssave:b=>{const g=b.dataset.v||$('#sg').value,q=val('sq');if(q==null)return mal('sq','Pon la cantidad');setStock(g,q);closeSheet();render()},szero:b=>{setStock(b.dataset.v,0);closeSheet();render()},
buy:b=>{const{w,p}=sheet,S=L.shop(D(),C(),w,+p,today()),items={},eur=val('be');S.items.forEach(x=>{if(b.dataset.v==='all'||x.in)items[x.g]=x.packs*x.u});const t=now().getTime();store.put('p-'+t,{d:today(),done:t,w:S.id,items,...(eur?{eur}:{}),t:`Compra, ${pl(Object.keys(items).length,'producto','productos')}`});if(get(S.id))upS(S.id,c=>{c.cart={};c.extra=(c.extra||[]).filter(x=>!x.ok&&b.dataset.v!=='all')});L.all(D(),'x-').filter(x=>x.w===S.id).forEach(x=>upS(x.id,y=>{y.w=0}));L.all(D(),'y-').filter(x=>x.w===S.id&&(x.ok||b.dataset.v==='all')).forEach(x=>store.del(x.id));recien.clear();closeSheet();render(1);toast('Guardado en casa',()=>{store.del('p-'+t);render()})},
pdel:b=>{const id=b.dataset.v,o=get(id);store.del(id);render();toast('Borrado',()=>{store.put(id,o);render()})},
copy:async b=>{const c=C(),S=L.shop(D(),c,b.dataset.w,+b.dataset.p,today()),t=`Compra del ${L.short(S.from)} al ${L.short(S.to)}\n`+S.items.filter(x=>!x.in).map(x=>`· ${ING[x.g].n}${c.place==='vilna'?` (${ING[x.g].lt})`:''}: ${packTxt(x).join(' ').trim()}`).concat(S.extra.filter(x=>!x.ok).map(x=>'· '+x.t)).join('\n');try{await navigator.clipboard.writeText(t);toast('Lista copiada. Pégala en WhatsApp')}catch{toast('Este navegador no deja copiar')}},
adj:b=>{cfgPut({adj:(C().adj||0)+ +b.dataset.v,adjAt:today()});render();toast('Calorías cambiadas. El menú ya está ajustado')},
phs:b=>{ui[b.dataset.v]=sheet.v;closeSheet();render()},phd:async()=>{const id=sheet.v,x=get(id);if(!sheet.sure){sheet.sure=1;return toast('Se borra para siempre. Pulsa otra vez para confirmar')}await pho.del(x);store.del(id);closeSheet();render();toast('Foto borrada')},
bkp:async()=>{const o={};for(const k in D())if(!D()[k].del&&!k.startsWith('f-'))o[k]=D()[k];try{await navigator.clipboard.writeText(JSON.stringify({prime:1,docs:o}));toast('Copiado. Guárdalo en una nota o mándatelo')}catch{toast('Este navegador no deja copiar')}},
rst:()=>{let j;try{j=JSON.parse($('#bkt').value)}catch{}if(!j||!(j.prime||j.miplan||j.dorsal)||typeof j.docs!=='object')return mal('bkt','Eso no es una copia de PRIME. Pega el texto entero que copiaste');const ok=Object.entries(j.docs).filter(([k,v])=>/^(config|stock|[sbmcdpevxy]-[\w-]{1,40})$/.test(k)&&v&&typeof v==='object'&&!Array.isArray(v));ok.forEach(([k,v])=>store.put(k,v));closeSheet();render(1);toast(pl(ok.length,'registro recuperado','registros recuperados'))},
bdel:b=>{const id=b.dataset.v,o=get(id);store.del(id);render();toast('Medida borrada',()=>{store.put(id,o);render()})},
cday:b=>{const i=+b.dataset.v,d=C().days,n=d.includes(i)?d.filter(x=>x!==i):[...d,i].sort();if(n.length<3)return toast('Mínimo 3 días');if(n.length>6)return toast('Deja al menos un día de descanso');cfgPut({days:n});both()},
place:b=>{const v=b.dataset.v;cfgPut({place:v,run:v==='vilna'?'cinta':'calle'});both()},
other:b=>{cfgPut({other:+b.dataset.v});both()},shops:b=>{cfgPut({shops:+b.dataset.v});ui.part=null;both()},freezer:b=>{cfgPut({freezer:+b.dataset.v});both()}
};
SORD.forEach(k=>A['two-'+k]=b=>{cfgPut({two:{...C().two,[k]:+b.dataset.v}});both()});
const setStock=(g,q)=>{const s=JSON.parse(JSON.stringify(get('stock')||{q:{}}));s.q=s.q||{};s.q[g]={g:q,at:now().getTime()};store.put('stock',s)};
const addX=(w,t)=>store.put('y-'+Date.now().toString(36),{w,t});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!A[b.dataset.a])return;if(b.closest('.scroll'))ui.sx=b.closest('.scroll').scrollLeft;A[b.dataset.a](b)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.f;
  if(f==='oido'){const i=e.target.querySelector('input'),t=i.value.trim();if(!t)return i.focus();i.value='';i.blur();oye(t);return}
  if(f==='extra'){const i=$('#nx'),t=i.value.trim();if(!t)return;addX(e.target.dataset.w,t);i.value='';i.blur();render()}
  if(f==='extra2'){const d=e.target.dataset.d,n=$('#en').value.trim(),k=val('ek');if(!n)return mal('en','Di qué has comido');if(!k)return mal('ek','Pon las calorías, aunque sea a ojo');const m=JSON.parse(JSON.stringify(get('m-'+d)||{sl:{}}));m.ex=[...(m.ex||[]),{n,k}];store.put('m-'+d,m);ui.ex=null;document.activeElement.blur();render();return}
  if(f==='spend2'){const v=val('ge');if(!v)return mal('ge','Pon los euros');const t=now().getTime();store.put('p-'+t,{d:today(),done:t,eur:v,t:$('#gt').value.trim()||'Gasto'});document.activeElement.blur();render();toast('Gasto apuntado');return}
  if(f==='stock2'){const q=val('sq');if(q==null)return mal('sq','Pon la cantidad');setStock($('#sg').value,q);ui.st=0;document.activeElement.blur();render();return}
  if(f==='body'){const kg=val('bk'),cm=val('bc');if(!kg&&!cm)return mal('bk','Pon el peso o la cintura');if(kg&&(kg<40||kg>200))return mal('bk','Pon tu peso en kilos, entre 40 y 200');if(cm&&(cm<50||cm>180))return mal('bc','Pon la cintura en centímetros');const id='b-'+today();store.put(id,{...(get(id)||{}),d:today(),...(kg?{kg}:{}),...(cm?{cm}:{})});DR.bk=DR.bc='';document.activeElement.blur();closeSheet();render();toast('Guardado')}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='cmpr'){t.parentNode.style.setProperty('--p',t.value+'%');return}
  if(t.id==='bk'||t.id==='bc')DR[t.id]=t.value;
  if(t.dataset.i&&ui.work){const i=+t.dataset.x,j=+t.dataset.j,v=L.parse(t.value),k=t.dataset.i;upS(ui.work,s=>{const a=s.x[i].sets;a[j][k]=v;if(k==='k')for(let q=j+1;q<a.length;q++)if(!a[q].ok){a[q].k=v;const o=document.getElementById(`k-${i}-${q}`);if(o)o.value=t.value}});if(k==='k'){const el=document.getElementById('ld');if(el)el.outerHTML=load(get(ui.work).x[i])}}});
document.addEventListener('focusin',e=>{if(e.target.dataset?.i)e.target.select()});
document.addEventListener('change',async e=>{const t=e.target,k=t.dataset.c;if(t.id==='phf'){const f=t.files[0];if(!f)return;toast('Guardando la foto');try{const r=await pho.add(f),b=L.body(D()).filter(x=>x.kg).pop();let id='f-'+today(),n=2;while(get(id))id=`f-${today()}-${n++}`;store.put(id,{d:today(),...r,...(b&&L.diff(b.d,today())<8?{kg:b.kg}:{})});ui.fb=null;render();toast('Foto guardada')}catch{toast('No he podido guardar esa foto')}return}if(!k)return;const v=L.parse(t.value),c=C();
  if(k==='noing'){if(t.value){cfgPut({no:[...c.no,t.value]});both()}return}
  if(k==='hour'&&t.value)cfgPut({hour:{...c.hour,[t.dataset.v]:t.value}});
  if(k==='start'&&t.value)cfgPut({start:t.value});
  if(k==='goal'&&v){const lo=Math.ceil(20*(c.height/100)**2);cfgPut({goal:Math.min(150,Math.max(lo,v))});if(v<lo)toast(`Por debajo de ${lo} kg ya sería poco para tu altura`)}
  if(k==='fondo'&&v)cfgPut({fondo:Math.min(25,Math.max(3,v))});if(k==='easy'&&v)cfgPut({easy:Math.min(16,Math.max(6,v))});
  if(k==='height'&&v>120&&v<230)cfgPut({height:v});if(k==='age'&&v>13&&v<100)cfgPut({age:v});render();if(k!=='hour'&&dlg.open&&sheet?.k==='cfg'){const y=dlg.scrollTop;drawSheet();dlg.scrollTop=y}});

