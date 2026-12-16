// Nivel 02 · Bucles que prueban — contenido editable (ED-Dev)
// 2 bucles (for/range, while) + 2 tests (contar fallos, Boss con asserts).
// Estructura del microcurso por reto:
//   🟢 idea → 🔍 walkthrough (código paso a paso) → 💡 tempExample → ✅ check → Úsalo → Regla

export const LEVEL_2_CHALLENGES = [
  {
    id: 'n2-1',
    shortLabel: '2.1 For',
    tag: '2.1 · for y range',
    title: 'Cuenta hasta donde digas',
    context:
      'Un agente escribió este acumulador. Tú decides cuántos números entran antes de apostar.',
    lesson: {
      idea:
        'Un `for` recorre lo que le des. `range(a, b)` entrega desde `a` hasta justo **antes** de `b`.',
      example: ['total = 0', 'for i in range(1, 4):', '    total += i', '# da 6'],
      steps: [
        { line: 0, caption: 'Contador en 0', icon: 'hash' },
        { line: 1, caption: 'range(1,4) → 1, 2, 3', icon: 'corner-down-left' },
        { line: 2, caption: 'Suma cada vuelta', icon: 'plus' },
        { line: 3, caption: 'total:6', icon: 'terminal' },
      ],
      why:
        'El número final depende de si el último valor entra o no: ahí se pierde o se gana el test.',
      pitfall: 'Ojo: el segundo número de `range` **nunca** entra.',
      frames: [
        { label: 'range(1,4)', value: '1 · 2 · 3' },
        { label: 'total', value: '0 → 6' },
        { label: 'salida', value: 'total:6' },
      ],
      walkthrough: [
        {
          line: 'total = 0',
          notes: ['Crea un contador en **0**.'],
        },
        {
          line: 'for i in range(1, 4):',
          notes: [
            '`range(1, 4)` entrega **1, 2 y 3**: el 4 se queda fuera.',
            '`i` toma cada uno en cada vuelta.',
          ],
        },
        {
          line: '    total += i',
          notes: ['Suma: 0+1=1, 1+2=3, 3+3=**6**.'],
        },
        {
          line: 'print(f"total:{total}")',
          notes: ['El bucle ya terminó.', '**Resultado en pantalla: `total:6`**'],
        },
      ],
      tempExample: {
        code: 'total = 0\nfor i in range(0, 5, 2):\n    total += i\nprint(f"total:{total}")',
        notes: [
          'El tercer número es el **paso**: salta de 2 en 2 → 0, 2, 4.',
          'Resultado: **`total:6`**.',
        ],
        question: '¿Cuántas veces corre `for i in range(3)`?',
        answer: '**3 veces**: `range(3)` es `0, 1, 2`.',
      },
      check: {
        prompt: '¿Qué números recorre for i in range(1, 4)?',
        options: [
          { id: 'a', text: '1, 2, 3 y 4' },
          { id: 'b', text: '1, 2 y 3' },
          { id: 'c', text: '2, 3 y 4' },
        ],
        correctId: 'b',
        right: 'Sí: el 4 se queda fuera, range para antes.',
        wrong: 'range(a, b) incluye a y excluye b: son 1, 2 y 3.',
      },
      practice: [
        {
          code: 'for i in range(3):\n    print(i)',
          prompt: '¿Cuántas veces imprime?',
          options: [
            { id: 'a', text: '2 veces' },
            { id: 'b', text: '3 veces' },
            { id: 'c', text: '4 veces' },
          ],
          correctId: 'b',
          feedback: 'range(3) es 0, 1 y 2: tres vueltas.',
        },
        {
          code: 'lista = list(range(2, 5))',
          prompt: '¿Qué contiene lista?',
          options: [
            { id: 'a', text: '[2, 3, 4]' },
            { id: 'b', text: '[2, 3, 4, 5]' },
            { id: 'c', text: '[1, 2, 3, 4]' },
          ],
          correctId: 'a',
          feedback: 'Empieza en 2 y para antes del 5.',
        },
      ],
      takeaway: 'range(a, b) empieza en a y para antes de b: el final nunca entra.',
      connect: 'Es el mismo barrido que usaremos para recorrer los casos de un test.',
    },
    prompt: '¿Qué salida exacta imprimirá Python?',
    code: ['total = 0', 'for i in range(1, 4):', '    total += i', 'print(f"total:{total}")'].join('\n'),
    verifyScript: ['total = 0', 'for i in range(1, 4):', '    total += i', 'print(f"total:{total}")'].join('\n'),
    expectedOutcome: 'total:6',
    expectedOptionId: 'a',
    options: [
      { id: 'a', code: 'total:6', note: 'Suma 1 + 2 + 3' },
      { id: 'b', code: 'total:10', note: 'Suma hasta el 4' },
      { id: 'c', code: 'total:9', note: 'Incluye el 4 dos veces' },
      { id: 'd', code: 'total:3', note: 'Solo la última vuelta' },
    ],
    hint1: '`range(1, 4)` entrega 1, 2 y 3: el 4 se queda fuera.',
    hint2: '`total` arranca en 0 y suma 1, luego 2, luego 3 → 6.',
    explain: '`range(a, b)` incluye `a` y excluye `b`; por eso el total es 6 y no 10.',
  },

  {
    id: 'n2-2',
    shortLabel: '2.2 While',
    tag: '2.2 · while',
    title: 'El contador que decide cuándo parar',
    context:
      'Mismo contador, otra forma de repetir. Aquí la condición es la que manda sobre el final.',
    lesson: {
      idea:
        'Un `while` repite **mientras** la condición sea verdadera. En cuanto se vuelve falsa, se para.',
      example: ['intentos = 0', 'while intentos < 3:', '    intentos += 1', '# da 3'],
      steps: [
        { line: 0, caption: 'Contador en 0', icon: 'hash' },
        { line: 1, caption: 'Se repite mientras sea cierto', icon: 'rotate-ccw' },
        { line: 2, caption: 'Sube de 1 en 1', icon: 'plus' },
        { line: 3, caption: 'intentos:3', icon: 'terminal' },
      ],
      why:
        'En un test, la condición de parada es lo que evita que el programa se quede girando para siempre.',
      pitfall: 'Ojo: si olvidas actualizar el contador, el `while` **nunca** termina.',
      frames: [
        { label: 'condición', value: 'intentos < 3' },
        { label: 'vueltas', value: '3' },
        { label: 'salida', value: 'intentos:3' },
      ],
      walkthrough: [
        {
          line: 'intentos = 0',
          notes: ['Lleva la cuenta en **0**.'],
        },
        {
          line: 'while intentos < 3:',
          notes: [
            'Comprueba **antes** de cada vuelta.',
            'Entra con 0, con 1 y con 2 (las tres veces `es < 3`).',
          ],
        },
        {
          line: '    intentos += 1',
          notes: ['Sube de 1 en 1: 1, luego 2, luego **3**.'],
        },
        {
          line: 'print(f"intentos:{intentos}")',
          notes: [
            'Con `intentos = 3` la condición `3 < 3` ya es falsa: el bucle para.',
            '**Resultado en pantalla: `intentos:3`**',
          ],
        },
      ],
      tempExample: {
        code: 'intentos = 0\nwhile intentos < 5:\n    intentos += 2\nprint(f"intentos:{intentos}")',
        notes: [
          'Salta de 2 en 2: 0 → 2 → 4 → 6.',
          'Para cuando `6 < 5` ya es falso.',
          'Resultado: **`intentos:6`**.',
        ],
        question: '¿Qué pasaría si olvidaras `intentos += 1`?',
        answer: '**Bucle infinito**: `intentos` nunca llegaría a 3 y el programa no terminaría.',
      },
      check: {
        prompt: 'Con intentos = 0 y condición intentos < 3, ¿cuántas veces corre el bucle?',
        options: [
          { id: 'a', text: '2 veces' },
          { id: 'b', text: '3 veces' },
          { id: 'c', text: '4 veces' },
        ],
        correctId: 'b',
        right: 'Sí: entra con 0, 1 y 2, y sale cuando llega a 3.',
        wrong: 'La condición se revisa al inicio: corre con 0, 1 y 2 (3 veces).',
      },
      practice: [
        {
          code: 'n = 5\nwhile n > 0:\n    n -= 1',
          prompt: '¿Cuántas veces corre?',
          options: [
            { id: 'a', text: '4 veces' },
            { id: 'b', text: '5 veces' },
            { id: 'c', text: '6 veces' },
          ],
          correctId: 'b',
          feedback: 'Pasa por 5, 4, 3, 2 y 1: cinco vueltas.',
        },
        {
          code: 'while True:\n    print("voy")\n    break',
          prompt: '¿Qué hace el break?',
          options: [
            { id: 'a', text: 'Sale del bucle ahí mismo' },
            { id: 'b', text: 'Reinicia el contador' },
            { id: 'c', text: 'Nada: True nunca cambia' },
          ],
          correctId: 'a',
          feedback: 'break corta el while aunque la condición siga siendo cierta.',
        },
      ],
      takeaway: 'while condición se repite hasta que la condición se vuelve falsa; si no la cambias, no para.',
      connect: 'Un while sin actualizar es un bucle infinito: el test que jamás termina.',
    },
    prompt: '¿Qué salida exacta imprimirá Python?',
    code: ['intentos = 0', 'while intentos < 3:', '    intentos += 1', 'print(f"intentos:{intentos}")'].join('\n'),
    verifyScript: ['intentos = 0', 'while intentos < 3:', '    intentos += 1', 'print(f"intentos:{intentos}")'].join('\n'),
    expectedOutcome: 'intentos:3',
    expectedOptionId: 'a',
    options: [
      { id: 'a', code: 'intentos:3', note: 'Se para cuando la condición es falsa' },
      { id: 'b', code: 'intentos:2', note: 'Cuenta solo las vueltas completas' },
      { id: 'c', code: 'intentos:4', note: 'Suma una vez más antes de salir' },
      { id: 'd', code: 'intentos:0', note: 'El while nunca entra' },
    ],
    hint1: 'La condición se revisa **antes** de cada vuelta: entra con 0, 1 y 2.',
    hint2: 'Sale cuando `intentos` vale 3, porque `3 < 3` ya es falso.',
    explain: '`while` comprueba al inicio: corre 3 veces y termina con `intentos` en 3.',
  },

  {
    id: 'n2-3',
    shortLabel: '2.3 Cuenta',
    tag: '2.3 · contar fallos',
    title: 'El test cuenta, no adivina',
    context:
      'El agente dice «probado». Tú haces que el propio programa recorra los casos y cuente los fallos.',
    lesson: {
      idea:
        'En vez de mirar y creer, el programa **recorre los casos** y suma 1 cada vez que uno no cumple.',
      example: ['casos = [0, -2, 5]', 'fallos = 0', 'for c in casos:', '# los 3 cumplen → 0'],
      steps: [
        { line: 0, caption: 'Casos borde', icon: 'search' },
        { line: 1, caption: 'Contador en 0', icon: 'hash' },
        { line: 2, caption: 'Recorre los casos', icon: 'corner-down-left' },
        { line: 3, caption: 'fallos:0', icon: 'check-circle-2' },
      ],
      why:
        'Un número de fallos es una prueba; una impresión de «todo bien» es solo una opinión.',
      pitfall: 'Ojo: contar **casos** no es lo mismo que contar **fallos**.',
      frames: [
        { label: 'casos', value: '3' },
        { label: 'fallos', value: '0' },
        { label: 'salida', value: 'fallos:0' },
      ],
      walkthrough: [
        {
          line: 'def cuadrado(n): return n * n',
          notes: ['La función que estamos revisando.'],
        },
        {
          line: 'casos = [0, -2, 5]',
          notes: ['Los **casos borde**: cero, negativo y normal.'],
        },
        {
          line: 'fallos = 0',
          notes: ['El contador de fallos arranca en **0**.'],
        },
        {
          line: 'for c in casos:',
          notes: ['Recorre los 3 casos, uno por uno.'],
        },
        {
          line: '    if cuadrado(c) != c * c:',
          notes: ['Si el resultado **no** coincide, es un fallo.'],
        },
        {
          line: 'print(f"fallos:{fallos}")',
          notes: [
            '`cuadrado(c)` es exactamente `c * c`: los 3 coinciden.',
            '**Resultado en pantalla: `fallos:0`**',
          ],
        },
      ],
      tempExample: {
        code: 'fallos = 0\ncasos = [1, 2, 3]\nfor c in casos:\n    if c != c + 1:\n        fallos += 1\nprint(f"fallos:{fallos}")',
        notes: [
          '`c != c + 1` es **siempre** cierto (1 nunca es 2).',
          'Resultado: **`fallos:3`**: los 3 casos fallan.',
        ],
        question: '¿Y si la condición fuera `c == c`?',
        answer: '**`fallos:0`**: es siempre cierta, así que `fallos += 1` no se ejecuta nunca.',
      },
      check: {
        prompt: 'Si un caso no cumple la condición, ¿qué hace el programa?',
        options: [
          { id: 'a', text: 'Se detiene con error' },
          { id: 'b', text: 'Suma 1 a fallos' },
          { id: 'c', text: 'Imprime el caso y sigue' },
        ],
        correctId: 'b',
        right: 'Sí: cuenta el fallo y sigue con el siguiente caso.',
        wrong: 'No se rompe: suma 1 al contador y sigue recorriendo.',
      },
      practice: [
        {
          code: 'fallos = 0\nfallos += 1\nfallos += 1',
          prompt: '¿En qué queda fallos?',
          options: [
            { id: 'a', text: '1' },
            { id: 'b', text: '2' },
            { id: 'c', text: '0' },
          ],
          correctId: 'b',
          feedback: 'Dos sumas de 1: fallos vale 2.',
        },
        {
          code: 'if 3 != 3:\n    fallos += 1',
          prompt: '¿Se ejecuta la línea de adentro?',
          options: [
            { id: 'a', text: 'Sí' },
            { id: 'b', text: 'No: 3 sí es igual a 3' },
          ],
          correctId: 'b',
          feedback: 'La condición es falsa, así que no se suma.',
        },
      ],
      takeaway: 'Recorre los casos y cuenta los fallos: manda el número, no la sensación.',
      connect: 'Es el mismo for de 2.1, ahora al servicio del test.',
    },
    prompt: '¿Qué salida exacta imprimirá Python?',
    code: [
      'def cuadrado(n):',
      '    return n * n',
      '',
      'fallos = 0',
      'for c in [0, -2, 5]:',
      '    if cuadrado(c) != c * c:',
      '        fallos += 1',
      'print(f"fallos:{fallos}")',
    ].join('\n'),
    verifyScript: [
      'def cuadrado(n):',
      '    return n * n',
      '',
      'fallos = 0',
      'for c in [0, -2, 5]:',
      '    if cuadrado(c) != c * c:',
      '        fallos += 1',
      'print(f"fallos:{fallos}")',
    ].join('\n'),
    expectedOutcome: 'fallos:0',
    expectedOptionId: 'b',
    options: [
      { id: 'a', code: 'fallos:3', note: 'Cuenta los casos, no los fallos' },
      { id: 'b', code: 'fallos:0', note: 'Los 3 casos cumplen' },
      { id: 'c', code: 'fallos:1', note: 'El negativo no cumple' },
      { id: 'd', code: 'NameError', note: 'La función no está definida' },
    ],
    hint1: 'Compara `cuadrado(c)` con `c * c`: es la misma operación escrita dos veces.',
    hint2: 'Como coinciden en los 3 casos, `fallos += 1` nunca se ejecuta.',
    explain: 'Los 3 casos cumplen, así que el contador se queda en 0: la suite sale en verde.',
  },

  {
    id: 'n2-4',
    shortLabel: '2.4 Boss',
    tag: '2.4 · Boss: el test manda',
    title: 'Tres asserts que mandan',
    isBoss: true,
    context:
      'El agente entregó `primero(nums)` con su lista de asserts y dijo «3/3 PASS». Tú ejecutas el caso vacío.',
    lesson: {
      idea:
        'El test **manda**: si un assert falla, Python se detiene ahí mismo y el PASS nunca aparece.',
      example: ['def primero(nums):', '    return nums[0]', 'assert primero([]) is None', '# IndexError'],
      steps: [
        { line: 0, caption: 'Función sin guardia', icon: 'code-2' },
        { line: 1, caption: 'Toca el índice 0 directo', icon: 'corner-down-left' },
        { line: 2, caption: 'Caso vacío: rompe', icon: 'circle-alert' },
        { line: 3, caption: 'Ningún test llega a PASS', icon: 'x-circle' },
      ],
      why:
        'Un modelo puede escribir asserts correctos y seguir entregando código que rompe en el primer caso borde.',
      pitfall: 'Ojo: `nums[0]` sobre una lista vacía lanza `IndexError`, no devuelve nada.',
      frames: [
        { label: 'caso vacío', value: 'IndexError' },
        { label: 'guardia', value: 'if not nums' },
        { label: 'tests', value: '3/3 en verde' },
      ],
      walkthrough: [
        {
          line: 'def primero(nums):',
          notes: ['Devuelve el primer elemento de la lista.'],
        },
        {
          line: '    return nums[0]',
          notes: [
            '**Sin guardia**: toca el índice 0 directo.',
            'Con la caja vacía no hay índice 0.',
          ],
        },
        {
          line: 'assert primero([]) is None',
          notes: [
            'Caso borde: `[][0]` lanza **`IndexError`** aquí mismo.',
            'El assert ni siquiera llega a comparar.',
          ],
        },
        {
          line: 'assert primero([7]) == 7',
          notes: ['**Nunca se ejecuta**: el programa ya cayó.'],
        },
        {
          line: 'print("3/3 PASS")',
          notes: ['**Nunca se ejecuta.**', '**Resultado: el programa termina con `IndexError`.**'],
        },
      ],
      tempExample: {
        code: 'def primero(nums):\n    if not nums:\n        return None\n    return nums[0]\n\nassert primero([]) is None\nprint("pasa")',
        notes: [
          'La guardia `if not nums` devuelve `None` **antes** de tocar el índice.',
          'Resultado: **`pasa`**.',
        ],
        question: '¿Y `primero([7, 8])` con la guardia puesta?',
        answer: '**`7`**: la lista tiene cosas, así que devuelve `nums[0]`.',
      },
      check: {
        prompt: 'Si el primer assert lanza IndexError, ¿qué ve el alumno?',
        options: [
          { id: 'a', text: '3/3 PASS' },
          { id: 'b', text: 'Se detiene en el primer assert' },
          { id: 'c', text: 'Sigue con el segundo assert' },
        ],
        correctId: 'b',
        right: 'Sí: Python se cae en el primer assert y no llega a los demás.',
        wrong: 'Un error detiene todo: no hay PASS ni siguientes asserts.',
      },
      practice: [
        {
          code: 'nums = []\nif not nums:\n    print("vacío")',
          prompt: '¿Qué imprime?',
          options: [
            { id: 'a', text: 'vacío' },
            { id: 'b', text: 'Error' },
            { id: 'c', text: 'None' },
          ],
          correctId: 'a',
          feedback: 'La lista está vacía: la condición es cierta y entra.',
        },
        {
          code: 'def primero(nums):\n    if not nums:\n        return None\n    return nums[0]\n\nprimero([7])',
          prompt: '¿Qué devuelve?',
          options: [
            { id: 'a', text: '7' },
            { id: 'b', text: 'None' },
            { id: 'c', text: 'IndexError' },
          ],
          correctId: 'a',
          feedback: 'La lista tiene cosas: devuelve el primero, 7.',
        },
      ],
      takeaway:
        'El caso vacío manda: sin guardia, nums[0] lanza IndexError y ningún test llega a PASS.',
      connect: 'Bucles para recorrer los casos y asserts para decidir: así manda el test, no el modelo.',
    },
    prompt: '¿Qué imprime Python al ejecutar los 3 asserts en orden?',
    code: [
      'def primero(nums):',
      '    return nums[0]',
      '',
      'assert primero([]) is None',
      'assert primero([7]) == 7',
      'assert primero([1, 2]) == 1',
      'print("3/3 PASS")',
    ].join('\n'),
    verifyScript: [
      'def primero(nums):',
      '    return nums[0]',
      '',
      'assert primero([]) is None',
      'assert primero([7]) == 7',
      'assert primero([1, 2]) == 1',
      'print("3/3 PASS")',
    ].join('\n'),
    expectedOutcome: 'IndexError',
    expectedOptionId: 'b',
    options: [
      { id: 'a', code: '3/3 PASS', note: 'Los 3 asserts pasan' },
      { id: 'b', code: 'IndexError', note: 'El caso vacío no tiene índice 0' },
      { id: 'c', code: 'AssertionError', note: 'El primer assert recibe otro valor' },
      { id: 'd', code: '0/3 PASS', note: 'Ningún test llega a correr' },
    ],
    hint1: 'Mira la función: no hay ninguna guardia antes de `nums[0]`.',
    hint2: '`primero([])` intenta leer el índice 0 de una lista sin nada: eso es `IndexError`.',
    explain:
      '`primero([])` lanza `IndexError` en el primer assert. Con la guardia `if not nums: return None`, los 3 tests pasan.',
    bossFixTitle: 'Guardia recomendada en producción',
    bossFixCode: [
      'def primero(nums):',
      '    if not nums:',
      '        return None',
      '    return nums[0]',
    ].join('\n'),
  },
];
