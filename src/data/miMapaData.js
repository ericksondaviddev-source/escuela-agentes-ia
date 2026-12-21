// Mi mapa · estados reales del recorrido (ED-Dev)
// Dato editable: las piezas son las aprobadas en el complemento, sin resumir.
// Solo una pieza lleva hecho:true (Publicar y verificar en vivo).
export const MI_MAPA = {
  posicion: "Peldaño 1 en proceso avanzado · Peldaño 2 casi cerrado (falta cobrar y primera venta)",
  regla: "Regla de dominio: sin ayuda, sin copiar, puede enseñarlo; se marca tras 2 pruebas en días distintos.",
  peldaños: [
    {
      codigo: "P1", titulo: "Python que dominas", estado: "en proceso avanzado",
      niveles: ["n1", "n2", "n3"],
      piezas: [
        { texto: "Variables, tipos, operaciones" },
        { texto: "Condicionales y ciclos (if, for, while)" },
        { texto: "Listas, diccionarios, filas/colas" },
        { texto: "Funciones propias con parámetros y retorno" },
        { texto: "Leer/escribir archivos y JSON" },
        { texto: "Manejar errores sin que el script muera" },
        { texto: "Script útil real: automatizar algo de tu vida" },
      ],
    },
    {
      codigo: "P2", titulo: "Web que se vende", estado: "casi cerrado", actual: true,
      aqui: "TU ESTÁS AQUÍ · P2 CASI CERRADO",
      niveles: ["n4", "n5"],
      piezas: [
        { texto: "HTML/CSS: página elegante responsive (estándar ED-Dev)" },
        { texto: "JavaScript: botones, formularios, datos en pantalla" },
        { texto: "Contenido desde JSON (biblioteca como fuente)" },
        { texto: "Publicar y verificar en vivo (Vercel)", hecho: true, evidencia: "única pieza con evidencia marcada: 256 despliegues" },
        { texto: "Cobrar: enlace de pago / Binance / Pago Móvil verificado", frente: true },
        { texto: "Primera webapp vendida" },
      ],
      salto: "Siguiente: Primera webapp vendida",
    },
    {
      codigo: "P3", titulo: "Agentes e IA aplicada", estado: "",
      niveles: ["n7", "n8"],
      piezas: [
        { texto: "Consumir una API y manejar su respuesta" },
        { texto: "Bot que responde solo desde tu biblioteca JSON" },
        { texto: "Automatización para un negocio real (n8n o script)" },
        { texto: "Chatbot WhatsApp oficial funcionando" },
        { texto: "Primer cliente pagando por automatización" },
      ],
    },
    {
      codigo: "P4", titulo: "Datos e IA profunda", estado: "",
      niveles: ["n9", "n10", "n12"],
      piezas: [
        { texto: "Limpiar y explorar datos (Kaggle)" },
        { texto: "Entrenar un modelo pequeño y medirlo" },
        { texto: "Visión por computadora básica" },
        { texto: "Proyecto publicado con resultados" },
      ],
    },
    {
      codigo: "P5", titulo: "Mundo físico (robots y máquinas)", estado: "",
      niveles: ["n11", "boss"],
      piezas: [
        { texto: "Microcontrolador: leer sensor, mover motor" },
        { texto: "Impresión 3D: diseñar e imprimir una pieza útil" },
        { texto: "Máquina simple que resuelve algo real" },
        { texto: "UNETI: puente formal de ingeniería" },
      ],
    },
  ],
  frente: {
    titulo: "Cobrar",
    desc: "Pieza del frente destacada.",
    prueba: "enlace de pago / Binance / Pago Móvil verificado",
    siguiente: "Primera webapp vendida",
  },
  capas: [
    {
      titulo: "Fundamentos", nota: "en chunks con mini-proyecto",
      piezas: [
        "estructuras de datos (lista, pila, cola, diccionario, árbol)",
        "algoritmos (buscar, ordenar, recorrer)",
        "patrones de diseño (separar datos/vista/lógica)",
        "matemáticas aplicadas", "mecánica", "electricidad básica",
      ],
    },
    {
      titulo: "Trabajar asistido por IA",
      piezas: [
        "especificar → preguntar y congelar spec → dirigir agentes por piezas atómicas → verificar con evidencia → iterar sin regenerar → documentar simple → publicar y medir. Siempre con la tecnología más nueva",
      ],
    },
    {
      titulo: "Crear mundos",
      piezas: [
        "apps/PWA", "juegos 2D", "Three.js (un momento WebGL, apagado en hardware débil)",
        "Blender", "Godot", "simuladores", "cierre: juego publicado o vendido",
      ],
    },
  ],
};