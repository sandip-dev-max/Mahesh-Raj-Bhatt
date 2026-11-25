import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
const directory = path.join(process.cwd(), 'content/blog');
export type BlogPost = { slug: string; title: string; date: string; category: string; excerpt: string; coverImage?: string; tags: string[]; published: boolean; sample?: boolean; relatedSlugs: string[]; content: string };
function readPost(file: string): BlogPost {
  const raw = fs.readFileSync(path.join(directory, file), 'utf8');
  const { data, content } = matter(raw);
  return { slug: file.replace(/\.mdx?$/, ''), title: data.title ?? 'Untitled', date: data.date ?? '1970-01-01', category: data.category ?? 'Notes', excerpt: data.excerpt ?? '', coverImage: data.coverImage, tags: data.tags ?? [], published: data.published === true, sample: data.sample === true, relatedSlugs: data.relatedSlugs ?? [], content };
}
export function getAllPosts() {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory).filter(file => /\.mdx?$/.test(file)).map(readPost).filter(post => post.published).sort((a,b) => b.date.localeCompare(a.date));
}
export function getPost(slug: string) { return getAllPosts().find(post => post.slug === slug); }
