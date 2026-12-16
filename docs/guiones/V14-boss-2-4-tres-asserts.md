# V14 — boss-2-4-tres-asserts

Tipo: reto · Vertical 1080×1920 · Fondo: río (Freesound CC0, mezcla baja)

## Toma 1 · title (0.0s-3.5s)
- Sin narración (pausa/título).

## Toma 2 · code (3.5s-11.9s)
- Narración (a1): El test manda: si un assert falla, Python se detiene ahí mismo y el PASS nunca aparece.

## Toma 3 · bet (11.9s-16.4s)
- Sin narración (pausa/título).

## Toma 4 · values (16.4s-27.2s)
- Narración (a2): primero([]) lanza IndexError en el primer assert. Con la guardia if not nums: return None, los 3 tests pasan.

## Toma 5 · flow (27.2s-41.8s)
- Narración (a3): Un modelo puede escribir asserts correctos y seguir entregando código que rompe en el primer caso borde. Ojo: nums[0] sobre una lista vacía lanza IndexError, no devuelve nada.

## Toma 6 · output (41.8s-46.2s)
- Narración (a4): La salida real es IndexError.

## Toma 7 · rule (46.2s-62.0s)
- Narración (a5): El caso vacío manda: sin guardia, nums[0] lanza IndexError y ningún test llega a PASS. Juega el reto en la app en la app.

## Cierre
- Regla: El caso vacío manda: sin guardia, nums[0] lanza IndexError y ningún test llega a PASS.
- CTA sin número de WhatsApp (ley de contacto).

ED-Dev