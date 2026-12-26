/** USD/VES: fuentes del tipo de cambio oficial, nunca tasas paralelas. */
export type Quote={name:string,url:string,value:number|null,date:string,checkedAt:string,error?:string,official?:boolean};
export type FxResult={quotes:Quote[],best:Quote|null,matched:string[],checkedAt:string,message:string};
const MONTHS=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
export function dateVE(now=new Date()){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Caracas',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);return ['year','month','day'].map(k=>parts.find(p=>p.type===k)?.value).join('-');}
export function normalizeDate(v:unknown):string{
 const s=String(v??'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const iso=s.match(/^(\d{4})-(\d{2})-(\d{2})/);if(iso)return `${iso[1]}-${iso[2]}-${iso[3]}`;
 const dm=s.match(/(\d{1,2})\s*(?:de\s+)?([a-z]+)\s*(?:de\s+)?(\d{4})/);if(dm){const n=MONTHS.indexOf(dm[2]==='setiembre'?'septiembre':dm[2]);if(n>=0)return `${dm[3]}-${String(n+1).padStart(2,'0')}-${dm[1].padStart(2,'0')}`;}
 const slash=s.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);return slash?`${slash[3]}-${slash[2].padStart(2,'0')}-${slash[1].padStart(2,'0')}`:'';
}
function value(v:unknown){if(typeof v==='number')return v;const s=String(v??'').trim().replace(/\s/g,'');return Number(s.includes(',')?s.replace(/\./g,'').replace(',','.'):s);}
export function validDate(d:string){return /^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+'T12:00:00Z'))&&new Date(d+'T12:00:00Z').toISOString().slice(0,10)===d;}
type Source={name:string,url:string,info:string,official?:boolean,html?:boolean,parse:(d:any)=>{rate:unknown,date:unknown}};
export const FX_SOURCES:Source[]=[
 {name:'Banco Central de Venezuela',url:'https://www.bcv.org.ve/',info:'https://www.bcv.org.ve/',official:true,html:true,parse:(raw:string)=>{const d=new DOMParser().parseFromString(raw,'text/html'),usd=d.querySelector('#dolar strong'),fecha=d.querySelector('.date-display-single');return {rate:usd?.textContent,date:fecha?.getAttribute('content')||fecha?.textContent};}},
 {name:'DolarVZLA',url:'https://rates.dolarvzla.com/bcv/current.json',info:'https://www.dolarvzla.com/dev/',parse:d=>({rate:d?.current?.usd,date:d?.current?.date})},
 {name:'BCV Today',url:'https://bcv.today/api/v1/rate.json',info:'https://bcv.today/api/',parse:d=>({rate:d?.USD,date:d?.effective_date})},
 {name:'Crom Studio',url:'https://datos.cromstudio.com.ve/tasa',info:'https://cromstudio.com.ve/blog/posts/api-publica-gratis-dolar-bcv-desarolladores-empresas/',parse:d=>({rate:d?.tasas?.USD,date:d?.fecha_valor})},
 {name:'DolarAPI · Oficial',url:'https://ve.dolarapi.com/v1/dolares/oficial',info:'https://dolarapi.com/docs/venezuela/operations/get-dolar-oficial',parse:d=>({rate:String(d?.fuente).toLowerCase()==='oficial'?d?.promedio:null,date:d?.fechaActualizacion})}
];
function isCurrent(q:Quote,today:string){return q.value!==null&&validDate(q.date)&&q.date<=today&&(Date.parse(today)-Date.parse(q.date))/86400000<=7;}
export function resolveQuotes(quotes:Quote[],today=dateVE()):FxResult{
 const checkedAt=new Date().toISOString(),valid=quotes.filter(q=>isCurrent(q,today));
 if(!valid.length)return {quotes,best:null,matched:[],checkedAt,message:'No llegó una tasa vigente comprobable. Se conserva la última tasa guardada; verifica el BCV.'};
 const latest=valid.map(q=>q.date).sort().at(-1)!,group=valid.filter(q=>q.date===latest);const official=group.find(q=>q.official);
 // Una fuente secundaria no puede sustituir la oficial; dos fuentes de igual fecha y valor son el mínimo automático.
 const matches=(q:Quote)=>group.filter(r=>Math.abs(Number(r.value)-Number(q.value))<=0.005);
 if(official){const peers=matches(official);if(peers.length<group.length)return {quotes,best:null,matched:[],checkedAt,message:'La fuente oficial y otras fuentes discrepan. Se conservó la última tasa; revisa las diferencias.'};return {quotes,best:official,matched:peers.map(x=>x.name),checkedAt,message:'Tasa leída directamente del BCV'+(peers.length>1?' y contrastada.':'. Otras fuentes no coincidieron en fecha o no respondieron.')};}
 const ranked=group.map(q=>({q,peers:matches(q)})).sort((a,b)=>b.peers.length-a.peers.length);const top=ranked[0];
 if(top.peers.length<2||top.peers.length!==group.length)return {quotes,best:null,matched:[],checkedAt,message:'Sin coincidencia suficiente para la fecha más reciente. No se reemplaza la tasa guardada.'};
 return {quotes,best:top.q,matched:top.peers.map(x=>x.name),checkedAt,message:'Tasa oficial reportada por '+top.peers.length+' fuentes coincidentes. Fuente primaria no disponible para esta fecha.'};
}
export async function fetchFx():Promise<FxResult>{
 const quotes=await Promise.all(FX_SOURCES.map(async(s):Promise<Quote>=>{const q:Quote={name:s.name,url:s.info,value:null,date:'',official:s.official,checkedAt:new Date().toISOString()};const ac=new AbortController(),timeout=setTimeout(()=>ac.abort(),10000);try{const response=await fetch(s.url,{signal:ac.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});if(!response.ok)throw Error('HTTP '+response.status);const raw=s.parse(s.html?await response.text():await response.json()),rate=value(raw.rate),date=normalizeDate(raw.date);if(!(rate>0&&Number.isFinite(rate))||!validDate(date))throw Error('Valor o fecha inválidos');return {...q,value:rate,date};}catch(e:any){return {...q,error:e?.name==='AbortError'?'Tiempo agotado':String(e?.message||'No disponible')};}finally{clearTimeout(timeout);}}));return resolveQuotes(quotes);
}
export const fmtRate=(n:unknown)=>Number(n||0).toLocaleString('es-VE',{minimumFractionDigits:2,maximumFractionDigits:4});
