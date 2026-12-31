import {useEffect,useState} from "react";

const HOME="https://misaelfuenmayor2021-coder.github.io/fitocosmetica100-/";
export default function FitocienLaunchLink(){
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    const abort=new AbortController();
    const timer=setTimeout(()=>abort.abort(),2500);
    fetch(HOME+"lanzamiento.json",{method:"GET",cache:"no-store",credentials:"omit",signal:abort.signal})
      .then(r=>{if(!r.ok)throw Error("Aviso no disponible");return r.json()})
      .then(cfg=>{
        if(!cfg||!["proximamente","sin_aviso"].includes(cfg.aviso))return;
        const expiry=typeof cfg.vence==="string"&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(cfg.vence)?Date.parse(cfg.vence):NaN;
        setOpen(cfg.aviso==="sin_aviso"||(Number.isFinite(expiry)&&Date.now()>=expiry));
      }).catch(()=>{}).finally(()=>clearTimeout(timer));
    return ()=>{abort.abort();clearTimeout(timer)};
  },[]);
  const label=open?"Fitocien · Portal público":"Fitocien · Próximamente";
  const title=open?"Visita Fitocien, página pública indexada en Google":"Próximamente: Fitocien, página indexada en Google";
  return <a className="navbackup" style={{display:"flex",minHeight:44,alignItems:"center",color:"#e4be80"}} href={HOME} target="_blank" rel="noopener noreferrer" title={title} aria-label={title+". Abre en otra pestaña."}>{label} ↗</a>
}
