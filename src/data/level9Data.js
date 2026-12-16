// Nivel 09 · Scripts: archivos y datos · contenido editable (ED-Dev)
export const LEVEL_9_CHALLENGES = [
  {
    "id": "n9-1",
    "shortLabel": "9.1 Archivos y carpetas",
    "tag": "9.1 · Filtrar archivos",
    "title": "Solo los .txt, por favor",
    "context": "Un script recorre nombres de archivos y se queda solo con los .txt. Lo que antes hacías a mano, ahora corre solo.",
    "lesson": {
      "idea": "Un script de archivos **filtra por regla**: `endswith(\".txt\")` pregunta si el nombre termina así, y solo los que pasan entran a la lista.",
      "example": [
        "nombres = [\"foto.jpg\", \"nota.txt\"]",
        "n.endswith(\".txt\")  # True solo en nota.txt",
        "# resultado: ['nota.txt']"
      ],
      "why": "Con 400 archivos el ojo falla; el bucle no. Filtrar es la tarea repetible más común de un script.",
      "pitfall": "Ojo: `.txt` al final, no en cualquier parte: `endswith` revisa el final; `in` aceptaría «texto.txt.bak».",
      "frames": [
        { "label": "lista", "value": "4 nombres" },
        { "label": "regla", "value": "termina en .txt" },
        { "label": "salida", "value": "txt:2" }
      ],
      "steps": [
        { "line": 0, "caption": "los nombres llegan como lista", "icon": "archive" },
        { "line": 2, "caption": "la regla filtra", "icon": "search" },
        { "line": 4, "caption": "se cuentan los que pasaron", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "nombres = [\"foto.jpg\", \"nota.txt\", \"video.mp4\", \"carta.txt\"]", "notes": ["La entrada: nombres reales."] },
        { "line": "txt = []", "notes": ["Una lista vacía para los que cumplan."] },
        { "line": "for n in nombres:", "notes": ["Recorre todos: no adivina."] },
        { "line": "if n.endswith(\".txt\"):", "notes": ["La regla: ¿termina en .txt?"] },
        { "line": "txt.append(n)", "notes": ["Solo los que pasaron la regla."] },
        { "line": "print(f\"txt:{len(txt)}\")", "notes": ["nota.txt y carta.txt: txt:2."] }
      ],
      "tempExample": {
        "code": "nombres = [\"a.py\", \"b.md\", \"c.py\"]\npy = [n for n in nombres if n.endswith(\".py\")]\nprint(len(py))",
        "notes": ["Filtra los .py.", "Son a.py y c.py: 2."],
        "question": "¿Y si la regla fuera `startswith(\"a\")`?",
        "answer": "**1**: solo a.py."
      },
      "check": {
        "prompt": "¿Qué diferencia hay entre `endswith(\".txt\")` y `\".txt\" in n`?",
        "options": [
          { "id": "a", "text": "endswith exige que TERMINE así; in acepta que aparezca en cualquier parte" },
          { "id": "b", "text": "Son iguales" },
          { "id": "c", "text": "in es más seguro siempre" }
        ],
        "correctId": "a",
        "right": "Sí: con in, «texto.txt.bak» también pasaría.",
        "wrong": "No son iguales: in encuentra .txt en medio; endswith solo al final."
      },
      "practice": [
        {
          "code": "n = [\"a.txt\", \"b.md\", \"c.txt\"]\nprint(len([x for x in n if x.endswith(\".txt\")]))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "2" }, { "id": "b", "text": "3" }, { "id": "c", "text": "1" } ],
          "correctId": "a",
          "feedback": "a.txt y c.txt: 2."
        },
        {
          "code": "n = \"informe.txt.bak\"\nprint(n.endswith(\".txt\"), \".txt\" in n)",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "False True" }, { "id": "b", "text": "True True" }, { "id": "c", "text": "False False" } ],
          "correctId": "a",
          "feedback": "No termina en .txt (termina en .bak), pero .txt sí aparece dentro."
        }
      ],
      "takeaway": "Filtra con una regla clara y deja que el bucle cuente: el número es la evidencia, no tu memoria.",
      "connect": "Es el for + if de N5, aplicado a nombres de archivos reales."
    },
    "prompt": "¿Qué imprime?",
    "code": "nombres = [\"foto.jpg\", \"nota.txt\", \"video.mp4\", \"carta.txt\"]\ntxt = []\nfor n in nombres:\n    if n.endswith(\".txt\"):\n        txt.append(n)\nprint(f\"txt:{len(txt)}\")",
    "verifyScript": "nombres = [\"foto.jpg\", \"nota.txt\", \"video.mp4\", \"carta.txt\"]\ntxt = []\nfor n in nombres:\n    if n.endswith(\".txt\"):\n        txt.append(n)\nprint(f\"txt:{len(txt)}\")",
    "expectedOutcome": "txt:2",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "txt:2", "note": "nota.txt y carta.txt"},
      { "id": "b", "code": "txt:4", "note": "Contó todos"},
      { "id": "c", "code": "txt:1", "note": "Contó solo el primero"},
      { "id": "d", "code": "['nota.txt', 'carta.txt']", "note": "Imprimió la lista"}
    ],
    "hint1": "Cuenta cuántos nombres terminan en .txt.",
    "hint2": "nota.txt y carta.txt pasan la regla; los otros dos no.",
    "explain": "Solo dos nombres terminan en .txt, así que len(txt) es 2 → txt:2."
  },
  {
    "id": "n9-2",
    "shortLabel": "9.2 Texto y datos",
    "tag": "9.2 · Limpiar texto",
    "title": "Espacios de más, fuera",
    "context": "El texto llegó con espacios de sobra por todos lados. Un script lo limpia antes de usarlo.",
    "lesson": {
      "idea": "`split()` sin argumentos **corta por cualquier espacio** y descarta los vacíos; `\" \".join(...)` los vuelve a unir con uno solo.",
      "example": [
        "\"  hola   mundo  \".split()  # ['hola', 'mundo']",
        "\" \".join(['hola', 'mundo'])  # 'hola mundo'"
      ],
      "why": "Comparar textos con espacios de más da falsos negativos: «hola » no es «hola». Limpiar primero evita bugs raros.",
      "pitfall": "Ojo: `split(\" \")` con argumento NO descarta los vacíos; `split()` sin argumentos sí.",
      "frames": [
        { "label": "entrada", "value": "\"  hola   mundo  \"" },
        { "label": "corte", "value": "['hola', 'mundo']" },
        { "label": "salida", "value": "hola mundo" }
      ],
      "steps": [
        { "line": 0, "caption": "espacios de sobra", "icon": "archive" },
        { "line": 1, "caption": "split() corta y descarta vacíos", "icon": "search" },
        { "line": 1, "caption": "join une con uno solo", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "frase = \"  hola   mundo  \"", "notes": ["Hay espacios al inicio, al medio (dos) y al final."] },
        { "line": "frase.split()", "notes": ["Devuelve ['hola', 'mundo']: sin vacíos."] },
        { "line": "\" \".join([...])", "notes": ["Pega las palabras con un espacio exacto."] },
        { "line": "print(limpia)", "notes": ["hola mundo."] }
      ],
      "tempExample": {
        "code": "print(\"a  b\".split(\" \"))\nprint(\"a  b\".split())",
        "notes": ["Con argumento: ['a', '', 'b'].", "Sin argumento: ['a', 'b']."],
        "question": "¿Por qué aparece el '' ?",
        "answer": "**Porque split(\" \") corta en cada espacio exacto**, y entre dos espacios hay un pedazo vacío."
      },
      "check": {
        "prompt": "¿Qué hace `strip()` que `split()` + `join()` no hace solo?",
        "options": [
          { "id": "a", "text": "Nada: aquí el join ya deja sin espacios en los bordes" },
          { "id": "b", "text": "Borra las letras repetidas" },
          { "id": "c", "text": "Cambia mayúsculas" }
        ],
        "correctId": "a",
        "right": "Sí: al cortar y unir con un espacio, los bordes quedan limpios.",
        "wrong": "strip() quita espacios de los bordes; aquí split + join ya logra eso."
      },
      "practice": [
        {
          "code": "print(\" \".join(\" a  b \".split()))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "a b" }, { "id": "b", "text": " a  b " }, { "id": "c", "text": "ab" } ],
          "correctId": "a",
          "feedback": "Corta y une con un espacio exacto: a b."
        },
        {
          "code": "print(len(\"a  b\".split(\" \")))",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "3" }, { "id": "b", "text": "2" }, { "id": "c", "text": "1" } ],
          "correctId": "a",
          "feedback": "['a', '', 'b']: el pedazo vacío también cuenta: 3."
        }
      ],
      "takeaway": "Limpia el texto antes de compararlo: mismo dato, sin ruido alrededor.",
      "connect": "Es el mismo hábito de N4: atiende el borde (espacios) antes de usar el dato."
    },
    "prompt": "¿Qué imprime?",
    "code": "frase = \"  hola   mundo  \"\nlimpia = \" \".join(frase.split())\nprint(limpia)",
    "verifyScript": "frase = \"  hola   mundo  \"\nlimpia = \" \".join(frase.split())\nprint(limpia)",
    "expectedOutcome": "hola mundo",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "hola mundo", "note": "Sin espacios de más"},
      { "id": "b", "code": "  hola   mundo  ", "note": "No limpió nada"},
      { "id": "c", "code": "holamundo", "note": "Unió sin espacio"},
      { "id": "d", "code": "['hola', 'mundo']", "note": "Imprimió la lista"}
    ],
    "hint1": "split() sin argumentos devuelve solo las palabras: ['hola', 'mundo'].",
    "hint2": "\" \".join(['hola', 'mundo']) las pega con un espacio exacto.",
    "explain": "split() corta por espacios y descarta los vacíos; join las une con un espacio: «hola mundo»."
  },
  {
    "id": "n9-3",
    "shortLabel": "9.3 Listas y diccionarios",
    "tag": "9.3 · Agrupar",
    "title": "Las ventas de cada uno",
    "context": "Hay una lista de pares (nombre, monto) y el script agrupa el total por nombre. Así se resume cualquier lista larga.",
    "lesson": {
      "idea": "Agrupar = diccionario vacío + `get(nombre, 0)` + sumar en cada vuelta. El respaldo 0 evita el KeyError la primera vez que aparece un nombre.",
      "example": [
        "totales = {}",
        "totales[n] = totales.get(n, 0) + monto",
        "# la primera vez: 0 + monto"
      ],
      "why": "Es el patrón que convierte mil filas en un resumen de tres líneas: contar, sumar, agrupar.",
      "pitfall": "Ojo: sin el `, 0` la primera aparición lanzaría KeyError: la clave aún no existe.",
      "frames": [
        { "label": "datos", "value": "ana:10 · luis:20 · ana:5" },
        { "label": "grupo", "value": "ana → 10 + 5" },
        { "label": "salida", "value": "15"}
      ],
      "steps": [
        { "line": 1, "caption": "diccionario vacío", "icon": "archive" },
        { "line": 3, "caption": "get respalda con 0", "icon": "shield-check" },
        { "line": 5, "caption": "la clave ana vale 15", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "ventas = [(\"ana\", 10), (\"luis\", 20), (\"ana\", 5)]", "notes": ["Cada par se desempaqueta en el for."] },
        { "line": "totales = {}", "notes": ["Empieza vacío."] },
        { "line": "for nombre, monto in ventas:", "notes": ["Dos variables por vuelta."] },
        { "line": "totales[nombre] = totales.get(nombre, 0) + monto", "notes": ["Primera vez: 0 + 10. Segunda de ana: 10 + 5."] },
        { "line": "print(totales[\"ana\"])", "notes": ["15."] }
      ],
      "tempExample": {
        "code": "xs = [\"a\", \"b\", \"a\", \"a\"]\nc = {}\nfor x in xs:\n    c[x] = c.get(x, 0) + 1\nprint(c)",
        "notes": ["Cuenta apariciones.", "Resultado: {'a': 3, 'b': 1}."],
        "question": "¿Y c[\"b\"]?",
        "answer": "**1**: apareció una vez."
      },
      "check": {
        "prompt": "¿Qué pasa si quitas `, 0` del get?",
        "options": [
          { "id": "a", "text": "KeyError en la primera aparición de cada nombre" },
          { "id": "b", "text": "Devuelve None y sigue" },
          { "id": "c", "text": "Nada cambia" }
        ],
        "correctId": "a",
        "right": "Sí: la clave no existe todavía al principio.",
        "wrong": "get() sin respaldo devuelve None, y None + 10 lanzaría TypeError; y con [] sería KeyError. El 0 es la pieza."
      },
      "practice": [
        {
          "code": "c = {}\nfor x in [\"a\", \"a\", \"b\"]:\n    c[x] = c.get(x, 0) + 1\nprint(c[\"a\"])",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "2" }, { "id": "b", "text": "1" }, { "id": "c", "text": "3" } ],
          "correctId": "a",
          "feedback": "«a» aparece 2 veces."
        },
        {
          "code": "t = {}\nfor n, m in [(\"x\", 1), (\"x\", 2)]:\n    t[n] = t.get(n, 0) + m\nprint(t)",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "{'x': 3}" }, { "id": "b", "text": "{'x': 2}" }, { "id": "c", "text": "KeyError" } ],
          "correctId": "a",
          "feedback": "1 + 2 = 3, agrupado bajo 'x'."
        }
      ],
      "takeaway": "Para resumir: diccionario vacío, get con 0 y suma. Sirve para ventas, votos, errores: cualquier lista.",
      "connect": "Es el contador de fallos de N2 y el get de N5 trabajando juntos."
    },
    "prompt": "¿Qué imprime?",
    "code": "ventas = [(\"ana\", 10), (\"luis\", 20), (\"ana\", 5)]\ntotales = {}\nfor nombre, monto in ventas:\n    totales[nombre] = totales.get(nombre, 0) + monto\nprint(totales[\"ana\"])",
    "verifyScript": "ventas = [(\"ana\", 10), (\"luis\", 20), (\"ana\", 5)]\ntotales = {}\nfor nombre, monto in ventas:\n    totales[nombre] = totales.get(nombre, 0) + monto\nprint(totales[\"ana\"])",
    "expectedOutcome": "15",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "15", "note": "10 + 5 de las dos ventas de ana"},
      { "id": "b", "code": "10", "note": "Solo la primera"},
      { "id": "c", "code": "5", "note": "Solo la última"},
      { "id": "d", "code": "KeyError", "note": "Cree que ana no está"}
    ],
    "hint1": "ana aparece dos veces: la segunda suma sobre lo que había.",
    "hint2": "Primera: 0 + 10 = 10. Segunda: 10 + 5 = 15.",
    "explain": "El get respalda en 0 la primera vez y acumula: 10 y luego 15 para ana."
  },
  {
    "id": "n9-4",
    "shortLabel": "9.4 Boss · datos sucios",
    "tag": "9.4 · Boss",
    "title": "Registros incompletos",
    "context": "Llegan registros reales: unos con edad, otros sin ella. El script debe sobrevivir a lo ausente y aun así dar un número.",
    "lesson": {
      "idea": "Datos sucios = campos que faltan. La receta: `get` para leer sin romper, `if es None` para descartar, y un número final como evidencia.",
      "example": [
        "r.get(\"edad\")        # None si falta",
        "if e is not None:    # solo válidos",
        "edades.append(e)"
      ],
      "why": "El script que corre solo a las 3 de la mañana no puede morir por un registro incompleto: filtra y sigue.",
      "pitfall": "Ojo: `if e:` descartaría también la edad 0. `if e is not None` solo descarta lo ausente.",
      "frames": [
        { "label": "registros", "value": "3, uno sin edad" },
        { "label": "filtro", "value": "30 · 25"},
        { "label": "salida", "value": "validas:2 suma:55" }
      ],
      "steps": [
        { "line": 1, "caption": "uno viene incompleto", "icon": "archive" },
        { "line": 6, "caption": "get devuelve None", "icon": "shield-check" },
        { "line": 9, "caption": "cuenta y suma solo válidos", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "registros = [ ... ]", "notes": ["Dos con edad, uno sin ella."] },
        { "line": "e = r.get(\"edad\")", "notes": ["Si falta la clave: None, sin error."] },
        { "line": "if e is not None:", "notes": ["Descarta lo ausente (pero no el 0)."] },
        { "line": "edades.append(e)", "notes": ["Solo los válidos: 30 y 25."] },
        { "line": "print(f\"validas:{len(edades)} suma:{sum(edades)}\")", "notes": ["2 y 55."] }
      ],
      "tempExample": {
        "code": "edades = [0, None, 5]\nvalidas = [e for e in edades if e is not None]\nprint(validas)",
        "notes": ["El 0 se queda: no es None.", "Resultado: [0, 5]."],
        "question": "¿Y si el filtro fuera `if e:`?",
        "answer": "**[5]**: el 0 se descartaría por ser «falso»."
      },
      "check": {
        "prompt": "¿Por qué `is not None` y no solo `if e:`?",
        "options": [
          { "id": "a", "text": "Porque 0 es válido y `if e` lo descarta" },
          { "id": "b", "text": "Porque None es un número" },
          { "id": "c", "text": "Porque es más corto" }
        ],
        "correctId": "a",
        "right": "Sí: 0 es una edad válida pero «falsa» en Python.",
        "wrong": "None y 0 son distintos: `if e` trata ambos como falsos."
      },
      "practice": [
        {
          "code": "xs = [1, None, 2]\nprint(len([x for x in xs if x is not None]))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "2" }, { "id": "b", "text": "3" }, { "id": "c", "text": "None" } ],
          "correctId": "a",
          "feedback": "Quedan 1 y 2: 2."
        },
        {
          "code": "xs = [1, None, 2]\nprint(len([x for x in xs if x]))",
          "prompt": "¿Y con `if x`?",
          "options": [ { "id": "a", "text": "2" }, { "id": "b", "text": "3" }, { "id": "c", "text": "1" } ],
          "correctId": "a",
          "feedback": "Aquí coincide (2), pero si hubiera un 0 lo perdería."
        }
      ],
      "takeaway": "Datos sucios: filtra con is not None, cuenta lo válido y publica el número. El script no debe morir por un hueco.",
      "connect": "Es la guardia de N4 y el get de N5 en datos reales."
    },
    "prompt": "¿Qué imprime?",
    "code": "registros = [\n    {\"nombre\": \"ana\", \"edad\": 30},\n    {\"nombre\": \"luis\"},\n    {\"nombre\": \"eva\", \"edad\": 25},\n]\nedades = []\nfor r in registros:\n    e = r.get(\"edad\")\n    if e is not None:\n        edades.append(e)\nprint(f\"validas:{len(edades)} suma:{sum(edades)}\")",
    "verifyScript": "registros = [\n    {\"nombre\": \"ana\", \"edad\": 30},\n    {\"nombre\": \"luis\"},\n    {\"nombre\": \"eva\", \"edad\": 25},\n]\nedades = []\nfor r in registros:\n    e = r.get(\"edad\")\n    if e is not None:\n        edades.append(e)\nprint(f\"validas:{len(edades)} suma:{sum(edades)}\")",
    "expectedOutcome": "validas:2 suma:55",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "validas:2 suma:55", "note": "30 y 25 cuentan"},
      { "id": "b", "code": "validas:3 suma:55", "note": "Contó también el incompleto"},
      { "id": "c", "code": "KeyError", "note": "Cree que luis rompe"},
      { "id": "d", "code": "validas:2 suma:30", "note": "Olvidó la segunda edad"}
    ],
    "hint1": "get devuelve None para luis; el if lo descarta.",
    "hint2": "Quedan 30 y 25: dos válidas, suma 55.",
    "explain": "Solo ana (30) y eva (25) tienen edad; luis se descarta con None. Son 2 y suman 55."
  }
];