export const sitio = {
  nombre: 'ALDA Construcciones',
  lema: 'Tu Casa, Tu Historia, Construida Juntos',
  descripcion:
    'Casas en sistema norteamericano (wood framing) en Santa Fe. Modelos de 30 a 74 m², entrega media llave o llave en mano, con plazos y presupuesto claros.',
  email: 'aldaconstrucciones.oficial@gmail.com',
  whatsapp: {
    numero: '5493425929579',
    visible: '+54 9 342 592 9579',
    mensajeGeneral: 'Hola, me gustaría recibir más información sobre las casas ALDA.',
  },
  direccion: {
    calle: 'Aristóbulo del Valle 6371',
    ciudad: 'Santa Fe',
    provincia: 'Santa Fe',
    codigoPais: 'AR',
    pais: 'Argentina',
  },
  redes: {
    facebook: 'https://www.facebook.com/share/1FrVMwLrNF/',
    instagram: 'https://instagram.com/aldaconstrucciones',
    instagramUsuario: 'aldaconstrucciones',
  },
  creditos: {
    nombre: 'GurIT',
    url: 'https://instagram.com/lasgurit',
  },
  terminosUrl: '/terminos/',
  privacidadUrl: '/terminos/#privacidad',
  // Formulario oficial de reclamos (Ventanilla Federal Única de Defensa del Consumidor).
  defensaConsumidorUrl: 'https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario',
  // EmailJS: envía el formulario de contacto al mail de ALDA. Son claves públicas (viajan al navegador);
  // se gestionan en https://dashboard.emailjs.com. El template debe usar las variables
  // {{nombre}}, {{email}}, {{telefono}}, {{modelo}} y {{mensaje}}.
  emailjs: {
    serviceId: 'service_5wmo253',
    templateId: 'template_sw7xtzj',
    publicKey: '0Su86khUdC40jUfNk',
  },
  titular: {
    // TODO: completar con los datos fiscales reales de ALDA (se muestran en Términos y Condiciones).
    razonSocial: null as string | null,
    cuit: null as string | null,
  },
} as const;

// Servicios que ofrece ALDA (se usan en "Quiénes somos" y en los datos estructurados).
export const servicios = [
  'Construcción en Sistema Norteamericano',
  'Gestión de Obra de Ciclo Corto',
  'Consultoría',
  'Ampliaciones y Reformas Técnicas',
] as const;

export const direccionCompleta = `${sitio.direccion.calle}, ${sitio.direccion.ciudad}, ${sitio.direccion.provincia}`;

export const mapaEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${sitio.direccion.calle}, ${sitio.direccion.ciudad}, ${sitio.direccion.provincia}, ${sitio.direccion.pais}`,
)}&output=embed`;

export const mapaLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${sitio.direccion.calle}, ${sitio.direccion.ciudad}, ${sitio.direccion.pais}`,
)}`;

export function whatsappUrl(mensaje: string = sitio.whatsapp.mensajeGeneral): string {
  return `https://wa.me/${sitio.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;
}

export interface Stat {
  valor: number;
  sufijo: string;
  etiqueta: string;
}

// Cifras tal cual figuran en el sitio anterior. Editar acá para actualizarlas.
export const stats: Stat[] = [
  { valor: 10, sufijo: '+', etiqueta: 'Años de trayectoria' },
  { valor: 30, sufijo: '+', etiqueta: 'Proyectos realizados' },
  { valor: 100, sufijo: '+', etiqueta: 'Clientes felices' },
];

export const navegacion = [
  { href: '/#inicio', label: 'Inicio' },
  { href: '/#modelos', label: 'Modelos' },
  { href: '/#obras', label: 'Obras' },
  { href: '/#proceso', label: 'Proceso' },
  { href: '/#testimonios', label: 'Testimonios' },
  { href: '/#contacto', label: 'Contacto' },
] as const;
