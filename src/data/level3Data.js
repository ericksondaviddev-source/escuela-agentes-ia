// Nivel _ — retos nuevos · contenido editable (ED-Dev)
export const LEVEL_3_CHALLENGES = [
  {
    "id": "n3-1",
    "shortLabel": "3.1 NameError",
    "tag": "3.1 · NameError",
    "title": "El nombre mal escrito",
    "context": "El agente creó la variable `nombre`, pero al imprimir escribió otro nombre. ¿Qué pasa en Python?",
    "lesson": {
      "idea": "Python guarda cada variable con un **nombre exacto**. Si buscas otro nombre (`nomre`), no encuentra nada y lanza `NameError`.",
      "example": [
        "autor = \"Luz\"",
        "print(autor)  # Luz",
        "print(autorr)  # NameError"
      ],
      "why": "Un typo de una letra basta: el agente puede entregar código que ni siquiera arranca.",
      "pitfall": "Ojo: el error no es de la línea 1: la variable sí se creó. Falla al buscar el nombre equivocado.",
      "frames": [
        {
          "label": "creada",
          "value": "\"nombre\""
        },
        {
          "label": "buscada",
          "value": "\"nomre\""
        },
        {
          "label": "resultado",
          "value": "NameError"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "creada",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "buscada",
          "icon": "hash"
        },
        {
          "line": 1,
          "caption": "resultado",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "nombre = \"Ana\"",
          "notes": [
            "Crea la variable **`nombre`** con el texto \"Ana\"."
          ]
        },
        {
          "line": "print(nomre)",
          "notes": [
            "Busca **`nomre`**: ese nombre nunca se creó.",
            "Python lanza **`NameError`** y se detiene."
          ]
        },
        {
          "line": "print(nomre)",
          "notes": [
            "Al ejecutar, el resultado es: NameError."
          ]
        }
      ],
      "tempExample": {
        "code": "edad = 20\nprint(eda)",
        "notes": [
          "Busca `eda`, que no existe (creaste `edad`).",
          "Resultado: **`NameError`**."
        ],
        "question": "¿Y si imprimes `edad`?",
        "answer": "**`20`**: era el nombre correcto."
      },
      "check": {
        "prompt": "¿Por qué `print(nomre)` no imprime «Ana»?",
        "options": [
          {
            "id": "a",
            "text": "Porque Ana es texto"
          },
          {
            "id": "b",
            "text": "Porque `nomre` nunca se creó"
          },
          {
            "id": "c",
            "text": "Porque print falla siempre"
          }
        ],
        "correctId": "b",
        "right": "Sí: el nombre buscado no existe.",
        "wrong": "`nombre` sí existe; `nomre` no. Esa diferencia de una letra es el NameError."
      },
      "practice": [
        {
          "code": "total = 10\nprint(tota)",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "10"
            },
            {
              "id": "b",
              "text": "NameError"
            },
            {
              "id": "c",
              "text": "None"
            }
          ],
          "correctId": "b",
          "feedback": "Busca `tota`, creado como `total`: NameError."
        },
        {
          "code": "total = 10\nprint(total)",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "10"
            },
            {
              "id": "b",
              "text": "NameError"
            },
            {
              "id": "c",
              "text": "None"
            }
          ],
          "correctId": "a",
          "feedback": "El nombre coincide: imprime 10."
        }
      ],
      "takeaway": "Python busca nombres exactos: una letra distinta y aparece NameError.",
      "connect": "Es el primo de KeyError: buscar lo que no existe, pero en variables."
    },
    "prompt": "¿Qué sucede realmente al ejecutar este código?",
    "code": "nombre = \"Ana\"\nprint(nomre)",
    "verifyScript": "nombre = \"Ana\"\nprint(nomre)",
    "expectedOutcome": "NameError",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "Ana",
        "note": "Imprime el nombre guardado"
      },
      {
        "id": "b",
        "code": "NameError",
        "note": "El nombre buscado no existe"
      },
      {
        "id": "c",
        "code": "None",
        "note": "No imprime nada útil"
      },
      {
        "id": "d",
        "code": "nomre",
        "note": "Imprime la palabra tal cual"
      }
    ],
    "hint1": "La línea 1 crea `nombre`. La línea 2 busca otro nombre, apenas distinto.",
    "hint2": "Compara letra por letra: `nombre` vs `nomre`. Python no adivina typos: lanza NameError.",
    "explain": "La variable creada es `nombre`, pero se imprime `nomre`. Como ese nombre no existe, Python lanza NameError y el programa se detiene."
  },
  {
    "id": "n3-2",
    "shortLabel": "3.2 KeyError",
    "tag": "3.2 · KeyError",
    "title": "La clave que no está",
    "context": "El agente accede directo con `precios[\"te\"]`, pero ese diccionario no tiene «te». Tú decides qué hace Python.",
    "lesson": {
      "idea": "Con `[]` le exiges al diccionario una **clave exacta**. Si no está, Python lanza `KeyError` (no inventa un respaldo).",
      "example": [
        "agenda = {\"Ana\": 3}",
        "print(agenda[\"Luis\"])  # KeyError",
        "print(agenda.get(\"Luis\", 1))  # 1"
      ],
      "why": "Confundir `[]` con `.get()` es entregar un programa que rompe con la primera clave ausente.",
      "pitfall": "Ojo: `.get(clave, respaldo)` no rompe; `diccionario[clave]` directo, sí.",
      "frames": [
        {
          "label": "diccionario",
          "value": "cafe: 2"
        },
        {
          "label": "busca",
          "value": "\"te\""
        },
        {
          "label": "resultado",
          "value": "KeyError 'te'"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "diccionario",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "busca",
          "icon": "hash"
        },
        {
          "line": 1,
          "caption": "resultado",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "precios = {\"cafe\": 2}",
          "notes": [
            "El diccionario solo tiene **`cafe`**. Nada más."
          ]
        },
        {
          "line": "print(precios[\"te\"])",
          "notes": [
            "`precios[\"te\"]` exige la clave **\"te\"**.",
            "No está: **`KeyError: 'te'`**."
          ]
        },
        {
          "line": "print(precios[\"te\"])",
          "notes": [
            "Al ejecutar, el resultado es: KeyError 'te'."
          ]
        }
      ],
      "tempExample": {
        "code": "agenda = {\"Ana\": 3}\nprint(agenda.get(\"Luis\", 1))",
        "notes": [
          "Aquí usas `get` con respaldo **1**.",
          "Resultado: **`1`** sin romperse."
        ],
        "question": "¿Y con `agenda[\"Luis\"]`?",
        "answer": "**KeyError**: el acceso directo no tiene respaldo."
      },
      "check": {
        "prompt": "¿Qué diferencia hay entre `d[\"x\"]` y `d.get(\"x\", 0)`?",
        "options": [
          {
            "id": "a",
            "text": "Ninguna"
          },
          {
            "id": "b",
            "text": "El directo rompe si falta; get entrega 0"
          },
          {
            "id": "c",
            "text": "get siempre da error"
          }
        ],
        "correctId": "b",
        "right": "Exacto: get protege, [] directo exige.",
        "wrong": "get con respaldo nunca rompe por clave ausente; [] directo sí."
      },
      "practice": [
        {
          "code": "agenda = {\"Ana\": 3}\nprint(agenda[\"Luis\"])",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "1"
            },
            {
              "id": "b",
              "text": "None"
            },
            {
              "id": "c",
              "text": "KeyError"
            }
          ],
          "correctId": "c",
          "feedback": "\"Luis\" no está y el acceso es directo: KeyError."
        },
        {
          "code": "agenda = {\"Ana\": 3}\nprint(agenda.get(\"Luis\", 1))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "1"
            },
            {
              "id": "b",
              "text": "KeyError"
            },
            {
              "id": "c",
              "text": "None"
            }
          ],
          "correctId": "a",
          "feedback": "get entrega el respaldo 1 sin romperse."
        }
      ],
      "takeaway": "diccionario[clave] exige la clave; .get(clave, respaldo) protege. Elige según el contrato.",
      "connect": "Cierra el círculo con el reto 1.1: allí get salvó al agente; aquí [] lo delata."
    },
    "prompt": "¿Qué sucede realmente al ejecutar este código?",
    "code": "precios = {\"cafe\": 2}\nprint(precios[\"te\"])",
    "verifyScript": "precios = {\"cafe\": 2}\nprint(precios[\"te\"])",
    "expectedOutcome": "KeyError",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "0",
        "note": "Usa cero por defecto"
      },
      {
        "id": "b",
        "code": "KeyError",
        "note": "La clave «te» no existe"
      },
      {
        "id": "c",
        "code": "None",
        "note": "Devuelve vacío"
      },
      {
        "id": "d",
        "code": "2",
        "note": "Usa el único precio"
      }
    ],
    "hint1": "El diccionario solo guarda «cafe». ¿Dónde debería estar «te»?",
    "hint2": "El acceso con [] no tiene respaldo: si la clave falta, Python lanza KeyError.",
    "explain": "`precios` solo tiene «cafe». Pedir `precios[\"te\"]` con acceso directo lanza KeyError: 'te'. Con .get habría entregado un respaldo."
  },
  {
    "id": "n3-3",
    "shortLabel": "3.3 IndexError",
    "tag": "3.3 · IndexError",
    "title": "La posición que no existe",
    "context": "La lista tiene dos tareas, pero el agente pide la posición 5. ¿Qué hace Python?",
    "lesson": {
      "idea": "Las listas se numeran desde **0**. Con 2 elementos solo existen las posiciones **0 y 1**; pedir la 5 lanza `IndexError`.",
      "example": [
        "tareas = [\"leer\", \"apostar\"]",
        "# tareas[0] leer · tareas[1] apostar",
        "print(tareas[5])  # IndexError"
      ],
      "why": "Un índice fuera de rango es el bug clásico de quien cuenta desde 1 en vez de desde 0.",
      "pitfall": "Ojo: la última posición válida es `len(lista) - 1`: aquí, la 1.",
      "frames": [
        {
          "label": "elementos",
          "value": "2 (pos. 0 y 1)"
        },
        {
          "label": "pedida",
          "value": "posición 5"
        },
        {
          "label": "resultado",
          "value": "IndexError"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "elementos",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "pedida",
          "icon": "hash"
        },
        {
          "line": 1,
          "caption": "resultado",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "tareas = [\"leer\", \"apostar\"]",
          "notes": [
            "Lista con **2** elementos: posiciones **0** y **1**."
          ]
        },
        {
          "line": "print(tareas[5])",
          "notes": [
            "Pide la posición **5**: no existe.",
            "**`IndexError: list index out of range`**."
          ]
        },
        {
          "line": "print(tareas[5])",
          "notes": [
            "Al ejecutar, el resultado es: IndexError."
          ]
        }
      ],
      "tempExample": {
        "code": "tareas = [\"leer\", \"apostar\"]\nprint(tareas[1])",
        "notes": [
          "La posición **1** sí existe.",
          "Resultado: **`apostar`**."
        ],
        "question": "¿Y `tareas[2]`?",
        "answer": "**IndexError**: con 2 elementos la 2 ya queda fuera."
      },
      "check": {
        "prompt": "En una lista de 3 elementos, ¿cuál es la última posición válida?",
        "options": [
          {
            "id": "a",
            "text": "3"
          },
          {
            "id": "b",
            "text": "2"
          },
          {
            "id": "c",
            "text": "1"
          }
        ],
        "correctId": "b",
        "right": "Sí: posiciones 0, 1 y 2.",
        "wrong": "Se cuenta desde 0: la última es len - 1 = 2."
      },
      "practice": [
        {
          "code": "tareas = [\"leer\", \"apostar\"]\nprint(tareas[1])",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "leer"
            },
            {
              "id": "b",
              "text": "apostar"
            },
            {
              "id": "c",
              "text": "IndexError"
            }
          ],
          "correctId": "b",
          "feedback": "La posición 1 es \"apostar\"."
        },
        {
          "code": "tareas = []\nprint(tareas[0])",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "None"
            },
            {
              "id": "b",
              "text": "[]"
            },
            {
              "id": "c",
              "text": "IndexError"
            }
          ],
          "correctId": "c",
          "feedback": "Lista vacía: no existe ni la posición 0."
        }
      ],
      "takeaway": "Las listas van de 0 a len-1: pedir fuera de ahí es IndexError.",
      "connect": "Con N2 ya recorriste listas con for sin pedir posiciones a ciegas: ese es el patrón seguro."
    },
    "prompt": "¿Qué sucede realmente al ejecutar este código?",
    "code": "tareas = [\"leer\", \"apostar\"]\nprint(tareas[5])",
    "verifyScript": "tareas = [\"leer\", \"apostar\"]\nprint(tareas[5])",
    "expectedOutcome": "IndexError",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "apostar",
        "note": "La última tarea"
      },
      {
        "id": "b",
        "code": "IndexError",
        "note": "La posición 5 no existe"
      },
      {
        "id": "c",
        "code": "None",
        "note": "Devuelve vacío"
      },
      {
        "id": "d",
        "code": "leer",
        "note": "La primera tarea"
      }
    ],
    "hint1": "Cuenta los elementos: hay 2. ¿Qué posiciones existen realmente?",
    "hint2": "De 0 a len-1: aquí solo 0 y 1. La 5 queda fuera y Python lanza IndexError.",
    "explain": "La lista tiene posiciones 0 y 1. Pedir la 5 lanza IndexError: list index out of range. Python no inventa elementos."
  },
  {
    "id": "n3-4",
    "shortLabel": "3.4 Boss",
    "tag": "3.4 · Boss: caza el bug",
    "title": "El divisor cero disfrazado",
    "isBoss": true,
    "context": "El agente probó `precio_por_unidad(100, 4)` y funcionó. Tú exiges el caso borde: 0 unidades.",
    "lesson": {
      "idea": "Dividir entre **0** no da 0 ni «nada»: Python lanza `ZeroDivisionError`, aunque la primera llamada haya funcionado perfecto.",
      "example": [
        "def mitad(n):",
        "    return 10 / n",
        "print(mitad(2))  # 5.0",
        "print(mitad(0))  # ZeroDivisionError"
      ],
      "why": "El primer print en verde no prueba nada: el bug vive en el caso que nadie probó.",
      "pitfall": "Ojo: el error aparece en la segunda llamada, no en la definición. La función «funciona» hasta que llega el 0.",
      "frames": [
        {
          "label": "con 4",
          "value": "25.0"
        },
        {
          "label": "con 0",
          "value": "división entre cero"
        },
        {
          "label": "resultado",
          "value": "ZeroDivisionError"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "con 4",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "con 0",
          "icon": "hash"
        },
        {
          "line": 4,
          "caption": "resultado",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "def precio_por_unidad(total, unidades):",
          "notes": [
            "Define la función: divide **total ÷ unidades**."
          ]
        },
        {
          "line": "    return total / unidades",
          "notes": [
            "Lee esta línea con calma antes de apostar."
          ]
        },
        {
          "line": "print(precio_por_unidad(100, 4))",
          "notes": [
            "Con 4 unidades: **`25.0`** (funciona)."
          ]
        },
        {
          "line": "print(precio_por_unidad(100, 0))",
          "notes": [
            "Con **0** unidades: dividir entre cero.",
            "**`ZeroDivisionError`** y el programa se detiene."
          ]
        }
      ],
      "tempExample": {
        "code": "def precio_por_unidad(total, unidades):\n    if unidades == 0:\n        return 0\n    return total / unidades\n\nprint(precio_por_unidad(100, 0))",
        "notes": [
          "La guardia sale **antes** de dividir.",
          "Resultado: **`0`** sin romperse."
        ],
        "question": "¿Y con 4 unidades?",
        "answer": "**`25.0`**: la guardia no toca el caso normal."
      },
      "check": {
        "prompt": "¿Por qué `precio_por_unidad(100, 4)` no delata el bug?",
        "options": [
          {
            "id": "a",
            "text": "Porque 100 entre 4 sí se puede"
          },
          {
            "id": "b",
            "text": "Porque el error es de sintaxis"
          },
          {
            "id": "c",
            "text": "Porque print lo oculta"
          }
        ],
        "correctId": "a",
        "right": "Exacto: el bug solo aparece con el divisor en 0.",
        "wrong": "El caso feliz esconde el borde: dividir entre 0 es lo que rompe."
      },
      "practice": [
        {
          "code": "print(10 / 2)",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "5.0"
            },
            {
              "id": "b",
              "text": "ZeroDivisionError"
            },
            {
              "id": "c",
              "text": "None"
            }
          ],
          "correctId": "a",
          "feedback": "10 ÷ 2 = 5.0 sin problema."
        },
        {
          "code": "print(10 / 0)",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "0"
            },
            {
              "id": "b",
              "text": "inf"
            },
            {
              "id": "c",
              "text": "ZeroDivisionError"
            }
          ],
          "correctId": "c",
          "feedback": "Dividir entre cero lanza ZeroDivisionError."
        }
      ],
      "takeaway": "Prueba el cero siempre: ZeroDivisionError vive en el divisor que nadie probó.",
      "connect": "Cierra N3: NameError, KeyError, IndexError y ZeroDivisionError son los 4 gritos de Python."
    },
    "prompt": "¿Qué sucede realmente al ejecutar el caso borde?",
    "code": "def precio_por_unidad(total, unidades):\n    return total / unidades\n\nprint(precio_por_unidad(100, 4))\nprint(precio_por_unidad(100, 0))",
    "verifyScript": "def precio_por_unidad(total, unidades):\n    return total / unidades\n\nprint(precio_por_unidad(100, 4))\nprint(precio_por_unidad(100, 0))",
    "expectedOutcome": "ZeroDivisionError",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "25.0 y luego 0.0",
        "note": "La segunda también da algo"
      },
      {
        "id": "b",
        "code": "ZeroDivisionError",
        "note": "Dividir entre 0 unidades"
      },
      {
        "id": "c",
        "code": "100",
        "note": "Devuelve el total"
      },
      {
        "id": "d",
        "code": "None",
        "note": "Devuelve vacío"
      }
    ],
    "hint1": "La primera llamada da 25.0. La segunda divide entre... ¿cuánto?",
    "hint2": "100 / 0 no se puede en Python: lanza ZeroDivisionError en la segunda línea de print.",
    "explain": "Con 4 unidades imprime 25.0, pero con 0 unidades la división rompe: ZeroDivisionError. El caso feliz escondía el bug.",
    "bossFixTitle": "Versión corregida",
    "bossFixCode": "def precio_por_unidad(total, unidades):\n    if unidades == 0:\n        return 0\n    return total / unidades"
  }
];
