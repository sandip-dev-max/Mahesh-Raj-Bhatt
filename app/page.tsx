import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, MoveUpRight } from 'lucide-react';
import { Hero } from '@/components/hero';
import { SectionHeading } from '@/components/section-heading';
import { PublicationList } from '@/components/publication-list';
import { BlogCard } from '@/components/blog-card';
import { profile, researchInterests } from '@/data/profile';
import { publications } from '@/data/publications';
import { getAllPosts } from '@/lib/blog';
import { siteUrl } from '@/lib/site-url';
export const metadata: Metadata = {
 title: 'Assistant Professor of Civil Engineering',
 description: 'Academic portfolio of Mahesh Raj Bhatt at Kathmandu University, Nepal, featuring research in structural and earthquake engineering, publications, teaching, and projects.',
 alternates: { canonical: '/' }
};
export default function HomePage() {
 const personSchema = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.role, description: profile.description, image: `${siteUrl}${profile.portrait}`, affiliation: { '@type': 'CollegeOrUniversity', name: profile.institution }, worksFor: { '@type': 'CollegeOrUniversity', name: profile.institution }, url: siteUrl, sameAs: [profile.institutionalUrl] };
 const posts = getAllPosts().slice(0, 2);
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(personSchema).replace(/</g, '\\u003c')}}/><Hero/><section className="intro-section container"><div className="intro-label"><span className="eyebrow">A SHORT INTRODUCTION</span><span className="section-number">01 — 05</span></div><div className="intro-copy"><h2>Engineering knowledge, <em>built with purpose.</em></h2><p>{profile.name} is an {profile.role.toLowerCase()} in the {profile.department}, {profile.school}, {profile.institution}, Nepal. His academic and professional work spans structural engineering, earthquake engineering, reinforced concrete structures, masonry buildings, structural analysis, and design.</p><Link className="text-link" href="/about">More about Mahesh <ArrowUpRight size={14}/></Link></div></section>
 <section className="research-preview section-pad"><div className="container"><SectionHeading eyebrow="RESEARCH INTERESTS" title="Questions that shape the work." note="Research interests across structural behaviour, seismic effects, materials, and design."/><div className="interest-list">{researchInterests.map((interest, i)=><Link className="interest-item" href={`/research#interest-${i+1}`} key={interest}><span>{String(i+1).padStart(2,'0')}</span><h3>{interest}</h3><MoveUpRight size={17}/></Link>)}</div><div className="section-end-link"><Link className="text-link" href="/research">Explore research and projects <ArrowUpRight size={14}/></Link></div></div></section>
 <section className="selected-publications section-pad"><div className="container"><SectionHeading eyebrow="SELECTED PUBLICATIONS" title="Research in the record." note="A selection from conference proceedings, journals, and academic publications."/><PublicationList items={publications.slice(0, 3)}/><div className="section-end-link"><Link className="text-link" href="/publications">View all 15 publications <ArrowUpRight size={14}/></Link></div></div></section>
 <section className="journal-preview section-pad"><div className="container"><SectionHeading eyebrow="NOTES & ARTICLES" title="From the notebook." note="Occasional writing on engineering, teaching, and academic practice."/>{posts.length ? <div className="blog-list">{posts.map(post=><BlogCard key={post.slug} post={post}/>)}</div> : <div className="empty-blog"><p>Articles will appear here when published.</p><span>Blog content is managed with local Markdown files.</span></div>}<div className="section-end-link"><Link className="text-link" href="/blog">Visit the blog <ArrowUpRight size={14}/></Link></div></div></section>
 <section className="contact-band"><div className="container contact-band-inner"><div><span className="eyebrow">ACADEMIC & PROFESSIONAL ENQUIRIES</span><h2>Start a <em>conversation.</em></h2></div><Link href="/about#contact" className="circle-link" aria-label="Go to contact information"><ArrowUpRight size={24}/></Link></div></section></>
}
