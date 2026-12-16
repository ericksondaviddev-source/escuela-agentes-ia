import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LEVEL_1_CHALLENGES } from "../src/data/level1Data.js";
import { LEVEL_2_CHALLENGES } from "../src/data/level2Data.js";
import { LEVEL_3_CHALLENGES } from "../src/data/level3Data.js";
import { LEVEL_4_CHALLENGES } from "../src/data/level4Data.js";
import { LEVEL_5_CHALLENGES } from "../src/data/level5Data.js";
import { LEVEL_6_CHALLENGES } from "../src/data/bossData.js";
import { LEVEL_6_CHALLENGES as LEVEL_N6_CHALLENGES } from "../src/data/level6Data.js";
import { LEVEL_7_CHALLENGES } from "../src/data/level7Data.js";
import { LEVEL_8_CHALLENGES } from "../src/data/level8Data.js";
import { LEVEL_9_CHALLENGES } from "../src/data/level9Data.js";
import { LEVEL_10_CHALLENGES } from "../src/data/level10Data.js";
import { LEVEL_11_CHALLENGES } from "../src/data/level11Data.js";
import { LEVEL_12_CHALLENGES } from "../src/data/level12Data.js";

const run = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VOICE = "es-MX-DaliaNeural";
const args = process.argv.slice(2);
const onlyArg = args.find((a) => a.startsWith("--only="))?.split("=")[1];
const ONLY = onlyArg ? onlyArg.split(",").map((s) => s.trim().toLowerCase()) : null;
const RENDER = args.includes("--render");
const SKIPCHECK = args.includes("--skip-check"); // piloto ya pasó check: saltar en lote

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const BT = String.fromCharCode(96);
const strip = (s) => String(s || "").replace(/\*\*/g, "").split(BT).join("").replace(/\s+/g, " ").trim();
const plain = strip;

function codeHtml(code) {
  return String(code).split("\n").map((line, i) => {
    let h = esc(line)
      .replace(/("(?:[^"]*)")/g, '<span class="str">$1</span>')
      .replace(/\b(print|get|append|assert|for|while|range|def|return|if|in|and|not|type|len|sum|list)\b/g, '<span class="fn">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="num">$1</span>');
    if (/^\s*#/.test(line)) h = '<span style="color:rgba(234,246,243,0.45)">' + h + "</span>";
    return `<div class="cline"><span class="ln">${i + 1}</span><span class="lc">${h || " "}</span></div>`;
  }).join("");
}

function retoVideo(vid, slug, challenge, ctaText) {
  const c = challenge;
  const outDisplay = c.expectedOutcome === "ASSERT_3_FAIL" ? "AssertionError" : c.expectedOutcome;
  const outNarration = c.expectedOutcome === "ASSERT_3_FAIL"
    ? "El tercer assert falla: AssertionError. Python se detiene ahí y el PASS nunca llega."
    : `La salida real es ${outDisplay}.`;
  return {
    id: vid, slug, kind: "reto",
    chip: c.tag.toUpperCase(),
    titleHtml: "",
    sub: c.title,
    file: "reto.py",
    code: c.code,
    caption: esc(plain(c.context)),
    values: (c.lesson.frames || []).map((f) => ({ k: f.label, v: f.value })),
    steps: (c.lesson.frames || []).map((f, i) => ({ n: i + 1, text: `<b>${esc(f.label)}</b> -&gt; ${esc(f.value)}` })),
    outLabel: /Error/.test(outDisplay) ? "Python se detiene aquí" : "Verificado en el navegador",
    outValue: outDisplay,
    rule: plain(c.lesson.takeaway),
    cta: ctaText,
    audios: {
      a1: plain(c.lesson.idea),
      a2: plain(c.explain),
      a3: plain(c.lesson.why) + " " + plain(c.lesson.pitfall),
      a4: outNarration,
      a5: plain(c.lesson.takeaway) + " " + ctaText.replace("▶ ", "") + " en la app.",
    },
  };
}

const TEORIA = [
  { id:"v00", slug:"como-usar-esta-escuela", chip:"PORTADA · EMPIEZA AQUÍ", title:'Cómo usar<br /><span class="accent">esta escuela</span>', sub:"Mapa, retos y apuestas con Python real",
    cards:[{k:"Mapa",v:"N1 Lee y apuesta"},{k:"Retos",v:"4 por nivel"},{k:"Python",v:"Corre en tu navegador"}],
    steps:[{n:1,text:"<b>Elige un reto</b> del mapa"},{n:2,text:"<b>Apuesta</b> qué imprime Python"},{n:3,text:"<b>Verifica</b> con la salida real"}],
    outLabel:"Tu primera apuesta", outValue:"runs:2",
    rule:"Lee antes de correr: predice, apuesta y deja que Python real decida.",
    narr:{a1:"Bienvenido a la escuela. Aquí no copias ejercicios: lees el código, apuestas qué va a imprimir y Python real decide quién tenía razón.",
      a2:"Cada reto tiene una idea corta, un ejemplo distinto y preguntas sin estrella. Nada se rompe por fallar: fallar aquí es gratis y enseña.",
      a3:"Y cuando aciertas, el punto queda guardado en el mapa. Tu progreso vive en este navegador.",
      a4:"Lee antes de correr: predice, apuesta y deja que Python real decida."} },
  { id:"v01", slug:"que-es-un-programa", chip:"NIVEL 01 · TEORÍA", title:'Qué es un<br /><span class="accent">programa</span>', sub:"El agente escribe, tú lees",
    cards:[{k:"print",v:"muestra en pantalla"},{k:"variable",v:"guarda un valor"},{k:"agente",v:"escribe el borrador"}],
    steps:[{n:1,text:"El agente <b>escribe</b> el código"},{n:2,text:"Python <b>lo ejecuta</b> línea por línea"},{n:3,text:"Tú <b>apruebas</b> solo si la salida cuadra"}],
    outLabel:"La regla de la casa", outValue:"Lee - Apuesta",
    rule:"El código del agente es un borrador: quien aprueba eres tú, con la salida real.",
    narr:{a1:"Un programa es una lista de órdenes que Python ejecuta línea por línea. El agente de IA escribe el primer borrador, pero no es el jefe: tú sí.",
      a2:"Aquí nadie cree en promesas. Cada afirmación se comprueba: qué imprime, qué tipo es, qué devuelve. Si no cuadra con la salida real, no pasa.",
      a3:"Ese hábito es la habilidad: leer código rápido y exigir evidencia antes de confiar.",
      a4:"El código del agente es un borrador. Quien aprueba eres tú, con la salida real."} },
  { id:"v03", slug:"tipos-texto-numero-bool-none", chip:"NIVEL 01 · TEORÍA", title:'Tipos:<br /><span class="accent">texto, número</span>', sub:"Bool y None - el reto 1.2",
    cards:[{k:"str",v:'"hola" · texto'},{k:"int · float",v:"2 · 2.5 · número"},{k:"bool · None",v:"True · False · nada"}],
    steps:[{n:1,text:"Cada valor tiene un <b>tipo</b>"},{n:2,text:"<b>type(x)</b> te lo dice sin adivinar"},{n:3,text:"None es <b>nada</b>, no un cero"}],
    outLabel:"Pregunta sin adivinar", outValue:"NoneType",
    rule:"type(x) dice qué es x. Y None, «nada», no es 0 ni False: es ausencia.",
    narr:{a1:"Todo valor en Python tiene un tipo: texto entre comillas, números, verdadero o falso, y None, que significa nada.",
      a2:"El tipo manda en lo que puedes hacer después. Un texto no se suma como un número, y None no tiene métodos de lista.",
      a3:"Ejemplo rápido: append mete un elemento en la lista y devuelve None. Guardar ese resultado es guardar nada.",
      a4:"type entre paréntesis dice qué es cada valor. Y None, nada, no es cero ni falso: es ausencia."} },
  { id:"v05", slug:"assert-en-3-ideas", chip:"NIVEL 01 · TEORÍA", title:'Qué es un<br /><span class="accent">test</span>', sub:"assert en 3 ideas - el reto 1.3",
    cards:[{k:"assert",v:"exige True"},{k:"falso",v:"Python se detiene"},{k:"verde",v:"todo pasó"}],
    steps:[{n:1,text:"<b>assert condición</b> revisa la condición"},{n:2,text:"Si es True, <b>sigue</b> sin decir nada"},{n:3,text:"Si es False, <b>AssertionError</b> y para"}],
    outLabel:"Si no pasa", outValue:"AssertionError",
    rule:"Un test no opina: o pasa en silencio, o detiene el programa ahí mismo.",
    narr:{a1:"Un assert es un guardia. Revisa una condición y exige que sea verdadera. Si lo es, sigue en silencio y no imprime nada.",
      a2:"Si la condición es falsa, Python lanza AssertionError y se detiene en esa línea. El resto del programa no corre.",
      a3:"Por eso los tests en verde son evidencia: no dicen todo bien, demuestran que cada caso cumplió.",
      a4:"Un test no opina. O pasa en silencio, o detiene el programa ahí mismo."} },
  { id:"v08", slug:"for-y-range-el-barrido", chip:"NIVEL 02 · TEORÍA", title:'for y range:<br /><span class="accent">el barrido</span>', sub:"El reto 2.1 paso a paso",
    cards:[{k:"for i in",v:"repite por cada valor"},{k:"range(1, 4)",v:"1 · 2 · 3"},{k:"range(3)",v:"0 · 1 · 2"}],
    steps:[{n:1,text:"range(a, b) <b>incluye a</b>"},{n:2,text:"…y <b>para antes de b</b>"},{n:3,text:"El tercer número es el <b>paso</b>: de 2 en 2"}],
    outLabel:"range(1, 4) suma", outValue:"total:6",
    rule:"range(a, b) empieza en a y para antes de b: el final nunca entra.",
    narr:{a1:"Un for recorre lo que le des. La herramienta más común es range, que entrega una secuencia de números sin escribirlos uno a uno.",
      a2:"La trampa está en el final: range con dos números incluye el primero y excluye el segundo. range de uno, once, dos, tres: el cuatro se queda fuera.",
      a3:"Y con tres números, el tercero es el paso: salta de dos en dos, de tres en tres, lo que pidas.",
      a4:"Recuérdalo así: range empieza donde dices, pero para antes del final."} },
  { id:"v10", slug:"while-repetir-mientras", chip:"NIVEL 02 · TEORÍA", title:'while:<br /><span class="accent">repetir mientras</span>', sub:"El reto 2.2 paso a paso",
    cards:[{k:"while cond.",v:"¿sigue siendo True?"},{k:"condición",v:"se revisa cada vuelta"},{k:"parada",v:"True - para"}],
    steps:[{n:1,text:"Revisa la condición <b>al entrar</b>"},{n:2,text:"Si es True, <b>una vuelta</b> más"},{n:3,text:"Actualiza el contador o <b>nunca para</b>"}],
    outLabel:"intentos menor que 3", outValue:"intentos:3",
    rule:"while repite mientras la condición sea True. Si no la cambias dentro, no para nunca.",
    narr:{a1:"Un while repite mientras la condición sea verdadera. No sabe cuántas vueltas dará: lo decide la condición en cada revisión.",
      a2:"Cada vuelta debe acercar el final: avanzar el contador. Si olvidas actualizar la variable de la condición, el bucle gira para siempre.",
      a3:"Por eso while es el bucle de los intentos: reintenta hasta cumplir, con un límite claro.",
      a4:"While repite mientras sea verdad. Cambia la condición dentro, o no parará nunca."} },
  { id:"v12", slug:"casos-borde-contar-fallos", chip:"NIVEL 02 · TEORÍA", title:'Casos borde:<br /><span class="accent">contar fallos</span>', sub:"Sin adivinar - el reto 2.3",
    cards:[{k:"recorre",v:"todos los casos"},{k:"compara",v:"esperado vs real"},{k:"suma",v:"1 por cada fallo"}],
    steps:[{n:1,text:"Un <b>número</b> es una prueba"},{n:2,text:"«Todo bien» es solo una <b>opinión</b>"},{n:3,text:"El contador manda: <b>fallos:N</b>"}],
    outLabel:"Suite en verde", outValue:"fallos:0",
    rule:"No mires y creas: recorre los casos, cuenta los fallos y manda el número.",
    narr:{a1:"El caso borde es el caso raro que rompe el código bonito: la lista vacía, el cero, el nombre que no existe.",
      a2:"La forma seria de revisarlos es recorrerlos todos con un bucle y sumar uno cada vez que algo no cumple lo esperado.",
      a3:"Así obtienes un número de fallos. Un número se puede exigir en una entrega; una impresión de todo bien, no.",
      a4:"Recorre los casos y cuenta los fallos. Manda el número, no la sensación."} },
  { id:"v15", slug:"caza-el-bug-errores", chip:"NIVEL 03 · ADELANTO", title:'Caza el<br /><span class="accent">bug</span>', sub:"NameError · KeyError · IndexError · ZeroDivision",
    cards:[{k:"NameError",v:"nombre que no existe"},{k:"KeyError",v:"clave ausente"},{k:"IndexError",v:"posición fuera"}],
    steps:[{n:1,text:"Lee el <b>último renglón</b> del error"},{n:2,text:"Ese es el <b>tipo</b> y el mensaje exacto"},{n:3,text:"Reproduce <b>antes</b> de arreglar"}],
    outLabel:"ZeroDivisionError", outValue:"x / 0",
    rule:"El error no es el final: es el mapa del bug. Lee el tipo, reproduce y arregla la causa.",
    narr:{a1:"La auditoría veloz empieza por los errores que Python grita: nombre inexistente, clave ausente, índice fuera de rango, división entre cero.",
      a2:"Cada error trae su tipo y su mensaje al final. Léelo completo: ahí dice qué pasó y en muchos casos dónde.",
      a3:"La técnica es reproducir primero con un caso mínimo, arreglar la causa y volver a correr las pruebas.",
      a4:"El error no es el final, es el mapa del bug. Lee el tipo, reproduce y arregla la causa."} },
  { id:"v16", slug:"escribe-la-spec", chip:"NIVEL 04 · ADELANTO", title:'Escribe la<br /><span class="accent">spec</span>', sub:"El contrato antes del código",
    cards:[{k:"entrada",v:"qué recibe"},{k:"salida",v:"qué promete"},{k:"bordes",v:"vacío · cero · ausente"}],
    steps:[{n:1,text:"Escribe el <b>contrato</b> en 3 líneas"},{n:2,text:"Lista los <b>casos borde</b>"},{n:3,text:"El código <b>obedece</b> o no pasa"}],
    outLabel:"Contrato primero", outValue:"spec → code",
    rule:"Sin spec, el agente adivina. Con spec, el test decide si obedeció.",
    narr:{a1:"La spec es el contrato antes del código: qué entra, qué sale y qué pasa en los bordes. Tres líneas claras bastan para empezar.",
      a2:"Con el contrato escrito, el agente deja de adivinar y las pruebas se escriben solas desde esas tres promesas.",
      a3:"Este es el nivel que separa a quien pega código de quien entrega herramientas confiables.",
      a4:"Sin spec, el agente adivina. Con spec, el test decide si obedeció."} },
  { id:"v17", slug:"haz-scripts-automatiza", chip:"NIVEL 05 · ADELANTO", title:'Haz<br /><span class="accent">scripts</span>', sub:"Automatiza lo repetitivo en tu máquina",
    cards:[{k:"repetitivo",v:"hazlo una vez"},{k:"script",v:"corre siempre igual"},{k:"local",v:"en tu máquina"}],
    steps:[{n:1,text:"Elige la tarea <b>aburrida</b> y repetida"},{n:2,text:"Escríbela como <b>bucle + función</b>"},{n:3,text:"Guarda la <b>salida en verde</b>"}],
    outLabel:"De manual a script", outValue:"1 vez - siempre",
    rule:"Lo que haces tres veces a mano merece un script que lo haga siempre igual.",
    narr:{a1:"Un script convierte una tarea repetitiva en una herramienta: la escribes una vez y corre siempre igual, sin typos de cansancio.",
      a2:"Los ingredientes ya los conoces: bucles para recorrer, funciones para ordenar y tests para confiar en la salida.",
      a3:"Empieza por lo local y aburrido: renombrar, contar, verificar. Ahí el script se paga solo.",
      a4:"Lo que haces tres veces a mano merece un script que lo haga siempre igual."} },
  { id:"v18", slug:"tu-skill-verificada", chip:"BOSS FINAL · ADELANTO", title:'Tu skill<br /><span class="accent">verificada</span>', sub:"Publica con evidencia y pruebas en verde",
    cards:[{k:"spec",v:"contrato escrito"},{k:"tests",v:"en verde"},{k:"evidencia",v:"salida real pegada"}],
    steps:[{n:1,text:"<b>Spec</b> que cualquiera entiende"},{n:2,text:"<b>Tests</b> que corren solos"},{n:3,text:"<b>Evidencia</b> antes que promesas"}],
    outLabel:"Entrega Boss", outValue:"3/3 PASS",
    rule:"Tu skill no es el código: es la spec + los tests + la evidencia. Eso se publica.",
    narr:{a1:"El Boss final junta todo: escribes la spec, el código la obedece y los tests lo demuestran con salida real.",
      a2:"La entrega no es un archivo suelto: es el contrato, la suite en verde y la evidencia visible de que funciona.",
      a3:"Así se publica una skill ED-Dev: pequeña, probada y repetible por cualquiera.",
      a4:"Tu skill no es solo el código. Es la spec, los tests y la evidencia. Eso es lo que se publica."} },
];

const CSS = `
      @font-face { font-family: "Fraunces"; src: url("assets/fonts/fraunces-600.woff2") format("woff2"); font-weight: 600; font-style: normal; }
      @font-face { font-family: "Fraunces"; src: url("assets/fonts/fraunces-700.woff2") format("woff2"); font-weight: 700; font-style: normal; }
      @font-face { font-family: "Inter"; src: url("assets/fonts/inter-400.woff2") format("woff2"); font-weight: 400; font-style: normal; }
      @font-face { font-family: "Inter"; src: url("assets/fonts/inter-600.woff2") format("woff2"); font-weight: 600; font-style: normal; }
      @font-face { font-family: "Inter"; src: url("assets/fonts/inter-700.woff2") format("woff2"); font-weight: 700; font-style: normal; }
      @font-face { font-family: "Inter"; src: url("assets/fonts/inter-800.woff2") format("woff2"); font-weight: 800; font-style: normal; }
      @font-face { font-family: "JetBrains Mono"; src: url("assets/fonts/jetbrainsmono-400.woff2") format("woff2"); font-weight: 400; font-style: normal; }
      @font-face { font-family: "JetBrains Mono"; src: url("assets/fonts/jetbrainsmono-600.woff2") format("woff2"); font-weight: 600; font-style: normal; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #0D1F22; color: #EAF6F3; font-family: "Inter", sans-serif; }
      #root { position: relative; width: 100%; height: 100%; }
      .clip { position: absolute; inset: 0; overflow: hidden; }
      .scene { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; padding: 96px 84px;
        background: radial-gradient(circle at 15% 10%, rgba(14,124,134,0.28) 0%, transparent 55%), radial-gradient(circle at 85% 92%, rgba(255,122,89,0.16) 0%, transparent 50%), #0D1F22; }
      .display { font-family: "Fraunces", serif; } .mono { font-family: "JetBrains Mono", monospace; }
      .label { font-size: 36px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #35B6C3; }
      .chip { display: inline-flex; align-items: center; gap: 10px; font-size: 35px; font-weight: 700; letter-spacing: 0.04em; padding: 12px 26px; border-radius: 999px; background: #0E7C86; color: #FFF8EC; }
      .chip.coral { background: #FF7A59; color: #163034; }
      .t1-inner { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 34px; }
      .t1-title { font-size: 150px; line-height: 1.04; font-weight: 700; color: #FFF8EC; }
      .t1-title .accent { color: #FFC46B; font-style: italic; }
      .t1-sub { font-size: 50px; font-weight: 600; color: rgba(234,246,243,0.75); }
      .gold-rule { width: 220px; height: 8px; border-radius: 4px; background: linear-gradient(90deg, #FF7A59, #FFC46B); }
      .panel { background: #12292D; border: 1px solid rgba(234,246,243,0.12); border-radius: 30px; overflow: hidden; box-shadow: 0 30px 70px -25px rgba(0,0,0,0.65); }
      .panel-bar { display: flex; align-items: center; gap: 12px; background: #0E2428; padding: 20px 28px; border-bottom: 1px solid rgba(234,246,243,0.08); }
      .dot { width: 18px; height: 18px; border-radius: 50%; }
      .panel-file { font-family: "JetBrains Mono", monospace; font-size: 36px; color: rgba(234,246,243,0.65); margin-left: 8px; }
      .panel-tag { margin-left: auto; font-size: 29px; font-weight: 700; letter-spacing: 0.14em; color: #7EE7DC; }
      .code-body { padding: 30px 34px 34px; overflow: hidden; }
      .cline { display: flex; align-items: baseline; gap: 22px; padding: 10px 0; }
      .ln { font-family: "JetBrains Mono", monospace; font-size: 36px; color: rgba(234,246,243,0.35); min-width: 34px; text-align: right; }
      .lc { font-family: "JetBrains Mono", monospace; font-size: 44px; line-height: 1.4; color: #EAF6F3; white-space: pre-wrap; word-break: break-word; }
      .fn { color: #7EE7DC; } .str { color: #FFE082; } .num { color: #A5F3FC; }
      .caption { font-size: 52px; line-height: 1.4; font-weight: 600; color: rgba(234,246,243,0.92); margin-top: 40px; }
      .caption b { color: #FFC46B; }
      .t3-inner { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 44px; text-align: center; }
      .big-q { font-size: 146px; font-weight: 700; line-height: 1.08; color: #FFF8EC; } .big-q .accent { color: #FF7A59; }
      .vstack { display: flex; flex-direction: column; gap: 24px; }
      .vcard { background: #12292D; border: 1px solid rgba(234,246,243,0.12); border-radius: 26px; padding: 30px 36px; display: flex; align-items: center; justify-content: space-between; gap: 20px; }
      .vcard .k { font-size: 40px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: rgba(234,246,243,0.6); }
      .vcard .v { font-family: "JetBrains Mono", monospace; font-size: 48px; font-weight: 600; color: #EAF6F3; text-align: right; }
      .flow { display: flex; flex-direction: column; gap: 22px; margin-top: 10px; }
      .step { display: flex; align-items: center; gap: 22px; background: #12292D; border: 1px solid rgba(234,246,243,0.12); border-radius: 24px; padding: 26px 32px; }
      .step .n { width: 54px; height: 54px; border-radius: 50%; flex: none; background: rgba(14,124,134,0.4); color: #7EE7DC; display: flex; align-items: center; justify-content: center; font-size: 38px; font-weight: 700; }
      .step p { font-size: 48px; line-height: 1.35; font-weight: 600; } .step p b { color: #FFC46B; }
      .step.final { border-color: rgba(255,196,107,0.6); background: rgba(255,196,107,0.10); }
      .out-panel { background: #08181B; border: 2px solid rgba(126,231,220,0.45); border-radius: 30px; padding: 44px 40px; text-align: center; }
      .out-label { font-size: 34px; font-weight: 700; letter-spacing: 0.18em; color: #7EE7DC; text-transform: uppercase; }
      .out-value { font-family: "JetBrains Mono", monospace; font-size: 118px; font-weight: 600; color: #7EE7DC; line-height: 1.1; margin-top: 14px; word-break: break-word; }
      .rule-card { background: linear-gradient(180deg, rgba(255,196,107,0.14), rgba(255,196,107,0.05)); border: 1.5px solid rgba(255,196,107,0.5); border-radius: 30px; padding: 44px 42px; }
      .rule-text { font-size: 62px; line-height: 1.35; font-weight: 700; color: #FFF8EC; margin-top: 18px; }
      .cta { margin-top: 44px; display: flex; align-items: center; justify-content: center; gap: 16px; background: #FF7A59; color: #163034; border-radius: 24px; padding: 32px 40px; font-size: 53px; font-weight: 700; }
      .brand { margin-top: 34px; text-align: center; font-size: 35px; letter-spacing: 0.16em; font-weight: 700; color: rgba(234,246,243,0.5); text-transform: uppercase; }
`;

function panelBar(file, tag) {
  return `<div class="panel-bar anim"><span class="dot" style="background:#FF7A59"></span><span class="dot" style="background:#FFC46B"></span><span class="dot" style="background:#7EE7DC"></span><span class="panel-file">${esc(file)}</span><span class="panel-tag">${esc(tag)}</span></div>`;
}
function cardsHtml(cards) {
  return `<div class="vstack">${cards.map((c) => `<div class="vcard anim"><span class="k">${esc(c.k)}</span><span class="v">${esc(c.v)}</span></div>`).join("")}</div>`;
}
function stepsHtml(steps) {
  return `<div class="flow">${steps.map((s, i) => `<div class="step anim${i === steps.length - 1 ? " final" : ""}"><span class="n">${s.n}</span><p>${s.text}</p></div>`).join("")}</div>`;
}
function buildScenes(v) {
  const S = [];
  S.push({ kind: "title", silent: 3.5, html: `<div class="t1-inner"><div class="chip anim">${esc(v.chip)}</div><div class="display t1-title anim">${v.titleHtml}</div><div class="gold-rule anim"></div><div class="t1-sub anim">${esc(v.sub)}</div></div>` });
  if (v.kind === "reto") {
    S.push({ kind: "code", audio: "a1", html: `<div class="label anim" style="margin-bottom:28px;">El reto del agente</div><div class="panel anim">${panelBar(v.file, "PYTHON REAL")}<div class="code-body">${codeHtml(v.code)}</div></div><p class="caption anim">${v.caption} <b>¿Le crees?</b></p>` });
    S.push({ kind: "bet", silent: 4.5, html: `<div class="t3-inner"><div class="chip coral anim">TU TURNO</div><div class="display big-q anim">¿Tú qué<br /><span class="accent">crees?</span></div><div class="t1-sub anim">Apuesta antes de ver la salida</div></div>` });
    S.push({ kind: "values", audio: "a2", html: `<div class="label anim" style="margin-bottom:28px;">Paso a paso</div>${cardsHtml(v.values)}<p class="caption anim">Mira los valores <b>antes</b> de concluir.</p>` });
    S.push({ kind: "flow", audio: "a3", html: `<div class="label anim" style="margin-bottom:28px;">El porqué</div>${stepsHtml(v.steps)}` });
    S.push({ kind: "output", audio: "a4", html: `<div class="label anim" style="margin-bottom:28px;">Salida real · Python</div><div class="out-panel anim"><div class="out-label">${esc(v.outLabel)}</div><div class="out-value">${esc(v.outValue)}</div></div>` });
    S.push({ kind: "rule", audio: "a5", html: `<div class="rule-card anim"><div class="label" style="color:#FFC46B;">Para llevar</div><p class="rule-text">${esc(v.rule)}</p></div><div class="cta anim">${esc(v.cta)}</div><div class="brand anim">Escuela de Agentes IA · ED-Dev</div>` });
  } else {
    S.push({ kind: "cards", audio: "a1", html: `<div class="label anim" style="margin-bottom:28px;">La idea en 3 tarjetas</div>${cardsHtml(v.cards)}<p class="caption anim">${esc(v.sub)}</p>` });
    S.push({ kind: "flow", audio: "a2", html: `<div class="label anim" style="margin-bottom:28px;">Así se usa</div>${stepsHtml(v.steps)}` });
    S.push({ kind: "output", audio: "a3", html: `<div class="label anim" style="margin-bottom:28px;">Ejemplo</div><div class="out-panel anim"><div class="out-label">${esc(v.outLabel)}</div><div class="out-value">${esc(v.outValue)}</div></div>` });
    S.push({ kind: "rule", audio: "a4", html: `<div class="rule-card anim"><div class="label" style="color:#FFC46B;">Para llevar</div><p class="rule-text">${esc(v.rule)}</p></div><div class="cta anim">▶ Juega los retos en la app</div><div class="brand anim">Escuela de Agentes IA · ED-Dev</div>` });
  }
  return S;
}

async function tts(text, outMp3) {
  if (fs.existsSync(outMp3) && fs.statSync(outMp3).size > 4000) return;
  let lastErr;
  for (let intento = 1; intento <= 4; intento++) {
    try {
      if (fs.existsSync(outMp3)) fs.unlinkSync(outMp3); // borra resto truncado
      // El texto va por archivo (-f): una narración que empiece con "-v" o "-n" no se confunde con opciones.
      const txtFile = outMp3 + ".txt";
      fs.writeFileSync(txtFile, text, "utf8");
      await run("uvx", ["edge-tts", "--voice", VOICE, "--rate=-5%", "-f", txtFile, "--write-media", outMp3], { cwd: ROOT, timeout: 120000 });
      if (fs.existsSync(txtFile)) fs.unlinkSync(txtFile);
      if (fs.existsSync(outMp3) && fs.statSync(outMp3).size > 4000) return;
      lastErr = new Error("audio vacío");
    } catch (e) { lastErr = e; }
    await new Promise((r) => setTimeout(r, 3000 * intento));
  }
  throw lastErr;
}
async function durationOf(mp3) {
  const { stdout } = await run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3], { cwd: ROOT });
  return parseFloat(stdout.trim());
}

const byId = {};
for (const c of [...LEVEL_1_CHALLENGES, ...LEVEL_2_CHALLENGES, ...LEVEL_3_CHALLENGES, ...LEVEL_4_CHALLENGES, ...LEVEL_5_CHALLENGES, ...LEVEL_6_CHALLENGES]) byId[c.id] = c;
const CTA = "▶ Juega el reto en la app";
function teoriaFrom(t, extra) {
  return { ...t, kind: "teoria", titleHtml: t.title, audios: { a1: t.narr.a1, a2: t.narr.a2, a3: t.narr.a3, a4: t.narr.a4 + " " + extra } };
}
const VIDEOS = [
  teoriaFrom(TEORIA[0], "Juega los retos en la app."),
  teoriaFrom(TEORIA[1], "Juega los retos en la app."),
  retoVideo("v04", "reto-1-2-predice-el-tipo", byId["n1-2"], CTA),
  teoriaFrom(TEORIA[2], "Juega el reto 1.2 en la app."),
  teoriaFrom(TEORIA[3], "Juega el reto 1.3 en la app."),
  retoVideo("v06", "reto-1-3-el-test-decide", byId["n1-3"], CTA),
  retoVideo("v07", "boss-1-4-caza-el-bug", byId["n1-4"], CTA),
  teoriaFrom(TEORIA[4], "Juega el reto 2.1 en la app."),
  retoVideo("v09", "reto-2-1-cuenta-hasta-donde-digas", byId["n2-1"], CTA),
  teoriaFrom(TEORIA[5], "Juega el reto 2.2 en la app."),
  retoVideo("v11", "reto-2-2-el-contador-que-decide", byId["n2-2"], CTA),
  teoriaFrom(TEORIA[6], "Juega el reto 2.3 en la app."),
  retoVideo("v13", "reto-2-3-el-test-cuenta", byId["n2-3"], CTA),
  retoVideo("v14", "boss-2-4-tres-asserts", byId["n2-4"], CTA),
  ...TEORIA.slice(7).map((t) => teoriaFrom(t, "Entra a la escuela y juega los niveles abiertos.")),
  // Retos N3-N5 + Boss Final (v19-v34): mismo patrón retoVideo probado en v02-v14.
  ...[...LEVEL_3_CHALLENGES, ...LEVEL_4_CHALLENGES, ...LEVEL_5_CHALLENGES, ...LEVEL_6_CHALLENGES].map((c, i) =>
    retoVideo("v" + (19 + i), "reto-" + c.id, c, CTA)
  ),
  // N6-N12 (v35-v62): el recorrido profesional completo.
  ...[...LEVEL_N6_CHALLENGES, ...LEVEL_7_CHALLENGES, ...LEVEL_8_CHALLENGES, ...LEVEL_9_CHALLENGES, ...LEVEL_10_CHALLENGES, ...LEVEL_11_CHALLENGES, ...LEVEL_12_CHALLENGES].map((c, i) =>
    retoVideo("v" + (35 + i), "reto-" + c.id, c, CTA)
  ),
];
for (const v of VIDEOS) {
  if (v.kind === "reto") {
    const short = v.chip.replace(/.*·\s*/, "").replace(/¿Qué imprime\?/i, "").trim();
    v.titleHtml = esc(short) + '<br /><span class="accent">¿Qué imprime?</span>';
  }
}

function writeGuion(v, scenes, timings) {
  const lines = [`# ${v.id.toUpperCase()} — ${v.slug}`, "", `Tipo: ${v.kind} · Vertical 1080×1920 · Fondo: río (Freesound CC0, mezcla baja)`, ""];
  scenes.forEach((s, i) => {
    lines.push(`## Toma ${i + 1} · ${s.kind} (${timings[i].start.toFixed(1)}s-${(timings[i].start + timings[i].dur).toFixed(1)}s)`);
    if (s.audio) lines.push(`- Narración (${s.audio}): ${v.audios[s.audio]}`);
    else lines.push("- Sin narración (pausa/título).");
    lines.push("");
  });
  lines.push("## Cierre", `- Regla: ${v.rule}`, "- CTA sin número de WhatsApp (ley de contacto).", "", "ED-Dev");
  const p = path.join(ROOT, "docs", "guiones", `${v.id.toUpperCase()}-${v.slug}.md`);
  fs.writeFileSync(p, lines.join("\n"));
  return p;
}
function copyDirFile(src, dst) { fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(src, dst); }

async function buildVideo(v) {
  if (ONLY && !ONLY.includes(v.id)) return null;
  const dir = path.join(ROOT, "videos", v.id);
  const audioDir = path.join(dir, "assets", "audio");
  const fontsDir = path.join(dir, "assets", "fonts");
  fs.mkdirSync(audioDir, { recursive: true });
  fs.mkdirSync(fontsDir, { recursive: true });
  fs.mkdirSync(path.join(dir, "renders"), { recursive: true });
  for (const f of fs.readdirSync(path.join(ROOT, "videos", "v02", "assets", "fonts"))) {
    copyDirFile(path.join(ROOT, "videos", "v02", "assets", "fonts", f), path.join(fontsDir, f));
  }
  copyDirFile(path.join(ROOT, "public", "audio", "rio-video-95s.mp3"), path.join(audioDir, "rio.mp3"));
  copyDirFile(path.join(ROOT, "videos", "v02", "hyperframes.json"), path.join(dir, "hyperframes.json"));
  const pkg = fs.readFileSync(path.join(ROOT, "videos", "v02", "package.json"), "utf8").replaceAll('"v02"', `"${v.id}"`);
  fs.writeFileSync(path.join(dir, "package.json"), pkg);
  fs.writeFileSync(path.join(dir, "meta.json"), JSON.stringify({ id: v.id, name: v.id, createdAt: new Date().toISOString() }, null, 2));
  const scenes = buildScenes(v);
  const durs = {};
  for (const s of scenes) {
    if (!s.audio) continue;
    const mp3 = path.join(audioDir, `${s.audio}.mp3`);
    await tts(v.audios[s.audio], mp3);
    durs[s.audio] = await durationOf(mp3);
  }
  const timings = [];
  let acc = 0;
  for (const s of scenes) {
    const dur = s.silent ? s.silent : Math.floor((durs[s.audio] + 1.4) * 100) / 100;
    timings.push({ start: acc, dur });
    acc += dur;
  }
  if (acc < 62) timings[timings.length - 1].dur += (62 - acc);
  const total = Math.round((timings.reduce((a, x) => a + x.dur, 0)) * 10) / 10;
  const audioEls = scenes.map((s, i) => s.audio
    ? `      <audio id="${v.id}-${s.audio}" src="assets/audio/${s.audio}.mp3" data-start="${timings[i].start.toFixed(2)}" data-duration="${durs[s.audio].toFixed(2)}" data-track-index="10"></audio>`
    : "").filter(Boolean).join("\n");
  const clipEls = scenes.map((s, i) =>
    `      <div class="clip" id="${v.id}-t${i + 1}" data-start="${timings[i].start.toFixed(2)}" data-duration="${timings[i].dur.toFixed(2)}" data-track-index="1"><div class="scene">${s.html}</div></div>`
  ).join("\n");
  const animLines = timings.map((tm, i) =>
    `      tl.fromTo("#${v.id}-t${i + 1} .anim", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", stagger: 0.32 }, ${(tm.start + 0.25).toFixed(2)});`
  ).join("\n");
  const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <style>${CSS}    </style>
  </head>
  <body>
    <div id="root" data-composition-id="${v.id}" data-start="0" data-duration="${total}" data-width="1080" data-height="1920">
      <audio id="${v.id}-bg" src="assets/audio/rio.mp3" data-start="0" data-duration="${total}" data-track-index="2"></audio>
${audioEls}
${clipEls}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
${animLines}
      window.__timelines["${v.id}"] = tl;
    </script>
  </body>
</html>
`;
  fs.writeFileSync(path.join(dir, "index.html"), html);
  const guion = writeGuion(v, scenes, timings);
  let check = "skip";
  if (!SKIPCHECK) {
    try { await run("cmd", ["/c", "npx", "hyperframes", "check"], { cwd: dir, timeout: 300000 }); check = "OK"; }
    catch (e) { check = "FAIL"; }
  }
  let render = "skip";
  if (RENDER) {
    try { await run("cmd", ["/c", "npx", "hyperframes", "render", "--workers", "4", "-o", `renders/${v.id}.mp4`], { cwd: dir, timeout: 1200000 }); render = "OK"; }
    catch (e) { render = "FAIL"; }
  }
  console.log(`${v.id} total=${total}s check=${check} render=${render}`);
  return { id: v.id, total, check, render };
}

const results = [];
for (const v of VIDEOS) {
  const r = await buildVideo(v);
  if (r) results.push(r);
}
console.log("RESUMEN:", JSON.stringify(results));