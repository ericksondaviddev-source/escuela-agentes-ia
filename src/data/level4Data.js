// Nivel _ — retos nuevos · contenido editable (ED-Dev)
export const LEVEL_4_CHALLENGES = [
  {
    "id": "n4-1",
    "shortLabel": "4.1 La spec",
    "tag": "4.1 · Escribe la spec",
    "title": "La función que promete doble",
    "context": "La spec dice: «`doble(n)` devuelve el doble de n». El agente escribió esto. ¿Qué imprime?",
    "lesson": {
      "idea": "Una **spec** es el contrato: qué entra y qué debe salir. Aquí la spec promete el doble y el código multiplica por 2: cumple.",
      "example": [
        "# Spec: doble(n) devuelve 2 * n",
        "def doble(n):",
        "    return n * 2",
        "doble(5)  # 10"
      ],
      "why": "Sin spec escrita, «parece que funciona» es una opinión. Con spec, hay algo contra qué probar.",
      "pitfall": "Ojo: la spec manda sobre la intuición. Si el código devolviera n * 3, incumpliría aunque «se viera bien».",
      "frames": [
        {
          "label": "spec",
          "value": "2 × n"
        },
        {
          "label": "entrada",
          "value": "21"
        },
        {
          "label": "salida",
          "value": "42 ✓ cumple"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "spec",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "entrada",
          "icon": "hash"
        },
        {
          "line": 3,
          "caption": "salida",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "def doble(n):",
          "notes": [
            "La spec: **`doble(n)` devuelve 2 × n**."
          ]
        },
        {
          "line": "    return n * 2",
          "notes": [
            "El cuerpo multiplica por **2**: coincide con la spec."
          ]
        },
        {
          "line": "print(doble(21))",
          "notes": [
            "doble(21) = **42**."
          ]
        }
      ],
      "tempExample": {
        "code": "def triple(n):\n    return n * 3\n\nprint(triple(21))",
        "notes": [
          "Otra spec, otro contrato: **3 × n**.",
          "Resultado: **`63`**."
        ],
        "question": "¿Cumple la spec de «doble»?",
        "answer": "**No**: 63 no es el doble de 21. La spec decide."
      },
      "check": {
        "prompt": "¿Quién decide si el código está bien: la spec o tu intuición?",
        "options": [
          {
            "id": "a",
            "text": "La intuición"
          },
          {
            "id": "b",
            "text": "La spec escrita"
          },
          {
            "id": "c",
            "text": "El autor del código"
          }
        ],
        "correctId": "b",
        "right": "La spec: es el contrato contra el que se prueba.",
        "wrong": "Sin spec no hay criterio: manda el contrato escrito."
      },
      "practice": [
        {
          "code": "def doble(n):\n    return n * 2\n\nprint(doble(5))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "5"
            },
            {
              "id": "b",
              "text": "10"
            },
            {
              "id": "c",
              "text": "25"
            }
          ],
          "correctId": "b",
          "feedback": "El doble de 5 es 10."
        },
        {
          "code": "def doble(n):\n    return n + 2\n\nprint(doble(21))",
          "prompt": "¿Cumple la spec «el doble»?",
          "options": [
            {
              "id": "a",
              "text": "Sí"
            },
            {
              "id": "b",
              "text": "No: suma en vez de multiplicar"
            },
            {
              "id": "c",
              "text": "No: imprime 21"
            }
          ],
          "correctId": "b",
          "feedback": "21 + 2 = 23, no 42: incumple el contrato."
        }
      ],
      "takeaway": "Escribe la spec primero: el contrato dice qué entra, qué sale y qué cuenta como bien.",
      "connect": "Con la spec escrita, los asserts de N1.3 se escriben solos desde el contrato."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "def doble(n):\n    return n * 2\n\nprint(doble(21))",
    "verifyScript": "def doble(n):\n    return n * 2\n\nprint(doble(21))",
    "expectedOutcome": "42",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "21",
        "note": "Devuelve la entrada"
      },
      {
        "id": "b",
        "code": "42",
        "note": "El doble de 21"
      },
      {
        "id": "c",
        "code": "63",
        "note": "El triple de 21"
      },
      {
        "id": "d",
        "code": "21.5",
        "note": "La mitad más uno"
      }
    ],
    "hint1": "Lee la promesa antes que el código: «devuelve el doble».",
    "hint2": "n * 2 con n=21 da 42. El código obedece la spec letra por letra.",
    "explain": "La spec promete el doble y `n * 2` lo cumple: doble(21) = 42. Por eso pasa cualquier test escrito desde la spec."
  },
  {
    "id": "n4-2",
    "shortLabel": "4.2 El borde",
    "tag": "4.2 · El caso borde en la spec",
    "title": "Vacío devuelve 0, dice la spec",
    "context": "La spec de `cuenta` dice: «si la lista viene vacía, devuelve 0». El agente escribió una guardia. ¿Qué imprime `cuenta([])`?",
    "lesson": {
      "idea": "Toda spec seria nombra sus **bordes**: aquí, lista vacía → 0. La guardia `if len == 0` atiende ese borde antes de contar.",
      "example": [
        "# Spec: cuenta([]) devuelve 0",
        "def cuenta(items):",
        "    if len(items) == 0:",
        "        return 0",
        "    return len(items)"
      ],
      "why": "Los bordes son donde los agentes alucinan: sin spec, nadie promete qué pasa con lo vacío.",
      "pitfall": "Ojo: `return 0` sale de la función enseguida. Sin esa línea, len([]) también daría 0 aquí, pero la spec quedaría sin guardia explícita.",
      "frames": [
        {
          "label": "spec",
          "value": "[] -> 0"
        },
        {
          "label": "len([])",
          "value": "0"
        },
        {
          "label": "salida",
          "value": "0 ✓ cumple"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "spec",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "len([])",
          "icon": "hash"
        },
        {
          "line": 5,
          "caption": "salida",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "def cuenta(items):",
          "notes": [
            "Spec: **vacía devuelve 0**."
          ]
        },
        {
          "line": "    if len(items) == 0:",
          "notes": [
            "La guardia pregunta: ¿la lista está **vacía**?"
          ]
        },
        {
          "line": "        return 0",
          "notes": [
            "Sí está vacía: devuelve **0** y sale."
          ]
        },
        {
          "line": "    return len(items)",
          "notes": [
            "Lee esta línea con calma antes de apostar."
          ]
        },
        {
          "line": "print(cuenta([]))",
          "notes": [
            "cuenta([]) imprime **`0`**."
          ]
        }
      ],
      "tempExample": {
        "code": "def cuenta(items):\n    if len(items) == 0:\n        return 0\n    return len(items)\n\nprint(cuenta([\"a\", \"b\"]))",
        "notes": [
          "Con 2 elementos la guardia no entra.",
          "Resultado: **`2`**."
        ],
        "question": "¿Qué devuelve cuenta([])?",
        "answer": "**0**: lo dicta la spec, no la suerte."
      },
      "check": {
        "prompt": "¿Para qué sirve escribir el borde en la spec?",
        "options": [
          {
            "id": "a",
            "text": "Para decorar el documento"
          },
          {
            "id": "b",
            "text": "Para que exista una promesa comprobable"
          },
          {
            "id": "c",
            "text": "Para nada: el código basta"
          }
        ],
        "correctId": "b",
        "right": "Exacto: el borde escrito se puede probar.",
        "wrong": "Sin borde en la spec, el vacío queda a la imaginación del agente."
      },
      "practice": [
        {
          "code": "def cuenta(items):\n    if len(items) == 0:\n        return 0\n    return len(items)\n\nprint(cuenta([7]))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "0"
            },
            {
              "id": "b",
              "text": "1"
            },
            {
              "id": "c",
              "text": "None"
            }
          ],
          "correctId": "b",
          "feedback": "Un elemento: len = 1, la guardia no entra."
        },
        {
          "code": "def cuenta(items):\n    return len(items)\n\nprint(cuenta([]))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "IndexError"
            },
            {
              "id": "b",
              "text": "0"
            },
            {
              "id": "c",
              "text": "None"
            }
          ],
          "correctId": "b",
          "feedback": "len([]) es 0 aunque sin guardia; la spec se cumple por accidente, no por contrato."
        }
      ],
      "takeaway": "Nombra los bordes en la spec (vacío, cero, ausente): lo que no se nombra se adivina.",
      "connect": "Es la misma guardia del Boss 1.4, pero ahora nace de la spec antes del código."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "def cuenta(items):\n    if len(items) == 0:\n        return 0\n    return len(items)\n\nprint(cuenta([]))",
    "verifyScript": "def cuenta(items):\n    if len(items) == 0:\n        return 0\n    return len(items)\n\nprint(cuenta([]))",
    "expectedOutcome": "0",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "IndexError",
        "note": "Rompe con la lista vacía"
      },
      {
        "id": "b",
        "code": "0",
        "note": "La spec manda devolver 0"
      },
      {
        "id": "c",
        "code": "1",
        "note": "Cuenta el vacío como uno"
      },
      {
        "id": "d",
        "code": "None",
        "note": "Devuelve nada"
      }
    ],
    "hint1": "La spec promete: vacía → 0. ¿Qué hace la primera línea de la función?",
    "hint2": "len([]) es 0, la guardia entra y devuelve 0. Cumple el contrato.",
    "explain": "La guardia detecta la lista vacía y devuelve 0, tal como manda la spec. El borde está atendido antes de contar."
  },
  {
    "id": "n4-3",
    "shortLabel": "4.3 Tipos en la spec",
    "tag": "4.3 · Tipos del contrato",
    "title": "Texto entra, texto sale",
    "context": "La spec dice: «`saludo(nombre)` recibe texto y devuelve texto: \"Hola, \" + nombre»». ¿Qué imprime?",
    "lesson": {
      "idea": "La spec también fija **tipos**: entra `str` (texto) y sale `str`. El `+` entre textos concatena, no suma números.",
      "example": [
        "# Spec: saludo(str) -> str",
        "def saludo(nombre):",
        "    return \"Hola, \" + nombre",
        "saludo(\"Luis\")  # \"Hola, Luis\""
      ],
      "why": "Si la spec no dijera los tipos, un `+` podría sumar números en vez de unir textos, y nadie sabría qué esperar.",
      "pitfall": "Ojo: `\"Hola, \" + 5` rompería con TypeError. El tipo de entrada es parte del contrato.",
      "frames": [
        {
          "label": "entrada",
          "value": "\"Ana\" (str)"
        },
        {
          "label": "operación",
          "value": "\"Hola, \" + nombre"
        },
        {
          "label": "salida",
          "value": "\"Hola, Ana\""
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "entrada",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "operación",
          "icon": "hash"
        },
        {
          "line": 3,
          "caption": "salida",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "def saludo(nombre):",
          "notes": [
            "Spec: entra **texto**, sale **texto**."
          ]
        },
        {
          "line": "    return \"Hola, \" + nombre",
          "notes": [
            "Une el saludo fijo con el nombre: **concatenación**."
          ]
        },
        {
          "line": "print(saludo(\"Ana\"))",
          "notes": [
            "saludo(\"Ana\") imprime **`Hola, Ana`**."
          ]
        }
      ],
      "tempExample": {
        "code": "def saludo(nombre):\n    return \"Hola, \" + nombre\n\nprint(saludo(\"Luis\"))",
        "notes": [
          "Mismo contrato, otro nombre.",
          "Resultado: **`Hola, Luis`**."
        ],
        "question": "¿Y saludo(5)?",
        "answer": "**TypeError**: la spec pide texto, no número."
      },
      "check": {
        "prompt": "En la spec, ¿para qué nombrar los tipos de entrada y salida?",
        "options": [
          {
            "id": "a",
            "text": "Para alargar el documento"
          },
          {
            "id": "b",
            "text": "Para saber qué operaciones son válidas"
          },
          {
            "id": "c",
            "text": "Para asustar al agente"
          }
        ],
        "correctId": "b",
        "right": "Los tipos dicen qué se puede hacer con cada valor.",
        "wrong": "Sin tipos, el '+' es ambiguo: ¿suma o concatena?"
      },
      "practice": [
        {
          "code": "def saludo(nombre):\n    return \"Hola, \" + nombre\n\nprint(saludo(\"Luis\"))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "Hola, Luis"
            },
            {
              "id": "b",
              "text": "Luis"
            },
            {
              "id": "c",
              "text": "HolaLuis"
            }
          ],
          "correctId": "a",
          "feedback": "\"Hola, \" + \"Luis\" = \"Hola, Luis\" (con la coma y el espacio del literal)."
        },
        {
          "code": "def saludo(nombre):\n    return \"Hola, \" + nombre\n\nprint(saludo(5))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "Hola, 5"
            },
            {
              "id": "b",
              "text": "NameError"
            },
            {
              "id": "c",
              "text": "TypeError"
            }
          ],
          "correctId": "c",
          "feedback": "Texto + número no se puede: TypeError. La spec pedía texto."
        }
      ],
      "takeaway": "La spec fija tipos además de valores: así el '+' tiene un solo significado.",
      "connect": "Vuelve a los tipos de N1.2: None dejaba de ser texto porque append lo devolvía «vacío»."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "def saludo(nombre):\n    return \"Hola, \" + nombre\n\nprint(saludo(\"Ana\"))",
    "verifyScript": "def saludo(nombre):\n    return \"Hola, \" + nombre\n\nprint(saludo(\"Ana\"))",
    "expectedOutcome": "Hola, Ana",
    "expectedOptionId": "a",
    "options": [
      {
        "id": "a",
        "code": "Hola, Ana",
        "note": "Concatena el saludo con el nombre"
      },
      {
        "id": "b",
        "code": "Ana",
        "note": "Devuelve solo el nombre"
      },
      {
        "id": "c",
        "code": "None",
        "note": "No devuelve nada"
      },
      {
        "id": "d",
        "code": "Error de tipos",
        "note": "No se puede sumar texto"
      }
    ],
    "hint1": "Entra \"Ana\", un texto. ¿Qué hace el '+' entre dos textos?",
    "hint2": "En Python, texto + texto concatena: \"Hola, \" + \"Ana\".",
    "explain": "La concatenación une \"Hola, \" con \"Ana\" y devuelve \"Hola, Ana\", tal como promete la spec de tipos str → str."
  },
  {
    "id": "n4-4",
    "shortLabel": "4.4 Boss",
    "tag": "4.4 · Boss: el contrato manda",
    "title": "Dos asserts salidos de la spec",
    "isBoss": true,
    "context": "La spec de `area` promete: «base × altura ÷ 2; con base 0 devuelve 0». El agente escribió la función y estos asserts. ¿Qué imprime?",
    "lesson": {
      "idea": "Los **asserts se escriben desde la spec**: uno para el caso normal y otro para el borde (base 0). Si los dos pasan, el contrato se cumple.",
      "example": [
        "# Spec: area = base x altura / 2; base 0 -> 0",
        "assert area(4, 3) == 6   # caso normal",
        "assert area(0, 5) == 0   # borde"
      ],
      "why": "Un assert por cada promesa de la spec convierte el documento en una prueba ejecutable.",
      "pitfall": "Ojo: `4 * 3 / 2` da `6.0`, y `6.0 == 6` es True en Python. El assert pasa aunque el tipo sea float.",
      "frames": [
        {
          "label": "promesa 1",
          "value": "area(4,3) = 6"
        },
        {
          "label": "promesa 2 (borde)",
          "value": "area(0,5) = 0"
        },
        {
          "label": "asserts",
          "value": "2/2 en verde"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "promesa 1",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "promesa 2 (borde)",
          "icon": "hash"
        },
        {
          "line": 5,
          "caption": "asserts",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "def area(base, altura):",
          "notes": [
            "Spec: **base × altura ÷ 2**."
          ]
        },
        {
          "line": "    return base * altura / 2",
          "notes": [
            "Lee esta línea con calma antes de apostar."
          ]
        },
        {
          "line": "assert area(4, 3) == 6",
          "notes": [
            "Primer assert: 4×3÷2 = **6.0**, y `6.0 == 6` es True."
          ]
        },
        {
          "line": "assert area(0, 5) == 0",
          "notes": [
            "Borde: base **0** → **0**. Segundo assert en verde."
          ]
        },
        {
          "line": "print(\"contrato OK\")",
          "notes": [
            "Los dos pasaron: imprime **`contrato OK`**."
          ]
        }
      ],
      "tempExample": {
        "code": "def area(base, altura):\n    return base * altura / 2\n\nassert area(2, 2) == 2\nprint(\"otro contrato OK\")",
        "notes": [
          "2×2÷2 = **2.0**, igual a 2.",
          "Resultado: **`otro contrato OK`**."
        ],
        "question": "¿Y si el assert dijera == 5?",
        "answer": "**AssertionError**: la spec no prometía 5."
      },
      "check": {
        "prompt": "¿De dónde salen los asserts de un buen test?",
        "options": [
          {
            "id": "a",
            "text": "De la imaginación"
          },
          {
            "id": "b",
            "text": "De cada promesa de la spec"
          },
          {
            "id": "c",
            "text": "Del código, tal cual quedó"
          }
        ],
        "correctId": "b",
        "right": "Cada promesa escrita se vuelve un assert.",
        "wrong": "Si el test se escribe desde el código, solo prueba que el código se repite a sí mismo."
      },
      "practice": [
        {
          "code": "def area(base, altura):\n    return base * altura / 2\n\nassert area(5, 2) == 5\nprint(\"OK\")",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "OK"
            },
            {
              "id": "b",
              "text": "AssertionError"
            },
            {
              "id": "c",
              "text": "5"
            }
          ],
          "correctId": "a",
          "feedback": "5×2÷2 = 5.0, y == 5 es True."
        },
        {
          "code": "def area(base, altura):\n    return base * altura\n\nassert area(4, 3) == 6\nprint(\"OK\")",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "OK"
            },
            {
              "id": "b",
              "text": "AssertionError"
            },
            {
              "id": "c",
              "text": "12"
            }
          ],
          "correctId": "b",
          "feedback": "Sin ÷2 da 12, no 6: incumple la spec y el assert frena."
        }
      ],
      "takeaway": "Boss: escribe asserts desde cada promesa de la spec (normal + borde). En verde = contrato cumplido.",
      "connect": "Cierra N4: spec → código → asserts. Ese ciclo es tu firma como ingeniero."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "def area(base, altura):\n    return base * altura / 2\n\nassert area(4, 3) == 6\nassert area(0, 5) == 0\nprint(\"contrato OK\")",
    "verifyScript": "def area(base, altura):\n    return base * altura / 2\n\nassert area(4, 3) == 6\nassert area(0, 5) == 0\nprint(\"contrato OK\")",
    "expectedOutcome": "contrato OK",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "AssertionError",
        "note": "Algún assert falla"
      },
      {
        "id": "b",
        "code": "contrato OK",
        "note": "Ambos asserts pasan"
      },
      {
        "id": "c",
        "code": "6",
        "note": "Imprime el área"
      },
      {
        "id": "d",
        "code": "None",
        "note": "No imprime nada"
      }
    ],
    "hint1": "Hay dos promesas: el caso normal y el borde. Revisa cada assert contra su promesa.",
    "hint2": "4×3÷2 = 6.0 == 6 ✓ y 0×5÷2 = 0 ✓. Los dos pasan y se imprime «contrato OK».",
    "explain": "Ambos asserts salidos de la spec pasan: 6.0 == 6 y el borde con base 0 da 0. Por eso imprime «contrato OK».",
    "bossFixTitle": "Versión corregida",
    "bossFixCode": "# Spec: area(base, altura) = base x altura / 2\n# Bordes: base o altura 0 -> 0\nassert area(4, 3) == 6\nassert area(0, 5) == 0"
  }
];
