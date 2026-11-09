// Home (contracts/home.md). Copy from PAGE_SPECIFICATIONS.md § Home.
import Link from 'next/link';
import { SunStudy } from '@/components/motion/SunStudy';
import { Picture } from '@/components/Picture';
import { Reveal } from '@/components/Reveal';
import { ClosingBand } from '@/components/Shell';
import { SunPath } from '@/components/SunPath';
import { projects } from '@/content/projects';

const SPREADS = [
  { slug: 'hald-pavilion', id: 'pavilion-detail', title: 'A roof, a pool, and the evening arriving twice.', body: 'A 32 × 11 m concrete roof on two rows of fourteen slender columns. The glass room sits behind a pool, so at dusk the light comes once from the sky and once from the water.' },
  { slug: 'lyso-library', id: 'terraces-wide', title: 'A library that steps down to the lake.', body: 'Six concrete terraces fall 0.38 m each toward the water, and every reading table faces the lake. The tower holds the stacks and keeps four slots of light on after closing.' },
  { slug: 'saltholm-chapel', id: 'chapel-tall', title: 'One slot, one blade of sun.', body: 'An 8 × 18 m room, 11 m tall, in limewash. A single 0.6 m slot in the east wall draws a moving line of sun across the pews through the morning.' },
] as const;

// The sun study's triptych: frames of the live model itself (design/assets/sun-study/posters.mjs).
const STILLS = [
  { id: 'sunstudy-morning-wide', caption: 'Morning · sun 6.0° · E', alt: 'Live model study of the Hald Pavilion in the morning: a white architect’s model on its site board, the sun 6° up in the east throwing the spruce shadows long across the ground.' },
  { id: 'sunstudy-noon-wide', caption: 'Noon · sun 33.9° · S', alt: 'The same model at noon: the sun due south at 33.9°, the roof’s shadow a short band behind the columns and the ground almost all in light.' },
  { id: 'sunstudy-dusk-wide', caption: 'Dusk · sun 1.0° · W', alt: 'The same model at dusk: the sun 1° above the western horizon, the board in blue shadow and the glass room lit warm from inside.' },
] as const;

export default function Home() {
  const hald = projects[0];
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__frame">
          <Picture id={hald.hero.wide} tallId={hald.hero.tall} alt={hald.hero.alt} sizes="100vw" priority className="hero__image" />
          <div className="hero__copy">
            <h1 id="hero-title" className="h1">We draw the sun <em>before</em> the walls.</h1>
            <p className="hero__sub">Atelier North designs houses, small cultural buildings and places to stay in Northern Europe.</p>
          </div>
          <p className="hero__caption mono">{hald.hero.caption}</p>
        </div>
      </section>

      <section className="statement grid" aria-labelledby="statement-title">
        <div className="statement__head">
          <h2 id="statement-title" className="h2">Most buildings are drawn at noon.</h2>
          <p className="lead">Ours are drawn for the hours you actually live in them.</p>
        </div>
        <ol className="statement__list">
          <li><span className="mono">01</span><p><strong>Light first.</strong> Every project starts with a sun study of its own site.</p></li>
          <li><span className="mono">02</span><p><strong>Built, not rendered for show.</strong> We name the place, the year and the material of everything we make.</p></li>
          <li><span className="mono">03</span><p><strong>Small on purpose.</strong> The partner who draws your building answers your email.</p></li>
        </ol>
      </section>

      <SunStudy
        stills={STILLS.map((t) => (
          <figure key={t.id} className="seq__still">
            <Picture id={t.id} alt={t.alt} sizes="(max-width: 767px) 100vw, 100vw" />
            <figcaption className="caption">{t.caption}</figcaption>
          </figure>
        ))}
      />

      {SPREADS.map((s, i) => {
        const p = projects.find((x) => x.slug === s.slug)!;
        const img = s.id === p.second.id ? p.second : { alt: p.hero.alt, caption: p.hero.caption };
        return (
          <section key={s.slug} className={`spread grid ${i % 2 ? 'spread--right' : ''}`} aria-labelledby={`spread-${s.slug}`}>
            <figure className="spread__figure">
              <Reveal>
                <Picture id={s.id} alt={img.alt} sizes="(max-width: 767px) 100vw, 58vw" className="reveal__media" />
              </Reveal>
              <figcaption className="caption">{img.caption}</figcaption>
            </figure>
            <div className="spread__text">
              <p className="kicker">{p.name} · {p.place.split(',')[0]} · {p.year}</p>
              <h2 id={`spread-${s.slug}`} className="h2">{s.title}</h2>
              <p>{s.body}</p>
              <Link className="arrow-link" href={`/work/${s.slug}/`}>Read the project <span aria-hidden="true">→</span></Link>
            </div>
          </section>
        );
      })}

      <section className="index grid" aria-labelledby="index-title">
        <h2 id="index-title" className="h2 index__title">All work</h2>
        <ol className="index__list">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link className="index__row" href={`/work/${p.slug}/`}>
                <span className="index__name">{p.name}</span>
                <span className="index__meta">
                  <span className="mono">{p.place.split(',')[0]}</span>
                  <span className="mono">{p.year}</span>
                  <span className="mono">{p.programme}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <Link className="arrow-link index__all" href="/work/">View all work <span aria-hidden="true">→</span></Link>
      </section>

      <section id="approach" className="approach grid" aria-labelledby="approach-title">
        <div className="approach__text">
          <h2 id="approach-title" className="h2 h2--lines"><span>Sun first.</span> <span>Then the plan.</span> <span>Then the material.</span></h2>
          <ol className="steps">
            <li><span className="mono">01</span><p><strong>Sun study.</strong> We draw the sun&rsquo;s path over your site through the year before we draw a wall.</p></li>
            <li><span className="mono">02</span><p><strong>Plan.</strong> Rooms are placed by the hour you use them: breakfast east, reading north, evenings west.</p></li>
            <li><span className="mono">03</span><p><strong>Material.</strong> Limewash, oak and board-marked concrete, chosen for how they hold low light.</p></li>
          </ol>
        </div>
        <figure className="approach__figure">
          <SunPath latitude={56.1} place="Hald, Jutland" />
          <figcaption className="caption">Sun path at 56.1° N, computed for the equinox and the June solstice.</figcaption>
        </figure>
      </section>

      <section id="studio" className="studio grid" aria-labelledby="studio-title">
        <figure className="studio__figure">
          <Picture id="study-wide" tallId="study-tall" alt="Rendered study of a board-formed concrete wall under raking evening sun, every 120 mm board edge drawn as a line of shadow, an oak bench in front." sizes="(max-width: 767px) 100vw, 50vw" />
          <figcaption className="caption">Study — board-marked concrete under raking light · 35 boards of 120 mm</figcaption>
        </figure>
        <div className="studio__text">
          <h2 id="studio-title" className="h2">A small studio, on purpose.</h2>
          <p>We are about fourteen architects and makers. Two partners lead every project from the first sun study to the last site visit, and the partner who draws your building answers your email.</p>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
