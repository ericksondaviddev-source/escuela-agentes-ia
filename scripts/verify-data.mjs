// ED-Dev · Protección de datos
// Valida que los archivos de contenido (level1Data.js, level2Data.js...) estén sanos
// ANTES de compilar. Si un archivo de datos se rompe, Vite devuelve 500 y la webapp
// se queda sin estilos (lección verificada 2026-12-09).
// Uso: node scripts/verify-data.mjs   ·   corre solo en `npm run build`

import { readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA_DIR = join(ROOT, 'src', 'data');

const errors = [];
const warnings = [];
const ok = [];

function fail(where, msg) {
  errors.push(`${where}: ${msg}`);
}

function need(obj, keys, where) {
  for (const k of keys) {
    if (obj == null || obj[k] === undefined || obj[k] === null || obj[k] === '') {
      fail(where, `falta "${k}"`);
    }
  }
}

function checkOptions(opts, correctId, where) {
  if (!Array.isArray(opts) || opts.length < 2) {
    fail(where, `options debe tener al menos 2 (tiene ${Array.isArray(opts) ? opts.length : 0})`);
    return;
  }
  if (!opts.some((o) => o.id === correctId)) {
    fail(where, `correctId "${correctId}" no está entre las opciones [${opts.map((o) => o.id).join(',')}]`);
  }
}

function checkLesson(ch) {
  const where = `${ch.id}.lesson`;
  need(ch, ['id', 'shortLabel', 'tag', 'title', 'context', 'prompt', 'code', 'verifyScript', 'expectedOutcome', 'expectedOptionId', 'hint1', 'hint2', 'explain'], ch.id);

  const l = ch.lesson;
  if (!l) return fail(ch.id, 'sin objeto lesson');

  // Estructura del microcurso: idea → código paso a paso → ejemplo temporal → comprobad
  need(l, ['idea', 'why', 'pitfall', 'takeaway', 'connect'], where);

  if (!Array.isArray(l.frames) || l.frames.length !== 3) {
    fail(where, `frames debe tener 3 bandejas (tiene ${Array.isArray(l.frames) ? l.frames.length : 0})`);
  }
  (l.frames || []).forEach((f, i) => need(f, ['label', 'value'], `${where}.frames[${i}]`));

  if (!Array.isArray(l.example) || l.example.length === 0) {
    fail(where, 'example (animación) vacío o ausente');
  }

  // 🔍 Código paso a paso
  if (!Array.isArray(l.walkthrough) || l.walkthrough.length < 3) {
    fail(where, `walkthrough debe tener al menos 3 pasos (tiene ${Array.isArray(l.walkthrough) ? l.walkthrough.length : 0})`);
  } else {
    l.walkthrough.forEach((s, i) => {
      need(s, ['line'], `${where}.walkthrough[${i}]`);
      if (!Array.isArray(s.notes) || s.notes.length === 0) {
        fail(`${where}.walkthrough[${i}]`, 'sin notas');
      }
    });
  }

  // 💡 Ejemplo temporal
  if (!l.tempExample) {
    fail(where, 'sin tempExample');
  } else {
    need(l.tempExample, ['code', 'notes', 'question', 'answer'], `${where}.tempExample`);
    if (typeof l.tempExample.code === 'string' && !l.tempExample.code.includes('\n')) {
      warnings.push(`${where}.tempExample.code` + ': es de una sola línea');
    }
  }

  // ✅ Comprobad (fase check)
  if (!l.check) fail(where, 'sin check');
  else {
    need(l.check, ['prompt', 'correctId', 'right', 'wrong'], `${where}.check`);
    checkOptions(l.check.options, l.check.correctId, `${where}.check`);
  }

  // Úsalo (2 mini-ejercicios)
  if (!Array.isArray(l.practice) || l.practice.length !== 2) {
    fail(where, `practice debe tener 2 ejercicios (tiene ${Array.isArray(l.practice) ? l.practice.length : 0})`);
  } else {
    l.practice.forEach((p, i) => {
      need(p, ['code', 'prompt', 'correctId', 'feedback'], `${where}.practice[${i}]`);
      checkOptions(p.options, p.correctId, `${where}.practice[${i}]`);
    });
  }

  // Reto: opción esperada presente
  checkOptions(ch.options, ch.expectedOptionId, `${ch.id}.options`);
  if (typeof ch.code !== 'string' || !ch.code.trim()) fail(ch.id, 'code vacío');
  if (typeof ch.verifyScript !== 'string' || !ch.verifyScript.trim()) fail(ch.id, 'verifyScript vacío');
  if (!Array.isArray(ch.options) || ch.options.length < 2) fail(ch.id, 'options del reto insuficientes');
}

// ---- carga de archivos de datos ----
const files = (await readdir(DATA_DIR)).filter((f) => f.endsWith('.js'));
console.log(`ED-Dev · verificación de datos (${files.length} archivo(s))\n`);

for (const file of files) {
  let mod;
  try {
    mod = await import(pathToFileURL(join(DATA_DIR, file)).href + `?t=${Date.now()}`);
  } catch (e) {
    fail(file, `NO PARSEA → ${e.message}`);
    continue;
  }

  const glossary = mod.BEGINNER_GLOSSARY;
  const map = mod.MAP_LEVELS;
  const levels = Object.entries(mod).filter(([k]) => /^LEVEL_\d+_CHALLENGES$/.test(k));

  if (glossary) {
    if (!Array.isArray(glossary) || glossary.length === 0) fail(file, 'BEGINNER_GLOSSARY vacío');
    else glossary.forEach((g, i) => need(g, ['term', 'hint'], `${file}:glossary[${i}]`));
    ok.push(`${file}: glosario ${glossary.length} términos`);
  }

  const mapa = mod.MI_MAPA;
  if (mapa) {
    if (!Array.isArray(mapa.peldaños) || mapa.peldaños.length !== 5) fail(file, 'MI_MAPA debe tener 5 peldaños');
    else {
      let piezas = 0, marcados = 0;
      mapa.peldaños.forEach((p, pi) => {
        need(p, ['codigo', 'titulo', 'piezas'], `${file}:MI_MAPA.peldaños[${pi}]`);
        (p.piezas || []).forEach((pz, zi) => {
          need(pz, ['texto'], `${file}:MI_MAPA.peldaños[${pi}].piezas[${zi}]`);
          piezas++;
          if (pz.hecho) marcados++;
        });
      });
      if (marcados !== 1) fail(file, `MI_MAPA: solo una pieza puede marcarse (hay ${marcados})`);
      ok.push(`${file}: Mi mapa ${mapa.peldaños.length} peldaños · ${piezas} piezas · ${marcados} marcada`);
    }
  }

  const dicc = mod.AGENTE_2027;
  if (dicc) {
    if (!Array.isArray(dicc) || dicc.length === 0) fail(file, 'AGENTE_2027 vacío');
    else {
      let total = 0;
      dicc.forEach((cat, ci) => {
        need(cat, ['categoria', 'terminos'], `${file}:dicc[${ci}]`);
        (cat.terminos || []).forEach((t, ti) => need(t, ['term', 'definicion', 'ejemplo'], `${file}:dicc[${ci}].terminos[${ti}]`));
        total += (cat.terminos || []).length;
      });
      const vistos = new Map();
      dicc.forEach((cat) => (cat.terminos || []).forEach((t) => {
        if (vistos.has(t.term)) fail(file, `término duplicado «${t.term}» (${vistos.get(t.term)} y ${cat.categoria})`);
        else vistos.set(t.term, cat.categoria);
      }));
      ok.push(`${file}: diccionario ${dicc.length} categorías · ${total} términos`);
    }
  }

  if (map) {
    if (!Array.isArray(map) || map.length === 0) fail(file, 'MAP_LEVELS vacío');
    else map.forEach((m, i) => need(m, ['id', 'number', 'title', 'subtitle', 'status'], `${file}:MAP_LEVELS[${i}]`));
    ok.push(`${file}: mapa ${map.length} niveles`);
  }

  for (const [name, challenges] of levels) {
    if (!Array.isArray(challenges) || challenges.length === 0) {
      fail(file, `${name} vacío`);
      continue;
    }
    const ids = new Set();
    challenges.forEach((ch) => {
      if (ids.has(ch.id)) fail(name, `id duplicado "${ch.id}"`);
      ids.add(ch.id);
      checkLesson(ch);
    });
    ok.push(`${file}: ${name} → ${challenges.length} retos`);
  }

  if (!glossary && !map && levels.length === 0 && !dicc && !mapa) {
    warnings.push(`${file}: sin exports reconocidos (BEGINNER_GLOSSARY / MAP_LEVELS / LEVEL_n_CHALLENGES / AGENTE_2027)`);
  }
}

// ---- reporte ----
ok.forEach((l) => console.log(`  ✓ ${l}`));
warnings.forEach((l) => console.log(`  ! ${l}`));

if (errors.length) {
  console.log(`\n✗ ${errors.length} error(es):`);
  errors.forEach((e) => console.log(`   - ${e}`));
  process.exit(1);
}

console.log('\n✓ Datos sanos. Build autorizado.');
