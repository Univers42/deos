// The 404 (not in PAGE_SPECIFICATIONS.md; the wording is the plainest possible, see copy.ts NOT_FOUND).
import type { Metadata } from 'next';
import Link from 'next/link';
import { NOT_FOUND } from '@/content/copy';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="page-intro page-intro--text grid" aria-labelledby="not-found-title">
      <div className="page-intro__text">
        <h1 id="not-found-title" className="h1">{NOT_FOUND.title}</h1>
        <p className="deck"><Link className="link" href="/">{NOT_FOUND.link}</Link></p>
      </div>
    </section>
  );
}
