// Project template (contracts/pages.md § Project), statically generated for every project.
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Picture } from '@/components/Picture';
import { Reveal } from '@/components/Reveal';
import { ClosingBand } from '@/components/Shell';
import { SunPath } from '@/components/SunPath';
import { nextProject, projectBySlug, projects } from '@/content/projects';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.thesis} ${p.programme} in ${p.place}, ${p.year}: a rendered study by Atelier North (fictional studio).`,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: { title: `${p.name} — Atelier North`, images: [{ url: `/img/${p.hero.wide}-1440.webp`, width: 1440, height: 900 }] },
  };
}

export default async function ProjectPage({ params }: Params) {
  const p = projectBySlug((await params).slug);
  if (!p) notFound();
  const next = nextProject(p.slug);
  const facts: Array<[string, string]> = [
    ['Place', `${p.place} · ${p.latitude}° N`],
    ['Year', String(p.year)],
    ['Programme', p.programme],
    ['Materials', p.materials],
    ['Dimensions', p.dimensions.join(' · ')],
  ];
  return (
    <>
      <section className="hero hero--project" aria-labelledby="project-title">
        <div className="hero__frame">
          <Picture id={p.hero.wide} tallId={p.hero.tall} alt={p.hero.alt} sizes="100vw" priority className="hero__image" />
          <p className="hero__caption mono">{p.hero.caption}</p>
        </div>
        <div className="project-head grid">
          <h1 id="project-title" className="h1 project-head__title">{p.name}</h1>
          <p className="lead project-head__thesis">{p.thesis}</p>
        </div>
      </section>

      <section className="facts grid" aria-label="Facts">
        <dl className="facts__list">
          {facts.map(([k, v]) => (
            <div key={k} className="facts__row">
              <dt className="mono">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="facts__text">
          {p.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
        </div>
      </section>

      <section className="lightnote grid" aria-labelledby="light-title">
        <div className="lightnote__text">
          <h2 id="light-title" className="h2">How the light works here.</h2>
          <p>{p.lightNote}</p>
        </div>
        <figure className="lightnote__figure">
          <SunPath latitude={p.latitude} place={p.place} />
          <figcaption className="caption">Sun path at {p.latitude}° N, computed for the equinox and the June solstice.</figcaption>
        </figure>
      </section>

      <section className="second" aria-label="Second study">
        <figure>
          <Reveal>
            <Picture id={p.second.id} alt={p.second.alt} sizes="(max-width: 767px) 100vw, 60vw" className="reveal__media" />
          </Reveal>
          <figcaption className="caption">{p.second.caption}</figcaption>
        </figure>
      </section>

      <nav className="next grid" aria-label="Next project">
        <Link className="next__row" href={`/work/${next.slug}/`}>
          <span className="mono">Next</span>
          <span className="next__name h2">{next.name}</span>
          <span className="next__arrow" aria-hidden="true">→</span>
        </Link>
      </nav>

      <ClosingBand />
    </>
  );
}
