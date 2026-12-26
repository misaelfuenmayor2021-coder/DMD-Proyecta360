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
