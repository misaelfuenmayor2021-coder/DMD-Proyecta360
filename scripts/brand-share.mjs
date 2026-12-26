import {mkdir,readFile,writeFile} from 'node:fs/promises';
// Both URLs load the same application on the same origin and use the same local database.
const directory = new URL('../docs/construccion-e-inmobiliaria/', import.meta.url);
await mkdir(directory, {recursive: true});
const html = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8');
await writeFile(new URL('index.html', directory), html.replace('<head>', '<head><base href="../">'));
