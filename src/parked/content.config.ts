import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const SECCIONES = [
  'laliga',
  'hypermotion',
  'champions',
  'premier',
  'seleccion',
  'fichajes',
  'femenino',
  'opinion',
] as const;

export const TIPOS = ['noticia', 'previa', 'cronica', 'opinion'] as const;

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articulos' }),
  schema: z
    .object({
      titulo: z.string().min(10),
      resumen: z.string().max(160),
      fecha: z.coerce.date(),
      seccion: z.enum(SECCIONES),
      tipo: z.enum(TIPOS),
      etiquetas: z.array(z.string()).default([]),
      // "En 30 segundos": de 2 a 4 ideas clave, opcional.
      puntosClave: z.array(z.string().min(5)).min(2).max(4).optional(),
      partido: z.string().optional(),
      fuentes: z.array(z.object({ nombre: z.string(), url: z.url() })).min(2),
      imagen: z
        .object({ src: z.string(), alt: z.string().min(5), credito: z.string().min(3) })
        .optional(),
      destacada: z.boolean().default(false),
      generadoConIA: z.boolean(),
      autor: z.string().optional(),
      ejemplo: z.boolean().default(false),
    })
    .refine((a) => a.generadoConIA || !!a.autor, {
      message: 'Los artículos escritos por personas necesitan "autor".',
    }),
});

export const collections = { articulos };
