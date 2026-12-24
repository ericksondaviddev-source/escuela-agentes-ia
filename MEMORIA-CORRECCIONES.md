# Correcciones del proyecto

## Qué se corrigió (con fecha)
- 2026-12-08: ninguna corrección en la primera pasada; sesión dedicada a abrir y probar el proyecto de punta a punta.
- 2026-12-08: cuatro ajustes pedidos por Erickson y verificados en navegador — rótulo de salida 1.3, badge `N1 · Superado`, bloqueo del botón Verificar tras acertar y ancho responsive en escritorio.
- 2026-12-08: bug introducido y corregido en la misma sesión — `:disabled="... || lastRun?.matched"` devolvía `null` cuando `lastRun` era `null`, y Alpine dejaba el botón desactivado aunque había apuesta elegida. Corregido con `lastRun?.matched === true` (expresión siempre booleana) y reverificado con clic real.
- 2026-12-08: la capa principiante se añadió sin corregir nada del juego; no hubo bugs nuevos. El flujo 4/4 se repitió igual tras los cambios.
- 2026-12-09: error real detectado y corregido — `@click="... $nextTick(() => renderIcons())"` en el cuaderno lanzaba `ReferenceError: renderIcons is not defined`, porque las expresiones Alpine no ven funciones del módulo. Corregido con el método `refreshIcons()` dentro de `Alpine.data` y reverificado en pestaña limpia.
- 2026-12-09: se acortó el valor «busca» de la bandeja de 1.1 a `Luis · no está` porque en 390 px se truncaba; los valores visibles deben caber sin cortes.
- 2026-12-09: **página blanca total** — `tools.edit` con `replaceAll: true` sobre `  },\n];\n` (un cierre que se repite muchas veces en `level1Data.js`) rompió 7 zonas del archivo: basura del Nivel 2 incrustada dentro de `MAP_LEVELS` y de `LEVEL_1_CHALLENGES`, y 3 lecciones truncadas a media palabra (`...evita errores con dat`, `...no guardes su r`, `takeaway: 'ass`) seguidas de bloques duplicados. `level1Data.js` devolvía HTTP 500 → `main.js` fallaba al importarlo → el CSS que Vite inyecta por JS nunca se aplicaba → HTML crudo. Reparado restaurando los textos y borrando la basura, sin reescribir el archivo.

- 2026-12-10: al generalizar a 2 niveles se colaron cadenas «Nivel 1» en HUD, victoria, pie y contadores (bug latente: con N2 abierto mentirían). Se localizaron grepeando `Nivel 1|N1 ·|isLevel1Complete|enterLevel1` y se hicieron dinámicas (`currentLevelCode()`, `mapSummary()`, `victoryText()`); el `<title>` quedó neutro. Verificado en navegador: cabecera «N2 · Bucles que prueban» y victoria «¡Estrella de N2!».
- 2026-12-10: durante la edición en caliente, Vite sirvió un módulo roto y la consola acumuló ~50 errores (TypeError `every`, `ReferenceError: challenges/allChallenges/victoryText`). Tras recargar limpio no se reproducen; los mensajes viejos persisten en el log del navegador — se distinguen por su `timestampMs` (eran de 35–45 min atrás). Lección: tras un error de módulo, recargar antes de juzgar la consola.
- 2026-12-10: intento de usar `reviewQuestions().length` en el HTML del repaso para quitar el «4» fijo — quedó dinámico; el contador del mapa pasó de «N/N» fijo a `totalRules()`.

## Qué no se vuelve a hacer
- 2026-12-12: typografía aumentada ×1.4 en todo el video; música de fondo opcional de biblioteca/ruido río/lluvia añadida como pista separada; verificación WCAG AA pasa (28/28).
- 2026-12-12: en video vertical, escenas sin centrar verticalmente dejaban medio cuadro vacío. Toda escena lleva `justify-content: center`. Verificado con frames extraídos del render.
- 2026-12-11: `ffmpeg` sin `-i` no extrae frames; verificar siempre que el PNG exista antes de leerlo. (añadido 2026-12-10)
- No hardcodear el nombre/número del nivel en textos de UI una vez hay más de un nivel: derivarlo de datos (`currentLevelCode()`) y grep-ear referencias al literal antes de dar por cerrada la pieza.
- No juzgar la consola del navegador sin mirar `timestampMs`: los mensajes de un módulo roto sobreviven a la recarga. Verificar siempre con página limpia y/o comparar timestamps.

## Qué no se vuelve a hacer
- 2026-12-12: typografía aumentada ×1.4 en todo el video; música de fondo opcional de biblioteca/ruido río/lluvia añadida como pista separada; verificación WCAG AA pasa (28/28).
- 2026-12-12: en video vertical, escenas sin centrar verticalmente dejaban medio cuadro vacío. Toda escena lleva `justify-content: center`. Verificado con frames extraídos del render.
- 2026-12-11: `ffmpeg` sin `-i` no extrae frames; verificar siempre que el PNG exista antes de leerlo.
- 2026-12-11: en video vertical, escenas sin centrar verticalmente dejaban medio cuadro vacío. Toda escena lleva `justify-content: center`. Verificado con frames extraídos del render.
- 2026-12-11: `ffmpeg` sin `-i` no extrae frames; verificar siempre que el PNG exista antes de leerlo.
- 2026-12-11: en tema oscuro, `text-sand` dentro de paneles de código quedó invisible (el token cambia a color fondo oscuro). En paneles siempre oscuros usar colores claros fijos, nunca tokens de tema. Verificado con captura en reto n2-4.
- 2026-12-11: `import()` de archivos locales y el constructor `Function` están bloqueados en Code Mode; para leer datos en masa usar Node vía script temporal o extracción por patrones sobre el texto.
- 2026-12-11: `edge-tts` falló la primera vez con `FileNotFoundError` porque no existía la carpeta destino (`public\audio\`). Antes de generar archivos con una CLI, asegurarse de que la carpeta existe.
- 2026-12-10: al rehacer la pantalla del reto, un atributo quedó con comillas mal anidadas (`x-html="formatLessonText('...') === '' ? ..."` con `class="x"` dentro). Corregido a `x-html="formatLessonText('• ' + note)"`. Regla práctica: en atributos Alpine con `x-html`, no intentar expresiones ternarias con comillas dobles dentro; si se necesita algo condicional, se hace con un método en `main.js`, no en la plantilla.
- No dejar expresiones de `:disabled` (ni de otros bindings booleanos de Alpine) que puedan devolver `null`/`undefined`: forzar `=== true` o `Boolean(...)`. Registro de proyecto con una verificación; todavía no sube a regla global (requiere dos verificaciones).
- La explicación animada no debe usar el código del reto: se enseña con otro ejemplo para no regalar la apuesta. Verificado una vez en las 4 tarjetas.
- No meter videos embebidos ni audio sin el visto bueno de Erickson; la animación GSAP es muda y no depende de terceros.
- No llamar funciones del módulo (como `renderIcons`) desde atributos Alpine: usar siempre un método expuesto por `Alpine.data`. Verificado una vez.
- **NUNCA usar `replaceAll: true` en `tools.edit` dentro de archivos de datos con estructura repetida.** Un cierre como `},\n];` aparece decenas de veces; el `replaceAll` los pisa a todos. Verificado una vez (2026-12-09) — no sube a regla global hasta la segunda verificación, pero en este proyecto es ley.
- Ante un fallo visual ("se ve raro / en blanco"), **primero mirar consola y estado HTTP de los recursos**, no el CSS: un archivo de datos roto mata todo el grafo de módulos y el estilo ni siquiera llega a aplicarse.
- Si una edición sale mal, **reparar las zonas dañadas de abajo hacia arriba** (los índices de arriba no se mueven) y verificar la sintaxis con Node antes de compilar.

## Archivo (lo viejo, sin borrar)
- Ninguno.

- 2026-12-12: tiempos acumulados con toFixed(2) causaban solape de clips de 0.01 s (check FAIL en 6 videos); corregir con duraciones floor a centésimas desde el inicio. Verificado: 19/19 checks OK.
- 2026-12-12: al corregir HTML con regex hay que limitar el patrón a los clips: un reemplazo amplio también tocó las etiquetas <audio> y rompió los starts; se regeneró desde el generador en vez de parchear a mano.

- 2026-12-12: iconos Lucide con x-show (waves/volume-x) no se repintaban al alternar estado porque Lucide reemplaza el nodo <i> por <svg> y Alpine perdía el hilo; solución: SVG inline controlado por Alpine, o llamar renderIcons() tras el toggle como hace toggleTheme. Nunca confiar solo en la etiqueta aria: verificar con captura.
- 2026-12-12: escribir archivos con Bun.write dentro de execute falló varias veces con «Permission denied: edit» (servidor vite dev en marcha bloqueaba index.html); apagar el servidor antes de editar y preferir scripts Node con fs.writeFileSync verificando anclas únicas.
- 2026-12-12: Edge TTS puede cerrar la conexión a mitad (IncompleteAudio) y dejar audio truncado; el generador ahora reintenta hasta 4 veces borrando el resto parcial y exigiendo >4000 bytes (verificado: v27 a3 falló una vez y el lote terminó 16/16 render OK).
- 2026-12-12: los intentos de crear un JSON/script de videos desde cero con escapes fallaron repetidamente; la vía buena fue extender el generador ya probado (producir-curso.mjs) con los datos reales de retos. Lección: antes de crear un script nuevo, buscar el patrón que ya rindió en el proyecto.
- 2026-12-14: la consola del navegador mostraba errores «showIdea/showBet/agente2027 is not defined» y el mapa «PRÓXIMAMENTE» aunque el código fuente estaba correcto: eran módulos viejos en la caché del navegador. Recargar con ignoreCache los hizo desaparecer todos. Regla: antes de “arreglar” algo que la fuente da por bueno, recargar sin caché y filtrar errores por timestampMs.
- 2026-12-14: touch targets: botones de texto (Reiniciar progreso) medían 20 px de alto en móvil; mínimo 44 px con min-h-[44px] + padding. Verificado a 390 px con iframe de medición (sin desborde en mapa y reto).
- 2026-12-14: la prueba de 390 px con iframe sobre el servidor dev carga módulos viejos de caché (HTML nuevo + JS viejo → errores fantasma). Medir siempre sobre el build de producción (vite preview) y, si el iframe es cross-origin, crear el iframe desde una pestaña del MISMO origen del preview. Verificado una vez.
- 2026-12-14: los elementos position:fixed no tienen offsetParent: nunca usar offsetParent para decidir si un diálogo está visible; usar getComputedStyle(display) o getBoundingClientRect.
- 2026-12-14: edge-tts interpreta como opción cualquier texto que empiece con «-» (narración «-v activa verbose…» rompió el render de v54 con «expected one argument»). Pasar SIEMPRE el texto por archivo con `-f texto.txt`, nunca por `--text` inline.
- 2026-12-14: antes de "arreglar" código que la fuente da por bueno, descartar service workers viejos: `navigator.serviceWorker.getRegistrations()` + `caches.keys()`. El SW de otro proyecto en el mismo puerto sirvió una versión antigua (niveles bloqueados). Borrar registro y caché, y recargar normal para verificar. Misma lección de los puertos compartidos, otra capa.
- 2026-12-20: en Alpine, `x-if` necesita UNA sola raíz: `<template x-if><br><span>…</span></template>` se ignoró y la evidencia «256 despliegues» no aparecía sin error en consola. Envolver en un único `<span>`. Verificado en DOM y capturas.
- 2026-12-15: un service worker propio debe NUNCA responder navegaciones ni cachear HTML: solo assets versionados por hash, borrar cachés de otros SW al activar y registrarse únicamente en producción. Verificado: tras recarga siguen los 13 niveles y la caché solo contiene /icon.svg.
- 2026-12-14: dos archivos de datos exportan LEVEL_6_CHALLENGES (bossData.js y level6Data.js): importar siempre con alias distinto en main.js y no asumir que el nombre del export identifica al nivel. Verificado una vez.

## 2026-12-23 — correcciones
- NO abrir Chrome externo ni pedir a Erickson que logee en pestañas: la sesión de Vercel vive en el navegador de OpenCode y ahí se importa y despliega.
- `vercel login` / `vercel deploy --temporary` por CLI fallan en esta PC (API y builder local); usar GitHub → importar en Vercel desde `tools.browser`.

## 2026-12-23 — YouTube Studio
- La subida se automatiza dentro del navegador de OpenCode con `tools.browser.files.upload` sobre `input[name=Filedata]` (revelarlo con evaluate antes del snapshot); NO requiere API key ni Google Cloud.
- YouTube re-renderiza el editor durante la carga: reintentar el llenado de título/descripción hasta que haya 2 `[contenteditable]`.
-tras cada guardado aparece un diálogo «Procesando video» (SD) que debe cerrarse antes de la siguiente subida.
- Límite diario de cargas sin verificar teléfono: ~9 videos; verificación única en youtube.com/verify levanta el límite.

## 2026-12-23 — correcciones YouTube
- Verificación única de teléfono (`youtube.com/verify`) levanta el límite diario de ~9 cargas; la hizo Erickson.
- `tools.browser.files.upload` limita a 5 MiB por archivo: recomprimir con ffmpeg `-crf 27` los 13 MP4 >5 MiB en carpeta temporal y borrarla al terminar.
- En Bun, `Bun.file(ruta).size` (propiedad) es sincrónica y devuelve 0 si no existe; `.size()` y `.exists()` son asíncronas (no usarlas como prueba sync).
- El editor de YouTube re-renderiza durante la carga: reintentar llenado de título/descripción hasta que haya 2 `[contenteditable]`.
