import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { BlogPost } from '@/lib/blog';
export function BlogCard({ post }: { post: BlogPost }) {
  const image = post.coverImage || '/images/structural-engineering-fieldwork.jpg';
  return <article className="blog-card">
    <Link href={`/blog/${post.slug}`} className="blog-card-image" aria-label={`Read ${post.title}`}>
      <Image src={image} alt="Structural engineering and the built environment" fill sizes="(max-width: 700px) 100vw, 300px" />
    </Link>
    <div className="blog-card-content">
      <div className="blog-meta"><span>{post.category}</span></div>
      <p className="blog-card-date">{new Date(post.date + 'T00:00:00').toLocaleDateString('en', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
      <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
      <p className="blog-card-excerpt">{post.excerpt}</p>
      <Link className="text-link" href={`/blog/${post.slug}`}>Read article <ArrowUpRight size={14}/></Link>
    </div>
  </article>;
}
