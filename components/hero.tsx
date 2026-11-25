import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Activity } from 'lucide-react';
import { profile } from '@/data/profile';

export function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-copy">
          <span className="hero-kicker"><span className="status-dot" /> KATHMANDU UNIVERSITY <span className="hero-kicker-divider">/</span> NEPAL</span>
          <h1><span>Mahesh Raj</span><br /><em>Bhatt.</em></h1>
          <p className="hero-designation">Assistant Professor of Civil Engineering</p>
          <p className="hero-institution">School of Engineering · Kathmandu University, Nepal</p>
          <p className="hero-description">Teaching, research, and professional practice in structural engineering, with a focus on seismic response and the performance of reinforced concrete and masonry structures.</p>
          <div className="hero-actions">
            <Link href="/research" className="button button-primary">View research <ArrowUpRight size={16} /></Link>
            <Link href="/publications" className="button button-outline">Publications <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-orbit" />
          <div className="portrait-frame">
            <Image src={profile.portrait} alt="Mahesh Raj Bhatt" fill priority sizes="(max-width: 720px) 78vw, 440px" className="portrait-image" />
          </div>
          <div className="portrait-tag tag-structural"><Activity size={15} /> Structural engineering</div>
          <div className="portrait-tag tag-research"><BookOpen size={15} /> Research</div>
        </div>
      </div>
      <div className="hero-foot container"><span>ACADEMIC PORTFOLIO</span><span>STRUCTURAL ENGINEERING <i>·</i> EARTHQUAKE ENGINEERING</span></div>
    </section>
  );
}
