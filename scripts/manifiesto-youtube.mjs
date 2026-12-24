
import fs from 'node:fs';
import { LEVEL_1_CHALLENGES as L1 } from '../src/data/level1Data.js';
import { LEVEL_2_CHALLENGES as L2 } from '../src/data/level2Data.js';
import { LEVEL_3_CHALLENGES as L3 } from '../src/data/level3Data.js';
import { LEVEL_4_CHALLENGES as L4 } from '../src/data/level4Data.js';
import { LEVEL_5_CHALLENGES as L5 } from '../src/data/level5Data.js';
import { LEVEL_6_CHALLENGES as L6 } from '../src/data/bossData.js';
import { LEVEL_6_CHALLENGES as LN6 } from '../src/data/level6Data.js';
import { LEVEL_7_CHALLENGES as L7 } from '../src/data/level7Data.js';
import { LEVEL_8_CHALLENGES as L8 } from '../src/data/level8Data.js';
import { LEVEL_9_CHALLENGES as L9 } from '../src/data/level9Data.js';
import { LEVEL_10_CHALLENGES as L10 } from '../src/data/level10Data.js';
import { LEVEL_11_CHALLENGES as L11 } from '../src/data/level11Data.js';
import { LEVEL_12_CHALLENGES as L12 } from '../src/data/level12Data.js';
const byId = Object.fromEntries([...L1,...L2,...L3,...L4,...L5,...L6,...LN6,...L7,...L8,...L9,...L10,...L11,...L12].map(c=>[c.id,c]));
const titleMap = {};
const man = JSON.parse(fs.readFileSync('docs/manifiesto-youtube.json','utf8'));
const RETOS = {
  v02: byId['n1-1'], v04: byId['n1-2'], v06: byId['n1-3'], v07: byId['n1-4'],
  v09: byId['n2-1'], v11: byId['n2-2'], v13: byId['n2-3'], v14: byId['n2-4']
};
const REto19 = [...L3,...L4,...L5,...L6];
const REto35 = [...LN6,...L7,...L8,...L9,...L10,...L11,...L12];
for (let i=0;i<REto19.length;i++) RETOS['v'+(19+i)] = REto19[i];
for (let i=0;i<REto35.length;i++) RETOS['v'+(35+i)] = REto35[i];
for (const m of man) {
  const c = RETOS[m.id];
  if (c && !titleMap[m.id]) {
    m.titulo = 'ED-Dev · ' + c.tag + ' · ' + c.title;
    m.descripcion = 'Escuela de Desarrollo con Agentes de IA — ED-Dev.\n' + m.titulo + '\n' + (c.prompt||'') + '\nJuega el reto y verifica con Python real en la app: eddev.vercel.app';
  }
}
fs.writeFileSync('docs/manifiesto-youtube.json', JSON.stringify(man,null,2));
const csv = ['archivo,id,titulo,chip,guion', ...man.map(x=>[x.archivo,x.id,'"'+x.titulo.replace(/"/g,'""')+'"','"'+x.chip+'"',x.guion].join(','))].join('\n');
fs.writeFileSync('docs/manifiesto-youtube.csv', csv);
console.log('generados', man.length, 'sin titulo', man.filter(x=>x.titulo.includes('(V')).length);
console.log(man.slice(0,4).map(x=>x.id+': '+x.titulo).join('\n'));
console.log(man.slice(-3).map(x=>x.id+': '+x.titulo).join('\n'));
