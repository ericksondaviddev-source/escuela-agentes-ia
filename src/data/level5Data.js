// Nivel _ — retos nuevos · contenido editable (ED-Dev)
export const LEVEL_5_CHALLENGES = [
  {
    "id": "n5-1",
    "shortLabel": "5.1 Contar archivos",
    "tag": "5.1 · Scripts: contar lo repetido",
    "title": "Cuenta los a.txt sin mirarlos",
    "context": "Un script debe contar cuántos archivos se llaman `a.txt` en una lista. ¿Qué imprime?",
    "lesson": {
      "idea": "Un script es un **receta repetible**: recorre la lista con `for`, compara cada elemento y suma 1 solo cuando coincide.",
      "example": [
        "nombres = [\"a.txt\", \"b.txt\"]",
        "conteo = 0",
        "for n in nombres:",
        "    if n == \"a.txt\": conteo += 1"
      ],
      "why": "Contar «a ojo» no escala: con 400 archivos, el bucle sigue siendo exacto y el ojo no.",
      "pitfall": "Ojo: el `conteo += 1` va dentro del `if`. Fuera, contaría los tres nombres.",
      "frames": [
        {
          "label": "lista",
          "value": "3 nombres"
        },
        {
          "label": "coinciden",
          "value": "a.txt x2"
        },
        {
          "label": "salida",
          "value": "a.txt:2"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "lista",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "coinciden",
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
          "line": "nombres = [\"a.txt\", \"b.txt\", \"a.txt\"]",
          "notes": [
            "La lista tiene **tres** nombres."
          ]
        },
        {
          "line": "conteo = 0",
          "notes": [
            "El contador arranca en **0**."
          ]
        },
        {
          "line": "for n in nombres:",
          "notes": [
            "Lee esta línea con calma antes de apostar."
          ]
        },
        {
          "line": "    if n == \"a.txt\":",
          "notes": [
            "Pregunta por cada nombre: ¿es **\"a.txt\"**?"
          ]
        },
        {
          "line": "        conteo += 1",
          "notes": [
            "Dos coinciden: conteo llega a **2**."
          ]
        },
        {
          "line": "print(f\"a.txt:{conteo}\")",
          "notes": [
            "Imprime **`a.txt:2`**."
          ]
        }
      ],
      "tempExample": {
        "code": "nombres = [\"a.txt\", \"b.txt\", \"a.txt\", \"a.txt\"]\nconteo = 0\nfor n in nombres:\n    if n == \"a.txt\":\n        conteo += 1\nprint(f\"a.txt:{conteo}\")",
        "notes": [
          "Ahora `a.txt` aparece **tres** veces.",
          "Resultado: **`a.txt:3`**."
        ],
        "question": "¿Y si la lista viniera vacía?",
        "answer": "**a.txt:0**: el bucle no corre y el contador queda en 0."
      },
      "check": {
        "prompt": "¿Por qué el `conteo += 1` debe ir dentro del `if`?",
        "options": [
          {
            "id": "a",
            "text": "Por estética"
          },
          {
            "id": "b",
            "text": "Para sumar solo cuando coincide"
          },
          {
            "id": "c",
            "text": "Para correr más rápido"
          }
        ],
        "correctId": "b",
        "right": "La indentación decide la condición.",
        "wrong": "Si sumara fuera del if, contaría también los b.txt."
      },
      "practice": [
        {
          "code": "nombres = [\"b.txt\", \"b.txt\"]\nconteo = 0\nfor n in nombres:\n    if n == \"a.txt\":\n        conteo += 1\nprint(f\"a.txt:{conteo}\")",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "a.txt:2"
            },
            {
              "id": "b",
              "text": "a.txt:0"
            },
            {
              "id": "c",
              "text": "a.txt:1"
            }
          ],
          "correctId": "b",
          "feedback": "Ningún nombre es a.txt: conteo queda en 0."
        },
        {
          "code": "nombres = [\"a.txt\"]\nconteo = 0\nfor n in nombres:\n    if n == \"a.txt\":\n        conteo += 1\nprint(conteo)",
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
              "text": "a.txt:1"
            }
          ],
          "correctId": "b",
          "feedback": "Una coincidencia: imprime 1."
        }
      ],
      "takeaway": "Automatiza con for + if: recorre todo, suma solo lo que coincide y deja el número como evidencia.",
      "connect": "Es el contador de fallos de N2.3 aplicado a tu máquina: mismo patrón, otro problema."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "nombres = [\"a.txt\", \"b.txt\", \"a.txt\"]\nconteo = 0\nfor n in nombres:\n    if n == \"a.txt\":\n        conteo += 1\nprint(f\"a.txt:{conteo}\")",
    "verifyScript": "nombres = [\"a.txt\", \"b.txt\", \"a.txt\"]\nconteo = 0\nfor n in nombres:\n    if n == \"a.txt\":\n        conteo += 1\nprint(f\"a.txt:{conteo}\")",
    "expectedOutcome": "a.txt:2",
    "expectedOptionId": "c",
    "options": [
      {
        "id": "a",
        "code": "a.txt:1",
        "note": "Cuenta solo el primero"
      },
      {
        "id": "b",
        "code": "a.txt:3",
        "note": "Cuenta todos los archivos"
      },
      {
        "id": "c",
        "code": "a.txt:2",
        "note": "Dos veces aparece a.txt"
      },
      {
        "id": "d",
        "code": "a.txt:0",
        "note": "No cuenta ninguno"
      }
    ],
    "hint1": "Recorre la lista nombre a nombre y marca cada vez que sea «a.txt».",
    "hint2": "Aparece dos veces («a.txt», «b.txt», «a.txt»): el contador llega a 2.",
    "explain": "El bucle compara cada nombre con \"a.txt\" y suma solo en las coincidencias: hay dos. Por eso imprime a.txt:2."
  },
  {
    "id": "n5-2",
    "shortLabel": "5.2 Sumar ventas",
    "tag": "5.2 · Scripts: acumular",
    "title": "El total de ventas sin calculadora",
    "context": "Un script suma las ventas del día guardadas en una lista. ¿Qué imprime?",
    "lesson": {
      "idea": "Acumular es repetir el patrón de N2: contador en 0 y `+=` en cada vuelta. El script no se cansa ni se equivoca de dedo.",
      "example": [
        "ventas = [10, 20, 30]",
        "total = 0",
        "for v in ventas:",
        "    total += v  # 10 -> 30 -> 60"
      ],
      "why": "Lo que haces tres veces a mano merece un script: la cuarta vez ya lo corre solo.",
      "pitfall": "Ojo: `total = 0` va ANTES del bucle. Dentro, se reiniciaría en cada vuelta y quedaría solo la última venta.",
      "frames": [
        {
          "label": "ventas",
          "value": "[10, 20, 30]"
        },
        {
          "label": "vueltas",
          "value": "0 -> 10 -> 30 -> 60"
        },
        {
          "label": "salida",
          "value": "total:60"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "ventas",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "vueltas",
          "icon": "hash"
        },
        {
          "line": 4,
          "caption": "salida",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "ventas = [10, 20, 30]",
          "notes": [
            "Las ventas del día: **10, 20 y 30**."
          ]
        },
        {
          "line": "total = 0",
          "notes": [
            "El acumulador arranca en **0** (fuera del bucle)."
          ]
        },
        {
          "line": "for v in ventas:",
          "notes": [
            "Lee esta línea con calma antes de apostar."
          ]
        },
        {
          "line": "    total += v",
          "notes": [
            "Suma: 0+10=10, +20=30, +30=**60**."
          ]
        },
        {
          "line": "print(f\"total:{total}\")",
          "notes": [
            "Imprime **`total:60`**."
          ]
        }
      ],
      "tempExample": {
        "code": "ventas = [5, 5]\ntotal = 0\nfor v in ventas:\n    total += v\nprint(f\"total:{total}\")",
        "notes": [
          "Mismo script, otros datos.",
          "Resultado: **`total:10`**."
        ],
        "question": "¿Y si ventas viniera vacía?",
        "answer": "**total:0**: sin vueltas, el acumulador no se mueve."
      },
      "check": {
        "prompt": "¿Qué pasa si `total = 0` va dentro del for?",
        "options": [
          {
            "id": "a",
            "text": "Nada"
          },
          {
            "id": "b",
            "text": "Se reinicia cada vuelta y queda la última venta"
          },
          {
            "id": "c",
            "text": "Da error"
          }
        ],
        "correctId": "b",
        "right": "Cada vuelta volvería a 0 antes de sumar.",
        "wrong": "El acumulador debe vivir fuera del bucle para arrastrar la suma."
      },
      "practice": [
        {
          "code": "ventas = [5, 5]\ntotal = 0\nfor v in ventas:\n    total += v\nprint(total)",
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
              "text": "0"
            }
          ],
          "correctId": "b",
          "feedback": "0 + 5 + 5 = 10."
        },
        {
          "code": "ventas = []\ntotal = 0\nfor v in ventas:\n    total += v\nprint(total)",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "Error"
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
          "feedback": "Sin elementos no hay vueltas: total queda en 0."
        }
      ],
      "takeaway": "Acumulador fuera del bucle + += dentro: el script suma lo repetitivo sin equivocarse.",
      "connect": "Mismo esqueleto que range en N2.1: cambiar la lista cambia el trabajo, no la receta."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "ventas = [10, 20, 30]\ntotal = 0\nfor v in ventas:\n    total += v\nprint(f\"total:{total}\")",
    "verifyScript": "ventas = [10, 20, 30]\ntotal = 0\nfor v in ventas:\n    total += v\nprint(f\"total:{total}\")",
    "expectedOutcome": "total:60",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "total:6",
        "note": "Suma solo el último dígito"
      },
      {
        "id": "b",
        "code": "total:60",
        "note": "10 + 20 + 30"
      },
      {
        "id": "c",
        "code": "total:100",
        "note": "Suma de más"
      },
      {
        "id": "d",
        "code": "total:30",
        "note": "Solo la última venta"
      }
    ],
    "hint1": "Suma en orden: 0 + 10 + 20 + 30.",
    "hint2": "El acumulador termina en 60. Por eso imprime total:60.",
    "explain": "El bucle acumula 10, luego 20, luego 30 sobre el total en 0: termina en 60. El script imprime total:60."
  },
  {
    "id": "n5-3",
    "shortLabel": "5.3 Copias programadas",
    "tag": "5.3 · Scripts: el paso de range",
    "title": "Copias cada 6 horas",
    "context": "Un script de respaldo debe correr a las horas 0, 6, 12 y 18. Cuenta las copias con `range`. ¿Qué imprime?",
    "lesson": {
      "idea": "`range(inicio, fin, paso)` salta de a poco: aquí entrega **0, 6, 12, 18**. El script de respaldo corre 4 veces, no 24.",
      "example": [
        "for hora in range(0, 24, 6):",
        "    print(hora)  # 0 6 12 18"
      ],
      "why": "Programar tareas es decidir el paso: cada 6 horas, no cada hora. Range lo expresa en una línea.",
      "pitfall": "Ojo: el fin (24) nunca entra, igual que en N2.1. Por eso son 4 copias y no 5.",
      "frames": [
        {
          "label": "range",
          "value": "0, 6, 12, 18"
        },
        {
          "label": "vueltas",
          "value": "4"
        },
        {
          "label": "salida",
          "value": "copias:4"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "range",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "vueltas",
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
          "line": "copias = 0",
          "notes": [
            "Contador de copias en **0**."
          ]
        },
        {
          "line": "for hora in range(0, 24, 6):",
          "notes": [
            "`range(0, 24, 6)`: **0, 6, 12, 18** (el 24 queda fuera)."
          ]
        },
        {
          "line": "    copias += 1",
          "notes": [
            "Cuatro vueltas: copias llega a **4**."
          ]
        },
        {
          "line": "print(f\"copias:{copias}\")",
          "notes": [
            "Imprime **`copias:4`**."
          ]
        }
      ],
      "tempExample": {
        "code": "copias = 0\nfor hora in range(0, 12, 6):\n    copias += 1\nprint(f\"copias:{copias}\")",
        "notes": [
          "Ahora el fin es **12**: solo 0 y 6.",
          "Resultado: **`copias:2`**."
        ],
        "question": "¿Y range(0, 24, 12)?",
        "answer": "**copias:2** (0 y 12)."
      },
      "check": {
        "prompt": "¿Cuántas veces corre `range(0, 24, 6)`?",
        "options": [
          {
            "id": "a",
            "text": "24 veces"
          },
          {
            "id": "b",
            "text": "6 veces"
          },
          {
            "id": "c",
            "text": "4 veces"
          }
        ],
        "correctId": "c",
        "right": "0, 6, 12, 18: cuatro valores.",
        "wrong": "El paso salta de 6 en 6 y el 24 no entra."
      },
      "practice": [
        {
          "code": "copias = 0\nfor hora in range(0, 12, 6):\n    copias += 1\nprint(copias)",
          "prompt": "¿Cuántas copias?",
          "options": [
            {
              "id": "a",
              "text": "2"
            },
            {
              "id": "b",
              "text": "12"
            },
            {
              "id": "c",
              "text": "6"
            }
          ],
          "correctId": "a",
          "feedback": "Solo 0 y 6: dos vueltas."
        },
        {
          "code": "copias = 0\nfor hora in range(24):\n    copias += 1\nprint(copias)",
          "prompt": "¿Cuántas copias?",
          "options": [
            {
              "id": "a",
              "text": "24"
            },
            {
              "id": "b",
              "text": "6"
            },
            {
              "id": "c",
              "text": "4"
            }
          ],
          "correctId": "a",
          "feedback": "range(24) es 0..23: veinticuatro vueltas."
        }
      ],
      "takeaway": "range(a, b, paso) programa el ritmo: inicio, fin exclusivo y salto en una sola línea.",
      "connect": "Vuelve al range de N2.1 con el tercer número: el paso que allí solo se mencionó."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "copias = 0\nfor hora in range(0, 24, 6):\n    copias += 1\nprint(f\"copias:{copias}\")",
    "verifyScript": "copias = 0\nfor hora in range(0, 24, 6):\n    copias += 1\nprint(f\"copias:{copias}\")",
    "expectedOutcome": "copias:4",
    "expectedOptionId": "c",
    "options": [
      {
        "id": "a",
        "code": "copias:24",
        "note": "Una por cada hora"
      },
      {
        "id": "b",
        "code": "copias:6",
        "note": "El paso, no las vueltas"
      },
      {
        "id": "c",
        "code": "copias:4",
        "note": "0, 6, 12 y 18"
      },
      {
        "id": "d",
        "code": "copias:3",
        "note": "Sin contar la inicial"
      }
    ],
    "hint1": "Enumera los valores: 0, 6, 12, 18... ¿y luego?",
    "hint2": "El 24 queda fuera (fin exclusivo): son 4 copias, no 5 ni 24.",
    "explain": "range(0, 24, 6) entrega 0, 6, 12 y 18: cuatro vueltas. El contador termina en copias:4."
  },
  {
    "id": "n5-4",
    "shortLabel": "5.4 Boss",
    "tag": "5.4 · Boss: el script que nunca rompe",
    "title": "Inventario con respaldo",
    "isBoss": true,
    "context": "Tu script de inventario consulta productos que quizá no existen. El agente usó `get` con respaldo 0. ¿Qué imprime al final?",
    "lesson": {
      "idea": "El script maduro combina todo: función + diccionario + **`get` con respaldo** para lo que no existe. Nunca rompe por un producto ausente.",
      "example": [
        "stock = {\"cuadernos\": 5}",
        "stock.get(\"borradores\", 0)  # 0, sin error",
        "stock[\"borradores\"]          # KeyError"
      ],
      "why": "Un script que corre solo debe sobrevivir a los datos reales: ausentes incluidos.",
      "pitfall": "Ojo: con `stock[\"borradores\"]` directo, este mismo script moriría con KeyError (reto 3.2).",
      "frames": [
        {
          "label": "existe",
          "value": "cuadernos -> 5"
        },
        {
          "label": "no existe",
          "value": "borradores -> 0 (respaldo)"
        },
        {
          "label": "asserts",
          "value": "2/2 en verde"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "existe",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "no existe",
          "icon": "hash"
        },
        {
          "line": 6,
          "caption": "asserts",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "def inventario(nombre):",
          "notes": [
            "Define el inventario: busca en `stock` con **get**."
          ]
        },
        {
          "line": "    stock = {\"cuadernos\": 5, \"lapices\": 9}",
          "notes": [
            "Lee esta línea con calma antes de apostar."
          ]
        },
        {
          "line": "    return stock.get(nombre, 0)",
          "notes": [
            "Producto ausente → respaldo **0**, sin error."
          ]
        },
        {
          "line": "assert inventario(\"cuadernos\") == 5",
          "notes": [
            "cuadernos da **5**: primer assert en verde."
          ]
        },
        {
          "line": "assert inventario(\"borradores\") == 0",
          "notes": [
            "borradores no existe → **0**: segundo assert en verde."
          ]
        },
        {
          "line": "print(\"inventario OK\")",
          "notes": [
            "Imprime **`inventario OK`**."
          ]
        }
      ],
      "tempExample": {
        "code": "def inventario(nombre):\n    stock = {\"cuadernos\": 5}\n    return stock.get(nombre, 7)\n\nprint(inventario(\"borradores\"))",
        "notes": [
          "Cambia el respaldo a **7**.",
          "Resultado: **`7`**."
        ],
        "question": "¿Y con stock[\"borradores\"]?",
        "answer": "**KeyError**: sin respaldo no hay red."
      },
      "check": {
        "prompt": "¿Qué hace `get(nombre, 0)` cuando el producto no existe?",
        "options": [
          {
            "id": "a",
            "text": "Lanza KeyError"
          },
          {
            "id": "b",
            "text": "Entrega 0 sin romperse"
          },
          {
            "id": "c",
            "text": "Entrega None siempre"
          }
        ],
        "correctId": "b",
        "right": "El respaldo 0 es la red de seguridad.",
        "wrong": "get con respaldo nunca rompe por clave ausente."
      },
      "practice": [
        {
          "code": "def inventario(nombre):\n    stock = {\"cuadernos\": 5}\n    return stock.get(nombre, 0)\n\nprint(inventario(\"cuadernos\"))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "5"
            },
            {
              "id": "b",
              "text": "0"
            },
            {
              "id": "c",
              "text": "KeyError"
            }
          ],
          "correctId": "a",
          "feedback": "cuadernos existe con stock 5."
        },
        {
          "code": "stock = {\"cuadernos\": 5}\nprint(stock[\"lapices\"])",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "0"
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
          "correctId": "b",
          "feedback": "Acceso directo sin la clave: KeyError."
        }
      ],
      "takeaway": "Boss: script = función + get con respaldo + asserts. Sobrevive a lo ausente y lo demuestra.",
      "connect": "Cierra N5 juntando la agenda de N1.1 con los asserts de N4: tu primera herramienta real."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "def inventario(nombre):\n    stock = {\"cuadernos\": 5, \"lapices\": 9}\n    return stock.get(nombre, 0)\n\nassert inventario(\"cuadernos\") == 5\nassert inventario(\"borradores\") == 0\nprint(\"inventario OK\")",
    "verifyScript": "def inventario(nombre):\n    stock = {\"cuadernos\": 5, \"lapices\": 9}\n    return stock.get(nombre, 0)\n\nassert inventario(\"cuadernos\") == 5\nassert inventario(\"borradores\") == 0\nprint(\"inventario OK\")",
    "expectedOutcome": "inventario OK",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "KeyError",
        "note": "Falla al buscar borradores"
      },
      {
        "id": "b",
        "code": "inventario OK",
        "note": "Ambos asserts pasan"
      },
      {
        "id": "c",
        "code": "5",
        "note": "Imprime el stock"
      },
      {
        "id": "d",
        "code": "None",
        "note": "No imprime nada"
      }
    ],
    "hint1": "«borradores» no está en stock. ¿Rompe o entrega el respaldo?",
    "hint2": "get entrega 0 sin romperse: el segundo assert pasa y se imprime «inventario OK».",
    "explain": "cuadernos devuelve 5 y borradores devuelve el respaldo 0 gracias a get: los dos asserts pasan y se imprime inventario OK.",
    "bossFixTitle": "Versión corregida",
    "bossFixCode": "def inventario(nombre):\n    stock = {\"cuadernos\": 5, \"lapices\": 9}\n    return stock.get(nombre, 0)"
  }
];
