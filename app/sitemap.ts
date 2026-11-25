import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
const base=process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
export default function sitemap(): MetadataRoute.Sitemap { const staticRoutes=['','/about','/research','/publications','/blog'].map(route=>({url:`${base}${route}`,lastModified:new Date(),changeFrequency:'monthly' as const,priority:route===''?1:0.7})); const posts=getAllPosts().map(post=>({url:`${base}/blog/${post.slug}`,lastModified:new Date(post.date),changeFrequency:'yearly' as const,priority:0.5})); return [...staticRoutes,...posts]; }
