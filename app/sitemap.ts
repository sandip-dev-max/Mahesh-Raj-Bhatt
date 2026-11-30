import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { siteUrl } from '@/lib/site-url';
export default function sitemap(): MetadataRoute.Sitemap { const staticRoutes=['','/about','/research','/publications','/blog','/gallery'].map(route=>({url:`${siteUrl}${route}`,lastModified:new Date(),changeFrequency:'monthly' as const,priority:route===''?1:0.7})); const posts=getAllPosts().map(post=>({url:`${siteUrl}/blog/${post.slug}`,lastModified:new Date(post.date),changeFrequency:'yearly' as const,priority:0.5})); return [...staticRoutes,...posts]; }
