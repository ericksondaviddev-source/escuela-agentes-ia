import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);
const ROOT = "C:\\Users\\USUARIO\\Desktop\\Apps\\Proceso\\Programming_ai_agent_learn_V3";

// Reto compacto -> objeto completo. opts: [texto, nota] x4 (a-d). frames: [clave, valor] x3.
function L(r, levelNum) {
  const code = r.code.join("\n");
  const letters = ["a", "b", "c", "d"];
  const mkOpts3 = (arr) => arr.map((t, i) => ({ id: letters[i], text: t }));
  const walk = [];
  r.code.forEach((line, i) => {
    if (line.trim()) walk.push({ line, notes: (r.wt && r.wt[i]) || ["Lee esta línea con calma antes de apostar."] });
  });
  while (walk.length < 3 && walk.length) {
    const lastEntry = walk[walk.length - 1];
    walk.push({ line: lastEntry.line, notes: ["Al ejecutar, el resultado es: " + r.frames[2][1] + "."] });
  }
  const last = r.code.length - 1;
  const icons = ["archive", "hash", "terminal"];
  return {
    id: r.id,
    shortLabel: r.short,
    tag: r.tag,
    title: r.title,
    ...(r.boss ? { isBoss: true } : {}),
    context: r.context,
    lesson: {
      idea: r.idea,
      example: r.example,
      why: r.why,
      pitfall: r.pitfall,
      frames: r.frames.map(([label, value]) => ({ label, value })),
      steps: r.frames.map((f, i) => ({ line: [0, 1, last][i], caption: f[0], icon: icons[i] })),
      walkthrough: walk,
      tempExample: { code: r.temp.code.join("\n"), notes: r.temp.notes, question: r.temp.q, answer: r.temp.a },
      check: { prompt: r.check.p, options: mkOpts3(r.check.opts), correctId: r.check.c, right: r.check.right, wrong: r.check.wrong },
      practice: r.practice.map((p) => ({ code: p.code.join("\n"), prompt: p.p, options: mkOpts3(p.opts), correctId: p.c, feedback: p.f })),
      takeaway: r.takeaway,
      connect: r.connect,
    },
    prompt: r.prompt || "¿Qué salida exacta imprimirá Python?",
    code,
    verifyScript: code,
    expectedOutcome: r.expected,
    expectedOptionId: r.expId,
    options: r.opts.map(([codeO, note], i) => ({ id: letters[i], code: codeO, note })),
    hint1: r.h1,
    hint2: r.h2,
    explain: r.explain,
    ...(r.bossFix ? { bossFixTitle: r.bossFixTitle || "Versión corregida", bossFixCode: r.bossFix.join("\n") } : {}),
  };
}

const N3 = [
  { id:"n3-1", short:"3.1 NameError", tag:"3.1 · NameError", title:"El nombre mal escrito",
    context:"El agente creó la variable `nombre`, pero al imprimir escribió otro nombre. ¿Qué pasa en Python?",
    code:["nombre = \"Ana\"","print(nomre)"],
    expected:"NameError", expId:"b",
    opts:[["Ana","Imprime el nombre guardado"],["NameError","El nombre buscado no existe"],["None","No imprime nada útil"],["nomre","Imprime la palabra tal cual"]],
    prompt:"¿Qué sucede realmente al ejecutar este código?",
    idea:"Python guarda cada variable con un **nombre exacto**. Si buscas otro nombre (`nomre`), no encuentra nada y lanza `NameError`.",
    example:["autor = \"Luz\"","print(autor)  # Luz","print(autorr)  # NameError"],
    why:"Un typo de una letra basta: el agente puede entregar código que ni siquiera arranca.",
    pitfall:"Ojo: el error no es de la línea 1: la variable sí se creó. Falla al buscar el nombre equivocado.",
    frames:[["creada","\"nombre\""],["buscada","\"nomre\""],["resultado","NameError"]],
    wt:{0:["Crea la variable **`nombre`** con el texto \"Ana\"."],1:["Busca **`nomre`**: ese nombre nunca se creó.","Python lanza **`NameError`** y se detiene."]},
    temp:{code:["edad = 20","print(eda)"],notes:["Busca `eda`, que no existe (creaste `edad`).","Resultado: **`NameError`**."],q:"¿Y si imprimes `edad`?",a:"**`20`**: era el nombre correcto."},
    check:{p:"¿Por qué `print(nomre)` no imprime «Ana»?",opts:["Porque Ana es texto","Porque `nomre` nunca se creó","Porque print falla siempre"],c:"b",right:"Sí: el nombre buscado no existe.",wrong:"`nombre` sí existe; `nomre` no. Esa diferencia de una letra es el NameError."},
    practice:[
      {code:["total = 10","print(tota)"],p:"¿Qué imprime?",opts:["10","NameError","None"],c:"b",f:"Busca `tota`, creado como `total`: NameError."},
      {code:["total = 10","print(total)"],p:"¿Qué imprime?",opts:["10","NameError","None"],c:"a",f:"El nombre coincide: imprime 10."}],
    takeaway:"Python busca nombres exactos: una letra distinta y aparece NameError.",
    connect:"Es el primo de KeyError: buscar lo que no existe, pero en variables.",
    h1:"La línea 1 crea `nombre`. La línea 2 busca otro nombre, apenas distinto.",
    h2:"Compara letra por letra: `nombre` vs `nomre`. Python no adivina typos: lanza NameError.",
    explain:"La variable creada es `nombre`, pero se imprime `nomre`. Como ese nombre no existe, Python lanza NameError y el programa se detiene." },
  { id:"n3-2", short:"3.2 KeyError", tag:"3.2 · KeyError", title:"La clave que no está",
    context:"El agente accede directo con `precios[\"te\"]`, pero ese diccionario no tiene «te». Tú decides qué hace Python.",
    code:["precios = {\"cafe\": 2}","print(precios[\"te\"])"],
    expected:"KeyError", expId:"b",
    opts:[["0","Usa cero por defecto"],["KeyError","La clave «te» no existe"],["None","Devuelve vacío"],["2","Usa el único precio"]],
    prompt:"¿Qué sucede realmente al ejecutar este código?",
    idea:"Con `[]` le exiges al diccionario una **clave exacta**. Si no está, Python lanza `KeyError` (no inventa un respaldo).",
    example:["agenda = {\"Ana\": 3}","print(agenda[\"Luis\"])  # KeyError","print(agenda.get(\"Luis\", 1))  # 1"],
    why:"Confundir `[]` con `.get()` es entregar un programa que rompe con la primera clave ausente.",
    pitfall:"Ojo: `.get(clave, respaldo)` no rompe; `diccionario[clave]` directo, sí.",
    frames:[["diccionario","cafe: 2"],["busca","\"te\""],["resultado","KeyError 'te'"]],
    wt:{0:["El diccionario solo tiene **`cafe`**. Nada más."],1:["`precios[\"te\"]` exige la clave **\"te\"**.","No está: **`KeyError: 'te'`**."]},
    temp:{code:["agenda = {\"Ana\": 3}","print(agenda.get(\"Luis\", 1))"],notes:["Aquí usas `get` con respaldo **1**.","Resultado: **`1`** sin romperse."],q:"¿Y con `agenda[\"Luis\"]`?",a:"**KeyError**: el acceso directo no tiene respaldo."},
    check:{p:"¿Qué diferencia hay entre `d[\"x\"]` y `d.get(\"x\", 0)`?",opts:["Ninguna","El directo rompe si falta; get entrega 0","get siempre da error"],c:"b",right:"Exacto: get protege, [] directo exige.",wrong:"get con respaldo nunca rompe por clave ausente; [] directo sí."},
    practice:[
      {code:["agenda = {\"Ana\": 3}","print(agenda[\"Luis\"])"],p:"¿Qué imprime?",opts:["1","None","KeyError"],c:"c",f:"\"Luis\" no está y el acceso es directo: KeyError."},
      {code:["agenda = {\"Ana\": 3}","print(agenda.get(\"Luis\", 1))"],p:"¿Qué imprime?",opts:["1","KeyError","None"],c:"a",f:"get entrega el respaldo 1 sin romperse."}],
    takeaway:"diccionario[clave] exige la clave; .get(clave, respaldo) protege. Elige según el contrato.",
    connect:"Cierra el círculo con el reto 1.1: allí get salvó al agente; aquí [] lo delata.",
    h1:"El diccionario solo guarda «cafe». ¿Dónde debería estar «te»?",
    h2:"El acceso con [] no tiene respaldo: si la clave falta, Python lanza KeyError.",
    explain:"`precios` solo tiene «cafe». Pedir `precios[\"te\"]` con acceso directo lanza KeyError: 'te'. Con .get habría entregado un respaldo." },
  { id:"n3-3", short:"3.3 IndexError", tag:"3.3 · IndexError", title:"La posición que no existe",
    context:"La lista tiene dos tareas, pero el agente pide la posición 5. ¿Qué hace Python?",
    code:["tareas = [\"leer\", \"apostar\"]","print(tareas[5])"],
    expected:"IndexError", expId:"b",
    opts:[["apostar","La última tarea"],["IndexError","La posición 5 no existe"],["None","Devuelve vacío"],["leer","La primera tarea"]],
    prompt:"¿Qué sucede realmente al ejecutar este código?",
    idea:"Las listas se numeran desde **0**. Con 2 elementos solo existen las posiciones **0 y 1**; pedir la 5 lanza `IndexError`.",
    example:["tareas = [\"leer\", \"apostar\"]","# tareas[0] leer · tareas[1] apostar","print(tareas[5])  # IndexError"],
    why:"Un índice fuera de rango es el bug clásico de quien cuenta desde 1 en vez de desde 0.",
    pitfall:"Ojo: la última posición válida es `len(lista) - 1`: aquí, la 1.",
    frames:[["elementos","2 (pos. 0 y 1)"],["pedida","posición 5"],["resultado","IndexError"]],
    wt:{0:["Lista con **2** elementos: posiciones **0** y **1**."],1:["Pide la posición **5**: no existe.","**`IndexError: list index out of range`**." ]},
    temp:{code:["tareas = [\"leer\", \"apostar\"]","print(tareas[1])"],notes:["La posición **1** sí existe.","Resultado: **`apostar`**."],q:"¿Y `tareas[2]`?",a:"**IndexError**: con 2 elementos la 2 ya queda fuera."},
    check:{p:"En una lista de 3 elementos, ¿cuál es la última posición válida?",opts:["3","2","1"],c:"b",right:"Sí: posiciones 0, 1 y 2.",wrong:"Se cuenta desde 0: la última es len - 1 = 2."},
    practice:[
      {code:["tareas = [\"leer\", \"apostar\"]","print(tareas[1])"],p:"¿Qué imprime?",opts:["leer","apostar","IndexError"],c:"b",f:"La posición 1 es \"apostar\"."},
      {code:["tareas = []","print(tareas[0])"],p:"¿Qué imprime?",opts:["None","[]","IndexError"],c:"c",f:"Lista vacía: no existe ni la posición 0."}],
    takeaway:"Las listas van de 0 a len-1: pedir fuera de ahí es IndexError.",
    connect:"Con N2 ya recorriste listas con for sin pedir posiciones a ciegas: ese es el patrón seguro.",
    h1:"Cuenta los elementos: hay 2. ¿Qué posiciones existen realmente?",
    h2:"De 0 a len-1: aquí solo 0 y 1. La 5 queda fuera y Python lanza IndexError.",
    explain:"La lista tiene posiciones 0 y 1. Pedir la 5 lanza IndexError: list index out of range. Python no inventa elementos." },
  { id:"n3-4", short:"3.4 Boss", tag:"3.4 · Boss: caza el bug", title:"El divisor cero disfrazado", boss:true,
    context:"El agente probó `precio_por_unidad(100, 4)` y funcionó. Tú exiges el caso borde: 0 unidades.",
    code:["def precio_por_unidad(total, unidades):","    return total / unidades","","print(precio_por_unidad(100, 4))","print(precio_por_unidad(100, 0))"],
    expected:"ZeroDivisionError", expId:"b",
    opts:[["25.0 y luego 0.0","La segunda también da algo"],["ZeroDivisionError","Dividir entre 0 unidades"],["100","Devuelve el total"],["None","Devuelve vacío"]],
    prompt:"¿Qué sucede realmente al ejecutar el caso borde?",
    idea:"Dividir entre **0** no da 0 ni «nada»: Python lanza `ZeroDivisionError`, aunque la primera llamada haya funcionado perfecto.",
    example:["def mitad(n):","    return 10 / n","print(mitad(2))  # 5.0","print(mitad(0))  # ZeroDivisionError"],
    why:"El primer print en verde no prueba nada: el bug vive en el caso que nadie probó.",
    pitfall:"Ojo: el error aparece en la segunda llamada, no en la definición. La función «funciona» hasta que llega el 0.",
    frames:[["con 4","25.0"],["con 0","división entre cero"],["resultado","ZeroDivisionError"]],
    wt:{0:["Define la función: divide **total ÷ unidades**."],3:["Con 4 unidades: **`25.0`** (funciona)."],4:["Con **0** unidades: dividir entre cero.","**`ZeroDivisionError`** y el programa se detiene."]},
    temp:{code:["def precio_por_unidad(total, unidades):","    if unidades == 0:","        return 0","    return total / unidades","","print(precio_por_unidad(100, 0))"],notes:["La guardia sale **antes** de dividir.","Resultado: **`0`** sin romperse."],q:"¿Y con 4 unidades?",a:"**`25.0`**: la guardia no toca el caso normal."},
    check:{p:"¿Por qué `precio_por_unidad(100, 4)` no delata el bug?",opts:["Porque 100 entre 4 sí se puede","Porque el error es de sintaxis","Porque print lo oculta"],c:"a",right:"Exacto: el bug solo aparece con el divisor en 0.",wrong:"El caso feliz esconde el borde: dividir entre 0 es lo que rompe."},
    practice:[
      {code:["print(10 / 2)"],p:"¿Qué imprime?",opts:["5.0","ZeroDivisionError","None"],c:"a",f:"10 ÷ 2 = 5.0 sin problema."},
      {code:["print(10 / 0)"],p:"¿Qué imprime?",opts:["0","inf","ZeroDivisionError"],c:"c",f:"Dividir entre cero lanza ZeroDivisionError."}],
    takeaway:"Prueba el cero siempre: ZeroDivisionError vive en el divisor que nadie probó.",
    connect:"Cierra N3: NameError, KeyError, IndexError y ZeroDivisionError son los 4 gritos de Python.",
    h1:"La primera llamada da 25.0. La segunda divide entre... ¿cuánto?",
    h2:"100 / 0 no se puede en Python: lanza ZeroDivisionError en la segunda línea de print.",
    explain:"Con 4 unidades imprime 25.0, pero con 0 unidades la división rompe: ZeroDivisionError. El caso feliz escondía el bug.",
    bossFix:["def precio_por_unidad(total, unidades):","    if unidades == 0:","        return 0","    return total / unidades"] },
];

const N4 = [
  { id:"n4-1", short:"4.1 La spec", tag:"4.1 · Escribe la spec", title:"La función que promete doble",
    context:"La spec dice: «`doble(n)` devuelve el doble de n». El agente escribió esto. ¿Qué imprime?",
    code:["def doble(n):","    return n * 2","","print(doble(21))"],
    expected:"42", expId:"b",
    opts:[["21","Devuelve la entrada"],["42","El doble de 21"],["63","El triple de 21"],["21.5","La mitad más uno"]],
    idea:"Una **spec** es el contrato: qué entra y qué debe salir. Aquí la spec promete el doble y el código multiplica por 2: cumple.",
    example:["# Spec: doble(n) devuelve 2 * n","def doble(n):","    return n * 2","doble(5)  # 10"],
    why:"Sin spec escrita, «parece que funciona» es una opinión. Con spec, hay algo contra qué probar.",
    pitfall:"Ojo: la spec manda sobre la intuición. Si el código devolviera n * 3, incumpliría aunque «se viera bien».",
    frames:[["spec","2 × n"],["entrada","21"],["salida","42 ✓ cumple"]],
    wt:{0:["La spec: **`doble(n)` devuelve 2 × n**."],1:["El cuerpo multiplica por **2**: coincide con la spec."],3:["doble(21) = **42**."]},
    temp:{code:["def triple(n):","    return n * 3","","print(triple(21))"],notes:["Otra spec, otro contrato: **3 × n**.","Resultado: **`63`**."],q:"¿Cumple la spec de «doble»?",a:"**No**: 63 no es el doble de 21. La spec decide."},
    check:{p:"¿Quién decide si el código está bien: la spec o tu intuición?",opts:["La intuición","La spec escrita","El autor del código"],c:"b",right:"La spec: es el contrato contra el que se prueba.",wrong:"Sin spec no hay criterio: manda el contrato escrito."},
    practice:[
      {code:["def doble(n):","    return n * 2","","print(doble(5))"],p:"¿Qué imprime?",opts:["5","10","25"],c:"b",f:"El doble de 5 es 10."},
      {code:["def doble(n):","    return n + 2","","print(doble(21))"],p:"¿Cumple la spec «el doble»?",opts:["Sí","No: suma en vez de multiplicar","No: imprime 21"],c:"b",f:"21 + 2 = 23, no 42: incumple el contrato."}],
    takeaway:"Escribe la spec primero: el contrato dice qué entra, qué sale y qué cuenta como bien.",
    connect:"Con la spec escrita, los asserts de N1.3 se escriben solos desde el contrato.",
    h1:"Lee la promesa antes que el código: «devuelve el doble».",
    h2:"n * 2 con n=21 da 42. El código obedece la spec letra por letra.",
    explain:"La spec promete el doble y `n * 2` lo cumple: doble(21) = 42. Por eso pasa cualquier test escrito desde la spec." },
  { id:"n4-2", short:"4.2 El borde", tag:"4.2 · El caso borde en la spec", title:"Vacío devuelve 0, dice la spec",
    context:"La spec de `cuenta` dice: «si la lista viene vacía, devuelve 0». El agente escribió una guardia. ¿Qué imprime `cuenta([])`?",
    code:["def cuenta(items):","    if len(items) == 0:","        return 0","    return len(items)","","print(cuenta([]))"],
    expected:"0", expId:"b",
    opts:[["IndexError","Rompe con la lista vacía"],["0","La spec manda devolver 0"],["1","Cuenta el vacío como uno"],["None","Devuelve nada"]],
    idea:"Toda spec seria nombra sus **bordes**: aquí, lista vacía → 0. La guardia `if len == 0` atiende ese borde antes de contar.",
    example:["# Spec: cuenta([]) devuelve 0","def cuenta(items):","    if len(items) == 0:","        return 0","    return len(items)"],
    why:"Los bordes son donde los agentes alucinan: sin spec, nadie promete qué pasa con lo vacío.",
    pitfall:"Ojo: `return 0` sale de la función enseguida. Sin esa línea, len([]) también daría 0 aquí, pero la spec quedaría sin guardia explícita.",
    frames:[["spec","[] -> 0"],["len([])","0"],["salida","0 ✓ cumple"]],
    wt:{0:["Spec: **vacía devuelve 0**."],1:["La guardia pregunta: ¿la lista está **vacía**?"],2:["Sí está vacía: devuelve **0** y sale."],5:["cuenta([]) imprime **`0`**." ]},
    temp:{code:["def cuenta(items):","    if len(items) == 0:","        return 0","    return len(items)","","print(cuenta([\"a\", \"b\"]))"],notes:["Con 2 elementos la guardia no entra.","Resultado: **`2`**."],q:"¿Qué devuelve cuenta([])?",a:"**0**: lo dicta la spec, no la suerte."},
    check:{p:"¿Para qué sirve escribir el borde en la spec?",opts:["Para decorar el documento","Para que exista una promesa comprobable","Para nada: el código basta"],c:"b",right:"Exacto: el borde escrito se puede probar.",wrong:"Sin borde en la spec, el vacío queda a la imaginación del agente."},
    practice:[
      {code:["def cuenta(items):","    if len(items) == 0:","        return 0","    return len(items)","","print(cuenta([7]))"],p:"¿Qué imprime?",opts:["0","1","None"],c:"b",f:"Un elemento: len = 1, la guardia no entra."},
      {code:["def cuenta(items):","    return len(items)","","print(cuenta([]))"],p:"¿Qué imprime?",opts:["IndexError","0","None"],c:"b",f:"len([]) es 0 aunque sin guardia; la spec se cumple por accidente, no por contrato."}],
    takeaway:"Nombra los bordes en la spec (vacío, cero, ausente): lo que no se nombra se adivina.",
    connect:"Es la misma guardia del Boss 1.4, pero ahora nace de la spec antes del código.",
    h1:"La spec promete: vacía → 0. ¿Qué hace la primera línea de la función?",
    h2:"len([]) es 0, la guardia entra y devuelve 0. Cumple el contrato.",
    explain:"La guardia detecta la lista vacía y devuelve 0, tal como manda la spec. El borde está atendido antes de contar." },
  { id:"n4-3", short:"4.3 Tipos en la spec", tag:"4.3 · Tipos del contrato", title:"Texto entra, texto sale",
    context:"La spec dice: «`saludo(nombre)` recibe texto y devuelve texto: \"Hola, \" + nombre»». ¿Qué imprime?",
    code:["def saludo(nombre):","    return \"Hola, \" + nombre","","print(saludo(\"Ana\"))"],
    expected:"Hola, Ana", expId:"a",
    opts:[["Hola, Ana","Concatena el saludo con el nombre"],["Ana","Devuelve solo el nombre"],["None","No devuelve nada"],["Error de tipos","No se puede sumar texto"]],
    idea:"La spec también fija **tipos**: entra `str` (texto) y sale `str`. El `+` entre textos concatena, no suma números.",
    example:["# Spec: saludo(str) -> str","def saludo(nombre):","    return \"Hola, \" + nombre","saludo(\"Luis\")  # \"Hola, Luis\""],
    why:"Si la spec no dijera los tipos, un `+` podría sumar números en vez de unir textos, y nadie sabría qué esperar.",
    pitfall:"Ojo: `\"Hola, \" + 5` rompería con TypeError. El tipo de entrada es parte del contrato.",
    frames:[["entrada","\"Ana\" (str)"],["operación","\"Hola, \" + nombre"],["salida","\"Hola, Ana\""]],
    wt:{0:["Spec: entra **texto**, sale **texto**."],1:["Une el saludo fijo con el nombre: **concatenación**."],3:["saludo(\"Ana\") imprime **`Hola, Ana`**." ]},
    temp:{code:["def saludo(nombre):","    return \"Hola, \" + nombre","","print(saludo(\"Luis\"))"],notes:["Mismo contrato, otro nombre.","Resultado: **`Hola, Luis`**."],q:"¿Y saludo(5)?",a:"**TypeError**: la spec pide texto, no número."},
    check:{p:"En la spec, ¿para qué nombrar los tipos de entrada y salida?",opts:["Para alargar el documento","Para saber qué operaciones son válidas","Para asustar al agente"],c:"b",right:"Los tipos dicen qué se puede hacer con cada valor.",wrong:"Sin tipos, el '+' es ambiguo: ¿suma o concatena?"},
    practice:[
      {code:["def saludo(nombre):","    return \"Hola, \" + nombre","","print(saludo(\"Luis\"))"],p:"¿Qué imprime?",opts:["Hola, Luis","Luis","HolaLuis"],c:"a",f:"\"Hola, \" + \"Luis\" = \"Hola, Luis\" (con la coma y el espacio del literal)."},
      {code:["def saludo(nombre):","    return \"Hola, \" + nombre","","print(saludo(5))"],p:"¿Qué imprime?",opts:["Hola, 5","NameError","TypeError"],c:"c",f:"Texto + número no se puede: TypeError. La spec pedía texto."}],
    takeaway:"La spec fija tipos además de valores: así el '+' tiene un solo significado.",
    connect:"Vuelve a los tipos de N1.2: None dejaba de ser texto porque append lo devolvía «vacío».",
    h1:"Entra \"Ana\", un texto. ¿Qué hace el '+' entre dos textos?",
    h2:"En Python, texto + texto concatena: \"Hola, \" + \"Ana\".",
    explain:"La concatenación une \"Hola, \" con \"Ana\" y devuelve \"Hola, Ana\", tal como promete la spec de tipos str → str." },
  { id:"n4-4", short:"4.4 Boss", tag:"4.4 · Boss: el contrato manda", title:"Dos asserts salidos de la spec", boss:true,
    context:"La spec de `area` promete: «base × altura ÷ 2; con base 0 devuelve 0». El agente escribió la función y estos asserts. ¿Qué imprime?",
    code:["def area(base, altura):","    return base * altura / 2","","assert area(4, 3) == 6","assert area(0, 5) == 0","print(\"contrato OK\")"],
    expected:"contrato OK", expId:"b",
    opts:[["AssertionError","Algún assert falla"],["contrato OK","Ambos asserts pasan"],["6","Imprime el área"],["None","No imprime nada"]],
    idea:"Los **asserts se escriben desde la spec**: uno para el caso normal y otro para el borde (base 0). Si los dos pasan, el contrato se cumple.",
    example:["# Spec: area = base x altura / 2; base 0 -> 0","assert area(4, 3) == 6   # caso normal","assert area(0, 5) == 0   # borde"],
    why:"Un assert por cada promesa de la spec convierte el documento en una prueba ejecutable.",
    pitfall:"Ojo: `4 * 3 / 2` da `6.0`, y `6.0 == 6` es True en Python. El assert pasa aunque el tipo sea float.",
    frames:[["promesa 1","area(4,3) = 6"],["promesa 2 (borde)","area(0,5) = 0"],["asserts","2/2 en verde"]],
    wt:{0:["Spec: **base × altura ÷ 2**."],3:["Primer assert: 4×3÷2 = **6.0**, y `6.0 == 6` es True."],4:["Borde: base **0** → **0**. Segundo assert en verde."],5:["Los dos pasaron: imprime **`contrato OK`**." ]},
    temp:{code:["def area(base, altura):","    return base * altura / 2","","assert area(2, 2) == 2","print(\"otro contrato OK\")"],notes:["2×2÷2 = **2.0**, igual a 2.","Resultado: **`otro contrato OK`**."],q:"¿Y si el assert dijera == 5?",a:"**AssertionError**: la spec no prometía 5."},
    check:{p:"¿De dónde salen los asserts de un buen test?",opts:["De la imaginación","De cada promesa de la spec","Del código, tal cual quedó"],c:"b",right:"Cada promesa escrita se vuelve un assert.",wrong:"Si el test se escribe desde el código, solo prueba que el código se repite a sí mismo."},
    practice:[
      {code:["def area(base, altura):","    return base * altura / 2","","assert area(5, 2) == 5","print(\"OK\")"],p:"¿Qué imprime?",opts:["OK","AssertionError","5"],c:"a",f:"5×2÷2 = 5.0, y == 5 es True."},
      {code:["def area(base, altura):","    return base * altura","","assert area(4, 3) == 6","print(\"OK\")"],p:"¿Qué imprime?",opts:["OK","AssertionError","12"],c:"b",f:"Sin ÷2 da 12, no 6: incumple la spec y el assert frena."}],
    takeaway:"Boss: escribe asserts desde cada promesa de la spec (normal + borde). En verde = contrato cumplido.",
    connect:"Cierra N4: spec → código → asserts. Ese ciclo es tu firma como ingeniero.",
    h1:"Hay dos promesas: el caso normal y el borde. Revisa cada assert contra su promesa.",
    h2:"4×3÷2 = 6.0 == 6 ✓ y 0×5÷2 = 0 ✓. Los dos pasan y se imprime «contrato OK».",
    explain:"Ambos asserts salidos de la spec pasan: 6.0 == 6 y el borde con base 0 da 0. Por eso imprime «contrato OK».",
    bossFix:["# Spec: area(base, altura) = base x altura / 2","# Bordes: base o altura 0 -> 0","assert area(4, 3) == 6","assert area(0, 5) == 0"] },
];

const N5 = [
  { id:"n5-1", short:"5.1 Contar archivos", tag:"5.1 · Scripts: contar lo repetido", title:"Cuenta los a.txt sin mirarlos",
    context:"Un script debe contar cuántos archivos se llaman `a.txt` en una lista. ¿Qué imprime?",
    code:["nombres = [\"a.txt\", \"b.txt\", \"a.txt\"]","conteo = 0","for n in nombres:","    if n == \"a.txt\":","        conteo += 1","print(f\"a.txt:{conteo}\")"],
    expected:"a.txt:2", expId:"c",
    opts:[["a.txt:1","Cuenta solo el primero"],["a.txt:3","Cuenta todos los archivos"],["a.txt:2","Dos veces aparece a.txt"],["a.txt:0","No cuenta ninguno"]],
    idea:"Un script es un **receta repetible**: recorre la lista con `for`, compara cada elemento y suma 1 solo cuando coincide.",
    example:["nombres = [\"a.txt\", \"b.txt\"]","conteo = 0","for n in nombres:","    if n == \"a.txt\": conteo += 1"],
    why:"Contar «a ojo» no escala: con 400 archivos, el bucle sigue siendo exacto y el ojo no.",
    pitfall:"Ojo: el `conteo += 1` va dentro del `if`. Fuera, contaría los tres nombres.",
    frames:[["lista","3 nombres"],["coinciden","a.txt x2"],["salida","a.txt:2"]],
    wt:{0:["La lista tiene **tres** nombres."],1:["El contador arranca en **0**."],3:["Pregunta por cada nombre: ¿es **\"a.txt\"**?"],4:["Dos coinciden: conteo llega a **2**."],5:["Imprime **`a.txt:2`**." ]},
    temp:{code:["nombres = [\"a.txt\", \"b.txt\", \"a.txt\", \"a.txt\"]","conteo = 0","for n in nombres:","    if n == \"a.txt\":","        conteo += 1","print(f\"a.txt:{conteo}\")"],notes:["Ahora `a.txt` aparece **tres** veces.","Resultado: **`a.txt:3`**."],q:"¿Y si la lista viniera vacía?",a:"**a.txt:0**: el bucle no corre y el contador queda en 0."},
    check:{p:"¿Por qué el `conteo += 1` debe ir dentro del `if`?",opts:["Por estética","Para sumar solo cuando coincide","Para correr más rápido"],c:"b",right:"La indentación decide la condición.",wrong:"Si sumara fuera del if, contaría también los b.txt."},
    practice:[
      {code:["nombres = [\"b.txt\", \"b.txt\"]","conteo = 0","for n in nombres:","    if n == \"a.txt\":","        conteo += 1","print(f\"a.txt:{conteo}\")"],p:"¿Qué imprime?",opts:["a.txt:2","a.txt:0","a.txt:1"],c:"b",f:"Ningún nombre es a.txt: conteo queda en 0."},
      {code:["nombres = [\"a.txt\"]","conteo = 0","for n in nombres:","    if n == \"a.txt\":","        conteo += 1","print(conteo)"],p:"¿Qué imprime?",opts:["0","1","a.txt:1"],c:"b",f:"Una coincidencia: imprime 1."}],
    takeaway:"Automatiza con for + if: recorre todo, suma solo lo que coincide y deja el número como evidencia.",
    connect:"Es el contador de fallos de N2.3 aplicado a tu máquina: mismo patrón, otro problema.",
    h1:"Recorre la lista nombre a nombre y marca cada vez que sea «a.txt».",
    h2:"Aparece dos veces («a.txt», «b.txt», «a.txt»): el contador llega a 2.",
    explain:"El bucle compara cada nombre con \"a.txt\" y suma solo en las coincidencias: hay dos. Por eso imprime a.txt:2." },
  { id:"n5-2", short:"5.2 Sumar ventas", tag:"5.2 · Scripts: acumular", title:"El total de ventas sin calculadora",
    context:"Un script suma las ventas del día guardadas en una lista. ¿Qué imprime?",
    code:["ventas = [10, 20, 30]","total = 0","for v in ventas:","    total += v","print(f\"total:{total}\")"],
    expected:"total:60", expId:"b",
    opts:[["total:6","Suma solo el último dígito"],["total:60","10 + 20 + 30"],["total:100","Suma de más"],["total:30","Solo la última venta"]],
    idea:"Acumular es repetir el patrón de N2: contador en 0 y `+=` en cada vuelta. El script no se cansa ni se equivoca de dedo.",
    example:["ventas = [10, 20, 30]","total = 0","for v in ventas:","    total += v  # 10 -> 30 -> 60"],
    why:"Lo que haces tres veces a mano merece un script: la cuarta vez ya lo corre solo.",
    pitfall:"Ojo: `total = 0` va ANTES del bucle. Dentro, se reiniciaría en cada vuelta y quedaría solo la última venta.",
    frames:[["ventas","[10, 20, 30]"],["vueltas","0 -> 10 -> 30 -> 60"],["salida","total:60"]],
    wt:{0:["Las ventas del día: **10, 20 y 30**."],1:["El acumulador arranca en **0** (fuera del bucle)."],3:["Suma: 0+10=10, +20=30, +30=**60**."],4:["Imprime **`total:60`**." ]},
    temp:{code:["ventas = [5, 5]","total = 0","for v in ventas:","    total += v","print(f\"total:{total}\")"],notes:["Mismo script, otros datos.","Resultado: **`total:10`**."],q:"¿Y si ventas viniera vacía?",a:"**total:0**: sin vueltas, el acumulador no se mueve."},
    check:{p:"¿Qué pasa si `total = 0` va dentro del for?",opts:["Nada","Se reinicia cada vuelta y queda la última venta","Da error"],c:"b",right:"Cada vuelta volvería a 0 antes de sumar.",wrong:"El acumulador debe vivir fuera del bucle para arrastrar la suma."},
    practice:[
      {code:["ventas = [5, 5]","total = 0","for v in ventas:","    total += v","print(total)"],p:"¿Qué imprime?",opts:["5","10","0"],c:"b",f:"0 + 5 + 5 = 10."},
      {code:["ventas = []","total = 0","for v in ventas:","    total += v","print(total)"],p:"¿Qué imprime?",opts:["Error","0","None"],c:"b",f:"Sin elementos no hay vueltas: total queda en 0."}],
    takeaway:"Acumulador fuera del bucle + += dentro: el script suma lo repetitivo sin equivocarse.",
    connect:"Mismo esqueleto que range en N2.1: cambiar la lista cambia el trabajo, no la receta.",
    h1:"Suma en orden: 0 + 10 + 20 + 30.",
    h2:"El acumulador termina en 60. Por eso imprime total:60.",
    explain:"El bucle acumula 10, luego 20, luego 30 sobre el total en 0: termina en 60. El script imprime total:60." },
  { id:"n5-3", short:"5.3 Copias programadas", tag:"5.3 · Scripts: el paso de range", title:"Copias cada 6 horas",
    context:"Un script de respaldo debe correr a las horas 0, 6, 12 y 18. Cuenta las copias con `range`. ¿Qué imprime?",
    code:["copias = 0","for hora in range(0, 24, 6):","    copias += 1","print(f\"copias:{copias}\")"],
    expected:"copias:4", expId:"c",
    opts:[["copias:24","Una por cada hora"],["copias:6","El paso, no las vueltas"],["copias:4","0, 6, 12 y 18"],["copias:3","Sin contar la inicial"]],
    idea:"`range(inicio, fin, paso)` salta de a poco: aquí entrega **0, 6, 12, 18**. El script de respaldo corre 4 veces, no 24.",
    example:["for hora in range(0, 24, 6):","    print(hora)  # 0 6 12 18"],
    why:"Programar tareas es decidir el paso: cada 6 horas, no cada hora. Range lo expresa en una línea.",
    pitfall:"Ojo: el fin (24) nunca entra, igual que en N2.1. Por eso son 4 copias y no 5.",
    frames:[["range","0, 6, 12, 18"],["vueltas","4"],["salida","copias:4"]],
    wt:{0:["Contador de copias en **0**."],1:["`range(0, 24, 6)`: **0, 6, 12, 18** (el 24 queda fuera)."],2:["Cuatro vueltas: copias llega a **4**."],3:["Imprime **`copias:4`**." ]},
    temp:{code:["copias = 0","for hora in range(0, 12, 6):","    copias += 1","print(f\"copias:{copias}\")"],notes:["Ahora el fin es **12**: solo 0 y 6.","Resultado: **`copias:2`**."],q:"¿Y range(0, 24, 12)?",a:"**copias:2** (0 y 12)."},
    check:{p:"¿Cuántas veces corre `range(0, 24, 6)`?",opts:["24 veces","6 veces","4 veces"],c:"c",right:"0, 6, 12, 18: cuatro valores.",wrong:"El paso salta de 6 en 6 y el 24 no entra."},
    practice:[
      {code:["copias = 0","for hora in range(0, 12, 6):","    copias += 1","print(copias)"],p:"¿Cuántas copias?",opts:["2","12","6"],c:"a",f:"Solo 0 y 6: dos vueltas."},
      {code:["copias = 0","for hora in range(24):","    copias += 1","print(copias)"],p:"¿Cuántas copias?",opts:["24","6","4"],c:"a",f:"range(24) es 0..23: veinticuatro vueltas."}],
    takeaway:"range(a, b, paso) programa el ritmo: inicio, fin exclusivo y salto en una sola línea.",
    connect:"Vuelve al range de N2.1 con el tercer número: el paso que allí solo se mencionó.",
    h1:"Enumera los valores: 0, 6, 12, 18... ¿y luego?",
    h2:"El 24 queda fuera (fin exclusivo): son 4 copias, no 5 ni 24.",
    explain:"range(0, 24, 6) entrega 0, 6, 12 y 18: cuatro vueltas. El contador termina en copias:4." },
  { id:"n5-4", short:"5.4 Boss", tag:"5.4 · Boss: el script que nunca rompe", title:"Inventario con respaldo", boss:true,
    context:"Tu script de inventario consulta productos que quizá no existen. El agente usó `get` con respaldo 0. ¿Qué imprime al final?",
    code:["def inventario(nombre):","    stock = {\"cuadernos\": 5, \"lapices\": 9}","    return stock.get(nombre, 0)","","assert inventario(\"cuadernos\") == 5","assert inventario(\"borradores\") == 0","print(\"inventario OK\")"],
    expected:"inventario OK", expId:"b",
    opts:[["KeyError","Falla al buscar borradores"],["inventario OK","Ambos asserts pasan"],["5","Imprime el stock"],["None","No imprime nada"]],
    idea:"El script maduro combina todo: función + diccionario + **`get` con respaldo** para lo que no existe. Nunca rompe por un producto ausente.",
    example:["stock = {\"cuadernos\": 5}","stock.get(\"borradores\", 0)  # 0, sin error","stock[\"borradores\"]          # KeyError"],
    why:"Un script que corre solo debe sobrevivir a los datos reales: ausentes incluidos.",
    pitfall:"Ojo: con `stock[\"borradores\"]` directo, este mismo script moriría con KeyError (reto 3.2).",
    frames:[["existe","cuadernos -> 5"],["no existe","borradores -> 0 (respaldo)"],["asserts","2/2 en verde"]],
    wt:{0:["Define el inventario: busca en `stock` con **get**."],2:["Producto ausente → respaldo **0**, sin error."],4:["cuadernos da **5**: primer assert en verde."],5:["borradores no existe → **0**: segundo assert en verde."],6:["Imprime **`inventario OK`**." ]},
    temp:{code:["def inventario(nombre):","    stock = {\"cuadernos\": 5}","    return stock.get(nombre, 7)","","print(inventario(\"borradores\"))"],notes:["Cambia el respaldo a **7**.","Resultado: **`7`**."],q:"¿Y con stock[\"borradores\"]?",a:"**KeyError**: sin respaldo no hay red."},
    check:{p:"¿Qué hace `get(nombre, 0)` cuando el producto no existe?",opts:["Lanza KeyError","Entrega 0 sin romperse","Entrega None siempre"],c:"b",right:"El respaldo 0 es la red de seguridad.",wrong:"get con respaldo nunca rompe por clave ausente."},
    practice:[
      {code:["def inventario(nombre):","    stock = {\"cuadernos\": 5}","    return stock.get(nombre, 0)","","print(inventario(\"cuadernos\"))"],p:"¿Qué imprime?",opts:["5","0","KeyError"],c:"a",f:"cuadernos existe con stock 5."},
      {code:["stock = {\"cuadernos\": 5}","print(stock[\"lapices\"])"],p:"¿Qué imprime?",opts:["0","KeyError","None"],c:"b",f:"Acceso directo sin la clave: KeyError."}],
    takeaway:"Boss: script = función + get con respaldo + asserts. Sobrevive a lo ausente y lo demuestra.",
    connect:"Cierra N5 juntando la agenda de N1.1 con los asserts de N4: tu primera herramienta real.",
    h1:"«borradores» no está en stock. ¿Rompe o entrega el respaldo?",
    h2:"get entrega 0 sin romperse: el segundo assert pasa y se imprime «inventario OK».",
    explain:"cuadernos devuelve 5 y borradores devuelve el respaldo 0 gracias a get: los dos asserts pasan y se imprime inventario OK.",
    bossFix:["def inventario(nombre):","    stock = {\"cuadernos\": 5, \"lapices\": 9}","    return stock.get(nombre, 0)"] },
];

const BOSS = [
  { id:"boss-1", short:"B.1 La skill", tag:"Boss · La skill verificada I", title:"Tu primera skill: promedio",
    context:"Juntas todo: una función pequeña, un assert desde la spec y evidencia impresa. ¿Qué imprime?",
    code:["def promedio(nums):","    return sum(nums) / len(nums)","","assert promedio([10, 20, 30]) == 20","print(\"skill OK\")"],
    expected:"skill OK", expId:"b",
    opts:[["AssertionError","El assert no se cumple"],["skill OK","El assert pasa y se imprime"],["20","Imprime el promedio"],["None","No imprime nada"]],
    idea:"Una **skill verificada** es una función pequeña con su contrato probado: el assert comprueba la promesa y el print deja la evidencia.",
    example:["# Skill: promedio(nums) -> número","assert promedio([10, 20]) == 15","print(\"evidencia: OK\")"],
    why:"Publicar código sin assert es publicar una promesa. Con assert, es publicar una prueba.",
    pitfall:"Ojo: `60 / 3` da `20.0`, y `20.0 == 20` es True. El assert compara valores, no tipos.",
    frames:[["spec","promedio = suma / cantidad"],["assert","promedio 20 ✓"],["evidencia","skill OK"]],
    wt:{0:["La skill: promedia una lista de números."],1:["Suma y divide entre **cuántos** hay."],3:["(10+20+30)/3 = **20.0** → assert en verde."],4:["Imprime la evidencia: **`skill OK`**." ]},
    temp:{code:["def promedio(nums):","    return sum(nums) / len(nums)","","assert promedio([10, 20]) == 99","print(\"skill OK\")"],notes:["El promedio real es **15.0**, no 99.","El assert **`AssertionError`** frena todo."],q:"¿Saldría «skill OK»?",a:"**No**: sin assert en verde no hay evidencia."},
    check:{p:"¿Qué convierte una función en una skill verificada?",opts:["Que sea larga","Su assert en verde desde la spec","Que el autor la apruebe"],c:"b",right:"Contrato + assert + evidencia impresa.",wrong:"La aprobación sin prueba es solo una opinión."},
    practice:[
      {code:["def promedio(nums):","    return sum(nums) / len(nums)","","print(promedio([10, 20]))"],p:"¿Qué imprime?",opts:["30","15.0","None"],c:"b",f:"30 ÷ 2 = 15.0."},
      {code:["def promedio(nums):","    return sum(nums) / len(nums)","","assert promedio([10, 20]) == 99","print(\"OK\")"],p:"¿Qué imprime?",opts:["OK","AssertionError","15.0"],c:"b",f:"15.0 no es 99: el assert frena con AssertionError."}],
    takeaway:"Skill verificada = spec + función + assert en verde + evidencia impresa.",
    connect:"Es el ciclo de N4 completo en 5 líneas: el portafolio mínimo publicable.",
    h1:"Calcula: (10 + 20 + 30) ÷ 3. ¿Cuánto da y qué afirma el assert?",
    h2:"Da 20.0, y 20.0 == 20 es True: el assert pasa y se imprime «skill OK».",
    explain:"El promedio es 20.0, igual a 20, así que el assert pasa y el script imprime su evidencia: skill OK." },
  { id:"boss-2", short:"B.2 Caza el typo", tag:"Boss · La skill verificada II", title:"El typo que delata al agente",
    context:"Otra skill ajena promete saludar a cualquiera. El agente escribió `nombree` con doble e. ¿Qué hace Python?",
    code:["def saluda(nombre):","    return \"Hola, \" + nombree","","print(saluda(\"Ana\"))"],
    expected:"NameError", expId:"b",
    opts:[["Hola, Ana","Saluda perfecto"],["NameError","Usa un nombre que no existe"],["Hola, nombree","Imprime el typo"],["None","No devuelve nada"]],
    idea:"El parámetro se llama **`nombre`**; el cuerpo busca **`nombree`**. Ese nombre no existe en ningún lado: `NameError` (tu reto 3.1 en vivo).",
    example:["def saluda(nombre):","    return \"Hola, \" + nombre  # bien","saluda(\"Ana\")  # \"Hola, Ana\""],
    why:"Auditar skills ajenas es leer cada nombre contra su definición: el typo de una letra es el bug más común.",
    pitfall:"Ojo: Python no se da cuenta «a qué te referías». Nombre distinto = nombre inexistente.",
    frames:[["definido","nombre (parámetro)"],["usado","nombree (typo)"],["resultado","NameError"]],
    wt:{0:["El parámetro se llama **`nombre`**."],1:["El cuerpo usa **`nombree`**: otro nombre, inexistente."],3:["Al llamarla: **`NameError`**." ]},
    temp:{code:["def saluda(nombre):","    return \"Hola, \" + nombre","","print(saluda(\"Ana\"))"],notes:["Ahora coinciden los nombres.","Resultado: **`Hola, Ana`**."],q:"¿Cuántas letras cambian el destino?",a:"**Una**: esa es la distancia entre OK y NameError."},
    check:{p:"¿Por qué Python no entiende `nombree` como `nombre`?",opts:["Porque es estricto con los nombres","Porque le falta una librería","Porque print falla"],c:"a",right:"Los nombres son exactos, sin autocompletado mental.",wrong:"Python busca el nombre literal; no infiere intenciones."},
    practice:[
      {code:["def saluda(nombre):","    return \"Hola, \" + nombre","","print(saluda(\"Ana\"))"],p:"¿Qué imprime?",opts:["NameError","Hola, Ana","None"],c:"b",f:"Los nombres coinciden: saluda perfecto."},
      {code:["nombre = \"Ana\"","print(nombres)"],p:"¿Qué imprime?",opts:["Ana","NameError","None"],c:"b",f:"Busca `nombres` (plural): no existe."}],
    takeaway:"Audita nombre contra nombre: un typo de una letra es un NameError esperando turno.",
    connect:"El mismo olfato de N3, ahora sobre skills completas: leer antes de confiar.",
    h1:"Compara el parámetro con el nombre usado en el return, letra por letra.",
    h2:"`nombre` vs `nombree`: Python lanza NameError al no encontrar el segundo.",
    explain:"El parámetro es `nombre` pero el cuerpo usa `nombree`, un nombre inexistente: NameError al llamar a saluda." },
  { id:"boss-3", short:"B.3 La suite cuenta", tag:"Boss · La skill verificada III", title:"La suite que cuenta, no opina",
    context:"Tu skill incluye una mini suite: recorre casos y cuenta los que no son pares. ¿Qué imprime?",
    code:["casos = [2, 4, 6]","fallos = 0","for n in casos:","    if n % 2 != 0:","        fallos += 1","print(f\"fallos:{fallos}\")"],
    expected:"fallos:0", expId:"b",
    opts:[["fallos:3","Cuenta todos los casos"],["fallos:0","Ningún caso es impar"],["fallos:1","Uno se escapa"],["fallos:6","Suma los valores"]],
    idea:"La suite **cuenta fallos** recorriendo casos (tu patrón de N2.3): cada impar sumaría 1. Aquí no hay ninguno.",
    example:["casos = [2, 4, 7]  # el 7 es impar","fallos quedaría en 1"],
    why:"Un número de fallos en la salida es evidencia auditable; «parece que pasa» no lo es.",
    pitfall:"Ojo: `n % 2 != 0` pregunta «¿sobra resto al dividir entre 2?» Solo los impares responden sí.",
    frames:[["casos","2 · 4 · 6"],["impares","ninguno"],["salida","fallos:0"]],
    wt:{0:["Tres casos, **todos pares**."],1:["Contador de fallos en **0**."],3:["Pregunta: ¿es **impar**?" ],4:["Ninguno lo es: el contador no se mueve."],5:["Imprime **`fallos:0`**." ]},
    temp:{code:["casos = [2, 4, 7]","fallos = 0","for n in casos:","    if n % 2 != 0:","        fallos += 1","print(f\"fallos:{fallos}\")"],notes:["El **7** sí es impar: suma 1.","Resultado: **`fallos:1`**."],q:"¿La suite sigue en verde?",a:"**No**: fallos:1 delata el caso roto."},
    check:{p:"¿Qué significa `fallos:0` en la salida?",opts:["Que no corrió nada","Que ningún caso falló","Que falta la suite"],c:"b",right:"Cero fallos contados en todos los casos.",wrong:"0 es el número más informativo: la suite corrió y nada falló."},
    practice:[
      {code:["casos = [1, 3]","fallos = 0","for n in casos:","    if n % 2 != 0:","        fallos += 1","print(fallos)"],p:"¿Qué imprime?",opts:["0","1","2"],c:"c",f:"Los dos son impares: fallos = 2."},
      {code:["casos = []","fallos = 0","for n in casos:","    if n % 2 != 0:","        fallos += 1","print(fallos)"],p:"¿Qué imprime?",opts:["Error","0","None"],c:"b",f:"Sin casos no hay fallos: imprime 0 en silencio."}],
    takeaway:"La suite publica su número: fallos:N. Cero es evidencia, no silencio.",
    connect:"N2.3 te enseñó a contar; aquí el conteo es la firma de tu skill.",
    h1:"Revisa cada caso: ¿alguno deja resto al dividir entre 2?",
    h2:"2, 4 y 6 son pares: ninguno suma. fallos queda en 0.",
    explain:"Ningún caso es impar, así que el contador nunca sube: la salida es fallos:0. La suite está en verde." },
  { id:"boss-4", short:"B.4 Boss Final", tag:"Boss · La skill verificada IV", title:"La guardia que cierra el curso", boss:true,
    context:"La skill final de `primero` promete: «vacía devuelve None». Esta versión trae la guardia. ¿Qué imprime?",
    code:["def primero(nums):","    if not nums:","        return None","    return nums[0]","","assert primero([]) is None","assert primero([7]) == 7","assert primero([1, 2]) == 1","print(\"skill verificada\")"],
    expected:"skill verificada", expId:"b",
    opts:[["IndexError","Falla en el primer assert"],["skill verificada","Los 3 asserts pasan"],["0","Devuelve cero con vacío"],["None","No imprime nada"]],
    idea:"La skill completa junta todo el curso: **spec con borde** (vacía → None), **guardia** antes del riesgo, y **asserts** como evidencia. Por eso pasa.",
    example:["# Spec: primero([]) es None; primero([7]) es 7","def primero(nums):","    if not nums: return None","    return nums[0]"],
    why:"Comparada con N2.4 (sin guardia, IndexError), esta versión demuestra la diferencia entre código que «anda» y código verificado.",
    pitfall:"Ojo: la guardia va ANTES de `nums[0]`. Después sería inútil: el IndexError ya habría explotado.",
    frames:[["spec","[] -> None"],["guardia","if not nums: return None"],["asserts","3/3 en verde"]],
    wt:{1:["La guardia atiende el **borde vacío** antes que nada."],3:["Con `[7]` no entra la guardia: devuelve **7**."],5:["`primero([]) is None`: **verde** gracias a la guardia."],7:["[`1, 2`] devuelve su primero: **1**, verde."],8:["Imprime **`skill verificada`**." ]},
    temp:{code:["def primero(nums):","    return nums[0]","","assert primero([]) is None","print(\"skill verificada\")"],notes:["Sin guardia, `[][0]` explota.","Resultado: **`IndexError`** (tu N2.4)."],q:"¿Qué cambió entre N2.4 y aquí?",a:"**La guardia**: dos líneas que convierten un crash en contrato."},
    check:{p:"¿Qué separa a esta skill de la versión de N2.4?",opts:["El nombre de la función","La guardia del caso vacío","El print final"],c:"b",right:"La guardia convierte el borde en contrato cumplido.",wrong:"Mismo esqueleto, distinta ingeniería: la guardia es la diferencia."},
    practice:[
      {code:["def primero(nums):","    if not nums:","        return None","    return nums[0]","","print(primero([]))"],p:"¿Qué imprime?",opts:["IndexError","None","0"],c:"b",f:"La guardia devuelve None antes de tocar nums[0]."},
      {code:["def primero(nums):","    return nums[0]","","print(primero([9]))"],p:"¿Qué imprime?",opts:["9","None","IndexError"],c:"a",f:"Con un elemento sí hay posición 0: imprime 9."}],
    takeaway:"Boss final: spec con borde + guardia + asserts + evidencia. Eso es una skill verificada.",
    connect:"Del primer `get` con respaldo a esta guardia: todo el curso es aprender a atender lo inesperado.",
    h1:"El primer assert pide None con la lista vacía. ¿Quién lo entrega sin romper?",
    h2:"La guardia `if not nums: return None` sale antes de nums[0]. Los 3 asserts pasan.",
    explain:"La guardia devuelve None para la lista vacía y nums[0] atiende el resto: los 3 asserts pasan y se imprime «skill verificada».",
    bossFix:["# Tu skill verificada (versión publicable)","# Spec: primero([]) -> None · primero([x,...]) -> x","def primero(nums):","    if not nums:","        return None","    return nums[0]"] },
];

const LEVELS_OUT = [
  { file: "level3Data.js", exportName: "LEVEL_3_CHALLENGES", retos: N3 },
  { file: "level4Data.js", exportName: "LEVEL_4_CHALLENGES", retos: N4 },
  { file: "level5Data.js", exportName: "LEVEL_5_CHALLENGES", retos: N5 },
  { file: "bossData.js", exportName: "LEVEL_6_CHALLENGES", retos: BOSS },
];

for (const lv of LEVELS_OUT) {
  const challenges = lv.retos.map((r) => L(r, 0));
  const header = lv.exportName === "LEVEL_6_CHALLENGES"
    ? "// Boss Final — Tu skill verificada · contenido editable (ED-Dev)\n"
    : "// Nivel " + lv.exportName.slice(5, 6) + " — retos nuevos · contenido editable (ED-Dev)\n";
  fs.writeFileSync(path.join(ROOT, "src", "data", lv.file), header + "export const " + lv.exportName + " = " + JSON.stringify(challenges, null, 2) + ";\n");
  console.log("escrito", lv.file, challenges.length, "retos");
}

// ---------- Parches: level1Data (mapa), main.js (registro) ----------
const fails = [];
function rep(text, oldStr, newStr, label) {
  if (text.includes(newStr)) { console.log("YA:", label); return text; }
  const n = text.split(oldStr).length - 1;
  if (n !== 1) { fails.push(label + " ocurrencias=" + n); return text; }
  console.log("OK:", label);
  return text.replace(oldStr, newStr);
}
let l1 = fs.readFileSync(path.join(ROOT, "src", "data", "level1Data.js"), "utf8");
for (const [id, badge] of [["n3", "4 retos · Pyodide real"], ["n4", "4 retos · Pyodide real"], ["n5", "4 retos · Pyodide real"], ["boss", "4 retos · El jefe final"]]) {
  const re = new RegExp("(id: '" + id + "',[\\s\\S]*?status: )'soon'");
  if (!re.test(l1)) { if (l1.includes("badge: '" + badge + "'")) { console.log("YA: mapa", id); continue; } fails.push("mapa " + id); continue; }
  l1 = l1.replace(re, "$1'open',\n    badge: '" + badge + "'");
  console.log("OK: mapa", id, "abierto");
}

let main = fs.readFileSync(path.join(ROOT, "src", "main.js"), "utf8");
main = rep(main, `import { LEVEL_2_CHALLENGES } from './data/level2Data.js';`,
`import { LEVEL_2_CHALLENGES } from './data/level2Data.js';
import { LEVEL_3_CHALLENGES } from './data/level3Data.js';
import { LEVEL_4_CHALLENGES } from './data/level4Data.js';
import { LEVEL_5_CHALLENGES } from './data/level5Data.js';
import { LEVEL_6_CHALLENGES } from './data/bossData.js';`,
"main: imports");

main = rep(main, `const LEVELS = {\n  n1: LEVEL_1_CHALLENGES,\n  n2: LEVEL_2_CHALLENGES,\n};`,
`const LEVELS = {\n  n1: LEVEL_1_CHALLENGES,\n  n2: LEVEL_2_CHALLENGES,\n  n3: LEVEL_3_CHALLENGES,\n  n4: LEVEL_4_CHALLENGES,\n  n5: LEVEL_5_CHALLENGES,\n  boss: LEVEL_6_CHALLENGES,\n};`,
"main: LEVELS");

const allNewIds = [...N3, ...N4, ...N5, ...BOSS].map((r) => r.id);
const audioList = [
  "n1-1", "n1-2", "n1-3", "n1-4", "n2-1", "n2-2", "n2-3", "n2-4", ...allNewIds,
].flatMap((id) => ["'" + id + "-idea'", "'" + id + "-check'"]);
const audioRe = /const AUDIO_READY = \[[\s\S]*?\];/;
if (!audioRe.test(main)) fails.push("AUDIO_READY no encontrado");
else { main = main.replace(audioRe, "const AUDIO_READY = [" + audioList.join(", ") + "];"); console.log("OK: AUDIO_READY con", audioList.length, "entradas"); }

main = rep(main,
`  victoryText() {\n    if (this.currentLevelId === 'n2') {`,
`  victoryText() {\n    if (this.currentLevelId === 'n3') {\n      return 'Cazaste \`NameError\`, \`KeyError\`, \`IndexError\` y \`ZeroDivisionError\` antes de que rompieran producción.';\n    }\n    if (this.currentLevelId === 'n4') {\n      return 'Escribiste la spec primero: el contrato decidió si el código servía.';\n    }\n    if (this.currentLevelId === 'n5') {\n      return 'Convertiste tareas repetidas en scripts que corren solos y no se equivocan.';\n    }\n    if (this.currentLevelId === 'boss') {\n      return 'Tu skill quedó verificada: spec, código limpio y evidencia en verde. Eso se publica.';\n    }\n    if (this.currentLevelId === 'n2') {`,
"main: victoryText x nivel");

if (fails.length) { console.error("FALLOS:\n" + fails.join("\n")); process.exit(1); }
fs.writeFileSync(path.join(ROOT, "src", "data", "level1Data.js"), l1);
fs.writeFileSync(path.join(ROOT, "src", "main.js"), main);
console.log("parches guardados");

// ---------- Audios Edge TTS (idea/check Dalia, takeaway Jorge) ----------
const plainTxt = (s) => s.replace(/\*\*/g, "").split(String.fromCharCode(96)).join("").replace(/\s+/g, " ").trim();
const audioDir = path.join(ROOT, "public", "audio");
async function tts(text, voice, out) {
  if (fs.existsSync(out) && fs.statSync(out).size > 4000) return "cache";
  await run("uvx", ["edge-tts", "--voice", voice, "--rate=-5%", "--text", text, "--write-media", out], { cwd: ROOT, timeout: 120000 });
  return "nuevo";
}
let nNew = 0;
for (const r of [...N3, ...N4, ...N5, ...BOSS]) {
  const jobs = [
    [plainTxt(r.idea), "es-MX-DaliaNeural", r.id + "-idea.mp3"],
    [plainTxt(r.check.p), "es-MX-DaliaNeural", r.id + "-check.mp3"],
    [plainTxt(r.takeaway), "es-MX-JorgeNeural", r.id + "-takeaway.mp3"],
  ];
  for (const [text, voice, file] of jobs) {
    const st = await tts(text, voice, path.join(audioDir, file));
    if (st === "nuevo") nNew++;
  }
  console.log("audio", r.id, "ok");
}
console.log("AUDIOS nuevos:", nNew);