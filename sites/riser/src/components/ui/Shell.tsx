// Header, footer and the closing band shared by every page (contracts/home.md § 00, § 06, § 07; SITEMAP.md).
import Link from 'next/link';
import type { ReactNode } from 'react';
import { CLOSING, FOOTER, NAV } from '@/content/copy';
import { RegisterLink } from './RegisterLink';
import { SiteNav } from './SiteNav';

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Riser, home">RISER</Link>
      <SiteNav />
    </header>
  );
}

export function ClosingBand({ children }: { children?: ReactNode }) {
  return (
    <section className="closing grid" aria-labelledby="closing-title">
      <h2 id="closing-title" className="h2 closing__title">{CLOSING.title}</h2>
      <div className="closing__act">
        <p>{CLOSING.body}</p>
        <div className="actions">
          <RegisterLink className="button">{CLOSING.cta}</RegisterLink>
          {children}
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer grid">
      <div className="site-footer__brand">
        <p className="wordmark wordmark--static">RISER</p>
        <p>{FOOTER.line}</p>
      </div>
      <nav className="site-footer__nav" aria-label="Footer">
        <ul>
          {NAV.map((l) => (
            <li key={l.href}><Link className="link" href={l.href}>{l.label}</Link></li>
          ))}
          <li><RegisterLink className="link">Register interest</RegisterLink></li>
        </ul>
      </nav>
      <div className="site-footer__notes">
        <p className="site-footer__disclosure">{FOOTER.disclosure}</p>
        <p>{FOOTER.credit}</p>
        <p>{FOOTER.legal}</p>
      </div>
    </footer>
  );
}
