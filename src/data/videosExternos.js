// Videos recomendados (externos) y nuestro curso en YouTube (ED-Dev)
// Dato editable: agregar un video o playlist = una línea. La UI no se toca.
export const VIDEOS_EXTERNOS = [
  {
    id: "soydalto-programar",
    titulo: "Aprende a programar desde cero",
    canal: "Soy Dalto",
    playlist: "PLE8uP447fYpi85HUd2hAT8jjMSTZa2z2F",
    nota: "Fundamentos: la base de N1–N5.",
  },
  {
    id: "soydalto-ia",
    titulo: "Cursos de IA desde cero (completo)",
    canal: "Soy Dalto",
    playlist: "PLE8uP447fYpg6gy99SxPz1w2Omp9UooqG",
    nota: "Agentes e IA: el tema de 2027.",
  },
  {
    id: "soydalto-programacion",
    titulo: "La programación no es solo código",
    canal: "Soy Dalto",
    playlist: "PLE8uP447fYpgVUZpmpsRJ23G0kzIZnFmK",
    nota: "Mentalidad profesional.",
  },
  {
    id: "soydalto-carrera",
    titulo: "Carrera de desarrollador web (50 videos)",
    canal: "Soy Dalto",
    playlist: "PLE8uP447fYpiWxfqCnoHZx03zCsUAzDUW",
    nota: "Visión de carrera (opcional).",
  },
];

// Nuestro curso en YouTube: se llena cuando se suban los videos.
// Formato: { id, titulo, url, nivel, youtubeId } → el grupo se oculta mientras esté vacío.
export const YOUTUBE_CURSO = [
  {
    "id": "v00",
    "titulo": "Cómo usar esta escuela (PORTADA · EMPIEZA AQUÍ)",
    "url": "https://www.youtube-nocookie.com/embed/rQzniJfDJtI",
    "nivel": "",
    "youtubeId": "rQzniJfDJtI"
  },
  {
    "id": "v01",
    "titulo": "Qué es un programa (NIVEL 01 · TEORÍA)",
    "url": "https://www.youtube-nocookie.com/embed/jsfTjU_M-Vs",
    "nivel": "01",
    "youtubeId": "jsfTjU_M-Vs"
  },
  {
    "id": "v02",
    "titulo": "1.1 · ¿Qué imprime? · Lee antes de correr",
    "url": "https://www.youtube-nocookie.com/embed/fH2EiJQcYQE",
    "nivel": "",
    "youtubeId": "fH2EiJQcYQE"
  },
  {
    "id": "v03",
    "titulo": "Tipos: texto, número (NIVEL 01 · TEORÍA)",
    "url": "https://www.youtube-nocookie.com/embed/WwWEtpVNcMw",
    "nivel": "01",
    "youtubeId": "WwWEtpVNcMw"
  },
  {
    "id": "v04",
    "titulo": "1.2 · Predice el tipo · La trampa del método en sitio",
    "url": "https://www.youtube-nocookie.com/embed/FY1gPnnvzcE",
    "nivel": "",
    "youtubeId": "FY1gPnnvzcE"
  },
  {
    "id": "v05",
    "titulo": "Qué es un test (NIVEL 01 · TEORÍA)",
    "url": "https://www.youtube-nocookie.com/embed/Ih76VdkLdbE",
    "nivel": "01",
    "youtubeId": "Ih76VdkLdbE"
  },
  {
    "id": "v06",
    "titulo": "1.3 · El test decide · Juez automático con assert",
    "url": "https://www.youtube-nocookie.com/embed/zT0bPF2186Q",
    "nivel": "",
    "youtubeId": "zT0bPF2186Q"
  },
  {
    "id": "v07",
    "titulo": "1.4 · Boss: caza el bug · El caso vacío: average([])",
    "url": "https://www.youtube-nocookie.com/embed/l7BeAUCFusg",
    "nivel": "",
    "youtubeId": "l7BeAUCFusg"
  },
  {
    "id": "v08",
    "titulo": "for y range: el barrido (NIVEL 02 · TEORÍA)",
    "url": "https://www.youtube-nocookie.com/embed/rBZHt1hKTs0",
    "nivel": "02",
    "youtubeId": "rBZHt1hKTs0"
  },
  {
    "id": "v09",
    "titulo": "2.1 · for y range · Cuenta hasta donde digas",
    "url": "https://www.youtube-nocookie.com/embed/7HFopggnOGg",
    "nivel": "",
    "youtubeId": "7HFopggnOGg"
  },
  {
    "id": "v10",
    "titulo": "while: repetir mientras (NIVEL 02 · TEORÍA)",
    "url": "https://www.youtube-nocookie.com/embed/B8pF3OcE4Iw",
    "nivel": "02",
    "youtubeId": "B8pF3OcE4Iw"
  },
  {
    "id": "v11",
    "titulo": "2.2 · while · El contador que decide cuándo parar",
    "url": "https://www.youtube-nocookie.com/embed/XRJJes9kL6Y",
    "nivel": "",
    "youtubeId": "XRJJes9kL6Y"
  },
  {
    "id": "v12",
    "titulo": "Casos borde: contar fallos (NIVEL 02 · TEORÍA)",
    "url": "https://www.youtube-nocookie.com/embed/v3IU233ByYQ",
    "nivel": "02",
    "youtubeId": "v3IU233ByYQ"
  },
  {
    "id": "v13",
    "titulo": "2.3 · contar fallos · El test cuenta, no adivina",
    "url": "https://www.youtube-nocookie.com/embed/swl2-fBWDXk",
    "nivel": "",
    "youtubeId": "swl2-fBWDXk"
  },
  {
    "id": "v14",
    "titulo": "2.4 · Boss: el test manda · Tres asserts que mandan",
    "url": "https://www.youtube-nocookie.com/embed/b1tgHIKY_Z4",
    "nivel": "",
    "youtubeId": "b1tgHIKY_Z4"
  },
  {
    "id": "v15",
    "titulo": "Caza el bug (NIVEL 03 · ADELANTO)",
    "url": "https://www.youtube-nocookie.com/embed/A8NNoOuoT7s",
    "nivel": "03",
    "youtubeId": "A8NNoOuoT7s"
  },
  {
    "id": "v16",
    "titulo": "Escribe la spec (NIVEL 04 · ADELANTO)",
    "url": "https://www.youtube-nocookie.com/embed/tInuyO8Fy9I",
    "nivel": "04",
    "youtubeId": "tInuyO8Fy9I"
  },
  {
    "id": "v17",
    "titulo": "Haz scripts (NIVEL 05 · ADELANTO)",
    "url": "https://www.youtube-nocookie.com/embed/AhVowBfvJiE",
    "nivel": "05",
    "youtubeId": "AhVowBfvJiE"
  },
  {
    "id": "v18",
    "titulo": "Tu skill verificada (BOSS FINAL · ADELANTO)",
    "url": "https://www.youtube-nocookie.com/embed/KO4PG28sG8Q",
    "nivel": "",
    "youtubeId": "KO4PG28sG8Q"
  },
  {
    "id": "v19",
    "titulo": "3.1 · NameError · El nombre mal escrito",
    "url": "https://www.youtube-nocookie.com/embed/g_-3FOV278w",
    "nivel": "",
    "youtubeId": "g_-3FOV278w"
  },
  {
    "id": "v20",
    "titulo": "3.2 · KeyError · La clave que no está",
    "url": "https://www.youtube-nocookie.com/embed/EbvLdFwj9Eg",
    "nivel": "",
    "youtubeId": "EbvLdFwj9Eg"
  },
  {
    "id": "v21",
    "titulo": "3.3 · IndexError · La posición que no existe",
    "url": "https://www.youtube-nocookie.com/embed/NMA8bz085nA",
    "nivel": "",
    "youtubeId": "NMA8bz085nA"
  },
  {
    "id": "v22",
    "titulo": "3.4 · Boss: caza el bug · El divisor cero disfrazado",
    "url": "https://www.youtube-nocookie.com/embed/qU0Km9358Lw",
    "nivel": "",
    "youtubeId": "qU0Km9358Lw"
  },
  {
    "id": "v23",
    "titulo": "4.1 · Escribe la spec · La función que promete doble",
    "url": "https://www.youtube-nocookie.com/embed/YJavetfo4T0",
    "nivel": "",
    "youtubeId": "YJavetfo4T0"
  },
  {
    "id": "v24",
    "titulo": "4.2 · El caso borde en la spec · Vacío devuelve 0, dice la spec",
    "url": "https://www.youtube-nocookie.com/embed/TuMqEMKbNi4",
    "nivel": "",
    "youtubeId": "TuMqEMKbNi4"
  },
  {
    "id": "v25",
    "titulo": "4.3 · Tipos del contrato · Texto entra, texto sale",
    "url": "https://www.youtube-nocookie.com/embed/kSeBtAomm-A",
    "nivel": "",
    "youtubeId": "kSeBtAomm-A"
  },
  {
    "id": "v26",
    "titulo": "4.4 · Boss: el contrato manda · Dos asserts salidos de la spec",
    "url": "https://www.youtube-nocookie.com/embed/y7uA31FuX74",
    "nivel": "",
    "youtubeId": "y7uA31FuX74"
  },
  {
    "id": "v27",
    "titulo": "5.1 · Scripts: contar lo repetido · Cuenta los a.txt sin mirarlos",
    "url": "https://www.youtube-nocookie.com/embed/aaieg4Mt6BQ",
    "nivel": "",
    "youtubeId": "aaieg4Mt6BQ"
  },
  {
    "id": "v28",
    "titulo": "5.2 · Scripts: acumular · El total de ventas sin calculadora",
    "url": "https://www.youtube-nocookie.com/embed/yCr8VAm-7rU",
    "nivel": "",
    "youtubeId": "yCr8VAm-7rU"
  },
  {
    "id": "v29",
    "titulo": "5.3 · Scripts: el paso de range · Copias cada 6 horas",
    "url": "https://www.youtube-nocookie.com/embed/k8CVJzBTqT0",
    "nivel": "",
    "youtubeId": "k8CVJzBTqT0"
  },
  {
    "id": "v30",
    "titulo": "5.4 · Boss: el script que nunca rompe · Inventario con respaldo",
    "url": "https://www.youtube-nocookie.com/embed/-AdjAGaNCJU",
    "nivel": "",
    "youtubeId": "-AdjAGaNCJU"
  },
  {
    "id": "v31",
    "titulo": "Boss · La skill verificada I · Tu primera skill: promedio",
    "url": "https://www.youtube-nocookie.com/embed/YkwLrxkz-A0",
    "nivel": "",
    "youtubeId": "YkwLrxkz-A0"
  },
  {
    "id": "v32",
    "titulo": "Boss · La skill verificada II · El typo que delata al agente",
    "url": "https://www.youtube-nocookie.com/embed/FAOs0za_16w",
    "nivel": "",
    "youtubeId": "FAOs0za_16w"
  },
  {
    "id": "v33",
    "titulo": "Boss · La skill verificada III · La suite que cuenta, no opina",
    "url": "https://www.youtube-nocookie.com/embed/PNXAUlQyEfM",
    "nivel": "",
    "youtubeId": "PNXAUlQyEfM"
  },
  {
    "id": "v34",
    "titulo": "Boss · La skill verificada IV · La guardia que cierra el curso",
    "url": "https://www.youtube-nocookie.com/embed/PYEjbx045wU",
    "nivel": "",
    "youtubeId": "PYEjbx045wU"
  },
  {
    "id": "v35",
    "titulo": "6.1 · ¿Qué hace? · Dos funciones, una historia",
    "url": "https://www.youtube-nocookie.com/embed/sfWwIcbAQD4",
    "nivel": "",
    "youtubeId": "sfWwIcbAQD4"
  },
  {
    "id": "v36",
    "titulo": "6.2 · Traza · El precio que cambia de valor",
    "url": "https://www.youtube-nocookie.com/embed/G2SM3ocIMnQ",
    "nivel": "",
    "youtubeId": "G2SM3ocIMnQ"
  },
  {
    "id": "v37",
    "titulo": "6.3 · Code smell · Tres veces el mismo bloque",
    "url": "https://www.youtube-nocookie.com/embed/nar3IG3fiYM",
    "nivel": "",
    "youtubeId": "nar3IG3fiYM"
  },
  {
    "id": "v38",
    "titulo": "6.4 · Boss · El cambio que rompe sin avisar",
    "url": "https://www.youtube-nocookie.com/embed/sTJrZw-a5jc",
    "nivel": "",
    "youtubeId": "sTJrZw-a5jc"
  },
  {
    "id": "v39",
    "titulo": "7.1 · ¿Dónde arranca? · Tres archivos, una flecha",
    "url": "https://www.youtube-nocookie.com/embed/0WjFTkMLK5w",
    "nivel": "",
    "youtubeId": "0WjFTkMLK5w"
  },
  {
    "id": "v40",
    "titulo": "7.2 · Flujo del dato · De la config a la pantalla",
    "url": "https://www.youtube-nocookie.com/embed/rsk0s4NZIh0",
    "nivel": "",
    "youtubeId": "rsk0s4NZIh0"
  },
  {
    "id": "v41",
    "titulo": "7.3 · Impacto · Dos llamadas, una rompe",
    "url": "https://www.youtube-nocookie.com/embed/wdiFiaKzNuc",
    "nivel": "",
    "youtubeId": "wdiFiaKzNuc"
  },
  {
    "id": "v42",
    "titulo": "7.4 · Boss · El cambio que rompe a un llamador",
    "url": "https://www.youtube-nocookie.com/embed/o8t7fjBnVjw",
    "nivel": "",
    "youtubeId": "o8t7fjBnVjw"
  },
  {
    "id": "v43",
    "titulo": "8.1 · Estrategia · La función que elige el descuento",
    "url": "https://www.youtube-nocookie.com/embed/jKjwMcRkNgw",
    "nivel": "",
    "youtubeId": "jKjwMcRkNgw"
  },
  {
    "id": "v44",
    "titulo": "8.2 · Adaptador · Dos formatos, una respuesta",
    "url": "https://www.youtube-nocookie.com/embed/CIWjbezOSXY",
    "nivel": "",
    "youtubeId": "CIWjbezOSXY"
  },
  {
    "id": "v45",
    "titulo": "8.3 · Repositorio · Guardar y buscar en un solo lugar",
    "url": "https://www.youtube-nocookie.com/embed/ewpNAmzvbNk",
    "nivel": "",
    "youtubeId": "ewpNAmzvbNk"
  },
  {
    "id": "v46",
    "titulo": "8.4 · Boss · El notificador que avisa a todos",
    "url": "https://www.youtube-nocookie.com/embed/RbmwYNslttg",
    "nivel": "",
    "youtubeId": "RbmwYNslttg"
  },
  {
    "id": "v47",
    "titulo": "9.1 · Filtrar archivos · Solo los .txt, por favor",
    "url": "https://www.youtube-nocookie.com/embed/mPLN9sLcx3s",
    "nivel": "",
    "youtubeId": "mPLN9sLcx3s"
  },
  {
    "id": "v48",
    "titulo": "9.2 · Limpiar texto · Espacios de más, fuera",
    "url": "https://www.youtube-nocookie.com/embed/Rm8Z1qb8MT8",
    "nivel": "",
    "youtubeId": "Rm8Z1qb8MT8"
  },
  {
    "id": "v49",
    "titulo": "9.3 · Agrupar · Las ventas de cada uno",
    "url": "https://www.youtube-nocookie.com/embed/VkvpMAnM_LM",
    "nivel": "",
    "youtubeId": "VkvpMAnM_LM"
  },
  {
    "id": "v50",
    "titulo": "9.4 · Boss · Registros incompletos",
    "url": "https://www.youtube-nocookie.com/embed/gWsNsgCkbB4",
    "nivel": "",
    "youtubeId": "gWsNsgCkbB4"
  },
  {
    "id": "v51",
    "titulo": "10.1 · Programar el ritmo · Respaldos cada 2 días",
    "url": "https://www.youtube-nocookie.com/embed/M1orG_ci6wM",
    "nivel": "",
    "youtubeId": "M1orG_ci6wM"
  },
  {
    "id": "v52",
    "titulo": "10.2 · Informe · El informe que se arma solo",
    "url": "https://www.youtube-nocookie.com/embed/kxdISqcFZ5E",
    "nivel": "",
    "youtubeId": "kxdISqcFZ5E"
  },
  {
    "id": "v53",
    "titulo": "10.3 · Leer la salida · El script que lee a otro programa",
    "url": "https://www.youtube-nocookie.com/embed/SctYppMgo6c",
    "nivel": "",
    "youtubeId": "SctYppMgo6c"
  },
  {
    "id": "v54",
    "titulo": "10.4 · Boss · Tu script como comando",
    "url": "https://www.youtube-nocookie.com/embed/mS8HkugERyQ",
    "nivel": "",
    "youtubeId": "mS8HkugERyQ"
  },
  {
    "id": "v55",
    "titulo": "11.1 · Spec · Bisiesto: el borde que casi nadie escribe",
    "url": "https://www.youtube-nocookie.com/embed/XLeXeFV00og",
    "nivel": "",
    "youtubeId": "XLeXeFV00og"
  },
  {
    "id": "v56",
    "titulo": "11.2 · Revisión · Sus pruebas dicen «esperado 0»",
    "url": "https://www.youtube-nocookie.com/embed/VQHoTopYVxI",
    "nivel": "",
    "youtubeId": "VQHoTopYVxI"
  },
  {
    "id": "v57",
    "titulo": "11.3 · Checklist · La revisión que atrapa el tipo raro",
    "url": "https://www.youtube-nocookie.com/embed/r6ZkFiky_6Q",
    "nivel": "",
    "youtubeId": "r6ZkFiky_6Q"
  },
  {
    "id": "v58",
    "titulo": "11.4 · Boss · El ciclo completo en una función",
    "url": "https://www.youtube-nocookie.com/embed/07fRcO0_RiU",
    "nivel": "",
    "youtubeId": "07fRcO0_RiU"
  },
  {
    "id": "v59",
    "titulo": "12.1 · Suite · La suite que cuenta fallos",
    "url": "https://www.youtube-nocookie.com/embed/NAYO_B_N_wA",
    "nivel": "",
    "youtubeId": "NAYO_B_N_wA"
  },
  {
    "id": "v60",
    "titulo": "12.2 · ¿El test atrapa? · Cambia un símbolo y mira si el test grita",
    "url": "https://www.youtube-nocookie.com/embed/qqawfn8v3NY",
    "nivel": "",
    "youtubeId": "qqawfn8v3NY"
  },
  {
    "id": "v61",
    "titulo": "12.3 · Refactor · Mismo resultado, menos piezas",
    "url": "https://www.youtube-nocookie.com/embed/bGCRnCWf7MA",
    "nivel": "",
    "youtubeId": "bGCRnCWf7MA"
  },
  {
    "id": "v62",
    "titulo": "12.4 · Boss final · La suite que mide tu skill",
    "url": "https://www.youtube-nocookie.com/embed/BArhiBu_QHY",
    "nivel": "",
    "youtubeId": "BArhiBu_QHY"
  }
];
