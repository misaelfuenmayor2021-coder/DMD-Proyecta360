export const STATES=["Amazonas","Anzoátegui","Apure","Aragua","Barinas","Bolívar","Carabobo","Cojedes","Delta Amacuro","Dependencias Federales","Distrito Capital","Falcón","Guárico","La Guaira","Lara","Mérida","Miranda","Monagas","Nueva Esparta","Portuguesa","Sucre","Táchira","Trujillo","Yaracuy","Zulia"];
export const TYPES=["Construcción nueva","Obra civil","Remodelación","Ampliación o anexo","Demolición","Mantenimiento","Estudio topográfico","Estudio geotécnico","Consultoría y diseño","Desarrollo inmobiliario propio"];
export const STATUS=["Borrador","En evaluación","En planificación","Pendiente de aprobación","Aprobado","En ejecución","Suspendido","Finalizado técnicamente","En liquidación","Cerrado","Cancelado"];
export const DATE="2026-12-26";
export const sources=[
{id:"civ",name:"Visor CIV–DataLaing",region:"Nacional",type:"Institucional",date:"Consulta 26/12/2026",detail:"Estudios mensuales de insumos, partidas, APU y FCAS. Base completa no importada: acceso y licencia por verificar.",url:"https://visorciv.net/"},
{id:"mar",name:"Alcaldía de Maracaibo · Decreto 048-2025 (fe de errata)",region:"Zulia",type:"Oficial histórico",date:"27/03/2025",detail:"Tabulador municipal de edificaciones y vialidad. Precios completos de partida en Bs históricos; no son salarios ni precios actuales.",url:"https://concejomunicipaldemaracaibo.org/wp-content/uploads/2025/05/DECRETO-048-2025.pdf"},
{id:"guide",name:"Biblioteca CIV–3HP",region:"Nacional",type:"Metodología histórica",date:"Consulta 26/12/2026",detail:"Documentos de costos, FCAS, guías y convenciones; comprobar vigencia.",url:"https://d3hp.fjcj.uk/"},
{id:"inces",name:"INCES · Formación técnica",region:"Nacional",type:"Institución",date:"Pendiente de validar tabulador",detail:"Capacitación y certificación de oficios. No se ha comprobado un tabulador nacional de costos vigente.",url:"https://www.inces.gob.ve/"},
{id:"one",name:"OneEstimate · Guía APU Venezuela 2026",region:"Nacional",type:"Referencia comercial",date:"2026",detail:"Rangos de jornales publicados para Caracas, Valencia y Maracaibo. No oficiales; validar con trabajadores y convenios.",url:"https://oneestimate.ai/es/blog/apu-construccion-venezuela-2026"},
{id:"dmd",name:"Tabulador particular DMD",region:"Todas las regiones",type:"Interno editable",date:"Según aprobación",detail:"Precios propios por zona, oficio y obra. Prioridad a la realidad de campo validada.",url:""}
];
const epa="https://ve.epaenlinea.com/";
const mat=(id:string,name:string,category:string,unit:string,region:string,price:number|null,supplier:string,url:string,note:string)=>({id,name,category,unit,region,price,supplier,url,note,date:DATE,kind:price===null?"Por cotizar":"Web · sin validar"});
export const materials=[
mat("cem2","Cemento Portland II Catatumbo 42,5 kg","Aglomerantes","saco","Zulia",9.95,"EPA",epa+"cemento-portland-tipo-ii-gris-42-5-kg.html","Precio de referencia; confirmar en tienda."),
mat("cem1","Cemento Portland I CSC 42,5 kg","Aglomerantes","saco","Distrito Capital",12.40,"EPA",epa+"cemento-portland-tipo-i-gris-42-5-kg.html","Especificación distinta del tipo II: no equivalentes."),
mat("cemal","Cemento gris 42,5 kg","Aglomerantes","saco","Zulia",18.70,"Alpeca","https://alpeca.net/product/cemento-gris-x-saco-42-5kg/","Consultar marca, flete y disponibilidad."),
mat("cmm","Cemento gris CPCA1 42,5 kg","Aglomerantes","saco","Nacional",14.52,"Grupo Migo","https://grupomigo.net/producto/6362","Detalle, contra pedido."),
mat("arena","Arena lavada a granel","Agregados","m³","Nacional",46.35,"Grupo Migo","https://grupomigo.net/producto/10598","Precio detal; confirmar tienda, flete y volumen."),
mat("arena-l","Arena lavada a granel","Agregados","m³","Lara",49,"Ferre Morenita / MercadoLibre","https://articulo.mercadolibre.com.ve/MLV-950556542-arena-lavada-por-metro-cubico-_JM","Publicación histórica rastreada; confirmar precio y disponibilidad."),
mat("piedra","Piedra picada","Agregados","m³","Nacional",null,"Proveedor local","","Falta cotización verificada."),mat("polvillo","Polvillo de piedra","Agregados","m³","Nacional",null,"Proveedor local","","Falta cotización verificada."),
mat("ceram","Cerámica Caico Lara vidriada 26 × 26","Revestimientos","m²","Nacional",23.24,"EPA",epa+"caico-lara-vidriada-26x26cm.html","Precio publicado por m²; $25,10 caja. Confirmar lote y disponibilidad."),
mat("adh","Pego gris Pegutil 10 kg","Morteros","saco","Nacional",4.29,"EPA",epa+"pego-gris-standard-pegutil-10-kg.html","Precio de ficha; categoría muestra otros precios: confirmar."),
mat("adhw","Pego blanco Pegutil 10 kg","Morteros","saco","Nacional",7.25,"EPA",epa+"pego-blanco-standard-util-10-kg.html","Adhesivo de interior; validar ficha."),
mat("mdf","MDF 18 mm 1,22 × 2,44 m","Ebanistería","lámina","Nacional",74.90,"EPA",epa+"lamina-mdf-18mm-1-22x2-44-m.html","Confirmar acabado, corte y transporte."),
mat("clavos","Clavos acero liso 1½″ × 2 mm (50 uds)","Consumibles","caja","Nacional",2.99,"EPA",epa+"clavo-de-acero-liso-1-1-2-x-2mm-50-pzas.html","Precio publicado histórico; confirmar."),
...["Cabilla 3/8″ × 12 m","Bloque de arcilla","Granalla de mármol","Boquilla","Tornillos","Pintura","Tubos PVC","Cable eléctrico","Melamina","Disco de corte","Sacos para escombros","Impermeabilizante","Agua","Separadores"].map((name,i)=>mat("pending"+i,name,["Acero","Mampostería","Revestimientos","Morteros","Consumibles","Pinturas","Plomería","Electricidad","Ebanistería","Consumibles","Consumibles","Impermeabilización","Agregados","Consumibles"][i],["pieza","pieza","kg","kg","unidad","galón","metro","metro","lámina","unidad","unidad","kg","m³","unidad"][i],"Nacional",null,"Por definir","","Registrar precio local."))
];
export const roles=["Maestro de obra","Ingeniero civil","Arquitecto","Topógrafo","Especialista geotécnico","Inspector","Responsable de seguridad","Administrador de obra","Contador","Capatáz","Albañil","Ayudante","Obrero","Ceramista","Frisador","Carpintero","Ebanista","Cabillero","Herrero / soldador","Electricista","Plomero","Pintor","Operador de maquinaria","Impermeabilizador","Almacenista","Asesor inmobiliario"];
const rates:any={"Maestro de obra":[25,35],"Albañil":[18,25],"Ayudante":[10,14],"Obrero":[8,12],"Carpintero":[20,28],"Cabillero":[20,28],"Electricista":[22,30],"Plomero":[20,28],"Pintor":[15,20]};
export const labor=roles.map((role,i)=>({id:"rol"+i,role,region:"Nacional",source:rates[role]?"OneEstimate 2026":"DMD · por definir",min:rates[role]?.[0]??null,max:rates[role]?.[1]??null,daily:null,hours:8,notes:rates[role]?"Rango comercial, no tarifa obligatoria. Validar localmente.":"Registrar remuneración acordada.",date:DATE}));
export const historical=[
["E1325010SN","Demolición de friso en paredes","m²",208.67],["E1325020SN","Demolición de cerámica sin recuperación","m²",208.67],["E1325021SN","Remoción recuperable de cerámica de baño","m²",211.20],["E352200250","Malla soldada: suministro, traslado y colocación","kg",265.46]
].map(([code,name,unit,price])=>({code,name,unit,price,source:"Maracaibo · fe de errata 2025",date:"27/03/2025",currency:"Bs",region:"Zulia"}));
export const norms=[
{name:"Ordenanza 111-2024 · Control de construcciones y urbanismos",region:"Zulia / Maracaibo",group:"Permisología",summary:"Consulta municipal sobre obras nuevas, remodelaciones que afectan fachada o variables urbanas, y demoliciones. Verificar alcance exacto y trámite aplicable.",url:"https://cpu.alcaldiabolivarianademaracaibo.org/documento_legal/ordenanza-sobre-control-de-construcciones-y-urbanismos-del-municipio-maracaibo/"},
{name:"CPU Maracaibo · consultas y trámites",region:"Zulia / Maracaibo",group:"Permisología",summary:"Consulta preliminar, variables urbanas, catastro, habitabilidad y permisos; las remodelaciones dependen del alcance.",url:"https://cpu.alcaldiabolivarianademaracaibo.org/preguntas-y-respuestas-frecuentes/"},
{name:"Ley de Ejercicio de Ingeniería, Arquitectura y Profesiones Afines",region:"Nacional",group:"Responsabilidad técnica",summary:"Consulta del decreto 4444 de 1958 y reglamento profesional; verificar habilitación, firma y vigencia.",url:"https://cidezinforma.com/wp-content/uploads/2022/10/ley-del-ejercicio-de-la-ingenieria-y-reglamento-interno-del-civ.pdf"},
{name:"LOPCYMAT",region:"Nacional",group:"Seguridad laboral",summary:"Prevención y condiciones de seguridad. Establecer controles, responsables, evaluación de riesgos y cumplimiento según la actividad.",url:"https://www.serviotovar.com.ve/wp-content/uploads/2024/10/LOPCYMAT.pdf"},
{name:"FONDONORMA / catálogo de normas venezolanas",region:"Nacional",group:"Normas técnicas",summary:"Consultar ediciones y aplicabilidad de COVENIN 2000, 1756, 1753, 1618, 200, 2260, 2237, y normas por especialidad. No se incluyen copias íntegras licenciadas.",url:"https://fondonorma.org.ve/inicio/"},
{name:"SAREN · Registros y notarías",region:"Nacional",group:"Inmobiliaria",summary:"Verificar requisitos y situación registral del inmueble, titularidad, gravámenes y formalización de operaciones.",url:"https://www.saren.gob.ve/"},
{name:"BCV · Tipo de cambio",region:"Nacional",group:"Economía",summary:"Consultar tasa oficial y fecha de vigencia. Registrar tasa comprobada en cada operación; no usar cotizaciones antiguas.",url:"https://www.bcv.org.ve/"},
{name:"INCES · Formación de oficios",region:"Nacional",group:"Formación",summary:"Consultar programas para maestros de obra, albañilería, carpintería y oficios. Directorio de asociaciones regionales pendiente de verificar.",url:"https://www.inces.gob.ve/"}
];
export const templates:any={
"Demolición de piso":{unit:"m²",basis:"floor",resources:["Protección del área","Martillo eléctrico o herramienta evaluada","Sacos para escombros","Control de polvo","Transporte y disposición","Albañil","Ayudante","Maestro de obra"],risks:"Instalaciones ocultas, polvo, ruido, afectación del soporte"},
"Colocación de cerámica":{unit:"m²",basis:"floor",resources:["Cerámica","Pego","Boquilla","Separadores","Cortadora","Ceramista","Ayudante"],risks:"Cortes, polvo, posturas, electricidad"},
"Friso de paredes":{unit:"m²",basis:"walls",resources:["Cemento","Arena","Agua","Herramientas","Frisador","Ayudante"],risks:"Caídas, contacto con cemento, polvo"},
"Piso de granito vaciado":{unit:"m²",basis:"floor",resources:["Granalla","Cemento","Pigmento","Perfiles","Agua","Abrasivos","Pulidora","Albañil"],risks:"Polvo, equipos eléctricos, cargas"},
"Pintura":{unit:"m²",basis:"walls",resources:["Sellador","Pintura","Lijas","Brochas","Pintor"],risks:"Vapores, acceso y altura"},
"Mampostería":{unit:"m²",basis:"walls",resources:["Bloques","Cemento","Arena","Agua","Albañil","Ayudante"],risks:"Cargas, polvo, estabilidad"},
"Movimiento de tierra":{unit:"m³",basis:"volume",resources:["Excavadora","Operador","Transporte","Topógrafo"],risks:"Derrumbes, interferencias, maquinaria"},
"Electricidad":{unit:"punto",basis:"manual",resources:["Cable","Canalización","Accesorios","Electricista"],risks:"Electricidad, incendios"},
"Plomería":{unit:"punto",basis:"manual",resources:["Tuberías","Conexiones","Válvulas","Plomero"],risks:"Fugas, presión, espacios confinados"},
"Ebanistería":{unit:"m²",basis:"manual",resources:["MDF","Melamina","Tornillos","Herrajes","Ebanista"],risks:"Corte, polvo, ruido"},
"Carpintería y encofrado":{unit:"m²",basis:"manual",resources:["Madera","Clavos","Tornillos","Carpintero"],risks:"Cortes, caídas"},
"Acero y cabillas":{unit:"kg",basis:"manual",resources:["Cabilla","Alambre","Cabillero"],risks:"Cortes, cargas"},
"Impermeabilización":{unit:"m²",basis:"floor",resources:["Membrana","Sellador","Impermeabilizador"],risks:"Altura, productos químicos"},
"Topografía":{unit:"servicio",basis:"manual",resources:["Topógrafo","Estación total / GNSS","Nivel","Puntos de control"],risks:"Terreno, tránsito"},
"Estudio geotécnico":{unit:"servicio",basis:"manual",resources:["Ingeniero geotécnico","Muestreo y ensayos","Informe"],risks:"Perforaciones, terreno, servicios enterrados"}
};
export function uid(){return typeof crypto!=="undefined"&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)}
export function route(type:string,activity:string){
const newBuild=["Construcción nueva","Obra civil","Ampliación o anexo","Desarrollo inmobiliario propio"].includes(type),survey=type==="Estudio topográfico",soil=type==="Estudio geotécnico";
return [
["Alcance y contrato","Definir cliente, sitio, objetivos y modalidad","Obligatorio"],
["Levantamiento y mediciones","Medidas, fotografías, croquis y estado existente","Obligatorio"],
["Topografía y puntos de control","Linderos, coordenadas, cotas, mensura y replanteo",newBuild||survey?"Condicional":"Según alcance"],
["Estudio de suelo / geotecnia","Investigación, ensayos, capacidad portante e informe profesional",newBuild||soil?"Condicional":"Según alcance"],
["Planos y diseño","Croquis y documentación técnica; revisión del profesional",newBuild?"Obligatorio":"Condicional"],
["Permisología y títulos","Consultar normativa municipal, titularidad, CIV y servicios","Condicional"],
["Seguridad y riesgos","Evaluación, controles, responsables y plan preventivo","Obligatorio"],
...(activity.includes("Demolición")||type==="Demolición"?[["Demolición y gestión de residuos","Identificar interferencias, protección, retiro de escombros","Obligatorio"]]:[]),
["Cómputos métricos y APU","Cantidades, insumos, HH y tabulador específico","Obligatorio"],
["Presupuesto y aprobación","Revisar costos, condiciones y autorizaciones","Obligatorio"],
["Movilización y recursos","Personal, materiales, herramientas y compras","Obligatorio"],
["Ejecución y administración","Control de avances, pagos, incidencias y calidad","Obligatorio"],
["Inspección final y entrega","Recepción, liquidación y garantías","Obligatorio"]
].map(([name,desc,level],i)=>({id:"r"+i,name,desc,level,status:"Pendiente",reason:""}));
}
export function project(d:any):any{
return {id:uid(),code:"DMD-"+new Date().getFullYear()+"-"+Math.random().toString(36).slice(2,7).toUpperCase(),name:d.name||"Nuevo proyecto",type:d.type||"Remodelación",mode:d.mode||"Contratado",client:d.client||"",region:d.region||"Zulia",municipality:d.municipality||"",activity:d.activity||"Demolición de piso",description:d.description||"",status:"En planificación",created:new Date().toISOString().slice(0,10),length:Number(d.length)||0,width:Number(d.width)||0,height:Number(d.height)||0,openings:0,depth:3,points:[],soil:{report:"",water:"",bearing:"",notes:"",status:"Pendiente"},rooms:[],roadmap:route(d.type||"Remodelación",d.activity||"Demolición de piso"),lines:[],staff:[],transactions:[],logs:[],parameters:{admin:0,contingency:0,profit:0,tax:0,bcv:0,waste:0,risk:0},tabulator:"DMD particular",rateOverrides:[],approved:null,progress:0,notes:"",photos:[],demo:!!d.demo};
}
export function startingData(){const p=project({name:"Demostración · demolición de baño",type:"Remodelación",mode:"Contratado",region:"Zulia",municipality:"Maracaibo",client:"Ejemplo ilustrativo",activity:"Demolición de piso",length:3,width:2,height:2.6,demo:true});p.code="DMD-DEMO-001";p.description="Ejercicio de planificación: retirar 6 m² de piso existente. No es una obra contratada.";p.lines=[{id:uid(),name:"Demolición de piso · albañil",unit:"HH",qty:4,price:4,category:"Mano de obra",source:"Simulación (no validado)",validated:false},{id:uid(),name:"Ayudante",unit:"HH",qty:5,price:2.5,category:"Mano de obra",source:"Simulación (no validado)",validated:false},{id:uid(),name:"Maestro de obra",unit:"HH",qty:1,price:6,category:"Mano de obra",source:"Simulación (no validado)",validated:false},{id:uid(),name:"Martillo eléctrico · depreciación",unit:"servicio",qty:1,price:8,category:"Equipos",source:"Simulación (no validado)",validated:false},{id:uid(),name:"Consumibles, protección y escombros",unit:"servicio",qty:1,price:25,category:"Otros",source:"Simulación (no validado)",validated:false}];p.parameters={admin:15,contingency:5,profit:20,tax:0,bcv:0,waste:0,risk:0};return {projects:[p],materials,labor,customTabulators:[],properties:[],people:[],equipment:[],audit:[],settings:{bcv:0,bcvDate:"",company:"DMD Proyectos, Construcción e Inmobiliaria, C.A.",bcvMode:"auto",bcvSource:"",rif:""}}}
export const num=(x:any)=>Number.isFinite(Number(x))?Math.max(0,Number(x)):0;
export const usd=(n:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
export function totals(p:any){const direct=p.lines.reduce((s:number,l:any)=>s+num(l.qty)*num(l.price),0),pr=p.parameters,admin=direct*num(pr.admin)/100,contingency=direct*num(pr.contingency)/100,risk=direct*num(pr.risk)/100,cost=direct+admin+contingency+risk,profit=cost*num(pr.profit)/100,preTax=cost+profit,tax=preTax*num(pr.tax)/100;return {direct,admin,contingency,risk,cost,profit,tax,total:preTax+tax,preTax,unverified:p.lines.filter((l:any)=>!l.validated||l.price===null||l.price==="").length}}
