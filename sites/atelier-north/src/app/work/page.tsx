// Work index (contracts/pages.md § Work index): full-width rows, never a grid of equal cards.
import type { Metadata } from 'next';
import Link from 'next/link';
import { Picture } from '@/components/Picture';
import { ClosingBand } from '@/components/Shell';
import { projects } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Three buildings by Atelier North, each shown at its hour: Hald Pavilion, Lysø Library and Saltholm Chapel (rendered studies of a fictional studio).',
  alternates: { canonical: '/work/' },
};

export default function Work() {
  return (
    <>
      <section className="page-intro grid" aria-labelledby="work-title">
        <h1 id="work-title" className="h1 page-intro__title">Work</h1>
        <p className="lead page-intro__lead">Every building here is a study of light at a particular hour and place.</p>
      </section>
      <section className="worklist" aria-label="Projects">
        <ol>
          {projects.map((p) => (
            <li key={p.slug}>
              <Link className="workrow grid" href={`/work/${p.slug}/`}>
                <Picture id={p.second.id} alt="" sizes="(max-width: 767px) 100vw, 25vw" className="workrow__thumb" />
                <span className="workrow__body">
                  <span className="workrow__name h2">{p.name}</span>
                  <span className="workrow__thesis">{p.thesis}</span>
                  <span className="workrow__meta mono">{p.place} · {p.year} · {p.programme} · {p.hour}</span>
                </span>
                <span className="workrow__arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <ClosingBand />
    </>
  );
}
