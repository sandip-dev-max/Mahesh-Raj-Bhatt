import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Activity, Building2, Layers3, Waves } from 'lucide-react';
import { researchInterests, projects } from '@/data/profile';
export const metadata: Metadata = { title: 'Research', description: 'Research interests and projects involving Mahesh Raj Bhatt in structural and earthquake engineering.', alternates: { canonical: '/research' } };
const interestDetails = [
  'Study of the interaction between reinforced-concrete frames and masonry infill, and how infill configuration relates to the overall behaviour of a building.',
  'Understanding structural response to earthquake effects, including dynamic behaviour, vibration, and seismic demand.',
  'Interest in the behaviour of masonry buildings under static and dynamic loading conditions.',
  'Consideration of construction materials and masonry properties as part of structural performance and assessment.',
  'Application of structural analysis and design principles to buildings and engineering systems.'
];
const interestIcons = [Building2, Activity, Layers3, Waves, Activity];
export default function ResearchPage() { return <>
  <div className="page-intro container research-page-intro"><span className="eyebrow">RESEARCH & PROJECTS</span><h1>Understanding how structures <em>respond.</em></h1><p>Research interests and project experience in structural engineering, seismic effects, masonry behaviour, and the built environment.</p></div>
  <section className="container research-feature">
    <div className="research-feature-image"><Image src="/images/structural-engineering-fieldwork.jpg" alt="Reinforced concrete building frame under construction in a Himalayan setting" fill priority sizes="(max-width: 800px) 100vw, 55vw"/></div>
    <div className="research-feature-copy"><span className="eyebrow">A STRUCTURAL ENGINEERING PERSPECTIVE</span><h2>From material behaviour to the performance of the whole structure.</h2><p>The research themes presented here connect building materials, structural systems, and seismic response. They reflect an interest in understanding how buildings behave under different loading conditions and how engineering analysis informs their design.</p><div className="research-feature-note"><span>01</span><span>STRUCTURAL ENGINEERING · EARTHQUAKE ENGINEERING</span></div></div>
  </section>
  <section className="container research-content-block" id="interests"><div className="research-section-heading"><span className="eyebrow">AREAS OF INTEREST</span><h2>Questions that shape the work.</h2><p>Five connected areas guide the academic and professional focus. Select an area to explore its description.</p></div>
    <div className="research-interest-grid">{researchInterests.map((item,i)=>{const Icon=interestIcons[i];return <a className="research-interest-card" href="#projects" id={`interest-${i+1}`} key={item}><span className="research-interest-icon"><Icon size={23}/></span><span className="research-interest-number">0{i+1}</span><h3>{item}</h3><p>{interestDetails[i]}</p><span className="research-interest-link">Explore related project <ArrowUpRight size={14}/></span></a>})}</div>
  </section>
  <section className="research-projects-wrap" id="projects"><div className="container"><div className="research-section-heading"><span className="eyebrow">RESEARCH EXPERIENCE</span><h2>Projects & collaboration.</h2><p>Selected research projects and roles, presented with the institutions, funding context, and named investigators provided in the academic profile.</p></div>
    <div className="project-list">{projects.map((project,i)=><article className="project-item project-item-feature" key={project.acronym}><div className="project-index-block"><span>0{i+1}</span><strong>{project.acronym}</strong><small>RESEARCH PROJECT</small></div><div className="project-detail-block"><div className="project-top"><span>{project.duration || 'PROJECT PARTICIPATION'}</span><span>{project.role}</span></div><h2>{project.title}</h2><div className="project-facts"><div><span>RESEARCH INSTITUTION</span><p>{project.institution}</p></div><div><span>PARTNER / FUNDING</span><p>{project.partner}</p></div></div><div className="investigators"><span>INVESTIGATORS & PARTICIPANTS</span>{project.investigators.map(person=><p key={person}>{person}</p>)}</div></div></article>)}</div>
  </div></section>
  <section className="research-note"><div className="container research-note-inner"><div><span className="eyebrow">RELATED ACADEMIC OUTPUT</span><h2>Explore the work through its publications.</h2><p>The publication record includes work on infilled RC frames, ground-motion selection, seismic hazard, masonry buildings, bamboo panels, and structural dynamics.</p><Link href="/publications" className="button button-primary">Browse publications <ArrowUpRight size={15}/></Link></div><div className="research-note-emoji" aria-hidden="true">🏗️</div></div></section>
</> }
