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
// Formato: { id, titulo, url, nivel } → el grupo se oculta mientras esté vacío.
export const YOUTUBE_CURSO = [];
