export const MAP_LEVELS = [
  {
    id: 'n1',
    code: 'N1',
    number: 'Nivel 01',
    title: 'Lee y apuesta',
    subtitle: 'Predice qué hace Python antes de correr el código del agente.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n2',
    code: 'N2',
    number: 'Nivel 02',
    title: 'Bucles que prueban',
    subtitle: 'for, while y asserts: recorre los casos y deja que el test decida.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n3',
    code: 'N3',
    number: 'Nivel 03',
    title: 'Caza el bug',
    subtitle: 'Auditoría veloz de código generado por IA antes de desplegar.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n4',
    code: 'N4',
    number: 'Nivel 04',
    title: 'Escribe la spec',
    subtitle: 'Contratos, tipos y bordes claros para evitar alucinaciones.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n5',
    code: 'N5',
    number: 'Nivel 05',
    title: 'Haz scripts',
    subtitle: 'Convierte tareas repetitivas en herramientas locales repetibles.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n6',
    code: 'N6',
    number: 'Nivel 06',
    title: 'Explica como senior',
    subtitle: 'Lee un módulo, sigue el dato, huele el patrón repetido y juzga un cambio seguro.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n7',
    code: 'N7',
    number: 'Nivel 07',
    title: 'El mapa del proyecto',
    subtitle: 'Lee un proyecto entero: punto de entrada, viaje del dato e impacto de un cambio.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n8',
    code: 'N8',
    number: 'Nivel 08',
    title: 'Patrones vivos',
    subtitle: 'Estrategia, adaptador, repositorio y observador: el vocabulario del diseño.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n9',
    code: 'N9',
    number: 'Nivel 09',
    title: 'Scripts: archivos y datos',
    subtitle: 'Filtrar archivos, limpiar texto, agrupar y sobrevivir a datos sucios.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n10',
    code: 'N10',
    number: 'Nivel 10',
    title: 'Scripts: automatizar',
    subtitle: 'Rangos con paso, informes, leer otras herramientas y empaquetar tu comando.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n11',
    code: 'N11',
    number: 'Nivel 11',
    title: 'Spec, build y review',
    subtitle: 'El ciclo completo con un agente: contrato, código, revisión y evidencia.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'n12',
    code: 'N12',
    number: 'Nivel 12',
    title: 'Calidad que se mide',
    subtitle: 'Suites con número, mutación y refactor medido: cero es evidencia.',
    status: 'open',
    badge: '4 retos · Pyodide real',
  },
  {
    id: 'boss',
    code: 'Boss',
    number: 'Boss Final',
    title: 'Tu skill verificada',
    subtitle: 'Publica tu primera skill con evidencia y pruebas en verde.',
    status: 'open',
    badge: '4 retos · El jefe final',
    isBoss: true,
  },
];

export const LEVEL_1_CHALLENGES = [
  {
    id: 'n1-1',
    shortLabel: '1.1 Print',
    tag: '1.1 · ¿Qué imprime?',
    title: 'Lee antes de correr',
    context:
      'Un agente generó esta configuración para limitar ejecuciones. Apuesta qué imprime en consola.',
    lesson: {
      idea:
        'Un `diccionario` es como una agenda: guarda un nombre y un valor. `get` busca un nombre y, si no lo encuentra, entrega un **respaldo**.',
      example: ['agenda = {"Ana": 3}', 'agenda.get("Luis", 1)', '# da 1: Luis no está'],
      why:
        'Un agente puede escribir un nombre que no existe; `get` evita que el programa se rompa.',
      pitfall: 'Ojo: `get` no avisa que faltó, solo entrega el respaldo.',
      frames: [
        { label: 'agenda', value: '{"Ana": 3}' },
        { label: 'busca', value: 'Luis · no está' },
        { label: 'entrega', value: '1 · respaldo' },
      ],
      walkthrough: [
        {
          line: 'limits = {"free": 3, "pro": 10}',
          notes: [
            'Crea un **diccionario** que asocia nombres de planes con un número.',
            '`free` → 3, `pro` → 10.',
          ],
        },
        {
          line: 'plan = "team"',
          notes: ['Guarda el nombre del plan en una **variable**.'],
        },
        {
          line: 'max_runs = limits.get(plan, 1)',
          notes: [
            'Busca `"team"` en el diccionario.',
            'Si no existe, devuelve `1` (el **respaldo**).',
            'Resultado: `max_runs` vale `1`.',
          ],
        },
        {
          line: 'print(f"runs:{max_runs * 2}")',
          notes: [
            'Multiplica `1` por `2` → `2`.',
            'La `f` delante es f-string: mete el valor dentro del texto.',
            '**Resultado en pantalla: `runs:2`**',
          ],
        },
      ],
      tempExample: {
        code: 'plan = "admin"\nmax_runs = limits.get(plan, 1)\nprint(f"runs:{max_runs * 2}")',
        notes: [
          '`"admin"` no está en el diccionario, así que `get` entrega `1` de respaldo.',
          'Resultado: **`runs:2`**, igual que en el reto.',
        ],
        question: '¿Qué imprimiría si el código fuera `plan = "free"`?',
        answer: '**`runs:6`**: `limits.get("free", 1)` devuelve `3`, y `3 * 2` es `6`.',
      },
      check: {
        prompt: 'Si la agenda solo tiene "Ana" y pides "Luis", ¿qué hace get?',
        options: [
          { id: 'a', text: 'Se rompe con error' },
          { id: 'b', text: 'Entrega el respaldo que le diste' },
          { id: 'c', text: 'Devuelve "Luis"' },
        ],
        correctId: 'b',
        right: 'Sí: get no se rompe. Entrega el respaldo que le diste.',
        wrong: 'Cuando falta la clave, get no lanza error: devuelve el respaldo.',
      },
      practice: [
        {
          code: 'precios = {"cafe": 2}\nprecios.get("te", 0)',
          prompt: '¿Qué valor entrega?',
          options: [
            { id: 'a', text: '0' },
            { id: 'b', text: '2' },
            { id: 'c', text: 'None' },
          ],
          correctId: 'a',
          feedback: '"te" no está: entrega 0 de respaldo.',
        },
        {
          code: 'datos = {"luz": True}\ndatos.get("luz", False)',
          prompt: '¿Qué entrega ahora?',
          options: [
            { id: 'a', text: 'False' },
            { id: 'b', text: 'True' },
          ],
          correctId: 'b',
          feedback: 'Sí está "luz": entrega su valor, True.',
        },
      ],
      takeaway: 'get(clave, respaldo) devuelve el respaldo si la clave no existe, sin romperse.',
      connect: 'Es una guardia, igual que if not nums en el Boss: evita errores con datos.',
    },
    prompt: '¿Qué salida exacta imprimirá Python?',
    code: [
      'limits = {"free": 3, "pro": 10}',
      'plan = "team"',
      'max_runs = limits.get(plan, 1)',
      'print(f"runs:{max_runs * 2}")',
    ].join('\n'),
    verifyScript: [
      'limits = {"free": 3, "pro": 10}',
      'plan = "team"',
      'max_runs = limits.get(plan, 1)',
      'print(f"runs:{max_runs * 2}")',
    ].join('\n'),
    expectedOutcome: 'runs:2',
    expectedOptionId: 'a',
    options: [
      { id: 'a', code: 'runs:2', note: 'Usa el valor por defecto 1' },
      { id: 'b', code: 'runs:6', note: 'Toma el valor de "free"' },
      { id: 'c', code: 'runs:20', note: 'Toma el valor de "pro"' },
      { id: 'd', code: "KeyError: 'team'", note: 'Falla al buscar la clave' },
    ],
    hint1:
      'Mira la línea 3: `limits.get(plan, 1)` no lanza error cuando falta la clave; devuelve el segundo argumento.',
    hint2:
      'Como `"team"` no está en `limits`, `max_runs` vale `1`. Luego `1 * 2` imprime exactamente `runs:2`.',
    explain:
      '`.get(clave, defecto)` es un patrón seguro en Python: al no encontrar `"team"`, devuelve `1` y evita un `KeyError`.',
  },
  {
    id: 'n1-2',
    shortLabel: '1.2 Tipo',
    tag: '1.2 · Predice el tipo',
    title: 'La trampa del método en sitio',
    context:
      'Otro clásico cuando un agente manipula listas: confundir mutación en sitio con valor de retorno.',
    lesson: {
      idea:
        'Una `lista` es una caja de tareas. `append` mete algo dentro: la caja cambia, pero la acción no devuelve la caja, devuelve `None` (la palabra para «nada»).',
      example: ['tareas = ["leer"]', 'resultado = tareas.append("escribir")', 'print(resultado)  # None'],
      why:
        'Un agente puede creer que `resultado` guarda la lista; en realidad quedó en `None`.',
      pitfall: 'Ojo: la lista sí cambió; quien queda en «nada» es `resultado`.',
      frames: [
        { label: 'tareas', value: '["leer"]' },
        { label: 'append', value: 'mete "escribir"' },
        { label: 'resultado', value: 'None · nada' },
      ],
      walkthrough: [
        {
          line: 'tasks = ["leer", "apostar"]',
          notes: ['Crea una **lista** con 2 elementos.', 'Caja: `["leer", "apostar"]`.'],
        },
        {
          line: 'result = tasks.append("verificar")',
          notes: [
            '`append` mete `"verificar"` dentro: la lista ya tiene 3.',
            'Pero la acción **devuelve `None`** (la palabra para «nada»).',
            'Resultado: `result` vale `None`.',
          ],
        },
        {
          line: 'print(type(result).__name__)',
          notes: [
            'Pregunta el **tipo** de `result` y saca solo su nombre.',
            'El tipo de `None` es `NoneType`.',
            '**Resultado en pantalla: `NoneType`**',
          ],
        },
      ],
      tempExample: {
        code: 'tasks = ["leer"]\ntasks.append("apostar")\nprint(len(tasks))',
        notes: [
          'Sin el `=`, nadie guarda el `None`: solo importa la caja.',
          'La lista crece a 2 y `len` dice **`2`**.',
        ],
        question: '¿Qué imprime `print(result)` tras `result = tasks.append("x")`?',
        answer: '**`None`**: la acción modifica la lista, no la devuelve.',
      },
      check: {
        prompt: 'Después de resultado = tareas.append("x"), ¿qué guarda resultado?',
        options: [
          { id: 'a', text: 'La lista con más cosas' },
          { id: 'b', text: 'None, la palabra para «nada»' },
          { id: 'c', text: 'El texto "x"' },
        ],
        correctId: 'b',
        right: 'Sí: append cambia la lista, pero devuelve None.',
        wrong: 'append modifica la lista en sitio; lo que devuelve es None.',
      },
      practice: [
        {
          code: 'caja = []\ncaja.append("uno")',
          prompt: '¿Qué contiene caja ahora?',
          options: [
            { id: 'a', text: '[]' },
            { id: 'b', text: '["uno"]' },
            { id: 'c', text: 'None' },
          ],
          correctId: 'b',
          feedback: 'append cambia la lista: caja ya tiene "uno".',
        },
        {
          code: 'salida = caja.append("dos")',
          prompt: '¿Qué queda en salida?',
          options: [
            { id: 'a', text: '["uno", "dos"]' },
            { id: 'b', text: 'None' },
          ],
          correctId: 'b',
          feedback: 'La acción devuelve None aunque la lista haya cambiado.',
        },
      ],
      takeaway: 'append cambia la lista en sitio y devuelve None; no guardes su resultado.',
      connect: 'Como con get: importa saber qué devuelve cada acción, no solo qué hace.',
    },
    prompt: '¿Qué nombre de tipo imprimirá `type(result).__name__`?',
    code: [
      'tasks = ["leer", "apostar"]',
      'result = tasks.append("verificar")',
      'print(type(result).__name__)',
    ].join('\n'),
    verifyScript: [
      'tasks = ["leer", "apostar"]',
      'result = tasks.append("verificar")',
      'print(type(result).__name__)',
    ].join('\n'),
    expectedOutcome: 'NoneType',
    expectedOptionId: 'b',
    options: [
      { id: 'a', code: 'list', note: 'Devuelve la lista con 3 ítems' },
      { id: 'b', code: 'NoneType', note: 'El método modifica y retorna None' },
      { id: 'c', code: 'str', note: 'Devuelve "verificar"' },
      { id: 'd', code: 'bool', note: 'Devuelve True si lo agregó' },
    ],
    hint1:
      '`tasks.append(...)` modifica `tasks` directamente en memoria. Pregúntate qué entrega después del `=`.',
    hint2:
      'En Python, `.append()` retorna `None` para recordarte que mutó la lista original. El tipo de `None` es `NoneType`.',
    explain:
      'Asignar `result = lista.append(x)` es un bug frecuente: `tasks` sí cambia, pero `result` queda en `None` (`NoneType`).',
  },
  {
    id: 'n1-3',
    shortLabel: '1.3 Test',
    tag: '1.3 · El test decide',
    title: 'Juez automático con assert',
    context:
      'No confíes en la intuición del chat: lee la regla booleana y apuesta qué dirán los 3 `assert`.',
    lesson: {
      idea:
        'Un `assert` es un guardia: revisa una condición. Si es falsa, Python se detiene ahí mismo.',
      example: ['def permite(ok):', '    return ok', 'assert permite(False)  # se detiene'],
      why:
        'Los tests en verde son la prueba de que el código del agente hace lo que promete.',
      pitfall:
        'Ojo: con `and`, basta una parte falsa para que toda la condición sea falsa.',
      frames: [
        { label: 'tests_ok', value: 'False' },
        { label: 'and', value: 'basta un False' },
        { label: 'assert', value: 'se detiene' },
      ],
      walkthrough: [
        {
          line: 'def can_ship(tests_ok, bugs):',
          notes: ['Define la función: recibe **tests en verde** y **número de bugs**.'],
        },
        {
          line: '    return tests_ok and bugs == 0',
          notes: [
            'Con `and` solo da `True` si **las dos** partes son verdaderas.',
            'Ojo: `and` no se esfuerza; con un `False` a la izquierda ya para.',
          ],
        },
        {
          line: 'assert can_ship(True, 0) is True',
          notes: ['`True and (0 == 0)` → `True`.', 'El guardia **pasa**.'],
        },
        {
          line: 'assert can_ship(True, 2) is False',
          notes: ['`True and (2 == 0)` → `False`.', 'El test pide `False`: **pasa**.'],
        },
        {
          line: 'assert can_ship(False, 0) is True',
          notes: [
            '`False and (0 == 0)` → `False` (basta un `False`).',
            'El test exige `True` → **AssertionError: falla el 3.º**.',
          ],
        },
        {
          line: 'print("3/3 PASS")',
          notes: ['**Nunca se ejecuta**: Python se detuvo en la línea anterior.'],
        },
      ],
      tempExample: {
        code: 'assert can_ship(True, 0) is True\nassert can_ship(False, 5) is False',
        notes: [
          'El 2.º test pide `False` y `False and ...` da `False`.',
          'Los **2 tests pasan** sin detenerse.',
        ],
        question: '¿Y si el test dijera `assert can_ship(False, 0) is False`?',
        answer: '**También pasaría**: `False and True` es `False`, justo lo que pide el test.',
      },
      check: {
        prompt: 'Con and, si la primera parte es False, ¿qué pasa?',
        options: [
          { id: 'a', text: 'Se revisa la segunda parte' },
          { id: 'b', text: 'Todo es False ya' },
          { id: 'c', text: 'Se vuelve True' },
        ],
        correctId: 'b',
        right: 'Sí: con and basta una parte falsa para que todo sea False.',
        wrong: 'Con and, un solo False hace falsa toda la condición.',
      },
      practice: [
        {
          code: 'def pasa(ok):\n    return ok and True',
          prompt: '¿Qué da pasa(False)?',
          options: [
            { id: 'a', text: 'True' },
            { id: 'b', text: 'False' },
          ],
          correctId: 'b',
          feedback: 'Con and, un False basta para que todo sea False.',
        },
        {
          code: 'assert pasa(False)',
          prompt: '¿Qué hace este guardia?',
          options: [
            { id: 'a', text: 'Se detiene con error' },
            { id: 'b', text: 'Pasa sin decir nada' },
          ],
          correctId: 'a',
          feedback: 'assert exige True; si recibe False, para la ejecución.',
        },
      ],
      takeaway: 'assert exige True; con and basta una parte falsa para frenar todo.',
      connect: 'Es la versión formal de las guardias: verifica antes de seguir.',
    },
    prompt: '¿Cuando Python ejecute los 3 tests en orden, ¿cuál es el veredicto?',
    code: [
      'def can_ship(tests_ok, bugs):',
      '    return tests_ok and bugs == 0',
      '',
      'assert can_ship(True, 0) is True',
      'assert can_ship(True, 2) is False',
      'assert can_ship(False, 0) is True',
      'print("3/3 PASS")',
    ].join('\n'),
    verifyScript: [
      'def can_ship(tests_ok, bugs):',
      '    return tests_ok and bugs == 0',
      '',
      '_cases = [',
      '    (1, (True, 0), True),',
      '    (2, (True, 2), False),',
      '    (3, (False, 0), True),',
      ']',
      '_ed_outcome = "3/3 PASS"',
      'for idx, args, expected in _cases:',
      '    got = can_ship(*args)',
      '    if got is expected:',
      '        print(f"PASS assert {idx}: can_ship{args} -> {got}")',
      '    else:',
      '        print(f"FAIL assert {idx}: AssertionError (dio {got}, esperaba {expected})")',
      '        _ed_outcome = f"ASSERT_{idx}_FAIL"',
      '        break',
    ].join('\n'),
    expectedOutcome: 'ASSERT_3_FAIL',
    expectedOptionId: 'c',
    outputLabel: 'Simulación de asserts · Python real',
    outputDetail:
      'El archivo de arriba usa assert (para en el primero que falla). Para mostrarte los 3 resultados, Pyodide ejecuta la misma lógica con print.',
    options: [
      { id: 'a', code: 'FAIL assert 1', note: 'can_ship(True, 0) no da True' },
      { id: 'b', code: 'FAIL assert 2', note: 'can_ship(True, 2) no da False' },
      { id: 'c', code: 'FAIL assert 3', note: 'can_ship(False, 0) lanza AssertionError' },
      { id: 'd', code: '3/3 PASS', note: 'Los tres asserts pasan sin error' },
    ],
    hint1:
      'Evalúa `tests_ok and bugs == 0` caso por caso: con `and`, basta un `False` a la izquierda para que todo sea `False`.',
    hint2:
      'Los asserts 1 y 2 coinciden. En el assert 3, `False and (0 == 0)` evalúa a `False`, pero el test exige `is True`.',
    explain:
      'El assert 3 falla con `AssertionError`: sin tests en verde (`tests_ok=False`), no se puede despachar aunque `bugs == 0`.',
  },
  {
    id: 'n1-4',
    shortLabel: '1.4 Boss',
    tag: '1.4 · Boss: caza el bug',
    title: 'El caso vacío: average([])',
    isBoss: true,
    context:
      'El agente entregó `average(nums)` y dijo «probado y funcionando». Tú revisas el caso borde `average([])`.',
    lesson: {
      idea:
        'Una lista vacía `[]` es una caja sin cosas. Dentro, `sum([])` da 0 y `len([])` da 0; dividir entre 0 no se puede.',
      example: ['numeros = []', 'suma = sum(numeros)  # 0', 'promedio = suma / len(numeros)  # error'],
      why:
        'Antes de aceptar código de un agente, pide siempre el caso vacío.',
      pitfall:
        'Ojo: el error se llama `ZeroDivisionError`: división entre cero.',
      frames: [
        { label: 'sum([])', value: '0' },
        { label: 'len([])', value: '0' },
        { label: '0 / 0', value: 'ZeroDivisionError' },
      ],
      walkthrough: [
        {
          line: 'def average(nums):',
          notes: ['Define `average`: recibe una **lista** de números.'],
        },
        {
          line: '    total = sum(nums)',
          notes: [
            'Suma todo lo de la caja.',
            'Con `[10, 20, 30]` da `60`; con `[]` da `0`.',
          ],
        },
        {
          line: '    return total / len(nums)',
          notes: [
            'Divide entre **cuántos** hay.',
            '`len([10,20,30])` es `3` → `20.0`.',
            '`len([])` es **`0`**: dividir entre 0 no se puede.',
          ],
        },
        {
          line: 'print("ok:", average([10, 20, 30]))',
          notes: ['Funciona: **`ok: 20.0`**.'],
        },
        {
          line: 'print("vacio:", average([]))',
          notes: [
            '`0 / 0` lanza **`ZeroDivisionError`**.',
            '**Resultado: el programa se detiene aquí.**',
          ],
        },
      ],
      tempExample: {
        code: 'def average(nums):\n    if not nums:\n        return 0.0\n    return sum(nums) / len(nums)\n\nprint("vacio:", average([]))',
        notes: [
          'La guardia `if not nums` sale **antes** de dividir.',
          'Resultado: **`vacio: 0.0`** sin romperse.',
        ],
        question: '¿Y `average([0])` con la guardia puesta?',
        answer: '**`0.0` sin error**: la lista tiene 1 elemento, `0 / 1` es `0.0`. El peligro es solo la caja vacía.',
      },
      check: {
        prompt: '¿Qué pasa en Python al dividir 0 entre 0?',
        options: [
          { id: 'a', text: 'Da 0 sin problema' },
          { id: 'b', text: 'Rompe con ZeroDivisionError' },
          { id: 'c', text: 'Da None' },
        ],
        correctId: 'b',
        right: 'Sí: no se puede dividir entre cero y Python se detiene.',
        wrong: 'Dividir entre 0 no da 0: lanza ZeroDivisionError.',
      },
      practice: [
        {
          code: 'nums = []\nlen(nums)',
          prompt: '¿Cuánto mide la lista vacía?',
          options: [
            { id: 'a', text: '0' },
            { id: 'b', text: '1' },
            { id: 'c', text: 'None' },
          ],
          correctId: 'a',
          feedback: 'Una lista vacía tiene longitud 0.',
        },
        {
          code: 'if not nums:\n    return 0.0',
          prompt: '¿Para qué sirve esta guardia?',
          options: [
            { id: 'a', text: 'Para no dividir entre 0' },
            { id: 'b', text: 'Para sumar más rápido' },
          ],
          correctId: 'a',
          feedback: 'Si nums está vacío, devuelve 0.0 antes de dividir.',
        },
      ],
      takeaway: 'Pide siempre el caso vacío: dividir entre len([]) rompe con ZeroDivisionError.',
      connect: 'Cierra el círculo: get, append, assert y esta guardia controlan lo inesperado.',
      steps: [
        { line: 0, caption: 'Caja vacía', icon: 'archive' },
        { line: 1, caption: 'Suma 0 y longitud 0', icon: 'hash' },
        { line: 2, caption: '0 entre 0: no se puede', icon: 'circle-alert' },
      ],
    },
    prompt: '¿Qué sucede realmente en Python al ejecutar `average([])`?',
    code: [
      'def average(nums):',
      '    total = sum(nums)',
      '    return total / len(nums)',
      '',
      'print("ok:", average([10, 20, 30]))',
      'print("vacio:", average([]))',
    ].join('\n'),
    verifyScript: [
      'def average(nums):',
      '    total = sum(nums)',
      '    return total / len(nums)',
      '',
      'print("ok:", average([10, 20, 30]))',
      'print("vacio:", average([]))',
    ].join('\n'),
    expectedOutcome: 'ZeroDivisionError',
    expectedOptionId: 'b',
    options: [
      { id: 'a', code: 'vacio: 0.0', note: 'Devuelve cero de forma segura' },
      { id: 'b', code: 'ZeroDivisionError', note: 'Explota al dividir por len([]) == 0' },
      { id: 'c', code: 'vacio: None', note: 'Devuelve vacío sin error' },
      { id: 'd', code: 'IndexError', note: 'Falla por índice fuera de rango' },
    ],
    hint1:
      'En la línea 3 divides `total / len(nums)`. ¿Qué número devuelve `len([])` cuando la lista viene vacía?',
    hint2:
      '`sum([])` es `0` y `len([])` es `0`. En Python, `0 / 0` rompe ejecución con `ZeroDivisionError: division by zero`.',
    explain:
      '¡Boss superado! `average([10, 20, 30])` da `20.0`, pero `average([])` divide por `0`. Siempre exige casos borde antes de aceptar código de un agente.',
    bossFixTitle: 'Guardia recomendada en producción',
    bossFixCode: [
      'def average(nums):',
      '    if not nums:',
      '        return 0.0',
      '    return sum(nums) / len(nums)',
    ].join('\n'),
  },
];
