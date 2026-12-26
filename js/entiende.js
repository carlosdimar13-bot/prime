/* Entiende frases sueltas: "anoche salí hasta las 5", "me voy a Riga del jueves al domingo". Todo pasa en el móvil. */
(function(){
const L=typeof require!=='undefined'?require('./logic.js'):window.L;
const DIA=['lunes','martes','miercoles','jueves','viernes','sabado','domingo'],MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const liso=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,m=>m==='\u0303'?m:'').normalize('NFC').replace(/ñ/g,'n').replace(/\s+/g,' ').trim();
const NUM={un:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10};
/* Fechas que aparecen en la frase, en orden */
function fechas(t,hoy,past){
  const o=[],put=(i,d,k)=>o.push({i,d,k});let m;const w=L.dow(hoy);
  const dia=n=>past?L.add(hoy,-(((w-n+7)%7)||7)):L.add(hoy,(n-w+7)%7);
  let re=/\bpasado manana\b/g;while(m=re.exec(t))put(m.index,L.add(hoy,2));
  re=/\bmanana\b/g;while(m=re.exec(t)){const a=t.slice(Math.max(0,m.index-9),m.index);if(!/(pasado|la|esta|de la) $/.test(a))put(m.index,L.add(hoy,1))}
  re=/\b(anoche|ayer)\b/g;while(m=re.exec(t))put(m.index,L.add(hoy,-1));
  re=/\b(hoy|esta noche|esta tarde|esta manana|ahora)\b/g;while(m=re.exec(t))put(m.index,hoy);
  re=/\b(lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b/g;while(m=re.exec(t)){let d=dia(DIA.indexOf(m[1]));if(/^ que viene/.test(t.slice(re.lastIndex))&&L.mon(d)===L.mon(hoy))d=L.add(d,7);put(m.index,d)}
  re=/\b(?:el|del|al|dia|a|desde el|hasta el) (\d{1,2})(?: de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre))?\b(?! (?:km|kilom|min|hora|kg|dias))/g;
  while(m=re.exec(t)){const n=+m[1];if(n<1||n>31||/las? $/.test(t.slice(0,m.index+m[0].length-m[1].length)))continue;let[y,mo]=hoy.split('-').map(Number);if(m[2]){mo=MES.indexOf(m[2])+1;if(mo<+hoy.slice(5,7)-6)y++}else if(!past&&n<+hoy.slice(8)){mo++;if(mo>12){mo=1;y++}}const d=L.iso(new Date(y,mo-1,n));put(m.index,d,'n')}
  if(m=/\b(fin de semana|finde)\b/.exec(t)){const v=/que viene|proximo|siguiente/.test(t)&&w<5?7:0,s=w>=5&&!v?hoy:L.add(L.mon(hoy),5+v);put(m.index,s);put(m.index+1,L.add(L.mon(s),6))}
  else if(m=/\b(semana que viene|proxima semana|semana siguiente)\b/.exec(t)){const a=L.add(L.mon(hoy),7);if(!o.length){put(m.index,a);put(m.index+1,L.add(a,6))}else o.forEach(x=>{if(L.mon(x.d)===L.mon(hoy))x.d=L.add(x.d,7)})}
  else if(m=/\b(esta semana|toda la semana)\b/.exec(t)){put(m.index,hoy);put(m.index+1,L.add(L.mon(hoy),6))}
  return o.sort((a,b)=>a.i-b.i);
}
/* Desde y hasta de un viaje o unos exámenes */
function rango(t,hoy){
  const f=fechas(t,hoy);let a=null,b=null,m;
  const h=/\bhasta\b/.exec(t);
  if(h){const y=f.find(x=>x.i>=h.index),x=f.find(x=>x.i<h.index);a=x?x.d:hoy;b=y?y.d:null}
  else if(f.length>1){a=f[0].d;b=f[f.length-1].d}else if(f.length)a=f[0].d;
  if(!b&&(m=/\b(\d+|un|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez) (dia|semana|noche|mes)(e?s)?\b/.exec(t))){const n=(NUM[m[1]]||+m[1])*({dia:1,semana:7,noche:1,mes:30})[m[2]]+(m[2]==='noche'?1:0);a=a||hoy;b=L.add(a,n-1)}
  if(a&&b)while(b<a)b=L.add(b,7);
  return{a:a||null,b};
}
const NO=new Set('casa cama gimnasio gym clase uni universidad biblioteca fiesta copas marcha viaje dormir la el las los un una mi piso calle entrenar correr comer cenar tope saco poco'.split(' '));
function sitio(txt){
  let m=/(?:^|\s)(?:a|en|por|para|hacia)\s+(\p{Lu}[\p{L}'’]+(?:[ -]\p{Lu}[\p{L}'’]+)*)/u.exec(txt);if(m&&!DIA.includes(liso(m[1])))return m[1];
  m=/(?:voy|vamos|viaje|viajo|viajamos|vuelo|escapada|ire|iremos)\s+a\s+(\p{L}+)/iu.exec(txt);if(m){const p=liso(m[1]);if(!NO.has(p)&&!/(ar|er|ir)$/.test(p)&&!DIA.includes(p))return m[1][0].toUpperCase()+m[1].slice(1)}
  return'';
}
const ZON={pierna:/piernas?|cuadri|isquio|gemelo|glute|muslo|rodilla|tobillo|\bpies?\b/,pecho:/pecho|pectoral|triceps|hombro/,espalda:/espalda|dorsal|lumbar|biceps|brazos?|\bcodo/};
/* Devuelve una lista de cosas que han pasado o van a pasar. Lo que falta se queda a null y lo pregunta la app. */
function entiende(txt,hoy,hora=12){
  const o=[],T=liso(txt);if(!T)return o;
  const noct=hora<6?L.add(hoy,-1):hoy; // de madrugada, "hoy" sigue siendo el día anterior
  const has=k=>o.find(x=>x.k===k);
  // correr
  let m;const corre=/\b(he corrido|corri|he salido a correr|sali a correr|acabo de correr|he hecho (\d+[.,]?\d*) ?km)\b/.test(T);
  if(corre){const km=/(\d+[.,]?\d*) ?(km|kilom)/.exec(T),mi=/(\d+) ?(min|')/.exec(T),f=fechas(T,hoy,1)[0];o.push({k:'corri',d:f?f.d:hoy,km:km?+km[1].replace(',','.'):null,min:mi?+mi[1]:null});return o}
  // viajes: se miran en la frase entera, porque la vuelta suele ir después de una "y"
  const F=txt.split(/[.;\n]+/);let rest=[];
  F.forEach(raw=>{const t=liso(raw);if(!t)return;
    const r=rango(t,hoy),ex=/\b(examen|examenes|parcial|parciales|entrega|epoca de estudio)\b/.test(t);
    const v=/\bviaj|\bvuelo\b|\bescapada\b|\bestare fuera|\bestoy fuera|\bestar fuera|\bfuera de (casa|vilna)/.test(t)||(/\b(me voy|nos vamos|voy|vamos|ire|iremos|estare|estoy) (a|en|del?|desde)\b/.test(t)&&!/\b(voy|vamos) a [a-z]+(ar|er|ir)\b/.test(t)&&!/\b(de|a) (la )?(fiesta|copas|marcha|dormir|clase|gimnasio|gym|cama|uni|biblioteca|examenes)\b/.test(t)&&(sitio(raw)||r.b));
    if(v&&!ex){o.push({k:'viaje',a:r.a||hoy,b:r.b,n:sitio(raw),gym:/(con|hay|tengo|habra|tendre) gimnasio/.test(t)&&!/\bno (hay|tengo|habra|tendre) gimnasio|sin gimnasio/.test(t)?1:0});return}
    if(ex){let{a,b}=r;if(a&&!b){b=a;a=L.diff(hoy,b)>7?L.add(b,-7):hoy;if(b<hoy)a=b}o.push({k:'exam',a:a||hoy,b:b||null});return}
    rest.push(raw)});
  // el resto, trozo a trozo
  const P=rest.flatMap(x=>x.split(/,|\bpero\b|\s+y\s+(?=(?:hoy|mañana|el |esta |he |me |voy |tengo |estoy |ayer|anoche|no |dormi|salgo|sali))/i));
  let dolor=0;
  P.forEach(raw=>{const t=liso(raw),n0=o.length;if(!t)return;tr(raw,t);
    if(o.length===n0&&n0&&o[n0-1].k==='f'&&o[n0-1].d>=hoy&&o[n0-1].f)fechas(t,hoy,0).forEach(x=>o.push({k:'f',d:x.d,f:o[n0-1].f}))});
  function tr(raw,t){
    const pas=/\b(sali|salio|he salido|hemos salido|volvi|llegue|llegamos|bebi|bebimos|he bebido|anoche|ayer|resaca|resacoso|estuve|fuimos|hubo|me lie|nos liamos)\b/.test(t),f=fechas(t,hoy,pas)[0];
    if(/\b(ya estoy (bien|mejor)|ya me encuentro (bien|mejor)|me encuentro (bien|mejor)|estoy (mejor|perfecto|como nuevo|recuperado)|me he recuperado|ya no estoy mal[oa])\b/.test(t)){o.push({k:'ok',d:hoy});return}
    if(/\b(fiebre|gripe|vomit\w*|diarrea|covid|gastroenteritis|enferm[oa]|(estoy|me he puesto|ando|sigo) (muy )?mal[oa]|anginas|tos)\b/.test(t)){if(!has('malo'))o.push({k:'malo',a:f&&f.d<=hoy?f.d:hoy});return}
    if(/\b(mocos|resfriad[oa]|constipad[oa]|catarro|garganta)\b/.test(t)){o.push({k:'m',d:hoy});return}
    if(/\b(no he dormido|no dormi|no he pegado ojo|insomnio|(he )?dorm\w+ (muy |solo |fatal|mal|poco|nada|regular)\w*|dorm\w+ (solo |unas |como )*([1-5]|una|dos|tres|cuatro|cinco)\b|poco sueno|mala noche)/.test(t)&&!/\bbien\b/.test(t))o.push({k:'z',d:hoy});
    const noSal=/\bno (al final )?(voy a |vamos a |he |hemos )?(sal|sali)\w*|\bme quedo en casa\b/.test(t),sal=/\b(salgo|salimos|sali|salir|salido|saldre|fiesta|festival|copas|cubatas?|discoteca|disco|resaca|resacoso|borrach\w+|botellon|after|marcha|bebi|bebido|cervezas?|canas|cumpleanos|me lie|nos liamos|liada)\b/.test(t)&&!/\bsal\w+ (a|de) (correr|entrenar|andar|caminar|casa|clase|trabajar|pasear)/.test(t);
    if(noSal)o.push({k:'f',d:f?f.d:pas?L.add(noct,noct<hoy?0:-1):noct,f:0});
    else if(sal){
      const hs=/hasta las? (\d{1,2}|una|dos|tres|cuatro|cinco|seis|siete)/.exec(t),hh=hs?(NUM[hs[1]]||+hs[1]):null;
      let lv=null;if(hh)lv=hh>=3&&hh<=9?2:1;else if(/tranquil|un par|una (cerveza|cana|copa)\b|poco|pronto|algo rapido|sin beber|cena\b|suave/.test(t))lv=1;else if(/fiesta|discoteca|festival|resac|borrach|fuerte|fuertecit|mucho|copas|cubatas|after|botellon|liad|lie\b|liamos|tarde|madrugada|todo/.test(t))lv=2;
      let d;if(f)d=f.d;else d=pas?L.add(hoy,-1):noct;
      if(pas&&/\bhoy\b/.test(t))d=hora>=20?hoy:L.add(hoy,-1);
      if(!pas&&f&&f.d===hoy)d=noct;
      if(!pas&&fechas(t,hoy,0).length>1)fechas(t,hoy,0).forEach(x=>o.push({k:'f',d:x.d,f:lv}));else o.push({k:'f',d,f:lv});
    }
    if(/\b(cansad[oa]|reventad[oa]|agotad[oa]|muert[oa]|hecho polvo|sin energia|sin fuerzas|floj[oa]|destrozad[oa])\b/.test(t))o.push({k:'c',d:hoy});
    if(/\b(agujetas|cargad[oa]s?|me duelen?|dolor|molestias?|tocad[oa]s?|pinchazo)\b/.test(t)){const z=Object.keys(ZON).filter(k=>ZON[k].test(t));if(/cabeza|barriga|tripa|estomago/.test(t)&&!z.length)o.push({k:'c',d:hoy});else{o.push({k:'g',d:hoy,z:z.length?z:null});if(/rodilla|tobillo|codo|muneca|lumbar|pinch|punz/.test(t))dolor=1}}
    if(/\bno (puedo|podre) (entrenar|ir|hacer)|\bno (voy a )?(entreno|entrenar|entrenare)\b|\bpaso de entrenar\b|\bimposible entrenar\b|\bno me da tiempo a entrenar\b/.test(t))o.push({k:'skip',d:f?f.d:hoy});
    else if(/\b(poco tiempo|prisa|no tengo (mucho )?tiempo|media hora|(voy|ando) (muy )?justo|liad[oa]\b(?! ano)|a tope de)/.test(t)&&!has('f'))o.push({k:'t',d:f?f.d:hoy});
  }
  if(dolor)o.push({k:'dolor'});
  const u=new Map();o.forEach(x=>{const k=x.k+(x.d||x.a||''),y=u.get(k);if(y&&x.k==='f'&&x.f==null)return;u.set(k,x)});return[...u.values()];
}
L.entiende=entiende;if(typeof module!=='undefined')module.exports=entiende;
})();
