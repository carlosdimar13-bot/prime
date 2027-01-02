/* Versión instalada: busca cambios al abrir y avisa con un botón. Los datos no se tocan. */
const version={de:'2 de enero',reg:null,hay:false,at:0,
  pinta(){let b=document.getElementById('nueva');if(!this.hay){b&&b.remove();return}if(b)return;
    b=document.createElement('div');b.id='nueva';b.setAttribute('role','status');b.innerHTML='<span>Hay una versión nueva de PRIME</span><button data-a="vya">Actualizar</button>';document.body.append(b)},
  async busca(){if(!this.reg)return'no';this.at=Date.now();try{await this.reg.update()}catch{return'red'}
    for(let i=0;i<40&&!this.hay&&(this.reg.installing||this.reg.waiting);i++)await new Promise(r=>setTimeout(r,500));return this.hay?'hay':'al dia'},
  hoja(){return`<div style="display:grid;gap:8px"><h3>Versión de PRIME</h3><p class="mut">Tienes la del ${this.de}. Las nuevas se bajan solas al abrir la app con internet, y tus datos se quedan.</p><button class="btn b g" data-a="${this.hay?'vya':'vbus'}">${this.hay?'Actualizar':'Buscar versión nueva'}</button></div>`},
  async start(){if(!('serviceWorker' in navigator))return;const habia=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!habia&&!this.hay&&!this.uno){this.uno=1;return}this.hay=true;this.pinta()});
    try{this.reg=await navigator.serviceWorker.register('sw.js')}catch{return}
    this.at=Date.now();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-this.at>1800000)this.busca()});
    navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}
};
A.vya=()=>location.reload();
A.vbus=async b=>{b.disabled=true;b.textContent='Buscando';const r=await version.busca();if(sheet)drawSheet();toast(r==='hay'?'Hay una versión nueva. Pulsa Actualizar':r==='red'?'Sin conexión. Prueba cuando tengas internet':'Ya tienes la última')};
version.start();
