// Nivel 11 · Spec → build → review · contenido editable (ED-Dev)
export const LEVEL_11_CHALLENGES = [
  {
    "id": "n11-1",
    "shortLabel": "11.1 La spec completa",
    "tag": "11.1 · Spec",
    "title": "Bisiesto: el borde que casi nadie escribe",
    "context": "Pediste al agente «una función que diga si un año es bisiesto». Te devolvió código y tres pruebas. Antes de aprobar, apuesta qué imprime.",
    "lesson": {
      "idea": "Una spec completa nombra lo normal **y los bordes**. Bisiesto no es «múltiplo de 4»: los de 100 no lo son… salvo los de 400.",
      "example": [
        "2024 % 4 == 0   # bisiesto",
        "1900 % 100 == 0 # NO bisiesto",
        "2000 % 400 == 0 # sí bisiesto"
      ],
      "why": "El caso feliz (2024) ya lo acierta casi cualquiera. Los bordes (1900, 2000) son donde el código del agente se rompe.",
      "pitfall": "Ojo: 1900 y 2000 son ambos múltiplos de 100, pero uno es bisiesto y el otro no. La regla del 400 es la que decide.",
      "frames": [
        { "label": "2024", "value": "múltiplo de 4 → True" },
        { "label": "1900", "value": "de 100, no de 400 → False" },
        { "label": "2000", "value": "de 400 → True" }
      ],
      "steps": [
        { "line": 0, "caption": "la regla base: múltiplo de 4", "icon": "hash" },
        { "line": 1, "caption": "excepción: los de 100", "icon": "shield-alert" },
        { "line": 2, "caption": "excepción de la excepción: 400", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def bisiesto(a):", "notes": ["Recibe un año."] },
        { "line": "return a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)", "notes": ["Y lógico con excepciones: la forma corta de la spec completa."] },
        { "line": "print(bisiesto(2024), ...)", "notes": ["2024: True."] },
        { "line": "... bisiesto(1900), bisiesto(2000)", "notes": ["1900: False · 2000: True."] }
      ],
      "tempExample": {
        "code": "def bisiesto(a):\n    return a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)\nprint(bisiesto(2023), bisiesto(2020))",
        "notes": ["2023 no es múltiplo de 4: False.", "2020 sí y no es de 100: True."],
        "question": "¿Y bisiesto(2100)?",
        "answer": "**False**: de 100 y no de 400."
      },
      "check": {
        "prompt": "¿Cuál es el borde que casi nadie escribe en la spec?",
        "options": [
          { "id": "a", "text": "Años múltiplos de 100 (y de 400)" },
          { "id": "b", "text": "Años negativos" },
          { "id": "c", "text": "Año 0" }
        ],
        "correctId": "a",
        "right": "Sí: 1900 vs 2000 es el borde que separa al que sabe del que adivina.",
        "wrong": "El borde clásico es el siglo: 1900 no es bisiesto y 2000 sí."
      },
      "practice": [
        {
          "code": "def bisiesto(a):\n    return a % 4 == 0\nprint(bisiesto(1900))",
          "prompt": "¿Qué imprime esta versión incompleta?",
          "options": [ { "id": "a", "text": "True" }, { "id": "b", "text": "False" }, { "id": "c", "text": "Error" } ],
          "correctId": "a",
          "feedback": "1900 sí es múltiplo de 4: la versión incompleta dice True (mal)."
        },
        {
          "code": "def bisiesto(a):\n    return a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)\nprint(bisiesto(1900))",
          "prompt": "¿Y con la spec completa?",
          "options": [ { "id": "a", "text": "False" }, { "id": "b", "text": "True" }, { "id": "c", "text": "Error" } ],
          "correctId": "a",
          "feedback": "De 100 y no de 400: False."
        }
      ],
      "takeaway": "Antes de aprobar, pregunta: ¿la spec nombra los bordes o solo el caso bonito?",
      "connect": "Es el borde de N4 y del Boss de N2: el vacío, el cero, el siglo."
    },
    "prompt": "¿Qué imprime?",
    "code": "def bisiesto(a):\n    return a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)\nprint(bisiesto(2024), bisiesto(1900), bisiesto(2000))",
    "verifyScript": "def bisiesto(a):\n    return a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)\nprint(bisiesto(2024), bisiesto(1900), bisiesto(2000))",
    "expectedOutcome": "True False True",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "True False True", "note": "2024 sí, 1900 no, 2000 sí"},
      { "id": "b", "code": "True True True", "note": "Ignoró la regla del 100"},
      { "id": "c", "code": "False True True", "note": "Invirtió el primero"},
      { "id": "d", "code": "True False False", "note": "Ignoró la regla del 400"}
    ],
    "hint1": "1900 es múltiplo de 4, pero también de 100 y no de 400.",
    "hint2": "2024: True · 1900: False · 2000: True.",
    "explain": "2024 pasa (4 y no 100); 1900 falla (100 y no 400); 2000 pasa (400). True False True."
  },
  {
    "id": "n11-2",
    "shortLabel": "11.2 El bug del agente",
    "tag": "11.2 · Revisión",
    "title": "Sus pruebas dicen «esperado 0»",
    "context": "El agente entregó promedio con dos pruebas: la primera espera 15.0 y la segunda espera 0. Lee antes de aprobar: ¿las dos pueden cumplirse?",
    "lesson": {
      "idea": "Los tests del agente expresan **lo que quería**, no lo que el código hace. Revisar = leer cada prueba y preguntar: ¿este código puede cumplirla?",
      "example": [
        "promedio([10, 20])  # 15.0 ✓",
        "promedio([])       # esperado 0…",
        "# pero 0 / 0 → ZeroDivisionError"
      ],
      "why": "Aceptar código porque «trae tests» es aceptar la intención. El contrato se cumple cuando la prueba corre en verde.",
      "pitfall": "Ojo: la primera prueba en verde tapa a la segunda en rojo. Corre TODAS antes de aprobar.",
      "frames": [
        { "label": "prueba 1", "value": "[10, 20] → 15.0 ✓" },
        { "label": "prueba 2", "value": "[] → espera 0" },
        { "label": "real", "value": "0 / 0 → rompe" }
      ],
      "steps": [
        { "line": 1, "caption": "acumula sin quejarse", "icon": "hash" },
        { "line": 4, "caption": "divide entre cuántos hay", "icon": "search" },
        { "line": 8, "caption": "con [] divide entre 0", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def promedio(nums):", "notes": ["La función del agente."] },
        { "line": "total = 0 … total += n", "notes": ["Suma bien."] },
        { "line": "return total / len(nums)", "notes": ["Divide… sin preguntar si hay elementos."] },
        { "line": "print(promedio([10, 20]))", "notes": ["30 / 2 = 15.0: pasa."] },
        { "line": "print(promedio([]))", "notes": ["0 / 0: ZeroDivisionError, no 0."] }
      ],
      "tempExample": {
        "code": "def ultimo(xs):\n    return xs[-1]\nprint(ultimo([]))",
        "notes": ["No hay último en []: IndexError."],
        "question": "¿Qué guardia lo evita?",
        "answer": "**if not xs: return None**."
      },
      "check": {
        "prompt": "¿Qué cambio corrige sin romper la primera prueba?",
        "options": [
          { "id": "a", "text": "if not nums: return 0 antes de dividir" },
          { "id": "b", "text": "Quitar la segunda prueba" },
          { "id": "c", "text": "Cambiar / por //" }
        ],
        "correctId": "a",
        "right": "Sí: guardia para el borde; la primera sigue igual.",
        "wrong": "Quitar la prueba esconde el bug; `//` sigue dividiendo entre 0."
      },
      "practice": [
        {
          "code": "def p(nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)\nprint(p([10, 20]), p([]))",
          "prompt": "¿Qué imprime con guardia?",
          "options": [ { "id": "a", "text": "15.0 0" }, { "id": "b", "text": "15.0 0.0" }, { "id": "c", "text": "ZeroDivisionError" } ],
          "correctId": "a",
          "feedback": "La guardia devuelve el entero 0; la primera da 15.0."
        },
        {
          "code": "def p(nums):\n    return sum(nums) / len(nums)\nprint(p([5]))",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "5.0" }, { "id": "b", "text": "5" }, { "id": "c", "text": "0" } ],
          "correctId": "a",
          "feedback": "5 / 1 = 5.0: el / siempre da decimal."
        }
      ],
      "takeaway": "Revisar código del agente = correr TODAS las pruebas y leer si el contrato se cumple, no si la intención era buena.",
      "connect": "Es la spec de N4 y la guardia de N7 en el ciclo real con un agente."
    },
    "prompt": "¿Qué pasa al ejecutar las dos pruebas?",
    "code": "def promedio(nums):\n    total = 0\n    for n in nums:\n        total += n\n    return total / len(nums)\n\nprint(promedio([10, 20]))  # esperado 15.0\nprint(promedio([]))       # esperado 0",
    "verifyScript": "def promedio(nums):\n    total = 0\n    for n in nums:\n        total += n\n    return total / len(nums)\n\nprint(promedio([10, 20]))\nprint(promedio([]))",
    "expectedOutcome": "ZeroDivisionError",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "ZeroDivisionError", "note": "La segunda prueba rompe"},
      { "id": "b", "code": "15.0 y 0", "note": "Cree que cumple las dos"},
      { "id": "c", "code": "15.0", "note": "Solo ve la primera"},
      { "id": "d", "code": "0", "note": "Cree que imprime el esperado"}
    ],
    "hint1": "Para []: total = 0 y len = 0.",
    "hint2": "0 / 0 lanza ZeroDivisionError: la prueba esperaba 0 pero el código no puede darlo.",
    "explain": "La primera prueba imprime 15.0, pero la segunda divide 0 / 0 y Python lanza ZeroDivisionError antes de imprimir 0."
  },
  {
    "id": "n11-3",
    "shortLabel": "11.3 La lista de revisión",
    "tag": "11.3 · Checklist",
    "title": "La revisión que atrapa el tipo raro",
    "context": "El agente entregó una función de sumar sin tipos declarados. Tú aplicas la lista de revisión: bordes, tipos, vacío, error esperado.",
    "lesson": {
      "idea": "Una lista de revisión corta atrapa lo que el ojo perdona: ¿tipos distintos? ¿vacío? ¿negativos? ¿qué error debería dar?",
      "example": [
        "total([10, 20])   # 30",
        "total(\"10, 20\")  # ¡texto!",
        "# 0 + '1' → TypeError"
      ],
      "why": "El agente probó el caso feliz. La revisión humana pregunta por los demás tipos y bordes: ahí viven los bugs.",
      "pitfall": "Ojo: el error no es de la suma: es que un texto se recorre carácter por carácter ('1', '0', ',', …).",
      "frames": [
        { "label": "prueba feliz", "value": "[10, 20] → 30" },
        { "label": "tipo raro", "value": "\"10, 20\" es texto" },
        { "label": "resultado", "value": "TypeError" }
      ],
      "steps": [
        { "line": 0, "caption": "empieza en 0 (número)", "icon": "hash" },
        { "line": 3, "caption": "suma lo que le den", "icon": "search" },
        { "line": 6, "caption": "texto + número rompe", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def total(precios):", "notes": ["Sin tipo declarado: acepta cualquier cosa."] },
        { "line": "t = 0", "notes": ["Empieza como número."] },
        { "line": "for p in precios: t += p", "notes": ["Si p es texto, 0 + '1' falla."] },
        { "line": "print(total([10, 20]))", "notes": ["30: el caso feliz."] },
        { "line": "print(total(\"10, 20\"))", "notes": ["Recorre caracteres: TypeError."] }
      ],
      "tempExample": {
        "code": "print(0 + \"1\")",
        "notes": ["Número + texto no se puede."],
        "question": "¿Y \"1\" + \"0\"?",
        "answer": "**\"10\"**: texto con texto se une."
      },
      "check": {
        "prompt": "¿Qué punto de la revisión atrapa este bug?",
        "options": [
          { "id": "a", "text": "Probar tipos distintos al esperado" },
          { "id": "b", "text": "Revisar la indentación" },
          { "id": "c", "text": "Contar las líneas" }
        ],
        "correctId": "a",
        "right": "Sí: pasar un texto donde se espera una lista lo delata.",
        "wrong": "La indentación está bien y el largo no importa: el tipo sí."
      },
      "practice": [
        {
          "code": "t = 0\nfor x in [1, 2]:\n    t += x\nprint(t)",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "3" }, { "id": "b", "text": "12" }, { "id": "c", "text": "TypeError" } ],
          "correctId": "a",
          "feedback": "1 + 2 = 3."
        },
        {
          "code": "t = 0\nfor x in \"12\":\n    t += x\nprint(t)",
          "prompt": "¿Y con texto?",
          "options": [ { "id": "a", "text": "TypeError" }, { "id": "b", "text": "12" }, { "id": "c", "text": "3" } ],
          "correctId": "a",
          "feedback": "0 + '1' falla: número más texto."
        }
      ],
      "takeaway": "Antes de aprobar: prueba un tipo distinto, una lista vacía y un número negativo. Tres pruebas, tres bugs menos.",
      "connect": "Es la spec de tipos de N4, aplicada como checklist de revisión."
    },
    "prompt": "¿Qué pasa en la segunda llamada?",
    "code": "def total(precios):\n    t = 0\n    for p in precios:\n        t += p\n    return t\n\nprint(total([10, 20]))\nprint(total(\"10, 20\"))",
    "verifyScript": "def total(precios):\n    t = 0\n    for p in precios:\n        t += p\n    return t\n\nprint(total([10, 20]))\nprint(total(\"10, 20\"))",
    "expectedOutcome": "TypeError",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "TypeError", "note": "Sumó número + texto"},
      { "id": "b", "code": "30 y luego 10", "note": "Cree que el texto suma"},
      { "id": "c", "code": "30 y luego \"10, 20\"", "note": "Cree que devuelve el texto"},
      { "id": "d", "code": "KeyError", "note": "Confunde el error"}
    ],
    "hint1": "Un texto se recorre carácter por carácter: '1', '0', ',', ' ', '2', '0'.",
    "hint2": "t es 0 (número). 0 + '1' no se puede: TypeError.",
    "explain": "La primera llamada da 30; la segunda empieza t = 0 + '1' y Python lanza TypeError: no se suma número y texto."
  },
  {
    "id": "n11-4",
    "shortLabel": "11.4 Boss · el ciclo",
    "tag": "11.4 · Boss",
    "title": "El ciclo completo en una función",
    "context": "Cierras el ciclo: spec escrita, guardia en el borde, pruebas de casos normales y salida como evidencia. Apuesta el resultado.",
    "lesson": {
      "idea": "El ciclo profesional: **spec** (contar palabras, vacío → 0), **build** (guardia + lógica), **review** (pruebas de borde) y **evidencia** (la salida).",
      "example": [
        "contar(\"hola mundo\")  # 2",
        "contar(\"  \")         # 0: split no da nada",
        "contar(\"\")           # 0: guardia"
      ],
      "why": "Una función pequeña con spec, guardia y pruebas es una skill verificada: se puede entregar y defender.",
      "pitfall": "Ojo: una cadena de solo espacios NO es vacía (`\"  \"`), pero split() sí devuelve lista vacía. El resultado es 0 sin error.",
      "frames": [
        { "label": "spec", "value": "palabras · vacío → 0" },
        { "label": "build", "value": "guardia + split"}, 
        { "label": "salida", "value": "2 0 0" }
      ],
      "steps": [
        { "line": 1, "caption": "guardia para el vacío", "icon": "shield-check" },
        { "line": 3, "caption": "split() corta palabras", "icon": "search" },
        { "line": 5, "caption": "tres pruebas, tres evidencias", "icon": "terminal" }
      ],
      "walkthrough": [
        { "line": "def contar(texto):", "notes": ["Recibe un texto."] },
        { "line": "if not texto: return 0", "notes": ["Guardia: el vacío se atiende primero."] },
        { "line": "return len(texto.split())", "notes": ["split() sin argumentos ignora espacios extra."] },
        { "line": "print(contar(\"hola mundo\"), contar(\"  \"), contar(\"\"))", "notes": ["2 0 0."] }
      ],
      "tempExample": {
        "code": "print(\"  \".split())\nprint(len(\"a b\".split()))",
        "notes": ["Solo espacios → lista vacía.", "a b → 2 palabras."],
        "question": "¿Y len(\"  \".splitlines())?",
        "answer": "**1**: splitlines conserva una línea vacía. Otra razón para usar split()."
      },
      "check": {
        "prompt": "¿Qué prueba del borde faltaría si quitaras la guardia?",
        "options": [
          { "id": "a", "text": "contar(\"\") → sin guardia devolvería 0 igual, pero el contrato queda implícito" },
          { "id": "b", "text": "contar(\"hola\") → 1" },
          { "id": "c", "text": "contar(\"  \") → 0" }
        ],
        "correctId": "a",
        "right": "Sí: aquí split la salva, pero la guardia hace explícito el contrato para textos raros (None no existe, pero otros tipos sí).",
        "wrong": "La de \"hola\" y la de \"  \" funcionan sin guardia: la del vacío es la que documenta el contrato."
      },
      "practice": [
        {
          "code": "print(len(\"uno dos tres\".split()))",
          "prompt": "¿Qué imprime?",
          "options": [ { "id": "a", "text": "3" }, { "id": "b", "text": "2" }, { "id": "c", "text": "11" } ],
          "correctId": "a",
          "feedback": "Tres palabras: 3."
        },
        {
          "code": "print(len(\"  \".split()))",
          "prompt": "¿Y aquí?",
          "options": [ { "id": "a", "text": "0" }, { "id": "b", "text": "1" }, { "id": "c", "text": "2" } ],
          "correctId": "a",
          "feedback": "split() descarta los espacios: lista vacía, 0."
        }
      ],
      "takeaway": "El ciclo se repite con cada pieza: spec, build, review, evidencia. Cuando lo haces sin mirar, eres senior.",
      "connect": "Cierra N4 (spec), N5 (script), N7 (impacto) y N11 (revisión) en una sola función."
    },
    "prompt": "¿Qué imprime?",
    "code": "def contar(texto):\n    if not texto:\n        return 0\n    return len(texto.split())\nprint(contar(\"hola mundo\"), contar(\"  \"), contar(\"\"))",
    "verifyScript": "def contar(texto):\n    if not texto:\n        return 0\n    return len(texto.split())\nprint(contar(\"hola mundo\"), contar(\"  \"), contar(\"\"))",
    "expectedOutcome": "2 0 0",
    "expectedOptionId": "a",
    "options": [
      { "id": "a", "code": "2 0 0", "note": "Dos palabras, y cero en los dos bordes"},
      { "id": "b", "code": "2 1 0", "note": "Contó \"  \" como una palabra"},
      { "id": "c", "code": "2 2 0", "note": "Contó dos espacios como palabras"},
      { "id": "d", "code": "2 0 Error", "note": "Cree que el vacío rompe"}
    ],
    "hint1": "\"  \".split() es []: los espacios se descartan.",
    "hint2": "hola mundo → 2 · \"  \" → 0 · \"\" → guardia 0.",
    "explain": "split() sin argumentos ignora los espacios extra, y la guardia atiende el vacío: 2 0 0."
  }
];