# Spec — Video-curso profundo (ED-Dev)

Estado: CONGELADO 2026-12-11 (decisiones de Erickson en planificación).

## Qué es
Curso en video que cubre todo lo que la webapp ensena: teoria + retos de cada nivel.
19 videos verticales de 60-90 s, producidos por fases y embebidos en la app
(seccion Video-curso) y subidos a YouTube con el publica explicito de Erickson.

## Decisiones (Erickson, 2026-12-11)
- Alcance: curso profundo completo (teoria + retos), 19 videos.
- Formato: VERTICAL 1080x1920, 60-90 s por video (ley ED-Dev vigente; sin excepcion).
- Herramienta: HyperFrames (composiciones HTML -> MP4). Sin formato fotos-con-zoom.
- Audio: Edge TTS de prueba ahora (es-MX-DaliaNeural idea/pregunta, es-MX-JorgeNeural regla).
  Los audios de Speecma reemplazan con el MISMO nombre de archivo, sin tocar codigo.
- Piloto: 1 video entero primero (V02). Guion aprobado -> audio -> render -> aprobacion de Erickson.
  Recien despues se escriben los demas guiones, por modulos.
- Publicacion: nada se sube a YouTube sin el publica de Erickson. El numero de WhatsApp
  NUNCA aparece en los videos (ley de contacto); CTA solo a la landing / enlace en bio.

## Temario (19 videos)

### Modulo 0 - Portada
- V00 - Como usar esta escuela (mapa, retos, apuestas, Python en el navegador)

### Modulo 1 - Lee y apuesta (N1)
- V01 - Que es un programa: el agente escribe, tu lees (teoria)
- V02 - Reto 1.1 Que imprime? print y diccionarios con get  [PILOTO]
- V03 - Tipos: texto, numero, verdadero/falso y None (teoria)
- V04 - Reto 1.2 Predice el tipo
- V05 - Que es un test: assert en 3 ideas (teoria)
- V06 - Reto 1.3 El test decide
- V07 - Reto 1.4 Boss: caza el bug average([])

### Modulo 2 - Bucles que prueban (N2)
- V08 - for y range: el barrido (teoria)
- V09 - Reto 2.1 Cuenta hasta donde digas
- V10 - while: repetir mientras se cumpla (teoria)
- V11 - Reto 2.2 El contador que decide
- V12 - Casos borde: contar fallos sin adivinar (teoria)
- V13 - Reto 2.3 El test cuenta
- V14 - Reto 2.4 Boss: tres asserts que mandan

### Modulos 3-5 + Boss (adelanto del mapa)
- V15 - Caza el bug: NameError, KeyError, IndexError, ZeroDivisionError
- V16 - Escribe la spec: el contrato antes del codigo
- V17 - Haz scripts: automatiza lo repetitivo en tu maquina
- V18 - Tu skill verificada: publica con evidencia y pruebas en verde

## Estructura de cada video (60-90 s)
1. Tarjeta de titulo estilo ED-Dev (azul noche + dorado, tipografia elegante).
2. Teoria corta o el codigo del reto (panel oscuro, numeros de linea).
3. Pausa de apuesta en los videos de reto (sin audio: 'Tu que crees?').
4. Resolucion paso a paso con valores visibles.
5. Salida real / regla para llevar (3 datos legibles maximo).
6. CTA final sin numero: 'Juega el reto en la app' / enlace en bio.

## Pipeline de produccion (por video)
1. Guion en docs/guiones/Vxx.md — APROBADO por Erickson antes de producir.
2. Audio Edge TTS (luego Speecma) en public/audio/ con nombre {video}-{bloque}.mp3.
3. Composicion HyperFrames vertical 1080x1920; render local a MP4.
4. Verificacion: ffprobe (duracion 60-90 s, pista de audio), captura de frames clave.
5. Subida a YouTube SOLO con el publica de Erickson (titulo/descripcion preparados).
6. Embed en la app: seccion Video-curso con carga liviana (clic para cargar reproductor).

## Puertas (no se saltan)
- Guion aprobado antes de audio/render.
- Nada publico (YouTube, despliegue) sin el publica explicito.
- Numero de WhatsApp jamas en videos, piezas ni datos.
- Costo cero: render local, sin APIs de pago ni keys.

ED-Dev
