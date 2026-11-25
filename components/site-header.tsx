'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
const links = [{ href: '/', label: 'Home' }, { href: '/about', label: 'About' }, { href: '/research', label: 'Research' }, { href: '/publications', label: 'Publications' }, { href: '/gallery', label: 'Gallery' }, { href: '/blog', label: 'Blog' }];
export function SiteHeader() {
  const path = usePathname(); const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container nav-wrap">
    <Link href="/" className="brand" aria-label="Mahesh Raj Bhatt homepage"><span className="brand-mark">MB</span><span className="brand-name">Mahesh Raj Bhatt<span className="brand-subtitle">ASSISTANT PROFESSOR · CIVIL ENGINEERING</span></span></Link>
    <button className="mobile-menu" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
    <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={(path === link.href || (link.href !== '/' && path.startsWith(link.href))) ? 'active' : ''}>{link.label}</Link>)}</nav>
  </div></header>;
}
