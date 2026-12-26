/* Dibujos: cuerpo por delante y por detrás, pista, medallas e iconos. */
/* Iconos de Lucide (lucide.dev, licencia ISC) */
const IC={
hoy:'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',
semana:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M16 2v3"/><path d="M3 9h18"/><path d="M8 2v3"/><path d="M17 13h-6"/><path d="M13 17H7"/><path d="M7 13h.01"/><path d="M17 17h.01"/>',
comida:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>',
compra:'<path d="m15 11-1 9"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"/><path d="M4.5 15.5h15"/><path d="m5 11 4-7"/><path d="m9 11 1 9"/>',
progreso:'<path d="M5 21v-6"/><path d="M12 21V9"/><path d="M19 21V3"/>',
cal:'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
casa:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
izq:'<path d="m15 18-6-6 6-6"/>',
der:'<path d="m9 18 6-6-6-6"/>',
chat:'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
copo:'<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/>',
dots:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
lista:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
men:'<path d="M5 12h14"/>',
copia:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
ok:'<path d="M20 6 9 17l-5-5"/>',
x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
flag:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
zz:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
copa:'<path d="M8 22h8"/><path d="M7 10h10"/><path d="M12 15v7"/><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5"/>',
nota:'<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"/><circle cx="18" cy="16" r="3"/><circle cx="6" cy="19" r="3"/>',
pila:'<path d="M22 14v-4"/><path d="M6 14v-4"/><rect x="2" y="6" width="16" height="12" rx="2"/>',
rayo:'<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
reloj:'<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
termo:'<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0"/>',
avion:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"/>',
libro:'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
va:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
mas:'<path d="M5 12h14"/><path d="M12 5v14"/>',
cama:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
euro:'<path d="M4 10h12"/><path d="M4 14h9"/><path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"/>'
};
const ico=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
/* on: {músculo: 0..1}, op: músculos opcionales con trazo, lt: sobre fondo claro */
function bodies(on,op=[],lt){
  const sil=lt?'light-dark(#d9dee2,#454b53)':'var(--k2)',part=lt?'light-dark(#eef1f3,#343940)':'color-mix(in srgb,var(--k) 70%,var(--k2))',hot=lt?'var(--rojo)':'var(--kt)';
  const fig=(k,x)=>{const h=ANAT[k];return`<g transform="translate(${x} 0)"><path d="${h.x}" fill="${sil}"/><path d="${h.n}" fill="${part}" fill-opacity=".45"/>${Object.keys(h).filter(m=>MUS[m]).map(m=>{const v=on[m]||0,o=op.includes(m)&&!v;
    return`<path d="${h[m]}" fill="${v?hot:part}" ${v?`fill-opacity="${Math.max(.4,v)}"`:''} ${o?`stroke="${hot}" stroke-width="6" stroke-dasharray="13 10"`:''}/>`}).join('')}</g>`};
  const nm=Object.keys(on).filter(k=>on[k]).map(k=>MUS[k].toLowerCase()).join(', ');
  return`<svg viewBox="45 92 1250 1264" role="img" aria-label="Cuerpo de frente y de espalda${nm?'. Marcado: '+nm:''}" style="display:block;width:100%">${fig('f',0)}${fig('b',615)}</svg>`;
}
/* Barra vista de frente con los discos de un lado, con sus colores de verdad */
function barra(p){
  const H={25:52,20:52,15:46,10:40,5:30,2.5:23,1.25:17},W={25:13,20:11,15:9,10:8,5:7,2.5:6,1.25:5},K={25:'#d5232d',20:'#1b55b8',15:'#ffcb05',10:'#12803f',5:'#d9dee3',2.5:'#d5232d',1.25:'#8f989f'};let x=34;const n=p.reduce((a,k)=>a+W[k]+2,0),T=Math.max(96,44+n);
  return`<svg viewBox="0 0 ${T} 56" aria-hidden="true" style="width:${T}px;height:56px;flex:none"><path d="M0 28H${T}" stroke="currentColor" stroke-width="5"/><path d="M29 19v18" stroke="currentColor" stroke-width="6"/>${p.map(k=>{const r=`<rect x="${x}" y="${28-H[k]/2}" width="${W[k]}" height="${H[k]}" rx="2.500" fill="${K[k]}"/><rect x="${x+W[k]*.68}" y="${28-H[k]/2}" width="${W[k]*.32}" height="${H[k]}" rx="1.500" fill="#000" fill-opacity=".2"/>`;x+=W[k]+2;return r}).join('')}</svg>`;
}
/* Medalla: un disco pequeño. Sin conseguir, se va llenando el borde */
function medal(m){
  const f=Math.min(1,m.v/m.g),c=2*Math.PI*36,K=[['#d5232d','#a3141d'],['#1b55b8','#123c87'],['#ffcb05','#d9a400'],['#12803f','#0b5c2c'],['#2b2f34','#16181b']][m.i%5],n=String(m.b).length,fs=n>3?19:n>2?23:27;
  return`<svg viewBox="0 0 80 80" aria-hidden="true">${m.ok?`<circle cx="40" cy="40" r="39" fill="${K[1]}"/><circle cx="40" cy="40" r="37" fill="${K[0]}"/><path d="M8 40A32 32 0 0 1 40 8" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="40" cy="40" r="25" fill="#fff"/><circle cx="40" cy="40" r="25" fill="none" stroke="${K[1]}" stroke-width="2"/>`:`<circle cx="40" cy="40" r="36" fill="none" stroke="var(--line)" stroke-width="6"/>${f>0?`<circle cx="40" cy="40" r="36" fill="none" stroke="var(--mut)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${f*c} ${c}" transform="rotate(-90 40 40)"/>`:''}`}<text x="40" y="${40+fs*.36}" text-anchor="middle" fill="${m.ok?'#17191c':'currentColor'}" ${m.ok?'':'fill-opacity=".6"'} style="font:800 ${fs}px Archivo,Arial,sans-serif">${m.b}</text></svg>`;
}
