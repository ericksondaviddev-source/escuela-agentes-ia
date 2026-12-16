// Nivel 10 · Scripts: automatizar · contenido editable (ED-Dev)
export const LEVEL_10_CHALLENGES = [
  {
    "id": "n10-1",
    "shortLabel": "10.1 Fechas y rangos",
    "tag": "10.1 · Programar el ritmo",
    "title": "Respaldos cada 2 días",
    "context": "Un script programa respaldos a lo largo de una semana, cada 2 días. range decide el ritmo sin escribir los días uno a uno.",
    "lesson": {
      "idea": "`range(inicio, fin, paso)` programa el ritmo: el fin **nunca entra** y el paso marca el salto. Es el reloj de cualquier tarea repetida.",
      "example": [
        "list(range(0, 7, 2))  # [0, 2, 4, 6]",
        "len([0, 2, 4, 6])     # 4"
      ],
      "why": "Fechas, copias, reportes: casi toda tarea programada es «cada X desde A hasta B», que es exactamente range.",
      "pitfall": "Ojo: el 7 no entra: por eso son 4 días y no 5. El pensamiento «incluye el final» es la trampa clásica.",
      "frames": [
        { "label": "inicio", "value": "0" },
        { "label": "paso", "value": "2 hasta 7" },
        { "label": "salida", "value": "respaldos:4" }
      ],
      "steps": [
        { "line": 0, "caption": "una semana, cada 2", "icon": "hash" },
        { "line": 1, "caption": "range salta solo", "icon": "search" },
        { "line": 2, "caption": "cuenta las 4 copias", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "dias = 7", "notes": ["Una semana."] },
        { "line": "cada = 2", "notes": ["Cada 2 días."] },
        { "line": "for d in range(0, dias, cada):", "notes": ["0, 2, 4, 6: el 7 no entra."] },
        { "line": "print(f\"respaldos:{n}\")", "notes": ["4."] }
      ],
      "tempExample": {
        "code": "print(list(range(1, 4)))\nprint(list(range(3)))",
        "notes": ["range(1, 4) → [1, 2, 3].", "range(3) → [0, 1, 2]."],
        "question": "¿Y list(range(0, 6, 3))?",
        "answer": "**[0, 3]**: el 6 no entra."
      },
      "check": {
        "prompt": "¿Cuántas copias genera `range(0, 10, 3)`?",
        "options": [
          { "id": "a", "text": "4: 0, 3, 6, 9" },
          { "id": "b", "text": "3: 0, 3, 6" },
          { "id": "c", "text": "10" }
        ],
        "correctId": "a",
        "right": "Sí: 0, 3, 6 y 9; el 10 no entra.",
        "wrong": "Cuenta: 0, 3, 6, 9. El 10 queda fuera."
      },
      "practice": [
        {
          "code": "print(list(range(0, 5, 2)))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "[0, 2, 4]" }, { "id": "b", "text": "[0, 2, 4, 6]" }, { "id": "c", "text": "[2, 4]" } ],
          "correctId": "a",
          "feedback": "0, 2, 4: el 5 no entra."
        },
        {
          "code": "print(len(range(1, 8, 3)))",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "3" }, { "id": "b", "text": "7" }, { "id": "c", "text": "2" } ],
          "correctId": "a",
          "feedback": "1, 4, 7: tres valores."
        }
      ],
      "takeaway": "Piensa toda tarea repetida como range(inicio, fin, paso): decidir el paso es decidir el ritmo.",
      "connect": "Es el range de N2 y N5, ahora como reloj de fechas y respaldos."
    },
    "prompt": "¿Qué imprime?",
    "code": "dias = 7\ncada = 2\nn = 0\nfor d in range(0, dias, cada):\n    n += 1\nprint(f\"respaldos:{n}\")",
    "verifyScript": "dias = 7\ncada = 2\nn = 0\nfor d in range(0, dias, cada):\n    n += 1\nprint(f\"respaldos:{n}\")",
    "expectedOutcome": "respaldos:4",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "respaldos:4", "note": "0, 2, 4 y 6"},
      { "id": "b", "code": "respaldos:7", "note": "Contó cada día"},
      { "id": "c", "code": "respaldos:5", "note": "Incluyó el 7"},
      { "id": "d", "code": "respaldos:3", "note": "Se saltó uno"}
    ],
    "hint1": "range(0, 7, 2) entrega 0, 2, 4, 6.",
    "hint2": "Cuenta esos valores: son 4.",
    "explain": "range(0, 7, 2) da 0, 2, 4 y 6: cuatro vueltas → respaldos:4."
  },
  {
    "id": "n10-2",
    "shortLabel": "10.2 Automatizar lo repetido",
    "tag": "10.2 · Informe",
    "title": "El informe que se arma solo",
    "context": "En vez de escribir cada línea del informe a mano, el script numera y junta las ventas.",
    "lesson": {
      "idea": "Automatizar = armar la salida con un bucle: `enumerate(lista, start=1)` da el número y el valor, y `\" | \".join(...)` los pega.",
      "example": [
        "for i, v in enumerate([10, 25], start=1):",
        "    # i=1, v=10 · i=2, v=25",
        "\" | \".join(['1:10', '2:25'])  # 1:10 | 2:25"
      ],
      "why": "El informe cambia con los datos, no con tus dedos: la próxima semana corre igual sin reescribirlo.",
      "pitfall": "Ojo: enumerate empieza en 0 por defecto; `start=1` es lo que hace que el informe numere desde 1.",
      "frames": [
        { "label": "datos", "value": "[10, 25, 5]" },
        { "label": "bucle", "value": "1:10 · 2:25 · 3:5" },
        { "label": "salida", "value": "1:10 | 2:25 | 3:5" }
      ],
      "steps": [
        { "line": 1, "caption": "enumerate numera", "icon": "hash" },
        { "line": 2, "caption": "cada línea se arma igual", "icon": "search" },
        { "line": 3, "caption": "join las pega", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "ventas = [10, 25, 5]", "notes": ["Los datos del día."] },
        { "line": "lineas = []", "notes": ["Se acumulan las líneas del informe."] },
        { "line": "for i, v in enumerate(ventas, start=1):", "notes": ["i = 1, 2, 3; v = cada venta."] },
        { "line": "lineas.append(f\"{i}:{v}\")", "notes": ["Mismo formato para todas."] },
        { "line": "print(\" | \".join(lineas))", "notes": ["1:10 | 2:25 | 3:5."] }
      ],
      "tempExample": {
        "code": "for i, x in enumerate([\"a\", \"b\"]):\n    print(i, x)",
        "notes": ["Sin start: 0 a · 1 b."],
        "question": "¿Y con start=1?",
        "answer": "**1 a · 2 b**."
      },
      "check": {
        "prompt": "¿Qué aporta `enumerate` frente a un contador manual?",
        "options": [
          { "id": "a", "text": "Da número y valor a la vez, sin olvidar el += 1" },
          { "id": "b", "text": "Ordena la lista" },
          { "id": "c", "text": "Quita repetidos" }
        ],
        "correctId": "a",
        "right": "Sí: el conteo lo maneja el bucle, no tu memoria.",
        "wrong": "enumerate no ordena ni limpia: solo empareja posición y valor."
      },
      "practice": [
        {
          "code": "print(\"-\".join([f\"{i}\" for i in range(1, 4)]))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "1-2-3" }, { "id": "b", "text": "1-2-3-4" }, { "id": "c", "text": "[1, 2, 3]" } ],
          "correctId": "a",
          "feedback": "range(1, 4) da 1, 2, 3 y join los une."
        },
        {
          "code": "for i, x in enumerate([\"a\", \"b\"], start=1):\n    print(i, x)",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "1 a y 2 b (en dos líneas)" }, { "id": "b", "text": "0 a y 1 b" }, { "id": "c", "text": "a b" } ],
          "correctId": "a",
          "feedback": "Con start=1: 1 a · 2 b."
        }
      ],
      "takeaway": "Si escribes la misma línea del informe dos veces, ya es un bucle: enumerate + f-string + join.",
      "connect": "Es el for con contador de N2.3, automatizando el formato."
    },
    "prompt": "¿Qué imprime?",
    "code": "ventas = [10, 25, 5]\nlineas = []\nfor i, v in enumerate(ventas, start=1):\n    lineas.append(f\"{i}:{v}\")\nprint(\" | \".join(lineas))",
    "verifyScript": "ventas = [10, 25, 5]\nlineas = []\nfor i, v in enumerate(ventas, start=1):\n    lineas.append(f\"{i}:{v}\")\nprint(\" | \".join(lineas))",
    "expectedOutcome": "1:10 | 2:25 | 3:5",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "1:10 | 2:25 | 3:5", "note": "Numerado desde 1 y unido"},
      { "id": "b", "code": "0:10 | 1:25 | 2:5", "note": "Numeró desde 0"},
      { "id": "c", "code": "10 | 25 | 5", "note": "Sin números"},
      { "id": "d", "code": "['1:10', '2:25', '3:5']", "note": "Imprimió la lista"}
    ],
    "hint1": "start=1 hace que el primer número sea 1.",
    "hint2": "Las líneas son 1:10, 2:25 y 3:5; join las une con « | ».",
    "explain": "enumerate numera desde 1 y cada línea guarda «número:venta»; join las une con barra: 1:10 | 2:25 | 3:5."
  },
  {
    "id": "n10-3",
    "shortLabel": "10.3 Llamar otras herramientas",
    "tag": "10.3 · Leer la salida",
    "title": "El script que lee a otro programa",
    "context": "En un proyecto real tu script llama a git y lee su salida. Aquí simulamos su salida para aprender a procesarla: filtras y cuentas.",
    "lesson": {
      "idea": "Llamar otra herramienta = ejecutar algo y **leer su salida**. En Python real sería `subprocess.run([...], capture_output=True, text=True)`; luego procesas `result.stdout` como texto.",
      "example": [
        "r = subprocess.run([\"git\", \"status\"], capture_output=True, text=True)",
        "lineas = r.stdout.splitlines()",
        "# procesas lineas como cualquier lista"
      ],
      "why": "La mayoría de tus scripts profesionales son eso: llamar algo que ya existe y resumir su respuesta.",
      "pitfall": "Ojo: la salida de otra herramienta es texto (líneas). Si la tratas como número, falla; hay que filtrar y contar primero.",
      "frames": [
        { "label": "salida", "value": "3 archivos" },
        { "label": "filtro", "value": "solo .py" },
        { "label": "salida", "value": "2 archivos py cambiados" }
      ],
      "steps": [
        { "line": 0, "caption": "llega la salida como lista", "icon": "archive" },
        { "line": 1, "caption": "filtra por regla", "icon": "search" },
        { "line": 2, "caption": "resume en una frase", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def git_status(archivos):", "notes": ["Simula la salida: una lista de archivos."] },
        { "line": "cambios = [a for a in archivos if a.endswith(\".py\")]", "notes": ["Solo los de código."] },
        { "line": "return f\"{len(cambios)} archivos py cambiados\"", "notes": ["Resume con el número."] },
        { "line": "print(git_status([\"main.py\", \"nota.txt\", \"app.py\"]))", "notes": ["2 archivos py cambiados."] }
      ],
      "tempExample": {
        "code": "salida = \"M main.py\\nM nota.txt\\nM app.py\"\narchivos = [l.split()[1] for l in salida.splitlines()]\nprint(len([a for a in archivos if a.endswith(\".py\")]))",
        "notes": ["Cada línea tiene una M y un nombre.", "split()[1] toma el nombre: 2 son .py."],
        "question": "¿Qué sería split()[1]?",
        "answer": "**El segundo pedazo de la línea**: «main.py»."
      },
      "check": {
        "prompt": "¿Qué devuelve una llamada a otra herramienta en Python?",
        "options": [
          { "id": "a", "text": "Texto (stdout) que tú procesas" },
          { "id": "b", "text": "Una lista ya ordenada" },
          { "id": "c", "text": "Un número mágico" }
        ],
        "correctId": "a",
        "right": "Sí: es texto; filtrar y contar es tu trabajo.",
        "wrong": "La salida cruda es texto; tú decides cómo tratarla."
      },
      "practice": [
        {
          "code": "arch = [\"a.py\", \"b.txt\", \"c.py\", \"d.py\"]\nprint(len([x for x in arch if x.endswith(\".py\")]))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "3" }, { "id": "b", "text": "4" }, { "id": "c", "text": "1" } ],
          "correctId": "a",
          "feedback": "a, c y d: 3."
        },
        {
          "code": "salida = \"M a.py\\nM b.txt\"\nprint(len(salida.splitlines()))",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "2" }, { "id": "b", "text": "1" }, { "id": "c", "text": "M" } ],
          "correctId": "a",
          "feedback": "Dos líneas: 2."
        }
      ],
      "takeaway": "Llamar herramientas es leer texto: filtra con una regla, cuenta y publica el número.",
      "connect": "Junta el filtro de 9.1 con el contador de N2: la salida de otro programa es solo una lista de líneas."
    },
    "prompt": "¿Qué imprime?",
    "code": "def git_status(archivos):\n    cambios = [a for a in archivos if a.endswith(\".py\")]\n    return f\"{len(cambios)} archivos py cambiados\"\n\nprint(git_status([\"main.py\", \"nota.txt\", \"app.py\"]))",
    "verifyScript": "def git_status(archivos):\n    cambios = [a for a in archivos if a.endswith(\".py\")]\n    return f\"{len(cambios)} archivos py cambiados\"\n\nprint(git_status([\"main.py\", \"nota.txt\", \"app.py\"]))",
    "expectedOutcome": "2 archivos py cambiados",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "2 archivos py cambiados", "note": "main.py y app.py"},
      { "id": "b", "code": "3 archivos py cambiados", "note": "Contó también nota.txt"},
      { "id": "c", "code": "1 archivos py cambiados", "note": "Contó solo el primero"},
      { "id": "d", "code": "['main.py', 'app.py']", "note": "Imprimió la lista"}
    ],
    "hint1": "Filtra los que terminan en .py: main.py y app.py.",
    "hint2": "Son 2, y la frase se arma con f-string.",
    "explain": "De los 3 archivos, 2 terminan en .py; el texto final es «2 archivos py cambiados»."
  },
  {
    "id": "n10-4",
    "shortLabel": "10.4 Boss · empaquetar",
    "tag": "10.4 · Boss",
    "title": "Tu script como comando",
    "context": "Un script útil se empaqueta: recibe opciones, tiene valores por defecto y se puede llamar como comando. Aquí lees los argumentos a mano (argparse hace esto en producción).",
    "lesson": {
      "idea": "Empaquetar = **leer argumentos** con valores por defecto, sin adivinar. `-v` activa, `-n3` cambia un número; en producción `argparse` hace lo mismo con `--help` gratis.",
      "example": [
        "opciones([\"-v\", \"-n3\"])",
        "# n:3 verbose:True",
        "# en producción: parser = argparse.ArgumentParser()"
      ],
      "why": "El mismo script sirve para hoy y mañana si sus opciones son claras: sin editar el código para cambiar el número.",
      "pitfall": "Ojo: los defaults importan: si no llega `-n`, n vale 1. Empaquetar es decidir qué pasa cuando falta algo.",
      "frames": [
        { "label": "recibe", "value": "['-v', '-n3']" },
        { "label": "lee", "value": "verbose=True · n=3" },
        { "label": "salida", "value": "n:3 verbose:True" }
      ],
      "steps": [
        { "line": 1, "caption": "defaults antes de leer", "icon": "archive" },
        { "line": 3, "caption": "cada argumento cambia algo", "icon": "search" },
        { "line": 7, "caption": "resumen legible", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def opciones(args):", "notes": ["Recibe la lista de argumentos, como sys.argv[1:]."] },
        { "line": "opts = {\"verbose\": False, \"n\": 1}", "notes": ["Defaults: lo que pasa si falta."] },
        { "line": "if a == \"-v\": opts[\"verbose\"] = True", "notes": ["Bandera sin valor."] },
        { "line": "elif a.startswith(\"-n\"): opts[\"n\"] = int(a[2:])", "notes": ["«-n3»: corta desde el tercer carácter → 3."] },
        { "line": "print(f\"n:{o['n']} verbose:{o['verbose']}\")", "notes": ["n:3 verbose:True."] }
      ],
      "tempExample": {
        "code": "a = \"-n3\"\nprint(a[2:])\nprint(int(a[2:]) + 1)",
        "notes": ["a[2:] corta desde la posición 2: «3».", "int('3') + 1 = 4."],
        "question": "¿Y a[:2]?",
        "answer": "**-n**: los dos primeros caracteres."
      },
      "check": {
        "prompt": "¿Qué ventaja da `argparse` frente a leer a mano?",
        "options": [
          { "id": "a", "text": "Valida, da --help y documenta las opciones" },
          { "id": "b", "text": "Hace el script más rápido" },
          { "id": "c", "text": "No hay ninguna" }
        ],
        "correctId": "a",
        "right": "Sí: validación y ayuda automáticas.",
        "wrong": "argparse no acelera: estandariza la lectura, la ayuda y los errores."
      },
      "practice": [
        {
          "code": "a = \"-n5\"\nprint(a[2:])",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "5" }, { "id": "b", "text": "-n" }, { "id": "c", "text": "n5" } ],
          "correctId": "a",
          "feedback": "Desde la posición 2: 5."
        },
        {
          "code": "opts = {\"n\": 1}\nopts[\"n\"] = 3\nprint(opts.get(\"v\", \"sin v\"), opts[\"n\"])",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "sin v 3" }, { "id": "b", "text": "3 sin v" }, { "id": "c", "text": "KeyError" } ],
          "correctId": "a",
          "feedback": "v no existe → respaldo; n vale 3."
        }
      ],
      "takeaway": "Empaqueta cuando el script se repite: opciones claras, defaults sensatos y una salida legible.",
      "connect": "Es la spec de N4 aplicada a tu herramienta: qué recibe, qué promete y qué hace si falta."
    },
    "prompt": "¿Qué imprime?",
    "code": "def opciones(args):\n    opts = {\"verbose\": False, \"n\": 1}\n    for a in args:\n        if a == \"-v\":\n            opts[\"verbose\"] = True\n        elif a.startswith(\"-n\"):\n            opts[\"n\"] = int(a[2:])\n    return opts\n\no = opciones([\"-v\", \"-n3\"])\nprint(f\"n:{o['n']} verbose:{o['verbose']}\")",
    "verifyScript": "def opciones(args):\n    opts = {\"verbose\": False, \"n\": 1}\n    for a in args:\n        if a == \"-v\":\n            opts[\"verbose\"] = True\n        elif a.startswith(\"-n\"):\n            opts[\"n\"] = int(a[2:])\n    return opts\n\no = opciones([\"-v\", \"-n3\"])\nprint(f\"n:{o['n']} verbose:{o['verbose']}\")",
    "expectedOutcome": "n:3 verbose:True",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "n:3 verbose:True", "note": "Leyó ambos argumentos"},
      { "id": "b", "code": "n:1 verbose:True", "note": "Ignoró -n3"},
      { "id": "c", "code": "n:3 verbose:False", "note": "Ignoró -v"},
      { "id": "d", "code": "n:3 verbose:1", "note": "Imprimió número en vez de True"}
    ],
    "hint1": "-v pone True; -n3 corta desde la posición 2 → 3.",
    "hint2": "Los defaults solo se quedan si el argumento no llega; aquí llegan los dos.",
    "explain": "-v activa verbose y -n3 cambia n a 3; la f-string imprime n:3 verbose:True."
  }
];