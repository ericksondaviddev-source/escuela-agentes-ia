// Nivel 12 · Calidad que se mide · contenido editable (ED-Dev)
export const LEVEL_12_CHALLENGES = [
  {
    "id": "n12-1",
    "shortLabel": "12.1 El número manda",
    "tag": "12.1 · Suite",
    "title": "La suite que cuenta fallos",
    "context": "Una suite recorre casos (esperado, real) y cuenta cuántos no coinciden. Un número es auditable; «todo bien» no.",
    "lesson": {
      "idea": "Una suite no opina: **recorre casos y publica fallos:N**. Si el número es 0, hay evidencia; si no, sabes exactamente cuántos revisar.",
      "example": [
        "casos = [(2, 2), (4, 3), (5, 5)]",
        "2 == 2 ✓ · 4 != 3 ✗ · 5 == 5 ✓",
        "fallos:1"
      ],
      "why": "Un número se puede exigir en una entrega. «Creo que pasa» no se puede ni discutir.",
      "pitfall": "Ojo: compara cada par en orden: el primero es esperado, el segundo real. Invertirlos cambia el conteo solo si la lista no es simétrica.",
      "frames": [
        { "label": "caso 1", "value": "2 == 2 ✓" },
        { "label": "caso 2", "value": "4 != 3 ✗" },
        { "label": "salida", "value": "fallos:1" }
      ],
      "steps": [
        { "line": 1, "caption": "contador en 0", "icon": "hash" },
        { "line": 3, "caption": "cada par se compara", "icon": "search" },
        { "line": 6, "caption": "el número final", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def revisar(casos):", "notes": ["Recibe pares (esperado, real)."] },
        { "line": "fallos = 0", "notes": ["Empieza en 0."] },
        { "line": "for esperado, real in casos:", "notes": ["Desempaqueta cada par."] },
        { "line": "if esperado != real: fallos += 1", "notes": ["Solo suma cuando difieren."] },
        { "line": "print(revisar(...))", "notes": ["(2,2) ✓ · (4,3) ✗ · (5,5) ✓ → 1."] }
      ],
      "tempExample": {
        "code": "def revisar(casos):\n    fallos = 0\n    for e, r in casos:\n        if e != r: fallos += 1\n    return fallos\nprint(revisar([(1, 1), (1, 1)]))",
        "notes": ["Dos pares iguales.", "Resultado: 0."],
        "question": "¿Y si agregas (0, False)?",
        "answer": "**1**: en Python 0 == False es True… espera: ¡coinciden! Sería 0. Cuidado con tipos distintos que se consideran iguales."
      },
      "check": {
        "prompt": "Si agregas el caso (1, 1) a la lista, ¿qué pasa?",
        "options": [
          { "id": "a", "text": "fallos sigue en 1" },
          { "id": "b", "text": "fallos sube a 2" },
          { "id": "c", "text": "fallos baja a 0" }
        ],
        "correctId": "a",
        "right": "Sí: coincide, no suma.",
        "wrong": "1 == 1 coincide: el contador no cambia."
      },
      "practice": [
        {
          "code": "f = 0\nfor e, r in [(1, 2), (3, 3)]:\n    if e != r: f += 1\nprint(f)",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "1" }, { "id": "b", "text": "2" }, { "id": "c", "text": "0" } ],
          "correctId": "a",
          "feedback": "Solo (1, 2) difiere: 1."
        },
        {
          "code": "f = 0\nfor e, r in [(2, 2), (2, 2)]:\n    if e != r: f += 1\nprint(f)",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "0" }, { "id": "b", "text": "2" }, { "id": "c", "text": "1" } ],
          "correctId": "a",
          "feedback": "Todos coinciden: 0."
        }
      ],
      "takeaway": "Publica el número: fallos:N. Cero es evidencia; el resto es una lista de cosas por hacer.",
      "connect": "Es el contador de N2.3 y la evidencia de N4: el test decide."
    },
    "prompt": "¿Qué imprime?",
    "code": "def revisar(casos):\n    fallos = 0\n    for esperado, real in casos:\n        if esperado != real:\n            fallos += 1\n    return fallos\nprint(f\"fallos:{revisar([(2, 2), (4, 3), (5, 5)])}\")",
    "verifyScript": "def revisar(casos):\n    fallos = 0\n    for esperado, real in casos:\n        if esperado != real:\n            fallos += 1\n    return fallos\nprint(f\"fallos:{revisar([(2, 2), (4, 3), (5, 5)])}\")",
    "expectedOutcome": "fallos:1",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "fallos:1", "note": "Solo (4, 3) difiere"},
      { "id": "b", "code": "fallos:2", "note": "Contó de más"},
      { "id": "c", "code": "fallos:0", "note": "No comparó"},
      { "id": "d", "code": "fallos:3", "note": "Contó todos"}
    ],
    "hint1": "Compara cada par: 2==2, 4!=3, 5==5.",
    "hint2": "Solo uno difiere.",
    "explain": "De los tres pares, solo (4, 3) no coincide: fallos:1."
  },
  {
    "id": "n12-2",
    "shortLabel": "12.2 Mutación",
    "tag": "12.2 · ¿El test atrapa?",
    "title": "Cambia un símbolo y mira si el test grita",
    "context": "Mutación: cambias una pieza del código a propósito (>, a >=) y ves si las pruebas lo detectan. Si no lo detectan, el test era decoración.",
    "lesson": {
      "idea": "Un test bueno **falla cuando el código cambia de comportamiento**. Prueba con iguales (2, 2): ahí `>` y `>=` dan distinto.",
      "example": [
        "es_mayor(2, 2)  # con >  → False",
        "# mutación: >=   → True",
        "# el test con iguales lo atrapa"
      ],
      "why": "Cobertura sin mutación es ilusión: puedes correr el test y no probar nada. La mutación pregunta: ¿este test puede fallar?",
      "pitfall": "Ojo: probar solo (3, 2) y (2, 3) no distingue > de >=. Hace falta un caso con valores iguales.",
      "frames": [
        { "label": "original", "value": "2 > 2 → False" },
        { "label": "mutante", "value": "2 >= 2 → True" },
        { "label": "test", "value": "atrapa la diferencia"}
      ],
      "steps": [
        { "line": 0, "caption": "una regla simple", "icon": "hash" },
        { "line": 3, "caption": "con iguales da False", "icon": "search" },
        { "line": 4, "caption": "el mutante daría True", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def es_mayor(a, b):", "notes": ["Dos números."] },
        { "line": "return a > b", "notes": ["Estrictamente mayor."] },
        { "line": "print(es_mayor(3, 2))", "notes": ["True: 3 sí es mayor."] },
        { "line": "print(es_mayor(2, 2))", "notes": ["False: no es estrictamente mayor. Con >= sería True: aquí se ve la mutación."] }
      ],
      "tempExample": {
        "code": "def dentro(n):\n    return 0 < n < 10\nprint(dentro(0), dentro(5))",
        "notes": ["0 no es > 0: False.", "5 está dentro: True."],
        "question": "¿Qué mutación (<=) rompería?",
        "answer": "**dentro(0)**: con <= devolvería True."
      },
      "check": {
        "prompt": "¿Qué caso atrapa el cambio de > a >=?",
        "options": [
          { "id": "a", "text": "es_mayor(2, 2)" },
          { "id": "b", "text": "es_mayor(3, 2)" },
          { "id": "c", "text": "es_mayor(2, 3)" }
        ],
        "correctId": "a",
        "right": "Sí: con iguales, > da False y >= da True.",
        "wrong": "(3, 2) y (2, 3) dan lo mismo con > y con >=: no distinguen."
      },
      "practice": [
        {
          "code": "def es_mayor(a, b):\n    return a > b\nprint(es_mayor(5, 5))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "False" }, { "id": "b", "text": "True" }, { "id": "c", "text": "Error" } ],
          "correctId": "a",
          "feedback": "5 no es mayor que 5: False."
        },
        {
          "code": "def es_mayor(a, b):\n    return a >= b\nprint(es_mayor(5, 5))",
          "prompt": "¿Y con >=?",
          "options": [ { "id": "a", "text": "True" }, { "id": "b", "text": "False" }, { "id": "c", "text": "Error" } ],
          "correctId": "a",
          "feedback": "5 >= 5 sí: True. Ese es el cambio que el test debe atrapar."
        }
      ],
      "takeaway": "Pregunta a cada test: ¿con qué cambio del código fallaría? Si nunca falla, no prueba nada.",
      "connect": "Es la spec de N4 desde el otro lado: el borde con iguales es el que distingue."
    },
    "prompt": "¿Qué imprime?",
    "code": "def es_mayor(a, b):\n    return a > b\n\nprint(es_mayor(3, 2))\nprint(es_mayor(2, 2))",
    "verifyScript": "def es_mayor(a, b):\n    return a > b\n\nprint(es_mayor(3, 2))\nprint(es_mayor(2, 2))",
    "expectedOutcome": "True\nFalse",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "True y False", "note": "3 > 2 sí; 2 > 2 no"},
      { "id": "b", "code": "True y True", "note": "Cree que 2 > 2"},
      { "id": "c", "code": "False y True", "note": "Invirtió"},
      { "id": "d", "code": "True", "note": "Solo imprime una línea"}
    ],
    "hint1": "Con números iguales, > es False (>= sería True).",
    "hint2": "3 > 2 → True. 2 > 2 → False.",
    "explain": "es_mayor(3, 2) es True y es_mayor(2, 2) es False (no es estrictamente mayor)."
  },
  {
    "id": "n12-3",
    "shortLabel": "12.3 Refactor medido",
    "tag": "12.3 · Refactor",
    "title": "Mismo resultado, menos piezas",
    "context": "Refactorizar no es reescribir: es dejar el mismo resultado con menos piezas. La prueba de que salió bien es la misma salida de antes.",
    "lesson": {
      "idea": "Refactor = **mismo comportamiento, mejor forma**. Se mide: la salida antes y después deben coincidir, y la suite debe seguir en verde.",
      "example": [
        "antes: 3 bloques copiados",
        "después: 1 bucle",
        "misma salida: 7"
      ],
      "why": "Si el resultado cambia, no fue refactor: fue un cambio de comportamiento (que necesita su propia spec).",
      "pitfall": "Ojo: un refactor sin tests es a ciegas: no puedes probar que la salida es la misma.",
      "frames": [
        { "label": "antes", "value": "suma con if" },
        { "label": "después", "value": "bucle corto" },
        { "label": "medida", "value": "7 = 7"}
      ],
      "steps": [
        { "line": 1, "caption": "empieza en 0", "icon": "hash" },
        { "line": 3, "caption": "solo suma positivos", "icon": "search" },
        { "line": 6, "caption": "la salida es la medida", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def suma_pos(xs):", "notes": ["La versión corta."] },
        { "line": "r = 0", "notes": ["Acumulador fuera."] },
        { "line": "for x in xs: if x > 0: r += x", "notes": ["Un solo bloque para todo."] },
        { "line": "print(suma_pos([3, -1, 4]))", "notes": ["3 + 4 = 7: misma salida que antes."] }
      ],
      "tempExample": {
        "code": "def doble_pos(xs):\n    return [x * 2 for x in xs if x > 0]\nprint(doble_pos([1, -2, 3]))",
        "notes": ["Filtra y transforma en una línea.", "Resultado: [2, 6]."],
        "question": "¿Es equivalente a un for con if y append?",
        "answer": "**Sí**: la comprensión de listas hace lo mismo, con menos piezas."
      },
      "check": {
        "prompt": "¿Qué prueba que un refactor es seguro?",
        "options": [
          { "id": "a", "text": "La misma salida y la suite en verde antes y después" },
          { "id": "b", "text": "Que el código sea más corto" },
          { "id": "c", "text": "Que lo vea un compañero" }
        ],
        "correctId": "a",
        "right": "Sí: comportamiento igual + pruebas verdes = refactor seguro.",
        "wrong": "Más corto no basta: si la salida cambia, es otro programa."
      },
      "practice": [
        {
          "code": "r = 0\nfor x in [3, -1, 4]:\n    if x > 0:\n        r += x\nprint(r)",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "7" }, { "id": "b", "text": "6" }, { "id": "c", "text": "8" } ],
          "correctId": "a",
          "feedback": "3 + 4 = 7."
        },
        {
          "code": "print(sum(x for x in [3, -1, 4] if x > 0))",
          "prompt": "¿Y esta versión refactorizada?",
          "options": [ { "id": "a", "text": "7" }, { "id": "b", "text": "6" }, { "id": "c", "text": "8" } ],
          "correctId": "a",
          "feedback": "Misma salida: 7. Eso es un refactor medido."
        }
      ],
      "takeaway": "Refactoriza con la suite al lado: mismo resultado, menos piezas, evidencia igual.",
      "connect": "Es el code smell de N6 con una medida objetiva."
    },
    "prompt": "¿Qué imprime?",
    "code": "def suma_pos(xs):\n    r = 0\n    for x in xs:\n        if x > 0:\n            r += x\n    return r\nprint(suma_pos([3, -1, 4]))",
    "verifyScript": "def suma_pos(xs):\n    r = 0\n    for x in xs:\n        if x > 0:\n            r += x\n    return r\nprint(suma_pos([3, -1, 4]))",
    "expectedOutcome": "7",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "7", "note": "3 + 4"},
      { "id": "b", "code": "6", "note": "3 + 4 - 1"},
      { "id": "c", "code": "8", "note": "3 + 1 + 4"}
    ],
    "hint1": "Solo los mayores que 0 entran a la suma.",
    "hint2": "3 y 4 suman; el -1 se descarta.",
    "explain": "El if descarta -1 y suma 3 + 4: 7."
  },
  {
    "id": "n12-4",
    "shortLabel": "12.4 Boss · antes y después",
    "tag": "12.4 · Boss final",
    "title": "La suite que mide tu skill",
    "context": "Cierre del curso: una suite mide tu función promedio contra 3 casos. ¿Cuántos fallos publica?",
    "lesson": {
      "idea": "El cierre profesional: **spec** (promedio con vacío → 0), **guardia**, **suite** (3 casos) y **número**: fallos:0. Todo junto.",
      "example": [
        "casos = [([10, 20], 15.0), ([], 0), ([5], 5.0)]",
        "promedio con guardia",
        "fallos:0"
      ],
      "why": "Así se entrega una skill: el número prueba lo que afirman tus palabras.",
      "pitfall": "Ojo: la suite compara 0.0 == 0 → True, pero 0 == None → False. El respaldo exacto importa.",
      "frames": [
        { "label": "función", "value": "promedio con guardia" },
        { "label": "suite", "value": "3 casos" },
        { "label": "salida", "value": "fallos:0" }
      ],
      "steps": [
        { "line": 1, "caption": "guardia del borde", "icon": "shield-check" },
        { "line": 6, "caption": "compara cada esperado", "icon": "search" },
        { "line": 10, "caption": "publica el número", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def promedio(nums):", "notes": ["La función medida."] },
        { "line": "if not nums: return 0", "notes": ["Guardia del borde."] },
        { "line": "return sum(nums) / len(nums)", "notes": ["15.0 y 5.0 en los otros casos."] },
        { "line": "for nums, esperado in casos:", "notes": ["Cada caso trae datos y esperado."] },
        { "line": "if promedio(nums) != esperado: fallos += 1", "notes": ["15.0 == 15.0 · 0 == 0 · 5.0 == 5.0: ninguno falla."] }
      ],
      "tempExample": {
        "code": "print(0.0 == 0)\nprint(0 == None)",
        "notes": ["0.0 y 0 son iguales para Python.", "0 y None no."],
        "question": "¿Y False == 0?",
        "answer": "**True**: por eso la suite debe usar valores esperados exactos."
      },
      "check": {
        "prompt": "Si la guardia devolviera None en vez de 0, ¿qué pasaría con la suite?",
        "options": [
          { "id": "a", "text": "Un fallo: None != 0" },
          { "id": "b", "text": "Nada: None == 0" },
          { "id": "c", "text": "ZeroDivisionError" }
        ],
        "correctId": "a",
        "right": "Sí: la suite compara exacto y None no es 0.",
        "wrong": "None != 0 en Python: la suite lo contaría como fallo."
      },
      "practice": [
        {
          "code": "print(0.0 == 0, None == 0)",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "True False" }, { "id": "b", "text": "True True" }, { "id": "c", "text": "False False" } ],
          "correctId": "a",
          "feedback": "0.0 y 0 son iguales; None no."
        },
        {
          "code": "f = 0\nfor e, r in [(15.0, 15.0), (0, 0), (5.0, 4.9)]:\n    if e != r: f += 1\nprint(f)",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "1" }, { "id": "b", "text": "0" }, { "id": "c", "text": "3" } ],
          "correctId": "a",
          "feedback": "5.0 != 4.9: un fallo."
        }
      ],
      "takeaway": "Skill verificada = spec + guardia + suite + número. fallos:0 es tu firma profesional.",
      "connect": "Cierra el recorrido completo: lee, explica, diseña, crea, revisa y mide."
    },
    "prompt": "¿Qué imprime?",
    "code": "def promedio(nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)\n\ncasos = [([10, 20], 15.0), ([], 0), ([5], 5.0)]\nfallos = 0\nfor nums, esperado in casos:\n    if promedio(nums) != esperado:\n        fallos += 1\nprint(f\"fallos:{fallos}\")",
    "verifyScript": "def promedio(nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)\n\ncasos = [([10, 20], 15.0), ([], 0), ([5], 5.0)]\nfallos = 0\nfor nums, esperado in casos:\n    if promedio(nums) != esperado:\n        fallos += 1\nprint(f\"fallos:{fallos}\")",
    "expectedOutcome": "fallos:0",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "fallos:0", "note": "Los 3 casos coinciden"},
      { "id": "b", "code": "fallos:1", "note": "Cree que [] falla"},
      { "id": "c", "code": "fallos:3", "note": "Cree que todos fallan"},
      { "id": "d", "code": "ZeroDivisionError", "note": "Cree que falta la guardia"}
    ],
    "hint1": "La guardia cubre []. Los otros dan 15.0 y 5.0 exactos.",
    "hint2": "15.0 == 15.0 · 0 == 0 · 5.0 == 5.0 → ningún fallo.",
    "explain": "Los tres casos coinciden con lo esperado, así que el contador queda en 0: fallos:0."
  }
];