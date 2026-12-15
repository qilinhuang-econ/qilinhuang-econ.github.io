import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const schema = z.object({
 title:z.string(), order:z.number(), category:z.enum(['Working Papers','Work in Progress','Publication','Other Publication']),
 authors:z.array(z.object({name:z.string(),url:z.url().optional()})).default([]),
 status:z.string().optional(), journal:z.string().optional(), year:z.number().optional(), summary:z.string().optional(),
 links:z.array(z.object({label:z.string(),url:z.string()})).default([]),
 presentations:z.array(z.object({name:z.string(),scheduled:z.boolean().default(false)})).default([]),
 grants:z.array(z.string()).default([]), awards:z.array(z.string()).default([]), updated:z.string().optional(),
 figures:z.array(z.object({src:z.string(),alt:z.string(),caption:z.string()})).default([]),
 featured:z.boolean().default(false), draft:z.boolean().default(false), jobMarketPaper:z.boolean().default(false), findings:z.array(z.string()).default([]),
});
export const collections = {
 research:defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/research'}),schema}),
 publications:defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/publications'}),schema}),
};
