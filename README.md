# DMD Proyecta360

Herramienta web de formulación, ejecución y administración preliminar de obras civiles e inmobiliaria en Venezuela.

## Uso

Abre GitHub Pages del repositorio. El programa guarda sus expedientes en IndexedDB del navegador (si IndexedDB no está disponible, usa almacenamiento local limitado). El código publicado contiene exclusivamente referencias comerciales, reglas de cálculo y ejemplos ficticios. **No se sincronizan los proyectos reales con GitHub ni con otros dispositivos.** No requiere Supabase, una API ni claves.

- Desde **Configuración y respaldo**, descarga copias JSON periódicas. Restáuralas en otro equipo si deseas trasladar el expediente. La restauración sustituye la base local, no fusiona registros.
- Elimina los datos de sitio del navegador solo después de exportar un respaldo. Evita modo incógnito y dispositivos compartidos no confiables.
- Antes de migrar desde la versión privada de DMD, exporta su respaldo en Configuración y restáuralo en esta edición. Las copias no se incluyen en el repositorio ni se publican.
- Usa proyectos de demostración para probar. Nunca publiques datos personales, presupuestos reales, documentos de propiedad, credenciales o respaldos JSON en GitHub.

## Desarrollo

Requiere Node.js 22.13 o posterior.

```sh
npm install
npm run dev
npm run check
npm run build
```

El directorio `docs/` contiene el resultado estático. Publica GitHub Pages desde la rama main y la carpeta /docs. Para actualizar, modifica el código fuente, ejecuta las comprobaciones y compila nuevamente; sube source y docs en el mismo commit. No edites solo el JS compilado.

## Alcance

Los bocetos SVG/DXF, cómputos, APU, estudios de referencia, planificación de personal y borradores contractuales son herramientas de trabajo, sujetos a revisión técnica, jurídica y local. Los precios comerciales no son cotizaciones vigentes garantizadas. La herramienta no valida proyectos estructurales, normas COVENIN ni permisos por sí sola. Los expedientes existentes se mantienen al actualizar código compatible; guarda respaldo antes de cada migración.

## Recorrido de práctica, BCV y USB

- **Aprende paso a paso:** dos casos interactivos (baño y vivienda), con mediciones, estudios, partidas, cómputos, APU, cuadrillas y croquis. El resultado se guarda voluntariamente como demostración separada.
- **Tipo de cambio:** actualización al abrir, cada diez minutos con la pestaña activa y al volver a conexión/visibilidad. Consulta [BCV](https://www.bcv.org.ve/), [DolarVZLA](https://www.dolarvzla.com/dev/), [BCV Today](https://bcv.today/api/), [Crom Studio](https://datos.cromstudio.com.ve/tasa) y [DolarAPI oficial](https://dolarapi.com/docs/venezuela/operations/get-dolar-oficial). Solo aplica la fuente primaria disponible sin discrepancias o dos o más fuentes secundarias coincidentes en fecha y valor, rechazando vigencias futuras o datos de más de siete días. Sin consenso conserva el dato anterior; verifica la vigencia. El ajuste manual suspende la sustitución automática hasta reactivación explícita. Los presupuestos existentes conservan su tasa; en obras no aprobadas se puede adoptar la tasa general voluntariamente.
- **Respaldo USB:** en navegadores compatibles con File System Access API, elige una carpeta del USB, autoriza la escritura y conserva la conexión. Al guardar cambios locales se crea una copia nueva con fecha y revisión, tras 15 segundos, y se verifica su lectura. Si no se puede acceder a la carpeta, reconecta o descarga el JSON. En dispositivos no compatibles, descarga el JSON al USB manualmente. Este respaldo no es una base multiusuario ni sincronización automática entre equipos; restaurar JSON sustituye los registros locales. No publiques los respaldos en GitHub.
- **Identidad:** emblema original DMD, con topografía, planos y construcción. El nombre de documentos y RIF son ajustables; no se asigna un RIF de ejemplo.

## Compartir la aplicación

URL corporativa: https://misaelfuenmayor2021-coder.github.io/DMD-Proyecta360/construccion-e-inmobiliaria/

La dirección original sigue funcionando y ambas utilizan exactamente el mismo origen y almacenamiento de expedientes. El botón **Compartir aplicación** permite copiar el enlace, abrir WhatsApp o usar el menú nativo (si el navegador lo admite). La tarjeta social indica el uso técnico y administrativo del personal. Esta herramienta no es un portal publicitario ni un catálogo de ventas al público. El acceso al código y enlace es público; los datos del equipo residen localmente. La tarjeta contiene únicamente la identidad DMD y metadatos Open Graph; su visualización depende del servicio que recibe el enlace y de su caché. La compilación genera el acceso corporativo adicional en `docs/construccion-e-inmobiliaria/`.
