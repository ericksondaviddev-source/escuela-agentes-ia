# Guion V02 - Reto 1.1 ¿Que imprime? (PILOTO)

Formato: vertical 1080x1920, 60-90 s. Voz: Dalia (es-MX-DaliaNeural).
Estado: BORRADOR — pendiente aprobacion de Erickson antes de producir.

## Tomas

| Toma | Visual (HyperFrames) | Narracion (Dalia) |
|------|----------------------|-------------------|
| T1 (0-3 s) | Tarjeta ED-Dev: '1.1 · ¿Que imprime?' + 'Nivel 01 · Lee y apuesta' | (sin voz, sonido suave) |
| T2 | Codigo del reto en panel oscuro (limits.get) | Un agente escribio este codigo. Dice que imprime el numero de ejecuciones del plan. ¿Le crees? |
| T3 | Pausa: '¿Tu que crees?' sobre el codigo | (sin voz, 3 s de pausa para apostar) |
| T4 | Zoom a la linea 3: limits.get(plan, 1) | El plan es team. Y el diccionario solo tiene free y pro. Team no esta. |
| T5 | Valores paso a paso: team no esta -> respaldo 1 -> 1 x 2 = 2 | Aqui esta el truco: get busca team, no lo encuentra, y entrega el respaldo: 1. Uno por dos: dos. |
| T6 | Salida real: runs:2 en grande | La salida real es runs:2. El agente tenia razon... pero ahora sabes por que. |
| T7 | Regla + CTA: 'get(clave, respaldo) devuelve el respaldo si la clave no existe, sin romperse' + 'Juega el reto 1.1 en la app' | Para llevar: get con clave y respaldo devuelve el respaldo si la clave no existe, sin romperse. Por eso get es un patron seguro: si falta la clave, no se rompe. Ahora apusta tu en el reto 1.1. |

## Texto limpio para TTS (Dalia)
Un agente escribio este codigo. Dice que imprime el numero de ejecuciones del plan. ¿Le crees? El plan es team. Y el diccionario solo tiene free y pro. Team no esta. Aqui esta el truco: get busca team, no lo encuentra, y entrega el respaldo: 1. Uno por dos: dos. La salida real es runs:2. El agente tenia razon, pero ahora sabes por que. Para llevar: get con clave y respaldo devuelve el respaldo si la clave no existe, sin romperse. Por eso get es un patron seguro: si falta la clave, no se rompe. Ahora apusta tu en el reto 1.1.

## Notas de produccion
- Intertitulos quemados en cada toma (texto corto, legible en movil).
- Sin numero de WhatsApp en ninguna toma (ley de contacto).
- Duracion objetivo: 60-75 s de narracion + pausas visuales.
- Archivo de audio: public/audio/v02-narracion.mp3 (Speecma reemplaza con el mismo nombre).

ED-Dev
