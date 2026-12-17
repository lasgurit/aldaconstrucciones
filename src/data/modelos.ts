import type { ImageMetadata } from 'astro';
import laRioja from '../assets/modelos/la-rioja.png';
import santaFe from '../assets/modelos/santa-fe.png';
import laPampa from '../assets/modelos/la-pampa.png';
import chubut from '../assets/modelos/chubut.png';
import cordoba from '../assets/modelos/cordoba.png';
import formosa from '../assets/modelos/formosa.png';
import misiones from '../assets/modelos/misiones.png';
import jujuy from '../assets/modelos/jujuy.png';

export interface Modelo {
  slug: string;
  nombre: string;
  /** Superficie cubierta en m². `null` si todavía no está confirmada: se oculta en la UI. */
  m2: number | null;
  dormitorios: number | null;
  banos: number | null;
  /** Características destacadas que salen de la ficha. */
  extras: string[];
  /** Ficha completa (render arriba, plano abajo, 1080×1350). */
  ficha: ImageMetadata | null;
  /** Plano en PDF dentro de /public, para modelos sin ficha en imagen. */
  planoPdf: string | null;
}

export const modelos: Modelo[] = [
  {
    slug: 'la-rioja',
    nombre: 'La Rioja',
    m2: 65,
    dormitorios: 3,
    banos: 1,
    extras: ['Room office', 'Estar, comedor y cocina integrados'],
    ficha: laRioja,
    planoPdf: null,
  },
  {
    slug: 'santa-fe',
    nombre: 'Santa Fe',
    m2: 66,
    dormitorios: 2,
    banos: 1,
    extras: ['Lavadero', 'Galería'],
    ficha: santaFe,
    planoPdf: null,
  },
  {
    slug: 'la-pampa',
    nombre: 'La Pampa',
    m2: 74,
    dormitorios: 2,
    banos: 1,
    extras: ['Galería opcional +24 m²'],
    ficha: laPampa,
    planoPdf: null,
  },
  {
    slug: 'chubut',
    nombre: 'Chubut',
    m2: 30,
    dormitorios: 1,
    banos: 1,
    extras: ['Porche'],
    ficha: chubut,
    planoPdf: null,
  },
  {
    slug: 'cordoba',
    nombre: 'Córdoba',
    m2: 36,
    dormitorios: 2,
    banos: 1,
    extras: ['Porche'],
    ficha: cordoba,
    planoPdf: null,
  },
  {
    slug: 'formosa',
    nombre: 'Formosa',
    m2: 36,
    dormitorios: 1,
    banos: 1,
    extras: ['Porche'],
    ficha: formosa,
    planoPdf: null,
  },
  {
    slug: 'misiones',
    nombre: 'Misiones',
    m2: 40,
    dormitorios: 2,
    banos: 1,
    extras: ['Galería opcional +18 m²'],
    ficha: misiones,
    planoPdf: null,
  },
  {
    slug: 'jujuy',
    nombre: 'Jujuy',
    m2: 63,
    dormitorios: 3,
    banos: 1,
    extras: ['Lavadero'],
    ficha: jujuy,
    planoPdf: null,
  },
];

export function mensajeConsultaModelo(modelo: Pick<Modelo, 'nombre'>): string {
  return `Hola, me interesa el modelo ${modelo.nombre} de ALDA Construcciones. ¿Me pasan más información?`;
}

export function descripcionModelo(modelo: Modelo): string {
  const partes: string[] = [];
  if (modelo.m2 !== null) partes.push(`${modelo.m2} m²`);
  if (modelo.dormitorios !== null) {
    partes.push(`${modelo.dormitorios} ${modelo.dormitorios === 1 ? 'dormitorio' : 'dormitorios'}`);
  }
  if (modelo.banos !== null) partes.push(`${modelo.banos} ${modelo.banos === 1 ? 'baño' : 'baños'}`);
  return partes.join(', ');
}
