# ALDA Construcciones — sitio web

Landing de [ALDA Construcciones](https://instagram.com/aldaconstrucciones) (Santa Fe, Argentina). Sitio estático hecho con **Astro 7** + TypeScript `strict`, desplegado en **Netlify**.

## Correr y desplegar

Requiere Node 22.23 o superior.

```bash
npm install
npm run dev      # desarrollo en http://localhost:4321
npm run check    # chequeo de tipos (astro check)
npm run build    # genera /dist
npm run preview  # sirve /dist localmente
```

**Deploy:** cada push a la rama conectada en Netlify buildea solo. La configuración está en `netlify.toml` (`npm run build`, publica `dist`, Node 24, headers de caché). La URL canónica, el sitemap y `robots.txt` toman el dominio de la variable `URL` que Netlify define en cada build; si se buildea fuera de Netlify se usa el valor de respaldo de `astro.config.mjs`.

> El formulario envía con EmailJS también en desarrollo: cada prueba local manda un email real.

## Dónde se edita cada cosa

Todo el contenido que cambia seguido vive en `src/data/`:

| Qué | Archivo |
|---|---|
| Teléfono/WhatsApp, mail, dirección, redes, lema, servicios, razón social y CUIT | `src/data/sitio.ts` |
| Cifras del hero (años, proyectos, clientes) | `stats` en `src/data/sitio.ts` |
| Modelos de casas | `src/data/modelos.ts` |
| Obras realizadas | `src/data/obras.ts` |
| Testimonios | `src/data/testimonios.ts` |
| Posts de Instagram embebidos | `src/data/instagram.ts` |
| Términos y Condiciones y Política de Privacidad | `src/pages/terminos.astro` |

**Agregar un modelo:** dejá la ficha (PNG de 1080×1350, render arriba y plano abajo) en `src/assets/modelos/`, importala al principio de `modelos.ts` y sumá un objeto al array. Si falta un dato (m², dormitorios, baños), poné `null`: ese chip no se muestra. La tarjeta muestra solo el 40 % superior de la ficha (el render), recortado en el build; el botón "Ver plano" abre la ficha completa. Para un modelo con plano en PDF, dejá el PDF en `public/planos/`, poné `ficha: null` y `planoPdf: '/planos/archivo.pdf'`.

**Instagram:** pegá en `src/data/instagram.ts` las URLs de posts (`https://www.instagram.com/p/CODIGO/`) o reels (`/reel/CODIGO/`). Se pueden pegar tal cual se copian desde Instagram: los parámetros de tracking (`?utm_source=...`) se limpian solos. Mientras una URL contenga `EJEMPLO`, se muestra como tarjeta que lleva al perfil y no se carga el script de Instagram. Con URLs reales, `embed.js` se carga recién cuando la sección se acerca a la pantalla; si no carga (adblock, sin red), cada post queda como tarjeta con "Ver en Instagram".

**Obras:** las fotos van en `src/assets/fotos/`. Una obra con `foto: null` muestra un placeholder con el logo.

**Términos y Condiciones (`/terminos/`):** incluye la Política de Privacidad (ancla `#privacidad`). Si cambiás el texto, actualizá la constante `actualizacion` al principio del archivo: se muestra como "Última actualización" y va en los datos estructurados. El formulario y el footer enlazan a esta página.

**Colores, tipografías y espaciados:** tokens CSS en `src/styles/global.css` (`:root`). Cada sección es un componente en `src/components/`.

## Formulario de contacto (EmailJS)

El formulario envía cada consulta por email usando la API de [EmailJS](https://www.emailjs.com/) (plan gratis). No hace falta ningún plan de Netlify. Las claves están en `emailjs` dentro de `src/data/sitio.ts`; son públicas por diseño (viajan al navegador), así que no son un secreto.

En el [panel de EmailJS](https://dashboard.emailjs.com):

1. **Email Services:** el servicio (`service_5wmo253`) tiene que estar conectado a la casilla que recibe las consultas, por ejemplo `aldaconstrucciones.oficial@gmail.com`.
2. **Email Templates:** el template (`template_sw7xtzj`) puede usar estas variables: `{{nombre}}`, `{{email}}`, `{{telefono}}`, `{{modelo}}` y `{{mensaje}}` (también `{{from_name}}` y `{{reply_to}}`). **`{{modelo}}` es nueva**: agregala al cuerpo del template para ver el modelo de interés. En "Reply To" poné `{{reply_to}}` para responder directo al cliente.
3. **Account → Security:** revisá las opciones de seguridad disponibles en tu cuenta (por ejemplo, limitar el envío a tu dominio) para reducir el uso indebido de la clave pública.
4. Hacé un envío de prueba desde el sitio y revisá la bandeja de entrada (y spam la primera vez).

El plan gratis de EmailJS tiene un cupo mensual de envíos; revisalo en el panel. Si el envío falla, el formulario muestra un error con un link a WhatsApp. Funciona igual en `npm run dev` y en producción. Sin JavaScript el botón queda deshabilitado y se muestra un aviso con el mail y WhatsApp.

## Decisiones de diseño

- **Tipografías (self-hosted con `@fontsource`, sin requests a Google Fonts):**
  - **Fraunces** (variable, eje `SOFT` al máximo) para títulos: una serif "old style" con terminaciones redondeadas. Le da carácter cálido y artesanal, coherente con "Tu casa, tu historia", sin perder legibilidad en tamaños grandes.
  - **Figtree** (variable) para el cuerpo: sans geométrica, amigable y muy legible en pantallas chicas. Contrasta bien con Fraunces sin competir.
  - Solo se precargan los subconjuntos latinos; el resto se descarga si hace falta.
- **Color:** primario `#f56032`. El texto blanco sobre ese naranja tiene 3,2:1, así que los botones naranjas usan texto marrón oscuro (`#2b1a14`, 5,2:1); en hover pasan a `#b8400f` con texto blanco (6,4:1). Links y énfasis sobre fondo claro usan `#b8400f` (5,3:1 sobre crema). Todos los textos cumplen AA.
- **Íconos:** sprite SVG propio (`src/components/iconos.ts` + `IconSprite.astro`), sin librerías externas.
- **JS:** solo scripts chicos de Astro (menú, filtros, modal, carrusel, formulario, contadores, animaciones de entrada). Sin dependencias de JS en el cliente. Sin JS, el sitio sigue completo: se ven todos los modelos, el menú queda abierto y el formulario se envía con validación HTML5.

## SEO

- Cada página tiene `<title>`, meta description, canonical, Open Graph y Twitter card propios (props `title`, `description`, `schema` y `ogType` de `src/layouts/Base.astro`).
- Datos estructurados JSON-LD en un único `@graph`: `HomeAndConstructionBusiness` (dirección, contacto, servicios, redes) y `WebSite` en todas las páginas, más `WebPage` y `BreadcrumbList` en cada página.
- `sitemap-index.xml` con `lastmod` (fecha de build) y `robots.txt` generados solos.
- Al publicar, conviene dar de alta el sitio en [Google Search Console](https://search.google.com/search-console), enviar `https://TU-DOMINIO/sitemap-index.xml` y crear o reclamar el perfil de [Google Business](https://www.google.com/business/) con la misma dirección y teléfono que figuran en el sitio.

## TODO pendientes

- **Datos fiscales:** completar `titular.razonSocial` y `titular.cuit` en `src/data/sitio.ts`. Se muestran en Términos y Condiciones; mientras sean `null` se ocultan.
- **Revisión legal:** los Términos y la Política de Privacidad siguen la Ley 25.326 (datos personales), la Ley 24.240 (defensa del consumidor), el Código Civil y Comercial y la Ley 11.723, pero conviene que un abogado los revise antes de publicarlos. También hay que evaluar si corresponde inscribir la base de datos de consultas ante la AAIP (Registro Nacional de Bases de Datos).
- **Obra de Funes:** falta una foto propia (`src/data/obras.ts`); hoy muestra un placeholder.
- **"Llave en mano":** confirmar con ALDA el alcance de las terminaciones (`src/components/Modalidades.astro`).
- **Dominio:** si se conecta un dominio propio, Netlify actualiza `URL` solo; revisar el valor de respaldo en `astro.config.mjs` si se buildea en otro lado.
- **`public/planos/manchester-plano.pdf`:** ya no lo usa ningún modelo pero se sigue publicando. Borrarlo si Manchester no vuelve al catálogo.
