// Nivel 06 · Explícalo como senior · contenido editable (ED-Dev)
// Leer un módulo, seguir un dato, oler un patrón repetido y juzgar un cambio seguro.
export const LEVEL_6_CHALLENGES = [
  {
    "id": "n6-1",
    "shortLabel": "6.1 Explica el módulo",
    "tag": "6.1 · ¿Qué hace?",
    "title": "Dos funciones, una historia",
    "context": "El agente entregó este módulo. Antes de aprobarlo, explícalo sin ejecutarlo: ¿qué entra, qué sale y quién llama a quién?",
    "lesson": {
      "idea": "Explicar un módulo = decir en una frase **qué entra, qué sale y quién llama a quién**. Aquí `precio_promedio` usa `precio_total`: primero suma, después divide.",
      "example": [
        "precios = [10, 20, 30]",
        "precio_total(precios)    # 60",
        "precio_promedio(precios) # 20.0"
      ],
      "why": "Un senior no adivina: lee la guardia (`if not precios`) y los `return` para saber los bordes antes de correr nada.",
      "pitfall": "Ojo: 60 / 3 da 20.0, no 20. El `/` siempre devuelve decimal (float); el `//` sería el entero.",
      "frames": [
        { "label": "entrada", "value": "[10, 20, 30]" },
        { "label": "suma", "value": "60" },
        { "label": "salida", "value": "60 / 3 = 20.0" }
      ],
      "steps": [
        { "line": 0, "caption": "entra la lista", "icon": "search" },
        { "line": 6, "caption": "la guardia pregunta si está vacía", "icon": "shield-check" },
        { "line": 8, "caption": "suma y divide: 20.0", "icon": "hash" }
      ],
      "walkthrough": [
        { "line": "def precio_total(precios):", "notes": ["Recibe una lista y devuelve un número."] },
        { "line": "total = 0", "notes": ["El acumulador empieza en cero **antes** del bucle."] },
        { "line": "for p in precios: total += p", "notes": ["Cada precio se suma al total: 10 + 20 + 30 = 60."] },
        { "line": "if not precios: return 0", "notes": ["La guardia atiende el borde vacío: sin ella, dividir entre 0 sería `ZeroDivisionError`."] },
        { "line": "return precio_total(precios) / len(precios)", "notes": ["Reutiliza la otra función y divide entre cuántos hay: 60 / 3."] }
      ],
      "tempExample": {
        "code": "def doble(n):\n    return n * 2\n\nprint(doble(5) + 1)",
        "notes": ["`doble(5)` devuelve 10.", "Luego 10 + 1 = 11."],
        "question": "¿Y `print(doble(5 + 1))`?",
        "answer": "**12**: primero se evalúa 5 + 1 = 6, y `doble(6)` = 12."
      },
      "check": {
        "prompt": "¿Qué devuelve `precio_promedio([])`?",
        "options": [
          { "id": "a", "text": "0" },
          { "id": "b", "text": "ZeroDivisionError" },
          { "id": "c", "text": "None" }
        ],
        "correctId": "a",
        "right": "Sí: la guardia devuelve 0 antes de dividir.",
        "wrong": "Sin la guardia, `len([])` es 0 y dividir explotaría. La guardia lo evita: devuelve 0."
      },
      "practice": [
        {
          "code": "def suma(nums):\n    t = 0\n    for n in nums:\n        t += n\n    return t\n\nprint(suma([4, 6]))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "10" }, { "id": "b", "text": "46" }, { "id": "c", "text": "0" } ],
          "correctId": "a",
          "feedback": "Acumula 4 + 6 = 10."
        },
        {
          "code": "def promedio(nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)\n\nprint(promedio([]))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "0" }, { "id": "b", "text": "ZeroDivisionError" }, { "id": "c", "text": "None" } ],
          "correctId": "a",
          "feedback": "La guardia sale primero: 0."
        }
      ],
      "takeaway": "Explicar es barato de verificar: di qué entra, qué sale y qué borde cubre; luego corre y compara.",
      "connect": "Es el mismo hábito de N4: la guardia es un borde de la spec escrito en código."
    },
    "prompt": "¿Qué imprime realmente el módulo?",
    "code": "def precio_total(precios):\n    total = 0\n    for p in precios:\n        total += p\n    return total\n\ndef precio_promedio(precios):\n    if not precios:\n        return 0\n    return precio_total(precios) / len(precios)\n\nprint(precio_promedio([10, 20, 30]))",
    "verifyScript": "def precio_total(precios):\n    total = 0\n    for p in precios:\n        total += p\n    return total\n\ndef precio_promedio(precios):\n    if not precios:\n        return 0\n    return precio_total(precios) / len(precios)\n\nprint(precio_promedio([10, 20, 30]))",
    "expectedOutcome": "20.0",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "20.0", "note": "El promedio: la suma dividida entre cuántos hay" },
      { "id": "b", "code": "60", "note": "Solo la suma" },
      { "id": "c", "code": "20", "note": "Un entero, sin decimal" },
      { "id": "d", "code": "0", "note": "Cree que la lista está vacía" }
    ],
    "hint1": "Sigue el dato: `precio_total` suma la lista; después se divide entre cuántos hay.",
    "hint2": "10 + 20 + 30 = 60, y hay 3 precios. En Python, 60 / 3 da 20.0 (con `/` siempre hay decimal).",
    "explain": "precio_total([10, 20, 30]) devuelve 60; len([10, 20, 30]) es 3; 60 / 3 = 20.0. La guardia no entra porque la lista no está vacía."
  },
  {
    "id": "n6-2",
    "shortLabel": "6.2 Sigue el dato",
    "tag": "6.2 · Traza",
    "title": "El precio que cambia de valor",
    "context": "Este código descuenta un porcentaje y reasigna la misma variable. Apuesta el valor final antes de correrlo.",
    "lesson": {
      "idea": "Seguir el dato: cada asignación **reemplaza** el valor anterior. Anota el valor tras cada línea y nunca lo pierdas de vista.",
      "example": [
        "precio = 200",
        "aplicar_descuento(200, 25)",
        "200 - 200 * 25 / 100  # 150.0"
      ],
      "why": "El bug típico al leer es dar por hecho que `precio` conserva 200 después de reasignarlo.",
      "pitfall": "Ojo: 200 * 25 / 100 = 50.0, y 200 - 50.0 = 150.0. No es 200 - 25: el porcentaje se calcula antes de restar.",
      "frames": [
        { "label": "entrada", "value": "precio=200 · pct=25" },
        { "label": "cálculo", "value": "200 - 50.0" },
        { "label": "salida", "value": "150.0" }
      ],
      "steps": [
        { "line": 0, "caption": "recibe dos números", "icon": "hash" },
        { "line": 1, "caption": "calcula el monto del descuento", "icon": "search" },
        { "line": 4, "caption": "reasigna: precio ya no es 200", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def aplicar_descuento(precio, pct):", "notes": ["Función pura: entra precio y pct, sale otro número."] },
        { "line": "return precio - precio * pct / 100", "notes": ["Primero multiplica y divide (50.0); después resta (150.0)."] },
        { "line": "precio = 200", "notes": ["El dato original."] },
        { "line": "precio = aplicar_descuento(precio, 25)", "notes": ["Se **reemplaza**: el valor viejo ya no existe."] },
        { "line": "print(precio)", "notes": ["Imprime el último valor: 150.0."] }
      ],
      "tempExample": {
        "code": "x = 10\nx = x + 5\nx = x * 2\nprint(x)",
        "notes": ["x pasa por 10 → 15 → 30."],
        "question": "¿Y si el print fuera antes de `x = x * 2`?",
        "answer": "**15**: el valor es el de la última asignación ejecutada."
      },
      "check": {
        "prompt": "¿Cuántas veces cambia `precio` en este código?",
        "options": [
          { "id": "a", "text": "2: se crea y luego se reemplaza" },
          { "id": "b", "text": "1: solo se crea" },
          { "id": "c", "text": "0: solo se lee" }
        ],
        "correctId": "a",
        "right": "Sí: `precio = 200` y después `precio = aplicar_descuento(...)`.",
        "wrong": "Cada `=` es una asignación nueva: primero 200, luego el resultado del descuento."
      },
      "practice": [
        {
          "code": "n = 3\nn = n * n\nprint(n)",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "9" }, { "id": "b", "text": "6" }, { "id": "c", "text": "3" } ],
          "correctId": "a",
          "feedback": "n se reemplaza por 3 * 3 = 9."
        },
        {
          "code": "n = 3\nprint(n * n)\nprint(n)",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "9 y luego 3" }, { "id": "b", "text": "9 y luego 9" }, { "id": "c", "text": "3 y luego 3" } ],
          "correctId": "a",
          "feedback": "`n * n` no reasigna: n sigue siendo 3."
        }
      ],
      "takeaway": "Sigue el dato línea por línea: si no puedes decir el valor exacto después de cada línea, todavía no entendiste el código.",
      "connect": "Es la razón por la que en N5 el acumulador vive FUERA del bucle: si se reinicia, se pierde el dato."
    },
    "prompt": "¿Qué imprime el código?",
    "code": "def aplicar_descuento(precio, pct):\n    return precio - precio * pct / 100\n\nprecio = 200\nprecio = aplicar_descuento(precio, 25)\nprint(precio)",
    "verifyScript": "def aplicar_descuento(precio, pct):\n    return precio - precio * pct / 100\n\nprecio = 200\nprecio = aplicar_descuento(precio, 25)\nprint(precio)",
    "expectedOutcome": "150.0",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "150.0", "note": "200 menos el 25 % (50.0)" },
      { "id": "b", "code": "50.0", "note": "Solo el monto del descuento" },
      { "id": "c", "code": "200", "note": "Cree que no se reasigna" },
      { "id": "d", "code": "175.0", "note": "Restó el porcentaje directo: 200 - 25" }
    ],
    "hint1": "El descuento se calcula completo: 200 * 25 / 100.",
    "hint2": "200 * 25 / 100 = 50.0. Después, 200 - 50.0 = 150.0.",
    "explain": "aplicar_descuento(200, 25) devuelve 200 - 200 * 25 / 100 = 200 - 50.0 = 150.0, y esa asignación reemplaza el 200."
  },
  {
    "id": "n6-3",
    "shortLabel": "6.3 Huele el patrón",
    "tag": "6.3 · Code smell",
    "title": "Tres veces el mismo bloque",
    "context": "Este código copia el mismo if/else tres veces, una por variable. Léelo como senior: ¿qué huele mal?",
    "lesson": {
      "idea": "Un **code smell** es una señal de que algo se puede explicar (y mantener) mejor. Aquí: el mismo bloque repetido 3 veces.",
      "example": [
        "# 3 copias del mismo patrón:",
        "if a > 0: r = a * 2",
        "# se junta en un bucle:",
        "for x in [a, b, c]: total += max(x, 0) * 2"
      ],
      "why": "Repetir triplica las oportunidades de bug: arreglas una copia y olvidas las otras dos.",
      "pitfall": "Ojo: `max(x, 0) * 2` equivale al if/else SOLO aquí: si x ≤ 0 vale 0; si no, x * 2.",
      "frames": [
        { "label": "entrada", "value": "1, -2, 3" },
        { "label": "uno por uno", "value": "2 · 0 · 6" },
        { "label": "salida", "value": "8" }
      ],
      "steps": [
        { "line": 2, "caption": "solo suma si a es positivo", "icon": "shield-check" },
        { "line": 6, "caption": "el mismo patrón, otra variable", "icon": "search" },
        { "line": 9, "caption": "r1 + r2 + r3: 2 + 0 + 6", "icon": "hash" }
      ],
      "walkthrough": [
        { "line": "if a > 0: r1 = a * 2", "notes": ["Si a es positivo, el doble."] },
        { "line": "else: r1 = 0", "notes": ["Si no, cero: se descarta el negativo."] },
        { "line": "if b > 0: r2 = b * 2", "notes": ["Mismo bloque, otra variable (b = -2 → 0)."] },
        { "line": "if c > 0: r3 = c * 2", "notes": ["Tercera copia (c = 3 → 6)."] },
        { "line": "return r1 + r2 + r3", "notes": ["2 + 0 + 6 = 8."] }
      ],
      "tempExample": {
        "code": "x = -5\nprint(max(x, 0))",
        "notes": ["`max` elige el mayor entre -5 y 0.", "Resultado: 0."],
        "question": "¿Y `max(3, 0)`?",
        "answer": "**3**."
      },
      "check": {
        "prompt": "¿Cuál versión hace lo mismo pero más corta?",
        "options": [
          { "id": "a", "text": "total = 0; for x in [a, b, c]: total += max(x, 0) * 2" },
          { "id": "b", "text": "total = (a + b + c) * 2" },
          { "id": "c", "text": "total = a * 2 + b * 2 + c * 2" }
        ],
        "correctId": "a",
        "right": "Sí: mismo resultado y un solo bloque que mantener.",
        "wrong": "b y c suman los negativos como si fueran positivos: con -2 darían otro número."
      },
      "practice": [
        {
          "code": "def limpia(nums):\n    total = 0\n    for n in nums:\n        if n > 0:\n            total += n\n    return total\n\nprint(limpia([3, -1, 4]))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "7" }, { "id": "b", "text": "6" }, { "id": "c", "text": "8" } ],
          "correctId": "a",
          "feedback": "3 + 4 = 7: el -1 se descarta."
        },
        {
          "code": "print(sum([max(n, 0) for n in [3, -1, 4]]))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "7" }, { "id": "b", "text": "6" }, { "id": "c", "text": "8" } ],
          "correctId": "a",
          "feedback": "max(-1, 0) = 0: 3 + 0 + 4 = 7, igual que antes."
        }
      ],
      "takeaway": "Si repites el mismo bloque, ya no es código nuevo: es un patrón. Nómbralo, júntalo y pruébalo con los mismos casos.",
      "connect": "N2.3 ya te enseñó a recorrer casos; aquí el bucle además elimina la repetición."
    },
    "prompt": "¿Qué imprime el código?",
    "code": "def resumen(a, b, c):\n    if a > 0:\n        r1 = a * 2\n    else:\n        r1 = 0\n    if b > 0:\n        r2 = b * 2\n    else:\n        r2 = 0\n    if c > 0:\n        r3 = c * 2\n    else:\n        r3 = 0\n    return r1 + r2 + r3\n\nprint(resumen(1, -2, 3))",
    "verifyScript": "def resumen(a, b, c):\n    if a > 0:\n        r1 = a * 2\n    else:\n        r1 = 0\n    if b > 0:\n        r2 = b * 2\n    else:\n        r2 = 0\n    if c > 0:\n        r3 = c * 2\n    else:\n        r3 = 0\n    return r1 + r2 + r3\n\nprint(resumen(1, -2, 3))",
    "expectedOutcome": "8",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "8", "note": "2 + 0 + 6" },
      { "id": "b", "code": "12", "note": "Trató el -2 como si fuera +2" },
      { "id": "c", "code": "6", "note": "Ignoró el primer valor" },
      { "id": "d", "code": "NameError", "note": "Cree que r2 queda sin definir" }
    ],
    "hint1": "Con b = -2 la rama del else sí corre: r2 queda en 0, no indefinido.",
    "hint2": "1 → 2 · -2 → 0 · 3 → 6. Suma: 2 + 0 + 6.",
    "explain": "Solo los positivos aportan el doble: 1 → 2, -2 → 0 (else), 3 → 6. Total: 8."
  },
  {
    "id": "n6-4",
    "shortLabel": "6.4 Boss · cambio seguro",
    "tag": "6.4 · Boss",
    "title": "El cambio que rompe sin avisar",
    "context": "Un compañero quiere «simplificar» `get(nombre, 0)` por `stock[nombre]`. Antes de aprobar el cambio, lee qué promete cada uno.",
    "lesson": {
      "idea": "Antes de cambiar código, un senior pregunta: **qué contrato cumple y quién lo usa**. `get` con respaldo promete no romper; `[]` promete lanzar KeyError si falta.",
      "example": [
        "stock[\"borradores\"]        # KeyError",
        "stock.get(\"borradores\", 0) # 0"
      ],
      "why": "El cambio se juzga por su impacto, no por su longitud: get → [] son dos caracteres menos y rompen el script.",
      "pitfall": "Ojo: 0 + 9 = 9. El ausente aporta 0, no 9 ni un error.",
      "frames": [
        { "label": "contrato", "value": "get → respaldo" },
        { "label": "uso", "value": "borradores: 0" },
        { "label": "salida", "value": "0 + 9 = 9" }
      ],
      "steps": [
        { "line": 1, "caption": "el contrato: nunca rompe", "icon": "shield-check" },
        { "line": 5, "caption": "ausente aporta 0", "icon": "search" },
        { "line": 6, "caption": "total:9", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def inventario(stock, nombre):", "notes": ["Dos entradas: el diccionario y el nombre a buscar."] },
        { "line": "return stock.get(nombre, 0)", "notes": ["Si el nombre no está, entrega 0: ese es el contrato."] },
        { "line": "stock = {\"cuadernos\": 5, \"lapices\": 9}", "notes": ["Dos productos conocidos."] },
        { "line": "inventario(stock, \"borradores\")", "notes": ["No está: 0."] },
        { "line": "inventario(stock, \"lapices\")", "notes": ["Está: 9."] },
        { "line": "print(f\"total:{total}\")", "notes": ["0 + 9 = 9 → total:9."] }
      ],
      "tempExample": {
        "code": "d = {\"a\": 1}\nprint(d.get(\"b\", 0) + d.get(\"a\", 0))",
        "notes": ["b ausente → 0; a → 1.", "0 + 1 = 1."],
        "question": "¿Y `d[\"b\"]`?",
        "answer": "**KeyError**: el acceso directo no tiene respaldo."
      },
      "check": {
        "prompt": "Si cambias `get(nombre, 0)` por `stock[nombre]`, ¿qué pasa?",
        "options": [
          { "id": "a", "text": "KeyError con 'borradores'" },
          { "id": "b", "text": "Devuelve None" },
          { "id": "c", "text": "Nada: es lo mismo" },
          { "id": "d", "text": "Devuelve 0 igual" }
        ],
        "correctId": "a",
        "right": "Sí: el acceso directo exige la clave y 'borradores' no existe.",
        "wrong": "`[]` no tiene respaldo: si la clave falta, lanza KeyError y el script se detiene."
      },
      "practice": [
        {
          "code": "d = {\"x\": 2}\nprint(d.get(\"y\", 0) + d[\"x\"])",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "2" }, { "id": "b", "text": "KeyError" }, { "id": "c", "text": "0" } ],
          "correctId": "a",
          "feedback": "y ausente → 0; x → 2. Total 2."
        },
        {
          "code": "d = {\"x\": 2}\nprint(d[\"y\"])",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "KeyError" }, { "id": "b", "text": "0" }, { "id": "c", "text": "None" } ],
          "correctId": "a",
          "feedback": "Acceso directo a una clave ausente: KeyError."
        }
      ],
      "takeaway": "Un cambio es seguro cuando sabes qué promete el código y quién depende de esa promesa. Si no, estás apostando.",
      "connect": "Cierra N3 (KeyError), N5 (get en scripts) y N4 (el contrato es la spec del cambio)."
    },
    "prompt": "¿Qué imprime el código?",
    "code": "def inventario(stock, nombre):\n    return stock.get(nombre, 0)\n\nstock = {\"cuadernos\": 5, \"lapices\": 9}\ntotal = inventario(stock, \"borradores\") + inventario(stock, \"lapices\")\nprint(f\"total:{total}\")",
    "verifyScript": "def inventario(stock, nombre):\n    return stock.get(nombre, 0)\n\nstock = {\"cuadernos\": 5, \"lapices\": 9}\ntotal = inventario(stock, \"borradores\") + inventario(stock, \"lapices\")\nprint(f\"total:{total}\")",
    "expectedOutcome": "total:9",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "total:9", "note": "0 del ausente + 9 de lápices" },
      { "id": "b", "code": "total:14", "note": "Sumó también cuadernos" },
      { "id": "c", "code": "KeyError", "note": "Cree que get no protege" },
      { "id": "d", "code": "total:0", "note": "Contó solo el ausente" }
    ],
    "hint1": "get devuelve 0 si el nombre no está: no es lo mismo que [].",
    "hint2": "borradores → 0 · lapices → 9. Suma: 9.",
    "explain": "inventario(stock, \"borradores\") da 0 por el respaldo de get, e inventario(stock, \"lapices\") da 9. total: 0 + 9 = 9."
  }
];