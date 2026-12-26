/** Local data stays in the browser. No server or remote credentials. */
const DB="dmd-proyecta360-local-v1", STORE="workspace", FALLBACK="dmd-proyecta360-fallback-v1";
type RecordData={data:any,revision:number,savedAt:string};
let backend:"idb"|"local"="idb",connection:Promise<IDBDatabase>|null=null;
function openDB(){if(connection)return connection;connection=new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE)};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error("Almacenamiento bloqueado por otra pestaña"));});return connection;}
export async function readWorkspace():Promise<RecordData|null>{
 try{const db=await openDB();return await new Promise((resolve,reject)=>{const req=db.transaction(STORE,"readonly").objectStore(STORE).get("current");req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error);});}
 catch{backend="local";const raw=localStorage.getItem(FALLBACK);return raw?JSON.parse(raw):null;}
}
export async function writeWorkspace(data:any,expected:number):Promise<number>{
 const next={data,revision:expected+1,savedAt:new Date().toISOString()};
 if(backend==="local"){const raw=localStorage.getItem(FALLBACK),rev=raw?JSON.parse(raw).revision:0;if(rev!==expected)throw Error("CONFLICT");localStorage.setItem(FALLBACK,JSON.stringify(next));return next.revision;}
 const db=await openDB();return await new Promise((resolve,reject)=>{const tx=db.transaction(STORE,"readwrite"),store=tx.objectStore(STORE),req=store.get("current");let conflict=false;req.onsuccess=()=>{const rev=req.result?.revision??0;if(rev!==expected){conflict=true;tx.abort();return;}store.put(next,"current")};req.onerror=()=>reject(req.error);tx.oncomplete=()=>resolve(next.revision);tx.onabort=()=>reject(conflict?Error("CONFLICT"):tx.error||Error("No se pudo guardar"));tx.onerror=()=>reject(tx.error||Error("No se pudo guardar"));});
}
/** La carpeta seleccionada pertenece al dispositivo; no es parte del respaldo ni se comparte. */
export async function readUsbHandle():Promise<any>{try{const db=await openDB();return await new Promise((res,rej)=>{const r=db.transaction(STORE,'readonly').objectStore(STORE).get('usb-folder');r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error)})}catch{return null}}
export async function saveUsbHandle(handle:any):Promise<void>{const db=await openDB();return await new Promise((res,rej)=>{const tx=db.transaction(STORE,'readwrite');if(handle)tx.objectStore(STORE).put(handle,'usb-folder');else tx.objectStore(STORE).delete('usb-folder');tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})}
