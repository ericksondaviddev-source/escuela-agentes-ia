// Conecta los IDs subidos a YouTube con la webapp (dato editable, sin tocar UI)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/manifiesto-youtube.json'), 'utf8'));
const ids = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/youtube-subidos.json'), 'utf8'));
const entries = man.filter(m => ids[m.id]).map(m => ({
  id: m.id,
  titulo: m.titulo.replace(/^ED-Dev · /, ''),
  url: 'https://www.youtube-nocookie.com/embed/' + ids[m.id],
  nivel: (m.chip.match(/NIVEL (\d+)/) || [])[1] || '',
  youtubeId: ids[m.id],
}));
const extPath = path.join(ROOT, 'src/data/videosExternos.js');
let txt = fs.readFileSync(extPath, 'utf8');
const bloque = '// Nuestro curso en YouTube: se llena cuando se suban los videos.\n' +
  '// Formato: { id, titulo, url, nivel, youtubeId } → el grupo se oculta mientras esté vacío.\n' +
  'export const YOUTUBE_CURSO = ' + JSON.stringify(entries, null, 2) + ';\n';
txt = txt.replace(/\/\/ Nuestro curso en YouTube[\s\S]*$/, bloque);
fs.writeFileSync(extPath, txt);
console.log('YOUTUBE_CURSO actualizado con', entries.length, 'videos');
