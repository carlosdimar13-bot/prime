/* Guardado: copia en el móvil al instante y en la base de datos privada de cada persona cuando hay red. */
const store={docs:{},dirty:{},ready:false,uid:null,col:null,busy:false,mode:'load',on:()=>{},
  load(){try{const j=JSON.parse(localStorage.getItem('mp-docs')||'{}');this.docs=j.docs||{};this.dirty=j.dirty||{};this.uid=j.uid||null}catch{}},
  keep(){try{localStorage.setItem('mp-docs',JSON.stringify({docs:this.docs,dirty:this.dirty,uid:this.uid}))}catch{}},
  put(id,data){const d=JSON.parse(JSON.stringify(data));delete d.id;d.u=Date.now();this.docs[id]=d;L.rev++;this.dirty[id]=1;this.keep();this.label();clearTimeout(this.t);this.t=setTimeout(()=>this.flush(),600)},
  del(id){this.put(id,{del:1})},
  label(){const e=document.getElementById('sync'),n=Object.keys(this.dirty).length;this.estado=this.mode==='load'?'Cargando tus datos':this.mode==='local'?'Guardado solo en este móvil':this.mode==='off'?'Sin conexión. Se guarda al volver':n?'Guardando':'Guardado';
    // arriba solo se avisa si algo va mal
    const t=this.mode==='off'?'Sin conexión. Lo que apuntes se guarda al volver.':this.mode==='local'&&window.claude?'No se está guardando en tu cuenta, solo en este móvil.':'';if(e&&e.textContent!==t)e.textContent=t},
  async flush(){
    if(!this.col||!this.ready||this.busy)return;this.busy=true;
    try{for(const id of Object.keys(this.dirty)){const d=this.docs[id],u=d&&d.u;if(!d){delete this.dirty[id];continue}
        await this.col.doc(id).set(d);if(this.docs[id].u===u)delete this.dirty[id]}
      this.mode='db'}
    catch(e){this.mode=e&&(e.code==='revoked'||e.code==='not_granted'||e.code==='invalid_argument'||e.code==='quota_exceeded')?'local':'off';clearTimeout(this.rt);if(this.mode==='off')this.rt=setTimeout(()=>this.flush(),15000)}
    this.busy=false;this.keep();this.label();
    if(Object.keys(this.dirty).length&&this.mode==='db')setTimeout(()=>this.flush(),300);
  },
  async start(){
    this.label();
    const local=()=>{this.mode='local';this.label()};
    if(!window.claude||!window.claude.use)return local();
    let user,db;try{[user,db]=await Promise.all([claude.use('user'),claude.use('db')])}catch{}
    const id=user&&await user.id().catch(()=>null);
    if(!db||!id)return local();
    if(this.uid&&this.uid!==id){this.docs={};this.dirty={};L.rev++}
    this.uid=id;this.col=db.collection('data/users/'+id);
    const slow=setTimeout(()=>{if(!this.ready){this.mode='off';this.label()}},10000);
    this.col.onSnapshot(s=>{
      const cache=s.metadata.fromCache;let ch=false;const seen=new Set();
      s.docs.forEach(d=>{seen.add(d.id);const v=d.data();
        if(this.dirty[d.id]){if(!this.ready&&!cache&&d.id==='config'){this.docs[d.id]={...v,...this.docs[d.id]};ch=true}return}
        if((this.docs[d.id]||{}).u!==v.u){this.docs[d.id]=JSON.parse(JSON.stringify(v));ch=true}});
      if(!cache){for(const k in this.docs)if(!seen.has(k)&&!this.dirty[k]){delete this.docs[k];ch=true}
        clearTimeout(slow);if(!this.ready){this.ready=true;ch=true}this.mode='db';this.keep();this.flush()}
      this.label();if(ch){L.rev++;this.on()}
    },()=>{clearTimeout(slow);local()});
    addEventListener('online',()=>this.flush());
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)this.flush()});
  }};

/* Fotos: en los archivos privados de la app cuando está en Claude, o dentro del propio móvil si está instalada aparte. */
const pho={ok:false,as:null,db:null,mem:{},
  async start(){
    if(window.claude&&window.claude.use){this.as=await claude.use('assets').catch(()=>null);this.ok=!!this.as;return this.ok}
    try{this.db=await new Promise((r,j)=>{const q=indexedDB.open('miplan-fotos',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});this.ok=true}catch{}return this.ok},
  tx(m,f){return new Promise((r,j)=>{const q=f(this.db.transaction('f',m).objectStore('f'));q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)})},
  async add(file){
    const b=await createImageBitmap(file,{imageOrientation:'from-image'}),k=Math.min(1,1280/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.84));
    if(this.as){const r=await this.as.upload(blob,{type:'image/jpeg'});return{a:r.id}}
    const l=Date.now().toString(36);await this.tx('readwrite',s=>s.put(blob,l));return{l}},
  async url(x){try{if(x.a&&/^[\w-]{8,64}$/.test(x.a))return'/_blob/'+x.a;if(x.l&&this.db){if(!this.mem[x.l]){const b=await this.tx('readonly',s=>s.get(x.l));if(!b)return'';this.mem[x.l]=URL.createObjectURL(b)}return this.mem[x.l]}}catch{}return''},
  async del(x){try{if(x.a&&this.as)await this.as.delete(x.a);if(x.l&&this.db)await this.tx('readwrite',s=>s.delete(x.l))}catch{}}
};
