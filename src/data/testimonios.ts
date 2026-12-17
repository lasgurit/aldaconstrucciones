export interface Testimonio {
  nombre: string;
  /** Localidad y modelo, tal como figuran en el sitio anterior. */
  detalle: string;
  texto: string;
  estrellas: number;
}

// Textos tal cual del sitio anterior. Editar acá para actualizarlos.
export const testimonios: Testimonio[] = [
  {
    nombre: 'Carlos Álvarez',
    detalle: 'Rosario, Tierra de sueños • Modelo Intermedio',
    texto:
      'Excelente experiencia. Cumplieron con los plazos prometidos y la calidad de construcción superó nuestras expectativas. El equipo fue muy profesional y nos mantuvieron informados en cada etapa.',
    estrellas: 5,
  },
  {
    nombre: 'Martín Gandola',
    detalle: 'Rosario, Funes • Modelo Premium',
    texto:
      'La transparencia en el proceso fue increíble. Siempre supimos en qué etapa estábamos y cuánto faltaba. La casa quedó exactamente como la diseñamos. ¡Recomiendo 100%!',
    estrellas: 5,
  },
  {
    nombre: 'Diego Larrechea',
    detalle: 'Santa Fe • Modelo Económico',
    texto:
      'Conseguimos la casa de nuestros sueños dentro de nuestro presupuesto. El sistema Wood Framing es increíble, la construcción fue rápida y sin demoras. ¡Estamos felices!',
    estrellas: 5,
  },
  {
    nombre: 'Eugenia Torres',
    detalle: 'Monte Vera • Modelo Económico',
    texto:
      'Desde el primer contacto sentimos mucha confianza. Nos asesoraron en todo, incluso en detalles que no habíamos considerado. Hoy vivimos en una casa cómoda, eficiente y muy bien terminada. Sin dudas volveríamos a elegir ALDA.',
    estrellas: 5,
  },
  {
    nombre: 'Marisa Stronger',
    detalle: 'Diamante, Entre Ríos • Modelo Económico',
    texto:
      'Lo que más destacamos es la seriedad y el acompañamiento durante todo el proceso. Cumplieron cada compromiso y el resultado final fue incluso mejor de lo que imaginábamos. Se nota la experiencia y el cuidado en cada detalle.',
    estrellas: 5,
  },
];
