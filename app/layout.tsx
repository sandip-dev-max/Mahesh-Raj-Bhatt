import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { profile } from '@/data/profile';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'),
  title: { default: 'Mahesh Raj Bhatt | Assistant Professor of Civil Engineering', template: '%s | Mahesh Raj Bhatt' },
  description: 'Academic portfolio of Mahesh Raj Bhatt, Assistant Professor of Civil Engineering at Kathmandu University, Nepal. Research, teaching, projects and publications.',
  openGraph: { title: 'Mahesh Raj Bhatt | Academic Portfolio', description: profile.description, type: 'website', images: ['/og-image.svg'] },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/></body></html> }
