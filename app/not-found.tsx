import Link from 'next/link';
export default function NotFound(){return <section className="not-found container"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>This page is <em>not here.</em></h1><p>The address may have changed, or the page may no longer be available.</p><Link className="button button-primary" href="/">Return to homepage</Link></section>}
