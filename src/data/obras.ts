import type { ImageMetadata } from 'astro';
import obraSantaFe from '../assets/fotos/obra-santa-fe.jpg';
import obraDiamante from '../assets/fotos/obra-diamante.jpg';
import obraMonteVera from '../assets/fotos/obra-monte-vera.jpg';

export interface Obra {
  titulo: string;
  localidad: string;
  /** Modalidad o modelo con el que se hizo la obra, tal como figuraba en el sitio anterior. */
  modelo: string;
  /** `null` mientras no haya foto propia: la tarjeta muestra un placeholder de marca. */
  foto: ImageMetadata | null;
  alt: string;
}

export const obras: Obra[] = [
  {
    titulo: 'Casa familiar',
    localidad: 'Funes, Rosario',
    modelo: 'Premium Minimalista',
    // TODO: reemplazar por una foto propia de la obra de Funes (antes reutilizaba la foto del hero).
    foto: null,
    alt: 'Casa familiar construida por ALDA en Funes',
  },
  {
    titulo: 'Casa familiar',
    localidad: 'Santa Fe',
    modelo: 'Llave en mano',
    foto: obraSantaFe,
    alt: 'Casa de ladrillo visto con galería de columnas y techo de chapa, en un terreno con pasto en Santa Fe',
  },
  {
    titulo: 'Casa familiar',
    localidad: 'Diamante, Entre Ríos',
    modelo: 'Llave en mano',
    foto: obraDiamante,
    alt: 'Frente de casa de ladrillo con aberturas blancas y galería con vigas de madera en Diamante, Entre Ríos',
  },
  {
    titulo: 'Casa familiar',
    localidad: 'Monte Vera',
    modelo: 'Premium Minimalista',
    foto: obraMonteVera,
    alt: 'Lateral de casa moderna gris con ventanas negras, vereda de hormigón y canto rodado en Monte Vera',
  },
];
