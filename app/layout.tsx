import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { profile } from '@/data/profile';
import { siteUrl } from '@/lib/site-url';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Mahesh Raj Bhatt | Assistant Professor of Civil Engineering', template: '%s | Mahesh Raj Bhatt' },
  description: 'Academic portfolio of Mahesh Raj Bhatt, Assistant Professor of Civil Engineering at Kathmandu University, Nepal. Research, teaching, projects and publications.',
  applicationName: 'Mahesh Raj Bhatt | Academic Portfolio',
  openGraph: {
    title: 'Mahesh Raj Bhatt | Academic Portfolio',
    description: profile.description,
    type: 'website',
    siteName: 'Mahesh Raj Bhatt | Academic Portfolio',
    locale: 'en_US'
  },
  twitter: { card: 'summary_large_image' },
  robots: {
    index: process.env.VERCEL_ENV !== 'preview',
    follow: process.env.VERCEL_ENV !== 'preview'
  }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/></body></html> }
