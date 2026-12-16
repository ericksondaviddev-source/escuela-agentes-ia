// Nivel 08 · Patrones vivos · contenido editable (ED-Dev)
// Cuatro patrones clásicos en miniatura, con nombre y en español claro.
export const LEVEL_8_CHALLENGES = [
  {
    "id": "n8-1",
    "shortLabel": "8.1 Estrategia",
    "tag": "8.1 · Estrategia",
    "title": "La función que elige el descuento",
    "context": "La caja no sabe qué descuento aplicar: recibe la fórmula como dato. Ese es el patrón estrategia.",
    "lesson": {
      "idea": "**Estrategia**: en vez de un `if` gigante dentro de la función, le pasas la fórmula como dato. `cobrar` no sabe si hay descuento: solo ejecuta la que recibe.",
      "example": [
        "def mitad(n): return n * 0.5",
        "def normal(n): return n",
        "cobrar(mitad, 100)  # 50.0",
        "cobrar(normal, 100) # 100"
      ],
      "why": "Agregar una promoción nueva no toca `cobrar`: solo agregas una función. Cambias una pieza sin romper las demás.",
      "pitfall": "Ojo: `calcular(100)` llama a la función recibida; `calcular` sin paréntesis es la función misma (no un número).",
      "frames": [
        { "label": "estrategia", "value": "mitad"}, 
        { "label": "dato", "value": "100"},
        { "label": "salida", "value": "50.0"}
      ],
      "steps": [
        { "line": 0, "caption": "una fórmula concreta", "icon": "hash" },
        { "line": 3, "caption": "cobrar recibe la fórmula", "icon": "search" },
        { "line": 6, "caption": "la ejecuta con el precio", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def precio_estudiante(n): return n * 0.5", "notes": ["Una estrategia: mitad de precio."] },
        { "line": "def precio_regular(n): return n", "notes": ["Otra estrategia: sin descuento."] },
        { "line": "def cobrar(calcular, n):", "notes": ["Recibe la estrategia como parámetro."] },
        { "line": "return calcular(n)", "notes": ["Le pone paréntesis: la ejecuta."] },
        { "line": "print(cobrar(precio_estudiante, 100))", "notes": ["100 * 0.5 = 50.0."] }
      ],
      "tempExample": {
        "code": "def gritar(s): return s.upper()\ndef susurrar(s): return s.lower()\ndef hablar(modo, s): return modo(s)\nprint(hablar(gritar, \"hola\"))",
        "notes": ["modo recibe gritar.", "gritar(\"hola\") = HOLA."],
        "question": "¿Y hablar(susurrar, \"HOLA\")?",
        "answer": "**hola**."
      },
      "check": {
        "prompt": "¿Qué ventaja tiene pasar la fórmula como dato?",
        "options": [
          { "id": "a", "text": "Agregar una promoción no toca cobrar" },
          { "id": "b", "text": "Es más corto de escribir" },
          { "id": "c", "text": "Evita los errores de Python" }
        ],
        "correctId": "a",
        "right": "Sí: cobrar queda cerrado y las promociones son piezas nuevas.",
        "wrong": "La ventaja no es brevedad: es que cada pieza cambia sola sin tocar a las demás."
      },
      "practice": [
        {
          "code": "def doble(n): return n * 2\ndef triple(n): return n * 3\ndef aplicar(f, n): return f(n)\nprint(aplicar(triple, 5))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "15" }, { "id": "b", "text": "10" }, { "id": "c", "text": "triple" } ],
          "correctId": "a",
          "feedback": "triple(5) = 15."
        },
        {
          "code": "def doble(n): return n * 2\ndef aplicar(f, n): return f(n)\nprint(aplicar(doble, 5) + 1)",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "11" }, { "id": "b", "text": "12" }, { "id": "c", "text": "10" } ],
          "correctId": "a",
          "feedback": "doble(5) = 10; luego 10 + 1 = 11."
        }
      ],
      "takeaway": "Si un if elige entre 3 fórmulas, prueba estrategia: cada fórmula una función, y quien la usa la recibe.",
      "connect": "Es la misma idea de N6: la función es un dato que viaja."
    },
    "prompt": "¿Qué imprime?",
    "code": "def precio_estudiante(n):\n    return n * 0.5\n\ndef precio_regular(n):\n    return n\n\ndef cobrar(calcular, n):\n    return calcular(n)\n\nprint(cobrar(precio_estudiante, 100))",
    "verifyScript": "def precio_estudiante(n):\n    return n * 0.5\n\ndef precio_regular(n):\n    return n\n\ndef cobrar(calcular, n):\n    return calcular(n)\n\nprint(cobrar(precio_estudiante, 100))",
    "expectedOutcome": "50.0",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "50.0", "note": "La mitad de 100" },
      { "id": "b", "code": "100", "note": "Usó la estrategia regular" },
      { "id": "c", "code": "0.5", "note": "Imprimió el factor" },
      { "id": "d", "code": "TypeError", "note": "Cree que no se puede pasar una función" }
    ],
    "hint1": "cobrar recibe DOS cosas: la función y el número.",
    "hint2": "calcular(n) se convierte en precio_estudiante(100): 100 * 0.5.",
    "explain": "Se pasa la función precio_estudiante, cobrar la ejecuta con 100 y devuelve 50.0."
  },
  {
    "id": "n8-2",
    "shortLabel": "8.2 Adaptador",
    "tag": "8.2 · Adaptador",
    "title": "Dos formatos, una respuesta",
    "context": "Los datos llegan a veces como diccionario y a veces como lista. El adaptador deja que el resto del código no note la diferencia.",
    "lesson": {
      "idea": "**Adaptador**: una función que traduce formatos distintos a UNA forma común. Quien la usa no pregunta «¿viene en dict o en lista?»: pide el dato y ya.",
      "example": [
        "{\"celsius\": 20}  # formato A",
        "[15]             # formato B",
        "leer(...)        # 20 y 15, igual"
      ],
      "why": "Sin adaptador, cada consumidor tendría que saber todos los formatos: un cambio de formato rompe todo a la vez.",
      "pitfall": "Ojo: `if \"celsius\" in dato` funciona en dict, pero en la lista revisaría sus ELEMENTOS. El orden de las ramas importa.",
      "frames": [
        { "label": "formato A", "value": "dict"}, 
        { "label": "formato B", "value": "lista"},
        { "label": "salida", "value": "20 15"}
      ],
      "steps": [
        { "line": 0, "caption": "el adaptador recibe cualquier formato", "icon": "search" },
        { "line": 1, "caption": "si hay clave, la usa", "icon": "shield-check" },
        { "line": 3, "caption": "si no, usa la posición", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def leer(dato):", "notes": ["Una sola puerta de entrada."] },
        { "line": "if \"celsius\" in dato:", "notes": ["El dict tiene la clave «celsius»."] },
        { "line": "return dato[\"celsius\"]", "notes": ["Formato A: 20."] },
        { "line": "return dato[0]", "notes": ["Formato B: la posición 0 → 15."] },
        { "line": "print(leer({\"celsius\": 20}), leer([15]))", "notes": ["Ambos formatos salen como números: 20 15."] }
      ],
      "tempExample": {
        "code": "def texto(x):\n    if isinstance(x, list):\n        return \",\".join(x)\n    return str(x)\nprint(texto([\"a\", \"b\"]))\nprint(texto(7))",
        "notes": ["Lista → a,b. Número → 7."],
        "question": "¿Qué devuelve texto(\"ok\")?",
        "answer": "**ok**: no es lista, se usa str."
      },
      "check": {
        "prompt": "¿Qué gana el resto del código con un adaptador?",
        "options": [
          { "id": "a", "text": "No necesita saber cada formato" },
          { "id": "b", "text": "Corre más rápido" },
          { "id": "c", "text": "No puede fallar nunca" }
        ],
        "correctId": "a",
        "right": "Sí: la traducción vive en un solo lugar.",
        "wrong": "El adaptador no promete velocidad ni infalibilidad: centraliza la traducción."
      },
      "practice": [
        {
          "code": "def leer(d):\n    if \"n\" in d:\n        return d[\"n\"]\n    return d[0]\nprint(leer({\"n\": 4}), leer([9]))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "4 9" }, { "id": "b", "text": "4 4" }, { "id": "c", "text": "KeyError" } ],
          "correctId": "a",
          "feedback": "Dict → 4; lista → 9."
        },
        {
          "code": "def leer(d):\n    if \"n\" in d:\n        return d[\"n\"]\n    return d[0]\nprint(leer([9, 4]))",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "9" }, { "id": "b", "text": "4" }, { "id": "c", "text": "KeyError" } ],
          "correctId": "a",
          "feedback": "No hay clave «n» en una lista: toma la posición 0 → 9."
        }
      ],
      "takeaway": "Muchos formatos, una puerta: traduce una vez y el resto del proyecto queda simple.",
      "connect": "Es el get con respaldo de N5, pero para formas distintas del dato."
    },
    "prompt": "¿Qué imprime?",
    "code": "def leer(dato):\n    if \"celsius\" in dato:\n        return dato[\"celsius\"]\n    return dato[0]\n\nprint(leer({\"celsius\": 20}), leer([15]))",
    "verifyScript": "def leer(dato):\n    if \"celsius\" in dato:\n        return dato[\"celsius\"]\n    return dato[0]\n\nprint(leer({\"celsius\": 20}), leer([15]))",
    "expectedOutcome": "20 15",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "20 15", "note": "Dict → clave; lista → posición"},
      { "id": "b", "code": "20 20", "note": "Usó la clave en ambos"},
      { "id": "c", "code": "KeyError", "note": "Cree que la lista falla"},
      { "id": "d", "code": "15 20", "note": "Invirtió el orden"}
    ],
    "hint1": "En el dict \"celsius\" existe; en la lista [15] no hay esa clave.",
    "hint2": "Dict → 20. Lista → dato[0] → 15.",
    "explain": "Con el dict entra la primera rama y devuelve 20; con la lista no hay clave «celsius» y devuelve la posición 0: 15."
  },
  {
    "id": "n8-3",
    "shortLabel": "8.3 Repositorio",
    "tag": "8.3 · Repositorio",
    "title": "Guardar y buscar en un solo lugar",
    "context": "En vez de tocar el diccionario en veinte partes del código, todo pasa por guardar y buscar. Ese es el patrón repositorio.",
    "lesson": {
      "idea": "**Repositorio**: una puerta única para los datos (`guardar`, `buscar`). El resto del código no manipula el diccionario: le pide al repositorio.",
      "example": [
        "db = {}",
        "guardar(db, \"ana\", 10)",
        "buscar(db, \"luis\")  # None, no KeyError"
      ],
      "why": "Si mañana los datos van a otro sitio, cambias el repositorio y no veinte lugares del proyecto.",
      "pitfall": "Ojo: `buscar` con `get(k, None)` devuelve None para lo ausente; `db[k]` habría lanzado KeyError.",
      "frames": [
        { "label": "guardar", "value": "ana → 10"}, 
        { "label": "guardar", "value": "luis → 20"},
        { "label": "buscar", "value": "20 y None"}
      ],
      "steps": [
        { "line": 0, "caption": "la puerta de escritura", "icon": "archive" },
        { "line": 3, "caption": "la puerta de lectura", "icon": "search" },
        { "line": 8, "caption": "ausente → None", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def guardar(bd, k, v):", "notes": ["Única forma de escribir."] },
        { "line": "bd[k] = v", "notes": ["Así se guarda en un diccionario."] },
        { "line": "def buscar(bd, k):", "notes": ["Única forma de leer."] },
        { "line": "return bd.get(k, None)", "notes": ["Lo ausente devuelve None, no rompe."] },
        { "line": "print(buscar(db, \"luis\"), buscar(db, \"pepe\"))", "notes": ["20 y None."] }
      ],
      "tempExample": {
        "code": "pila = []\ndef meter(x):\n    pila.append(x)\ndef sacar():\n    return pila.pop() if pila else None\nmeter(3)\nprint(sacar(), sacar())",
        "notes": ["sacar devuelve 3.", "La segunda vez: None (sin romper)."],
        "question": "¿Qué pasaría sin `if pila`?",
        "answer": "**IndexError**: pop sobre una lista vacía."
      },
      "check": {
        "prompt": "¿Por qué existen guardar/buscar en vez de usar `db[k]` directo?",
        "options": [
          { "id": "a", "text": "Para tener un solo lugar que cambiar" },
          { "id": "b", "text": "Porque `db[k]` no funciona" },
          { "id": "c", "text": "Para que el código sea más largo" }
        ],
        "correctId": "a",
        "right": "Sí: una puerta única = un solo lugar que cambiar.",
        "wrong": "`db[k]` sí funciona; el repositorio es para no repetir la lógica de acceso en todo el proyecto."
      },
      "practice": [
        {
          "code": "d = {}\nd[\"a\"] = 1\nprint(d.get(\"b\", None))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "None" }, { "id": "b", "text": "KeyError" }, { "id": "c", "text": "0" } ],
          "correctId": "a",
          "feedback": "get con respaldo None: la clave 'b' no está."
        },
        {
          "code": "d = {}\nd[\"a\"] = 1\nprint(d[\"b\"])",
          "prompt": "¿Y con []?",
          "options": [ { "id": "a", "text": "KeyError" }, { "id": "b", "text": "None" }, { "id": "c", "text": "0" } ],
          "correctId": "a",
          "feedback": "Sin respaldo: KeyError."
        }
      ],
      "takeaway": "Un repositorio es una promesa: escribe y lee por aquí. El resto del proyecto confía en la puerta.",
      "connect": "Es la guardia de N4 aplicada al acceso de datos: bordes atendidos en un solo lugar."
    },
    "prompt": "¿Qué imprime?",
    "code": "def guardar(bd, k, v):\n    bd[k] = v\n\ndef buscar(bd, k):\n    return bd.get(k, None)\n\ndb = {}\nguardar(db, \"ana\", 10)\nguardar(db, \"luis\", 20)\nprint(buscar(db, \"luis\"), buscar(db, \"pepe\"))",
    "verifyScript": "def guardar(bd, k, v):\n    bd[k] = v\n\ndef buscar(bd, k):\n    return bd.get(k, None)\n\ndb = {}\nguardar(db, \"ana\", 10)\nguardar(db, \"luis\", 20)\nprint(buscar(db, \"luis\"), buscar(db, \"pepe\"))",
    "expectedOutcome": "20 None",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "20 None", "note": "Luis existe; pepe no, pero get respalda"},
      { "id": "b", "code": "20 0", "note": "Cree que el respaldo es 0"},
      { "id": "c", "code": "KeyError", "note": "Cree que pepe rompe"},
      { "id": "d", "code": "10 20", "note": "Se confundió de claves"}
    ],
    "hint1": "get(k, None) devuelve None cuando la clave no está.",
    "hint2": "luis → 20. pepe → None. print separa con espacio.",
    "explain": "buscar(db, \"luis\") devuelve 20; buscar(db, \"pepe\") devuelve el respaldo None. La salida es «20 None»."
  },
  {
    "id": "n8-4",
    "shortLabel": "8.4 Boss · observador",
    "tag": "8.4 · Boss",
    "title": "El notificador que avisa a todos",
    "context": "Un sistema avisa a varios interesados sin conocerlos de antemano: cada uno se suscribe y todos reciben el aviso. Ese es el patrón observador.",
    "lesson": {
      "idea": "**Observador**: una lista de interesados y un aviso que los recorre a todos. Quien avisa no sabe quién escucha: solo guarda nombres y los junta.",
      "example": [
        "suscribir(\"A\")",
        "suscribir(\"B\")",
        "avisar()  # 'A,B'"
      ],
      "why": "Agregar un interesado nuevo no toca al notificador: es el mismo «suma a la lista» de N2, aplicado al diseño.",
      "pitfall": "Ojo: las funciones internas (`suscribir`, `avisar`) ven la lista `oyentes` por cierre: se crea una vez al llamar a `crear()`.",
      "frames": [
        { "label": "suscriptores", "value": "A, B"}, 
        { "label": "aviso", "value": "recorre todos"},
        { "label": "salida", "value": "A,B"}
      ],
      "steps": [
        { "line": 1, "caption": "la lista compartida", "icon": "archive" },
        { "line": 2, "caption": "suscribir suma", "icon": "plus" },
        { "line": 5, "caption": "avisar junta con coma", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def crear():", "notes": ["Fábrica: cada llamada crea un notificador nuevo."] },
        { "line": "oyentes = []", "notes": ["La lista vive dentro del cierre."] },
        { "line": "def suscribir(nombre): oyentes.append(nombre)", "notes": ["Sumar interesado."] },
        { "line": "def avisar(): return \",\".join(oyentes)", "notes": ["Recorre todos y los une."] },
        { "line": "s, a = crear()", "notes": ["s = suscribir, a = avisar."] },
        { "line": "s(\"A\"); s(\"B\"); print(a())", "notes": ["A,B."] }
      ],
      "tempExample": {
        "code": "def crear():\n    items = []\n    def add(x): items.append(x)\n    def ver(): return len(items)\n    return add, ver\nadd, ver = crear()\nadd(1); add(2)\nprint(ver())",
        "notes": ["La lista es la misma para add y ver.", "Resultado: 2."],
        "question": "¿Y si llamas ver() antes de add?",
        "answer": "**0**: lista vacía, sin error."
      },
      "check": {
        "prompt": "¿Quién conoce la lista `oyentes`?",
        "options": [
          { "id": "a", "text": "Solo las funciones creadas dentro de crear()" },
          { "id": "b", "text": "Todo el programa" },
          { "id": "c", "text": "Nadie: se borra al salir" }
        ],
        "correctId": "a",
        "right": "Sí: el cierre la mantiene viva solo para ellas.",
        "wrong": "No es global: cada llamada a crear() tiene SU lista, visible solo para sus funciones internas."
      },
      "practice": [
        {
          "code": "def crear():\n    xs = []\n    def add(n): xs.append(n)\n    def total(): return sum(xs)\n    return add, total\nadd, total = crear()\nadd(4); add(6)\nprint(total())",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "10" }, { "id": "b", "text": "6" }, { "id": "c", "text": "0" } ],
          "correctId": "a",
          "feedback": "4 + 6 = 10: comparten la misma lista."
        },
        {
          "code": "def crear():\n    xs = []\n    def add(n): xs.append(n)\n    def total(): return sum(xs)\n    return add, total\nadd1, t1 = crear()\nadd2, t2 = crear()\nadd1(5)\nprint(t1(), t2())",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "5 0" }, { "id": "b", "text": "5 5" }, { "id": "c", "text": "0 5" } ],
          "correctId": "a",
          "feedback": "Cada crear() tiene su propia lista: t2 sigue vacío → 0."
        }
      ],
      "takeaway": "Un observador es una lista más un aviso: quien avisa no necesita conocer a quien escucha.",
      "connect": "Cierra el recorrido: estrategia (qué hacer), adaptador (qué forma), repositorio (dónde guardar) y observador (a quién avisar)."
    },
    "prompt": "¿Qué imprime?",
    "code": "def crear():\n    oyentes = []\n    def suscribir(nombre):\n        oyentes.append(nombre)\n    def avisar():\n        return \",\".join(oyentes)\n    return suscribir, avisar\n\ns, a = crear()\ns(\"A\")\ns(\"B\")\nprint(a())",
    "verifyScript": "def crear():\n    oyentes = []\n    def suscribir(nombre):\n        oyentes.append(nombre)\n    def avisar():\n        return \",\".join(oyentes)\n    return suscribir, avisar\n\ns, a = crear()\ns(\"A\")\ns(\"B\")\nprint(a())",
    "expectedOutcome": "A,B",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "A,B", "note": "Los dos suscriptores, unidos"},
      { "id": "b", "code": "B", "note": "Solo el último"},
      { "id": "c", "code": "['A', 'B']", "note": "La lista tal cual"},
      { "id": "d", "code": "AB", "note": "Sin coma"}
    ],
    "hint1": "suscribir agrega a la lista; avisar la recorre al momento de imprimir.",
    "hint2": "\",\".join([\"A\", \"B\"]) produce A,B.",
    "explain": "Se suscriben A y B a la misma lista; avisar la une con coma: A,B."
  }
];