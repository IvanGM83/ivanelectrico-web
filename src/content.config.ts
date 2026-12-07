import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const fuente = z.object({ nombre: z.string(), url: z.string().url().optional() });

const publicaciones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publicaciones' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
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
    fecha: z.coerce.date(),
    actualizado: z.coerce.date().optional(),
    categoria: z.enum(['Ayudas', 'Tesla', 'Mercado', 'Conducción autónoma', 'Recarga', 'Tecnología']),
    claves: z.array(z.string()).default([]),
    fuentes: z.array(fuente).min(1),
    video: z.string().optional(),
    imagen: z.string().optional(),
    imagenAlt: z.string().optional(),
  }),
});

export const collections = { publicaciones, noticias };
