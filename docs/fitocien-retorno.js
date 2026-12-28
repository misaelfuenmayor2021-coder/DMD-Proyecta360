/* Enlace aislado para el despliegue compilado actual; no modifica datos ni procesos de DMD. */
(()=>{"use strict";
 const HOME="https://misaelfuenmayor2021-coder.github.io/fitocosmetica100-/";
 let open=false;
 function mount(){
  const sidebar=document.querySelector(".sidebar-bottom");
  if(!sidebar||sidebar.querySelector("[data-fitocien-retorno]")||[...sidebar.querySelectorAll("a")].some(a=>a.href.startsWith(HOME)))return;
  const a=document.createElement("a");
  a.dataset.fitocienRetorno="1";a.className="navbackup";a.href=HOME;a.target="_blank";a.rel="noopener noreferrer";
  a.style.cssText="display:flex;min-height:44px;align-items:center;color:#e4be80";
  sidebar.prepend(a);label();
 }
 function label(){
  for(const a of document.querySelectorAll("[data-fitocien-retorno]")){
   a.textContent=open?"Fitocien · Portal público ↗":"Fitocien · Próximamente ↗";
   a.title=open?"Visita Fitocien, página pública":"Próximamente: Fitocien, página indexada en Google";
   a.setAttribute("aria-label",a.title+". Abre en otra pestaña.");
  }
 }
 const root=document.getElementById("root");if(!root)return;
 const observer=new MutationObserver(mount);observer.observe(root,{childList:true,subtree:true});mount();
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),2500);
 fetch(HOME+"lanzamiento.json",{method:"GET",cache:"no-store",credentials:"omit",signal:abort.signal})
 .then(r=>{if(!r.ok)throw Error("Aviso no disponible");return r.json()})
 .then(cfg=>{if(!cfg||!["proximamente","sin_aviso"].includes(cfg.aviso))return;
 const expires=typeof cfg.vence==="string"&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(cfg.vence)?Date.parse(cfg.vence):NaN;
 open=cfg.aviso==="sin_aviso"||(Number.isFinite(expires)&&Date.now()>=expires);label();
 }).catch(()=>{}).finally(()=>clearTimeout(timer));
})();
