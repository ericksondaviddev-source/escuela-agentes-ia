// Boss Final — Tu skill verificada · contenido editable (ED-Dev)
export const LEVEL_6_CHALLENGES = [
  {
    "id": "boss-1",
    "shortLabel": "B.1 La skill",
    "tag": "Boss · La skill verificada I",
    "title": "Tu primera skill: promedio",
    "context": "Juntas todo: una función pequeña, un assert desde la spec y evidencia impresa. ¿Qué imprime?",
    "lesson": {
      "idea": "Una **skill verificada** es una función pequeña con su contrato probado: el assert comprueba la promesa y el print deja la evidencia.",
      "example": [
        "# Skill: promedio(nums) -> número",
        "assert promedio([10, 20]) == 15",
        "print(\"evidencia: OK\")"
      ],
      "why": "Publicar código sin assert es publicar una promesa. Con assert, es publicar una prueba.",
      "pitfall": "Ojo: `60 / 3` da `20.0`, y `20.0 == 20` es True. El assert compara valores, no tipos.",
      "frames": [
        {
          "label": "spec",
          "value": "promedio = suma / cantidad"
        },
        {
          "label": "assert",
          "value": "promedio 20 ✓"
        },
        {
          "label": "evidencia",
          "value": "skill OK"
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
          "caption": "assert",
          "icon": "hash"
        },
        {
          "line": 4,
          "caption": "evidencia",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "def promedio(nums):",
          "notes": [
            "La skill: promedia una lista de números."
          ]
        },
        {
          "line": "    return sum(nums) / len(nums)",
          "notes": [
            "Suma y divide entre **cuántos** hay."
          ]
        },
        {
          "line": "assert promedio([10, 20, 30]) == 20",
          "notes": [
            "(10+20+30)/3 = **20.0** → assert en verde."
          ]
        },
        {
          "line": "print(\"skill OK\")",
          "notes": [
            "Imprime la evidencia: **`skill OK`**."
          ]
        }
      ],
      "tempExample": {
        "code": "def promedio(nums):\n    return sum(nums) / len(nums)\n\nassert promedio([10, 20]) == 99\nprint(\"skill OK\")",
        "notes": [
          "El promedio real es **15.0**, no 99.",
          "El assert **`AssertionError`** frena todo."
        ],
        "question": "¿Saldría «skill OK»?",
        "answer": "**No**: sin assert en verde no hay evidencia."
      },
      "check": {
        "prompt": "¿Qué convierte una función en una skill verificada?",
        "options": [
          {
            "id": "a",
            "text": "Que sea larga"
          },
          {
            "id": "b",
            "text": "Su assert en verde desde la spec"
          },
          {
            "id": "c",
            "text": "Que el autor la apruebe"
          }
        ],
        "correctId": "b",
        "right": "Contrato + assert + evidencia impresa.",
        "wrong": "La aprobación sin prueba es solo una opinión."
      },
      "practice": [
        {
          "code": "def promedio(nums):\n    return sum(nums) / len(nums)\n\nprint(promedio([10, 20]))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "30"
            },
            {
              "id": "b",
              "text": "15.0"
            },
            {
              "id": "c",
              "text": "None"
            }
          ],
          "correctId": "b",
          "feedback": "30 ÷ 2 = 15.0."
        },
        {
          "code": "def promedio(nums):\n    return sum(nums) / len(nums)\n\nassert promedio([10, 20]) == 99\nprint(\"OK\")",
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
              "text": "15.0"
            }
          ],
          "correctId": "b",
          "feedback": "15.0 no es 99: el assert frena con AssertionError."
        }
      ],
      "takeaway": "Skill verificada = spec + función + assert en verde + evidencia impresa.",
      "connect": "Es el ciclo de N4 completo en 5 líneas: el portafolio mínimo publicable."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "def promedio(nums):\n    return sum(nums) / len(nums)\n\nassert promedio([10, 20, 30]) == 20\nprint(\"skill OK\")",
    "verifyScript": "def promedio(nums):\n    return sum(nums) / len(nums)\n\nassert promedio([10, 20, 30]) == 20\nprint(\"skill OK\")",
    "expectedOutcome": "skill OK",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "AssertionError",
        "note": "El assert no se cumple"
      },
      {
        "id": "b",
        "code": "skill OK",
        "note": "El assert pasa y se imprime"
      },
      {
        "id": "c",
        "code": "20",
        "note": "Imprime el promedio"
      },
      {
        "id": "d",
        "code": "None",
        "note": "No imprime nada"
      }
    ],
    "hint1": "Calcula: (10 + 20 + 30) ÷ 3. ¿Cuánto da y qué afirma el assert?",
    "hint2": "Da 20.0, y 20.0 == 20 es True: el assert pasa y se imprime «skill OK».",
    "explain": "El promedio es 20.0, igual a 20, así que el assert pasa y el script imprime su evidencia: skill OK."
  },
  {
    "id": "boss-2",
    "shortLabel": "B.2 Caza el typo",
    "tag": "Boss · La skill verificada II",
    "title": "El typo que delata al agente",
    "context": "Otra skill ajena promete saludar a cualquiera. El agente escribió `nombree` con doble e. ¿Qué hace Python?",
    "lesson": {
      "idea": "El parámetro se llama **`nombre`**; el cuerpo busca **`nombree`**. Ese nombre no existe en ningún lado: `NameError` (tu reto 3.1 en vivo).",
      "example": [
        "def saluda(nombre):",
        "    return \"Hola, \" + nombre  # bien",
        "saluda(\"Ana\")  # \"Hola, Ana\""
      ],
      "why": "Auditar skills ajenas es leer cada nombre contra su definición: el typo de una letra es el bug más común.",
      "pitfall": "Ojo: Python no se da cuenta «a qué te referías». Nombre distinto = nombre inexistente.",
      "frames": [
        {
          "label": "definido",
          "value": "nombre (parámetro)"
        },
        {
          "label": "usado",
          "value": "nombree (typo)"
        },
        {
          "label": "resultado",
          "value": "NameError"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "definido",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "usado",
          "icon": "hash"
        },
        {
          "line": 3,
          "caption": "resultado",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "def saluda(nombre):",
          "notes": [
            "El parámetro se llama **`nombre`**."
          ]
        },
        {
          "line": "    return \"Hola, \" + nombree",
          "notes": [
            "El cuerpo usa **`nombree`**: otro nombre, inexistente."
          ]
        },
        {
          "line": "print(saluda(\"Ana\"))",
          "notes": [
            "Al llamarla: **`NameError`**."
          ]
        }
      ],
      "tempExample": {
        "code": "def saluda(nombre):\n    return \"Hola, \" + nombre\n\nprint(saluda(\"Ana\"))",
        "notes": [
          "Ahora coinciden los nombres.",
          "Resultado: **`Hola, Ana`**."
        ],
        "question": "¿Cuántas letras cambian el destino?",
        "answer": "**Una**: esa es la distancia entre OK y NameError."
      },
      "check": {
        "prompt": "¿Por qué Python no entiende `nombree` como `nombre`?",
        "options": [
          {
            "id": "a",
            "text": "Porque es estricto con los nombres"
          },
          {
            "id": "b",
            "text": "Porque le falta una librería"
          },
          {
            "id": "c",
            "text": "Porque print falla"
          }
        ],
        "correctId": "a",
        "right": "Los nombres son exactos, sin autocompletado mental.",
        "wrong": "Python busca el nombre literal; no infiere intenciones."
      },
      "practice": [
        {
          "code": "def saluda(nombre):\n    return \"Hola, \" + nombre\n\nprint(saluda(\"Ana\"))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "NameError"
            },
            {
              "id": "b",
              "text": "Hola, Ana"
            },
            {
              "id": "c",
              "text": "None"
            }
          ],
          "correctId": "b",
          "feedback": "Los nombres coinciden: saluda perfecto."
        },
        {
          "code": "nombre = \"Ana\"\nprint(nombres)",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "Ana"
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
          "feedback": "Busca `nombres` (plural): no existe."
        }
      ],
      "takeaway": "Audita nombre contra nombre: un typo de una letra es un NameError esperando turno.",
      "connect": "El mismo olfato de N3, ahora sobre skills completas: leer antes de confiar."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "def saluda(nombre):\n    return \"Hola, \" + nombree\n\nprint(saluda(\"Ana\"))",
    "verifyScript": "def saluda(nombre):\n    return \"Hola, \" + nombree\n\nprint(saluda(\"Ana\"))",
    "expectedOutcome": "NameError",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "Hola, Ana",
        "note": "Saluda perfecto"
      },
      {
        "id": "b",
        "code": "NameError",
        "note": "Usa un nombre que no existe"
      },
      {
        "id": "c",
        "code": "Hola, nombree",
        "note": "Imprime el typo"
      },
      {
        "id": "d",
        "code": "None",
        "note": "No devuelve nada"
      }
    ],
    "hint1": "Compara el parámetro con el nombre usado en el return, letra por letra.",
    "hint2": "`nombre` vs `nombree`: Python lanza NameError al no encontrar el segundo.",
    "explain": "El parámetro es `nombre` pero el cuerpo usa `nombree`, un nombre inexistente: NameError al llamar a saluda."
  },
  {
    "id": "boss-3",
    "shortLabel": "B.3 La suite cuenta",
    "tag": "Boss · La skill verificada III",
    "title": "La suite que cuenta, no opina",
    "context": "Tu skill incluye una mini suite: recorre casos y cuenta los que no son pares. ¿Qué imprime?",
    "lesson": {
      "idea": "La suite **cuenta fallos** recorriendo casos (tu patrón de N2.3): cada impar sumaría 1. Aquí no hay ninguno.",
      "example": [
        "casos = [2, 4, 7]  # el 7 es impar",
        "fallos quedaría en 1"
      ],
      "why": "Un número de fallos en la salida es evidencia auditable; «parece que pasa» no lo es.",
      "pitfall": "Ojo: `n % 2 != 0` pregunta «¿sobra resto al dividir entre 2?» Solo los impares responden sí.",
      "frames": [
        {
          "label": "casos",
          "value": "2 · 4 · 6"
        },
        {
          "label": "impares",
          "value": "ninguno"
        },
        {
          "label": "salida",
          "value": "fallos:0"
        }
      ],
      "steps": [
        {
          "line": 0,
          "caption": "casos",
          "icon": "archive"
        },
        {
          "line": 1,
          "caption": "impares",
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
          "line": "casos = [2, 4, 6]",
          "notes": [
            "Tres casos, **todos pares**."
          ]
        },
        {
          "line": "fallos = 0",
          "notes": [
            "Contador de fallos en **0**."
          ]
        },
        {
          "line": "for n in casos:",
          "notes": [
            "Lee esta línea con calma antes de apostar."
          ]
        },
        {
          "line": "    if n % 2 != 0:",
          "notes": [
            "Pregunta: ¿es **impar**?"
          ]
        },
        {
          "line": "        fallos += 1",
          "notes": [
            "Ninguno lo es: el contador no se mueve."
          ]
        },
        {
          "line": "print(f\"fallos:{fallos}\")",
          "notes": [
            "Imprime **`fallos:0`**."
          ]
        }
      ],
      "tempExample": {
        "code": "casos = [2, 4, 7]\nfallos = 0\nfor n in casos:\n    if n % 2 != 0:\n        fallos += 1\nprint(f\"fallos:{fallos}\")",
        "notes": [
          "El **7** sí es impar: suma 1.",
          "Resultado: **`fallos:1`**."
        ],
        "question": "¿La suite sigue en verde?",
        "answer": "**No**: fallos:1 delata el caso roto."
      },
      "check": {
        "prompt": "¿Qué significa `fallos:0` en la salida?",
        "options": [
          {
            "id": "a",
            "text": "Que no corrió nada"
          },
          {
            "id": "b",
            "text": "Que ningún caso falló"
          },
          {
            "id": "c",
            "text": "Que falta la suite"
          }
        ],
        "correctId": "b",
        "right": "Cero fallos contados en todos los casos.",
        "wrong": "0 es el número más informativo: la suite corrió y nada falló."
      },
      "practice": [
        {
          "code": "casos = [1, 3]\nfallos = 0\nfor n in casos:\n    if n % 2 != 0:\n        fallos += 1\nprint(fallos)",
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
              "text": "2"
            }
          ],
          "correctId": "c",
          "feedback": "Los dos son impares: fallos = 2."
        },
        {
          "code": "casos = []\nfallos = 0\nfor n in casos:\n    if n % 2 != 0:\n        fallos += 1\nprint(fallos)",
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
          "feedback": "Sin casos no hay fallos: imprime 0 en silencio."
        }
      ],
      "takeaway": "La suite publica su número: fallos:N. Cero es evidencia, no silencio.",
      "connect": "N2.3 te enseñó a contar; aquí el conteo es la firma de tu skill."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "casos = [2, 4, 6]\nfallos = 0\nfor n in casos:\n    if n % 2 != 0:\n        fallos += 1\nprint(f\"fallos:{fallos}\")",
    "verifyScript": "casos = [2, 4, 6]\nfallos = 0\nfor n in casos:\n    if n % 2 != 0:\n        fallos += 1\nprint(f\"fallos:{fallos}\")",
    "expectedOutcome": "fallos:0",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "fallos:3",
        "note": "Cuenta todos los casos"
      },
      {
        "id": "b",
        "code": "fallos:0",
        "note": "Ningún caso es impar"
      },
      {
        "id": "c",
        "code": "fallos:1",
        "note": "Uno se escapa"
      },
      {
        "id": "d",
        "code": "fallos:6",
        "note": "Suma los valores"
      }
    ],
    "hint1": "Revisa cada caso: ¿alguno deja resto al dividir entre 2?",
    "hint2": "2, 4 y 6 son pares: ninguno suma. fallos queda en 0.",
    "explain": "Ningún caso es impar, así que el contador nunca sube: la salida es fallos:0. La suite está en verde."
  },
  {
    "id": "boss-4",
    "shortLabel": "B.4 Boss Final",
    "tag": "Boss · La skill verificada IV",
    "title": "La guardia que cierra el curso",
    "isBoss": true,
    "context": "La skill final de `primero` promete: «vacía devuelve None». Esta versión trae la guardia. ¿Qué imprime?",
    "lesson": {
      "idea": "La skill completa junta todo el curso: **spec con borde** (vacía → None), **guardia** antes del riesgo, y **asserts** como evidencia. Por eso pasa.",
      "example": [
        "# Spec: primero([]) es None; primero([7]) es 7",
        "def primero(nums):",
        "    if not nums: return None",
        "    return nums[0]"
      ],
      "why": "Comparada con N2.4 (sin guardia, IndexError), esta versión demuestra la diferencia entre código que «anda» y código verificado.",
      "pitfall": "Ojo: la guardia va ANTES de `nums[0]`. Después sería inútil: el IndexError ya habría explotado.",
      "frames": [
        {
          "label": "spec",
          "value": "[] -> None"
        },
        {
          "label": "guardia",
          "value": "if not nums: return None"
        },
        {
          "label": "asserts",
          "value": "3/3 en verde"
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
          "caption": "guardia",
          "icon": "hash"
        },
        {
          "line": 8,
          "caption": "asserts",
          "icon": "terminal"
        }
      ],
      "walkthrough": [
        {
          "line": "def primero(nums):",
          "notes": [
            "Lee esta línea con calma antes de apostar."
          ]
        },
        {
          "line": "    if not nums:",
          "notes": [
            "La guardia atiende el **borde vacío** antes que nada."
          ]
        },
        {
          "line": "        return None",
          "notes": [
            "Lee esta línea con calma antes de apostar."
          ]
        },
        {
          "line": "    return nums[0]",
          "notes": [
            "Con `[7]` no entra la guardia: devuelve **7**."
          ]
        },
        {
          "line": "assert primero([]) is None",
          "notes": [
            "`primero([]) is None`: **verde** gracias a la guardia."
          ]
        },
        {
          "line": "assert primero([7]) == 7",
          "notes": [
            "Lee esta línea con calma antes de apostar."
          ]
        },
        {
          "line": "assert primero([1, 2]) == 1",
          "notes": [
            "[`1, 2`] devuelve su primero: **1**, verde."
          ]
        },
        {
          "line": "print(\"skill verificada\")",
          "notes": [
            "Imprime **`skill verificada`**."
          ]
        }
      ],
      "tempExample": {
        "code": "def primero(nums):\n    return nums[0]\n\nassert primero([]) is None\nprint(\"skill verificada\")",
        "notes": [
          "Sin guardia, `[][0]` explota.",
          "Resultado: **`IndexError`** (tu N2.4)."
        ],
        "question": "¿Qué cambió entre N2.4 y aquí?",
        "answer": "**La guardia**: dos líneas que convierten un crash en contrato."
      },
      "check": {
        "prompt": "¿Qué separa a esta skill de la versión de N2.4?",
        "options": [
          {
            "id": "a",
            "text": "El nombre de la función"
          },
          {
            "id": "b",
            "text": "La guardia del caso vacío"
          },
          {
            "id": "c",
            "text": "El print final"
          }
        ],
        "correctId": "b",
        "right": "La guardia convierte el borde en contrato cumplido.",
        "wrong": "Mismo esqueleto, distinta ingeniería: la guardia es la diferencia."
      },
      "practice": [
        {
          "code": "def primero(nums):\n    if not nums:\n        return None\n    return nums[0]\n\nprint(primero([]))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "IndexError"
            },
            {
              "id": "b",
              "text": "None"
            },
            {
              "id": "c",
              "text": "0"
            }
          ],
          "correctId": "b",
          "feedback": "La guardia devuelve None antes de tocar nums[0]."
        },
        {
          "code": "def primero(nums):\n    return nums[0]\n\nprint(primero([9]))",
          "prompt": "¿Qué imprime?",
          "options": [
            {
              "id": "a",
              "text": "9"
            },
            {
              "id": "b",
              "text": "None"
            },
            {
              "id": "c",
              "text": "IndexError"
            }
          ],
          "correctId": "a",
          "feedback": "Con un elemento sí hay posición 0: imprime 9."
        }
      ],
      "takeaway": "Boss final: spec con borde + guardia + asserts + evidencia. Eso es una skill verificada.",
      "connect": "Del primer `get` con respaldo a esta guardia: todo el curso es aprender a atender lo inesperado."
    },
    "prompt": "¿Qué salida exacta imprimirá Python?",
    "code": "def primero(nums):\n    if not nums:\n        return None\n    return nums[0]\n\nassert primero([]) is None\nassert primero([7]) == 7\nassert primero([1, 2]) == 1\nprint(\"skill verificada\")",
    "verifyScript": "def primero(nums):\n    if not nums:\n        return None\n    return nums[0]\n\nassert primero([]) is None\nassert primero([7]) == 7\nassert primero([1, 2]) == 1\nprint(\"skill verificada\")",
    "expectedOutcome": "skill verificada",
    "expectedOptionId": "b",
    "options": [
      {
        "id": "a",
        "code": "IndexError",
        "note": "Falla en el primer assert"
      },
      {
        "id": "b",
        "code": "skill verificada",
        "note": "Los 3 asserts pasan"
      },
      {
        "id": "c",
        "code": "0",
        "note": "Devuelve cero con vacío"
      },
      {
        "id": "d",
        "code": "None",
        "note": "No imprime nada"
      }
    ],
    "hint1": "El primer assert pide None con la lista vacía. ¿Quién lo entrega sin romper?",
    "hint2": "La guardia `if not nums: return None` sale antes de nums[0]. Los 3 asserts pasan.",
    "explain": "La guardia devuelve None para la lista vacía y nums[0] atiende el resto: los 3 asserts pasan y se imprime «skill verificada».",
    "bossFixTitle": "Versión corregida",
    "bossFixCode": "# Tu skill verificada (versión publicable)\n# Spec: primero([]) -> None · primero([x,...]) -> x\ndef primero(nums):\n    if not nums:\n        return None\n    return nums[0]"
  }
];
