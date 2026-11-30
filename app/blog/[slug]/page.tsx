import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import type { ComponentProps } from 'react';
import { getAllPosts, getPost } from '@/lib/blog';
import { BlogCard } from '@/components/blog-card';
import { siteUrl } from '@/lib/site-url';
export function generateStaticParams() { return getAllPosts().map(post=>({slug:post.slug})); }
export async function generateMetadata({ params }: {params: Promise<{slug:string}>}): Promise<Metadata> { const {slug}=await params; const post=getPost(slug); return post ? {title:post.title,description:post.excerpt,alternates:{canonical:`/blog/${post.slug}`},openGraph:{title:post.title,description:post.excerpt,type:'article',url:`${siteUrl}/blog/${post.slug}`,publishedTime:post.date,images:[{url:post.coverImage ?? '/opengraph-image',alt:post.title}]}} : {}; }
function MdxImage(props: ComponentProps<'img'>) { if (typeof props.src !== 'string' || !props.src) return null; return <Image src={props.src} alt={props.alt ?? ''} width={1200} height={800} sizes="100vw" style={{width:'100%',height:'auto'}}/>; }
export default async function BlogArticle({params}:{params:Promise<{slug:string}>}) { const {slug}=await params; const post=getPost(slug); if(!post) notFound(); const {content}=await compileMDX({source:post.content, components:{img:MdxImage}, options:{parseFrontmatter:false}}); return <article className="article-page container"><Link href="/blog" className="back-link"><ArrowLeft size={14}/> All articles</Link><header className="article-header"><div className="blog-meta"><span>{post.category}</span></div><h1>{post.title}</h1><p className="article-excerpt">{post.excerpt}</p><div className="article-byline">{new Date(post.date+'T00:00:00').toLocaleDateString('en',{day:'numeric',month:'long',year:'numeric'})} · Mahesh Raj Bhatt</div></header>{post.coverImage && <div className="article-cover"><Image src={post.coverImage} alt={post.title} width={1200} height={630} sizes="(max-width: 900px) 100vw, 900px"/></div>}<div className="prose-content">{content}</div>{post.tags.length>0 && <div className="article-tags">{post.tags.map(tag=><span key={tag}>{tag}</span>)}</div>}{post.relatedSlugs.length>0 && <section className="related-articles"><h2>Related articles</h2><div className="blog-list">{post.relatedSlugs.map(relatedSlug=>{const related=getPost(relatedSlug);return related?<BlogCard key={related.slug} post={related}/>:null;})}</div></section>}</article> }
