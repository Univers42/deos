// Header, footer and the closing band shared by every page (contracts/home.md § 00, § 10).
import Link from 'next/link';
import { SiteNav } from './SiteNav';

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Atelier North, home">Atelier North</Link>
      <SiteNav />
    </header>
  );
}

export function ClosingBand() {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing__inner">
        <h2 id="closing-title" className="h2">Tell us about your site.</h2>
        <p className="closing__body">Where it is, what you want to build, and when.</p>
        <Link className="button" href="/contact/">Start a project conversation</Link>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <p className="wordmark">Atelier North</p>
        <p className="site-footer__line">Architecture for the hours you live in.</p>
      </div>
      <div className="site-footer__studio">
        <p>Studio in Aarhus, Denmark</p>
        <p><a href="mailto:studio@atelier-north.example">studio@atelier-north.example</a></p>
      </div>
      <nav className="site-footer__nav" aria-label="Footer">
        <ul>
          <li><Link href="/work/">Work</Link></li>
          <li><Link href="/#approach">Approach</Link></li>
          <li><Link href="/#studio">Studio</Link></li>
          <li><Link href="/contact/">Contact</Link></li>
        </ul>
      </nav>
      <p className="site-footer__disclosure">Atelier North is a fictional studio. Every building on this site is a rendered study made with DEOS.</p>
      <p className="site-footer__legal mono">© 2026 Atelier North (demo)</p>
    </footer>
  );
}
