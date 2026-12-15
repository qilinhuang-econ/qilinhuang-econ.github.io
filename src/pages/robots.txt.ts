import type { APIRoute } from 'astro';
import {local} from '../data/urls';
export const GET:APIRoute=({site})=>new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL(local('sitemap-index.xml'),site).href}\n`);
