// Header: transparent over a hero render, glass once the render has passed under it (INTERACTIONS "Home 1 Hero");
// the phone booking bar appears at the same moment (SITEMAP "Persistent Book a table"; Home and List only).
// The sentinel ([data-hero-end]) sits at the bottom of the hero render, or of the List intro.

const header = document.querySelector('[data-header]');
const sentinel = document.querySelector('[data-hero-end]');
const bar = document.querySelector('[data-book-bar]');
const overHero = header?.hasAttribute('data-over-hero') ?? false;

if (sentinel && (overHero || bar)) {
  const headerHeight = header?.offsetHeight ?? 0;
  new IntersectionObserver(([entry]) => {
    // past = the sentinel is above the header's bottom edge
    const past = !entry.isIntersecting && entry.boundingClientRect.top < headerHeight;
    if (overHero) header.toggleAttribute('data-over-hero', !past);
    bar?.toggleAttribute('data-visible', past);
  }, { rootMargin: `-${headerHeight}px 0px 0px 0px` }).observe(sentinel);
}
