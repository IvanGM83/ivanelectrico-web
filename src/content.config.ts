import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const fuente = z.object({ nombre: z.string(), url: z.string().url().optional() });

const publicaciones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publicaciones' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    // SEO: título (≤ 60) y descripción (≤ 155) para Google cuando los de la página son largos.
    tituloSeo: z.string().max(65).optional(),
    descripcion: z.string().max(165).optional(),
    fecha: z.coerce.date(),
    actualizado: z.coerce.date().optional(),
    youtube: z.string().optional(),
    short: z.string().optional(),
    imagen: z.string().optional(),
    categoria: z.enum(['Experiencia', 'Consejos', 'Ayudas', 'Tesla', 'Movilidad']),
    etiquetas: z.array(z.string()).default([]),
    claves: z.array(z.string()).default([]),
    faq: z.array(z.object({ p: z.string(), r: z.string() })).default([]),
    fuentes: z.array(fuente).default([]),
    datosPropios: z.boolean().default(false),
  }),
});

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    // SEO: título (≤ 60) y descripción (≤ 155) para Google cuando los de la página son largos.
    tituloSeo: z.string().max(65).optional(),
    descripcion: z.string().max(165).optional(),
    fecha: z.coerce.date(),
    actualizado: z.coerce.date().optional(),
    categoria: z.enum(['Ayudas', 'Tesla', 'Mercado', 'Conducción autónoma', 'Recarga', 'Tecnología', 'Transporte', 'Industria']),
    claves: z.array(z.string()).default([]),
    fuentes: z.array(fuente).min(1),
    video: z.string().optional(),
    imagen: z.string().optional(),
    imagenAlt: z.string().optional(),
    imagenCredito: z.string().optional(),
    imagenCreditoUrl: z.string().url().optional(),
  }),
});

const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    // SEO: título (≤ 60) y descripción (≤ 155) para Google cuando los de la página son largos.
    tituloSeo: z.string().max(65).optional(),
    descripcion: z.string().max(165).optional(),
    publicado: z.coerce.date(),
    actualizado: z.coerce.date(),
    respuesta: z.string().max(170).optional(), // La respuesta corta que se ve en portada y en /guias/
    imagen: z.string().optional(), // Imagen al compartir
    orden: z.number().default(9),
    icono: z.string().default('rayo'),
    claves: z.array(z.string()).default([]),
    faq: z.array(z.object({ p: z.string(), r: z.string() })).default([]),
    fuentes: z.array(fuente).default([]),
    cambios: z.array(z.object({ fecha: z.coerce.date(), texto: z.string() })).default([]),
  }),
});

export const collections = { publicaciones, noticias, guias };
