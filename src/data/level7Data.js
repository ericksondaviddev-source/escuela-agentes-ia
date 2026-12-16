// Nivel 07 · El mapa del proyecto · contenido editable (ED-Dev)
// Leer un proyecto entero: punto de entrada, viaje del dato e impacto de un cambio.
export const LEVEL_7_CHALLENGES = [
  {
    "id": "n7-1",
    "shortLabel": "7.1 Entrada del proyecto",
    "tag": "7.1 · ¿Dónde arranca?",
    "title": "Tres archivos, una flecha",
    "context": "Te dan un proyecto de 3 archivos. Antes de tocar nada, un senior pregunta: ¿qué archivo arranca todo y por dónde viaja el valor?",
    "lesson": {
      "idea": "Leer un proyecto = seguir las flechas de los `import`: `main.py` usa `util.py`, y `util.py` usa `config.py`. La respuesta vive al final de la cadena.",
      "example": [
        "# config.py",
        "MONEDA = \"Bs\"",
        "# util.py",
        "from config import MONEDA",
        "# main.py",
        "from util import precio"
      ],
      "why": "En un proyecto real no lees un archivo: lees una cadena. Saber quién importa a quién es el mapa.",
      "pitfall": "Ojo: el archivo que ejecutas no es el primero en correr. Los `import` se ejecutan antes, en orden, y pueden fallar antes que tu código.",
      "frames": [
        { "label": "entrada", "value": "main.py" },
        { "label": "cadena", "value": "main → util → config" },
        { "label": "salida", "value": "15 Bs" }
      ],
      "steps": [
        { "line": 0, "caption": "config guarda el dato compartido", "icon": "archive" },
        { "line": 3, "caption": "util pide ese dato", "icon": "search" },
        { "line": 6, "caption": "main usa util y pinta", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "# config.py · MONEDA = \"Bs\"", "notes": ["El dato compartido vive en un solo lugar: si cambia la moneda, cambia una línea."] },
        { "line": "# util.py · from config import MONEDA", "notes": ["util depende de config: esa flecha va hacia abajo."] },
        { "line": "def precio(n): return f\"{n} {MONEDA}\"", "notes": ["Convierte un número en texto con la moneda."] },
        { "line": "# main.py · from util import precio", "notes": ["main depende de util: es el borde más alto."] },
        { "line": "print(precio(15))", "notes": ["15 viaja: main → util → config → «15 Bs»."] }
      ],
      "tempExample": {
        "code": "CIUDAD = \"Caracas\"\ndef saludo():\n    return \"Hola desde \" + CIUDAD\nprint(saludo())",
        "notes": ["La función lee la constante global.", "Resultado: Hola desde Caracas."],
        "question": "¿Y si CIUDAD se define DESPUÉS del print?",
        "answer": "**NameError**: Python lee de arriba abajo; para cuando llama, la constante no existe."
      },
      "check": {
        "prompt": "Si borras `MONEDA` de config.py, ¿qué error aparece y dónde?",
        "options": [
          { "id": "a", "text": "ImportError al importar en util.py" },
          { "id": "b", "text": "NameError dentro de precio()" },
          { "id": "c", "text": "No pasa nada" }
        ],
        "correctId": "a",
        "right": "Sí: `from config import MONEDA` falla en el import, antes de ejecutar precio().",
        "wrong": "El import se ejecuta antes: el error llega al importar, no dentro de la función."
      },
      "practice": [
        {
          "code": "COLOR = \"coral\"\ndef caja():\n    return \"[\" + COLOR + \"]\"\nprint(caja())",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "[coral]" }, { "id": "b", "text": "coral" }, { "id": "c", "text": "NameError" } ],
          "correctId": "a",
          "feedback": "La función usa la constante global: [coral]."
        },
        {
          "code": "def caja():\n    return \"[\" + COLOR + \"]\"\nprint(caja())\nCOLOR = \"coral\"",
          "prompt": "¿Y ahora?",
          "options": [ { "id": "a", "text": "NameError" }, { "id": "b", "text": "[coral]" }, { "id": "c", "text": "[]" } ],
          "correctId": "a",
          "feedback": "Se llama antes de definir COLOR: NameError."
        }
      ],
      "takeaway": "Antes de leer un archivo, dibuja las flechas: quién importa a quién y qué dato viaja por cada una.",
      "connect": "Es el mismo NameError de N3, pero a escala de proyecto: el nombre faltaba al importar."
    },
    "prompt": "Ejecutas `main.py`. ¿Qué imprime?",
    "code": "# config.py\nMONEDA = \"Bs\"\n\n# util.py\nfrom config import MONEDA\ndef precio(n):\n    return f\"{n} {MONEDA}\"\n\n# main.py\nfrom util import precio\nprint(precio(15))",
    "verifyScript": "MONEDA = \"Bs\"\ndef precio(n):\n    return f\"{n} {MONEDA}\"\nprint(precio(15))",
    "expectedOutcome": "15 Bs",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "15 Bs", "note": "El número y la moneda, en ese orden" },
      { "id": "b", "code": "Bs 15", "note": "Invirtió el orden" },
      { "id": "c", "code": "NameError: MONEDA", "note": "Cree que el import no llega" },
      { "id": "d", "code": "15", "note": "Ignoró la moneda" }
    ],
    "hint1": "precio recibe 15 y arma el texto con la moneda que importó de config.",
    "hint2": "La f-string respeta el orden escrito: `{n}` primero, luego un espacio y `{MONEDA}`.",
    "explain": "main llama precio(15); precio usa MONEDA = \"Bs\" importada de config; la f-string produce «15 Bs»."
  },
  {
    "id": "n7-2",
    "shortLabel": "7.2 El dato viaja",
    "tag": "7.2 · Flujo del dato",
    "title": "De la config a la pantalla",
    "context": "El dato no aparece por arte de magia: sale de CONFIG, pasa por una función y llega a la salida. Sigue el viaje.",
    "lesson": {
      "idea": "El flujo del dato se lee en 3 saltos: **de dónde sale** (`CONFIG[\"precio\"]`), **qué le hace** la función (`formatear`) y **qué sale** (`10 Bs`).",
      "example": [
        "CONFIG[\"precio\"]   # 10",
        "formatear(10)      # '10 Bs'",
        "print(...)         # 10 Bs"
      ],
      "why": "Si no puedes nombrar el viaje del dato, no puedes cambiarlo sin miedo: no sabes qué se rompe.",
      "pitfall": "Ojo: una f-string interpola el VALOR: `{valor}` imprime 10, no la palabra «valor».",
      "frames": [
        { "label": "config", "value": "precio: 10" },
        { "label": "función", "value": "10 + moneda" },
        { "label": "salida", "value": "10 Bs" }
      ],
      "steps": [
        { "line": 0, "caption": "el dato vive en CONFIG", "icon": "archive" },
        { "line": 2, "caption": "la función lo formatea", "icon": "search" },
        { "line": 4, "caption": "print lo muestra", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "CONFIG = {\"moneda\": \"Bs\", \"precio\": 10}", "notes": ["Dos datos: el formato y el valor."] },
        { "line": "def formatear(valor):", "notes": ["Recibe el número ya extraído."] },
        { "line": "return f\"{valor} {CONFIG['moneda']}\"", "notes": ["Junta el valor con la moneda: «10 Bs»."] },
        { "line": "print(formatear(CONFIG[\"precio\"]))", "notes": ["Primero saca 10 de CONFIG; luego lo formatea."] }
      ],
      "tempExample": {
        "code": "MONEDA = \"Bs\"\nvalor = 25\nprint(f\"{valor} {MONEDA}\")",
        "notes": ["valor = 25 y MONEDA = Bs.", "Resultado: 25 Bs."],
        "question": "¿Y print(f\"{MONEDA} {valor}\")?",
        "answer": "**Bs 25**: la f-string respeta el orden escrito."
      },
      "check": {
        "prompt": "Si cambias `CONFIG[\"precio\"]` a 25, ¿qué imprime?",
        "options": [
          { "id": "a", "text": "25 Bs" },
          { "id": "b", "text": "10 Bs" },
          { "id": "c", "text": "KeyError" }
        ],
        "correctId": "a",
        "right": "Sí: el dato sale de CONFIG en el momento de ejecutar.",
        "wrong": "CONFIG se lee al ejecutar: si el precio cambia, la salida cambia con él."
      },
      "practice": [
        {
          "code": "CONFIG = {\"moneda\": \"Bs\", \"precio\": 10}\nprint(f\"{CONFIG['precio']} {CONFIG['moneda']}\")",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "10 Bs" }, { "id": "b", "text": "Bs 10" }, { "id": "c", "text": "KeyError" } ],
          "correctId": "a",
          "feedback": "Precio primero, moneda después: 10 Bs."
        },
        {
          "code": "CONFIG = {\"moneda\": \"Bs\"}\nprint(CONFIG[\"precio\"])",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "KeyError" }, { "id": "b", "text": "0" }, { "id": "c", "text": "None" } ],
          "correctId": "a",
          "feedback": "La clave 'precio' no existe: KeyError (usa get si quieres respaldo)."
        }
      ],
      "takeaway": "Puedes cambiar cualquier pieza cuando sabes exactamente por dónde viaja el dato.",
      "connect": "Es el get de N5: el respaldo protege solo si sabes dónde se lee la clave."
    },
    "prompt": "¿Qué imprime el programa?",
    "code": "CONFIG = {\"moneda\": \"Bs\", \"precio\": 10}\ndef formatear(valor):\n    return f\"{valor} {CONFIG['moneda']}\"\nprint(formatear(CONFIG[\"precio\"]))",
    "verifyScript": "CONFIG = {\"moneda\": \"Bs\", \"precio\": 10}\ndef formatear(valor):\n    return f\"{valor} {CONFIG['moneda']}\"\nprint(formatear(CONFIG[\"precio\"]))",
    "expectedOutcome": "10 Bs",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "10 Bs", "note": "El valor formateado" },
      { "id": "b", "code": "Bs 10", "note": "Invirtió el orden" },
      { "id": "c", "code": "KeyError", "note": "Cree que falta la clave" },
      { "id": "d", "code": "precio Bs", "note": "Cree que imprime el nombre" }
    ],
    "hint1": "CONFIG[\"precio\"] entrega 10; formatear lo recibe como valor.",
    "hint2": "La f-string escribe primero `{valor}` y luego `{CONFIG['moneda']}`.",
    "explain": "Se extrae 10 de CONFIG, formatear(10) devuelve «10 Bs» usando la moneda de la misma config, y print lo muestra."
  },
  {
    "id": "n7-3",
    "shortLabel": "7.3 Quién usa esto",
    "tag": "7.3 · Impacto",
    "title": "Dos llamadas, una rompe",
    "context": "Una función pequeña con dos llamadas. Antes de cambiarla, busca TODOS sus usos: uno de ellos pasa un caso que la función no soporta.",
    "lesson": {
      "idea": "Antes de cambiar una función, busca **todos sus usos**: cada llamada es un contrato con datos distintos. Aquí la llamada 2 pasa `[]` y la función no tiene guardia.",
      "example": [
        "promedio([10, 20])  # 15.0",
        "promedio([])       # len([]) es 0",
        "# 60 / 0 → ZeroDivisionError"
      ],
      "why": "Un cambio «inofensivo» se juzga por el peor llamador, no por el caso feliz que ya probaste.",
      "pitfall": "Ojo: la primera llamada imprime 15.0 y TAMBIÉN la ves antes de que la segunda explote. El primer output no prueba que todo esté bien.",
      "frames": [
        { "label": "llamada 1", "value": "[10, 20] → 15.0" },
        { "label": "llamada 2", "value": "[] → len 0" },
        { "label": "resultado", "value": "división entre 0" }
      ],
      "steps": [
        { "line": 0, "caption": "la función no pregunta si hay elementos", "icon": "shield-alert" },
        { "line": 3, "caption": "llamada 1: hay 2 elementos", "icon": "check" },
        { "line": 4, "caption": "llamada 2: hay 0 → rompe", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def promedio(items):", "notes": ["Recibe una lista."] },
        { "line": "return sum(items) / len(items)", "notes": ["Divide entre cuántos hay… sin preguntar si hay alguno."] },
        { "line": "print(promedio([10, 20]))", "notes": ["sum = 30, len = 2 → 15.0."] },
        { "line": "print(promedio([]))", "notes": ["sum = 0, len = 0 → ZeroDivisionError."] }
      ],
      "tempExample": {
        "code": "def ultimo(items):\n    return items[-1]\nprint(ultimo([1, 2]))\nprint(ultimo([]))",
        "notes": ["[1, 2] → 2.", "[] → IndexError: no hay último."],
        "question": "¿Cuál es la guardia correcta?",
        "answer": "**if not items: return None** al inicio."
      },
      "check": {
        "prompt": "¿Cuál es el arreglo correcto y seguro?",
        "options": [
          { "id": "a", "text": "if not items: return 0 al inicio" },
          { "id": "b", "text": "Borrar la llamada 2" },
          { "id": "c", "text": "Cambiar / por //" }
        ],
        "correctId": "a",
        "right": "Sí: la guardia atiende el borde sin tocar a los demás llamadores.",
        "wrong": "Borrar la llamada esconde el bug y `//` sigue dividiendo entre 0: la guardia es la que protege."
      },
      "practice": [
        {
          "code": "def primero(items):\n    if not items:\n        return None\n    return items[0]\nprint(primero([]))\nprint(primero([7]))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "None y luego 7" }, { "id": "b", "text": "IndexError" }, { "id": "c", "text": "0 y luego 7" } ],
          "correctId": "a",
          "feedback": "La guardia devuelve None para []; [7] devuelve 7."
        },
        {
          "code": "def primero(items):\n    return items[0]\nprint(primero([]))",
          "prompt": "¿Y sin guardia?",
          "options": [ { "id": "a", "text": "IndexError" }, { "id": "b", "text": "None" }, { "id": "c", "text": "0" } ],
          "correctId": "a",
          "feedback": "Sin elementos no hay posición 0: IndexError."
        }
      ],
      "takeaway": "Un senior no pregunta «¿funciona?», pregunta «¿quién MÁS la usa y con qué datos?».",
      "connect": "Es la guardia de N4 y el IndexError de N3 en el mismo reto."
    },
    "prompt": "Hay dos llamadas. ¿Qué pasa en la segunda?",
    "code": "def promedio(items):\n    return sum(items) / len(items)\n\nprint(promedio([10, 20]))\nprint(promedio([]))",
    "verifyScript": "def promedio(items):\n    return sum(items) / len(items)\n\nprint(promedio([10, 20]))\nprint(promedio([]))",
    "expectedOutcome": "ZeroDivisionError",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "ZeroDivisionError", "note": "Divide entre 0 elementos" },
      { "id": "b", "code": "0", "note": "Cree que suma 0 y no divide" },
      { "id": "c", "code": "0.0", "note": "Cree que devuelve cero decimal" },
      { "id": "d", "code": "15.0", "note": "Repite la primera salida" }
    ],
    "hint1": "Para [] : sum([]) es 0 y len([]) es 0.",
    "hint2": "0 / 0 en Python lanza ZeroDivisionError, no devuelve 0.",
    "explain": "La primera llamada imprime 15.0; la segunda calcula 0 / 0 y Python lanza ZeroDivisionError."
  },
  {
    "id": "n7-4",
    "shortLabel": "7.4 Boss · cambio con impacto",
    "tag": "7.4 · Boss",
    "title": "El cambio que rompe a un llamador",
    "context": "Un compañero quiere cambiar `get(clave, 0)` por `[clave]` «para que falle rápido». Tú revisas: ¿a quién le pega ese cambio?",
    "lesson": {
      "idea": "El impacto de un cambio = **quién llama** + **con qué datos**. Si un llamador pasa una clave ausente, el cambio rompe ESE llamador, aunque el otro siga bien.",
      "example": [
        "saldo(caja, \"Ana\")   # 50",
        "saldo(caja, \"Luis\")  # 0 con get",
        "saldo(caja, \"Luis\")  # KeyError con []"
      ],
      "why": "«Fallar rápido» es una decisión de contrato, no un estilo: solo es segura si todos los llamadores pasan claves que existen.",
      "pitfall": "Ojo: la primera línea sí imprime Ana:50 antes de romper en la segunda. El primer éxito no es el veredicto.",
      "frames": [
        { "label": "contrato", "value": "get → 0" },
        { "label": "uso", "value": "Luis no existe" },
        { "label": "cambio", "value": "[] → KeyError" }
      ],
      "steps": [
        { "line": 1, "caption": "get promete respaldo", "icon": "shield-check" },
        { "line": 7, "caption": "Luis no está en caja", "icon": "search" },
        { "line": 7, "caption": "con [] rompe aquí", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def saldo(cuenta, clave):", "notes": ["Recibe el diccionario y una clave."] },
        { "line": "return cuenta.get(clave, 0)", "notes": ["Contrato actual: nunca rompe; entrega 0 si falta."] },
        { "line": "caja = {\"Ana\": 50}", "notes": ["Solo Ana existe."] },
        { "line": "print(f\"Ana:{saldo(caja, 'Ana')}\")", "notes": ["50: sale bien."] },
        { "line": "print(f\"Luis:{saldo(caja, 'Luis')}\")", "notes": ["Con get: 0. Con []: KeyError en esta línea."] }
      ],
      "tempExample": {
        "code": "d = {\"a\": 1}\nprint(d.get(\"b\", 0))\nprint(d[\"b\"])",
        "notes": ["get devuelve 0.", "[] lanza KeyError."],
        "question": "¿Cuál sería seguro con []?",
        "answer": "Solo si `\"b\"` existiera en d… o si envuelves la llamada en try/except."
      },
      "check": {
        "prompt": "¿Cuándo sería seguro cambiar a `[clave]`?",
        "options": [
          { "id": "a", "text": "Si todos los llamadores pasan claves existentes" },
          { "id": "b", "text": "Nunca" },
          { "id": "c", "text": "Si hay try/except" }
        ],
        "correctId": "a",
        "right": "Sí: el contrato lo cumplen todos los usos, no solo uno.",
        "wrong": "No es «nunca»: es seguro cuando ningún llamador depende del respaldo. try/except también vale, pero es otra decisión."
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
          "code": "d = {\"x\": 2}\nprint(d[\"y\"] + d[\"x\"])",
          "prompt": "¿Y con []?",
          "options": [ { "id": "a", "text": "KeyError" }, { "id": "b", "text": "2" }, { "id": "c", "text": "0" } ],
          "correctId": "a",
          "feedback": "El primero en evaluarse es d[\"y\"]: KeyError antes de sumar."
        }
      ],
      "takeaway": "Antes de aprobar un cambio, recorre sus llamadores: el contrato lo cumplen todos o no se cambia.",
      "connect": "Cierra N3 (KeyError), N4 (contrato), N5 (get) y N6 (cambio seguro): ahora a escala de proyecto."
    },
    "prompt": "Con el cambio a `[clave]`, ¿qué imprime el programa?",
    "code": "def saldo(cuenta, clave):\n    return cuenta.get(clave, 0)\n\ncaja = {\"Ana\": 50}\nprint(f\"Ana:{saldo(caja, 'Ana')}\")\nprint(f\"Luis:{saldo(caja, 'Luis')}\")",
    "verifyScript": "def saldo(cuenta, clave):\n    return cuenta[clave]\n\ncaja = {\"Ana\": 50}\nprint(f\"Ana:{saldo(caja, 'Ana')}\")\nprint(f\"Luis:{saldo(caja, 'Luis')}\")",
    "expectedOutcome": "KeyError",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "KeyError", "note": "Luis no existe y [] no tiene respaldo" },
      { "id": "b", "code": "Luis:0", "note": "Cree que [] también respalda" },
      { "id": "c", "code": "Ana:50", "note": "Solo ve la primera salida" },
      { "id": "d", "code": "NameError", "note": "Confunde el error" }
    ],
    "hint1": "Con el cambio, la segunda impresión evalúa `caja['Luis']`.",
    "hint2": "La clave 'Luis' no está en caja: el acceso directo lanza KeyError.",
    "explain": "Ana:50 se imprime, pero después `caja['Luis']` lanza KeyError: el cambio a [] rompió al segundo llamador."
  }
];