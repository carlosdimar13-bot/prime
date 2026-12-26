/* Copia en el GitHub privado de cada uno. Solo va en la versión instalada.
   La clave se queda en este móvil: ni entra en la copia de seguridad ni en los datos. */
const nube={k:'',sha:null,at:0,pend:0,mal:'',busy:false,seen:0,
  own:location.hostname.endsWith('.github.io')?location.hostname.split('.')[0]:'',repo:'prime-datos',file:'prime.json',api:'https://api.github.com',
  load(){try{const j=JSON.parse(localStorage.getItem('mp-nube')||'{}');this.k=j.k||'';this.at=j.at||0;this.pend=j.pend||0;this.mal=j.mal||''}catch{}},
  keep(){try{localStorage.setItem('mp-nube',JSON.stringify({k:this.k,at:this.at,pend:this.pend,mal:this.mal}))}catch{}},
  req(p,o={}){return fetch(this.api+'/repos/'+this.own+'/'+this.repo+p,{method:o.m||'GET',cache:'no-store',headers:{Authorization:'Bearer '+this.k,Accept:o.raw?'application/vnd.github.raw+json':'application/vnd.github+json'},body:o.b?JSON.stringify(o.b):undefined,signal:AbortSignal.timeout(20000)})},
  b64(t){const b=new TextEncoder().encode(t);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)},
  de64(t){return new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g,'')),c=>c.charCodeAt(0)))},
  texto(d){return'{"prime":1,"docs":{\n'+Object.keys(d).sort().map(k=>JSON.stringify(k)+':'+JSON.stringify(d[k])).join(',\n')+'\n}}\n'},
  vale:k=>/^(config|stock|resumen|[sbmcdpevxyf]-[\w-]{1,40})$/.test(k),
  async lee(){
    const r=await this.req('/contents/'+this.file);
    if(r.status===404){const q=await this.req('');if(!q.ok)throw{s:q.status===401?401:403};this.sha=null;return{}}
    if(!r.ok)throw{s:r.status};
    const j=await r.json();this.sha=j.sha;let t;
    if(j.content)t=this.de64(j.content);else{const q=await this.req('/contents/'+this.file,{raw:1});if(!q.ok)throw{s:q.status};t=await q.text()}
    const o=JSON.parse(t);if(!o||typeof o.docs!=='object')throw{s:'roto'};return o.docs},
  /* Junta las dos copias: en cada cosa gana la que se tocó la última */
  junta(re){let baja=false,sube=false;const D=store.docs;
    if(!this.at&&re.config&&D.config&&!D.config.del){D.config={...re.config,...D.config,u:Math.max(re.config.u||0,D.config.u||0)+1};baja=true}
    for(const k in re){if(!this.vale(k)||!re[k]||typeof re[k]!=='object')continue;if(!D[k]||(re[k].u||0)>(D[k].u||0)){D[k]=re[k];baja=true}}
    for(const k in D)if(!re[k]||(D[k].u||0)>(re[k].u||0))sube=true;
    if(baja){L.rev++;store.keep();store.on()}return sube},
  async sync(){
    if(!this.k||!this.own||this.busy)return;this.busy=true;clearTimeout(this.t);const p0=this.pend;
    try{for(let i=0;;i++){
        const sube=this.junta(await this.lee());this.seen=Date.now();if(!sube)break;
        const r=await this.req('/contents/'+this.file,{m:'PUT',b:{message:'PRIME',content:this.b64(this.texto(store.docs)),...(this.sha?{sha:this.sha}:{})}});
        if(r.ok){this.sha=(await r.json()).content.sha;break}
        if((r.status===409||r.status===422)&&i<3)continue;throw{s:r.status}}
      this.at=Date.now();this.mal='';if(this.pend===p0)this.pend=0}
    catch(e){this.mal=e&&e.s===401?'clave':e&&(e.s===403||e.s===404)?'permiso':e&&e.s?'raro':'red'}
    this.busy=false;this.keep();this.pinta();
    if(this.pend&&!this.mal)this.luego(3000);else if(this.mal==='red'||this.mal==='raro')this.luego(60000)},
  luego(ms){clearTimeout(this.t);this.t=setTimeout(()=>this.sync(),ms)},
  toca(){if(!this.k)return;this.pend=Date.now();this.keep();this.pinta();this.luego(document.hidden?0:8000)},
  estado(){return!this.k?'':this.mal==='clave'?'La clave no vale o ha caducado. Pega una nueva.':this.mal==='permiso'?`La clave no puede escribir en ${this.repo}. Crea otra con permiso de lectura y escritura en "Contents".`:this.mal==='red'?'Sin conexión. Se copia al volver.':this.mal==='raro'?'GitHub no responde bien. Lo intento otra vez en un minuto.':this.pend||this.busy?'Copiando.':this.at?'Copiado '+(L.iso(new Date(this.at))===today()?'hoy':'el '+L.long(L.iso(new Date(this.at))))+' a las '+new Date(this.at).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})+'.':'Copiando.'},
  pinta(){const e=document.getElementById('nubest');if(e)e.textContent=this.estado();const s=document.getElementById('sync');if(s){const t=this.mal==='clave'||this.mal==='permiso'?'Claude no está viendo tus datos. Míralo en Ajustes.':'';if(s.textContent!==t)s.textContent=t}},
  hoja(){return`<div style="display:grid;gap:8px" id="nube"><h3>Que Claude vea tus datos</h3>${this.own?`<p class="mut">PRIME guarda una copia en tu GitHub privado cada vez que apuntas algo. Las fotos no se copian.</p>${this.k?`<p id="nubest" role="status">${this.estado()}</p>`:''}<label>${this.k?'Cambiar la clave':'Clave de GitHub'}<input id="nubek" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_"></label><button class="btn b" data-a="nubeok">${this.k?'Cambiar':'Conectar'}</button>${this.k?'<div class="lks"><button class="lk" data-a="nubeya">Copiar ahora</button><button class="lk" data-a="nubeno">Desconectar</button></div>':''}`:'<p class="mut">Solo funciona abriendo PRIME desde tu dirección de GitHub.</p>'}</div>`},
  start(){this.load();
    const put=store.put,lab=store.label;store.put=function(...a){put.apply(this,a);nube.toca()};store.label=function(){lab.call(this);nube.pinta()};
    addEventListener('online',()=>this.sync());
    document.addEventListener('visibilitychange',()=>{if(document.hidden?this.pend:Date.now()-this.seen>120000)this.sync()});
    setTimeout(()=>this.sync(),600)}
};
A.nubeok=async b=>{const k=$('#nubek').value.trim();if(!/^(github_pat_|ghp_)\w{20,}$/.test(k))return mal('nubek','Eso no parece una clave de GitHub. Empieza por github_pat_');
  const antes=nube.k;b.disabled=true;b.textContent='Comprobando';nube.k=k;nube.mal='';nube.sha=null;await nube.sync();
  if(nube.mal==='clave'||nube.mal==='permiso'){const t=nube.estado();nube.k=antes;nube.mal='';nube.keep();drawSheet();return mal('nubek',t)}
  render();drawSheet();toast(nube.mal?'Clave guardada. Se copia cuando haya conexión':'Conectado. Claude ya puede ver tus datos')};
A.nubeya=async()=>{await nube.sync();toast(nube.mal?nube.estado():'Copiado')};
A.nubeno=()=>{nube.k='';nube.at=0;nube.pend=0;nube.mal='';nube.keep();render();drawSheet();toast('Desconectado. Tus datos siguen en este móvil')};
nube.start();
