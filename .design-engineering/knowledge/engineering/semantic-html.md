---
title: Semantic HTML and Document Metadata
id: engineering/semantic-html
load_when: writing any markup or JSX, page shell and layout, dialogs/menus/popovers, SEO and share metadata, structured data, audit failures on landmarks or headings
rubric: [semantics, accessibility, build_quality, message_ia]
sources: [modern-web-guidance guides/html/html.md, modern-web-guidance guides/ui-behaviors/declarative-dialog-popover-control.md, modern-web-guidance guides/ui-behaviors/light-dismiss-a-dialog.md, modern-web-guidance guides/ui-behaviors/prevent-page-scroll-under-modal-dialog.md, modern-web-guidance guides/ui-atoms/resilient-context-menus-and-nested-dropdowns.md, https://html.spec.whatwg.org/multipage/, https://www.w3.org/WAI/ARIA/apg/, https://nextjs.org/docs/app/api-reference/functions/generate-metadata, https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data, https://ogp.me/]
---
# Semantic HTML and Document Metadata

## Why it matters
Semantics is 4 points of the engineering score and the base of accessibility, SEO, reader mode, and testability (Playwright role locators). Agents most often produce `div` soup, skipped heading levels, and links used as buttons. Native elements are cheaper, more robust, and free of ARIA bugs.

## Principles
- Use the element that matches the meaning; add ARIA only where no native element exists. First rule of ARIA: no ARIA beats bad ARIA.
- The document has one outline: one `h1`, headings nest without skipping, order matches the visual story.
- `a` navigates (has `href`), `button` acts. If it changes the URL it is a link; if it toggles, submits, opens, it is a button.
- Style is separate from semantics: pick heading level by structure, size by class.
- Metadata is part of the page: title, description, canonical, Open Graph, language.

## Decisions & defaults

### Page skeleton and landmarks
```html
<!doctype html>
<html lang="en">
<head>…</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header>   <!-- banner: site header, logo link, <nav aria-label="Primary"> -->
  <main id="main" tabindex="-1">   <!-- exactly one -->
    <section aria-labelledby="hero-h">…</section>
  </main>
  <footer>   <!-- contentinfo: <nav aria-label="Footer"> -->
</body>
```
- `header`/`footer` become `banner`/`contentinfo` landmarks only as direct children of `body`; inside `article`/`section` they are not landmarks.
- Multiple `nav` elements each need a distinct `aria-label`. `search` element wraps site search (html.md). `aside` = complementary content. A `section` is a landmark only when it has an accessible name; name it with `aria-labelledby` pointing at its heading, otherwise use `div`.
- Every piece of content lives inside a landmark (axe `region` rule is best-practice; DEOS treats as a warning).

### Heading outline
- One `h1` (the page topic; modal dialogs may have their own, per html.md). Sections start at `h2`. Never skip down more than one level (h2 to h4). No empty headings. Decorative eyebrow text above the h1 is a `p`, not a heading.
- Display type splitting (SplitText) must preserve the text node for assistive tech: keep the original heading text accessible with `aria-label` on the heading and `aria-hidden` on animated char spans, or render split spans inside the heading with a visually hidden full text copy. GSAP SplitText has `aria` handling by default in recent versions (UNVERIFIED; check installed 3.15.x source).
- Logos: `<a href="/" aria-label="Brand, home"><svg role="img" aria-label="Brand">…</svg></a>`; avoid doubling the name.

### Buttons vs links
| Situation | Element |
|---|---|
| Go to a URL or in-page anchor | `<a href>` (Next: `<Link>`) |
| Open dialog, menu, accordion; submit; toggle | `<button type="button">` (form default is submit, set the type explicitly) |
| Download | `<a href download>` |
| Looks like a button but navigates | `<a class="btn">` (it is still a link: `Enter` only, no `Space`) |
| Card with a single destination | One real link on the heading, stretched by `::after{position:absolute;inset:0}`; do not wrap block content in a giant `<a>` containing other interactive elements |
- Never `<div onClick>`, `<a href="#" onClick>`, or `role=button` on `div` without key handling (axe/custom-control-semantics-risk).
- Icon-only controls need an accessible name; decorative SVG gets `aria-hidden="true"`; informative SVG `role="img"` + name.

### Lists, tables, figures, media, text
- Navigation menus, feature lists, card grids, steps: `ul`/`ol` (steps = `ol`). Strip bullets with `list-style: none`; Safari/VoiceOver drops list semantics when `list-style:none` is applied without `role="list"` (long-known WebKit behaviour; recheck current Safari, UNVERIFIED).
- Definitions, spec sheets, key-value: `dl/dt/dd`.
- Tabular data: `table` with `caption`, `th scope`; layout never uses tables.
- `figure` + `figcaption` for images, quotes, code with captions; `blockquote cite` + `footer` for attribution; `time datetime` for dates; `address` for contact in `footer`; `abbr`, `mark`, `kbd` where meaning applies.
- `img`: `alt` always present (`alt=""` if decorative), `width` and `height` set (CLS), `loading="lazy"` below the fold, `fetchpriority="high"` for the LCP image only, `decoding="async"`.
- Video: `muted playsinline loop autoplay` for ambient hero only, `poster`, `preload="metadata"` elsewhere; content video gets `controls` and captions.
- Buttons inside forms: `type="button"` unless submit.

### Dialog, popover, inert
| Need | Use | Notes |
|---|---|---|
| Modal (confirm, lightbox, mobile menu) | `<dialog>` + `showModal()` or `commandfor`/`command="show-modal"` | Gives top layer, focus trap, Esc, `::backdrop`, background inert automatically. Give `aria-labelledby`. Return focus to invoker (browser does) |
| Light-dismiss modal | `<dialog closedby="any">` | Limited availability; implement click-outside fallback (light-dismiss-a-dialog.md) |
| Non-modal transient UI (menu, tooltip, hovercard, toast) | `[popover]` (`auto` for light-dismiss, `manual` for toasts) | Baseline since 2025-01-27 (Chrome 116, Firefox 125, Safari 17; resilient-context-menus-and-nested-dropdowns.md). Popover is not a modal: no inert background |
| Declarative open/close | `<button commandfor="id" command="toggle-popover|show-modal|close">` | Invoker Commands Baseline since 2025-12-12 (Chrome 135, Firefox 144, Safari 26.2); polyfill for older (declarative-dialog-popover-control.md) |
| Disclosure/accordion | `<details><summary>`; use `name` attribute on several `details` for exclusive accordion | Native keyboard and a11y; style `::details-content` only if support verified (UNVERIFIED) |
| Make an area non-interactive while another overlay shows | `inert` attribute | Removes from tab order, AT tree, and pointer events. Use for off-canvas content or hidden slides; do not use as a visual-only fix |
| Hide from everyone | `hidden` or `display:none` | `visibility:hidden` also removes from AT |
- Scroll lock under modal: `<dialog>` modal plus `body:has(dialog[open]) { overflow: hidden }` and `overscroll-behavior: contain` (see prevent-page-scroll-under-modal-dialog.md).
- `aria-modal` is unneeded on `showModal()` dialogs; if you use `role="dialog"` on a div you must build trap + inert + Esc yourself, so do not.
- Mobile menu = modal dialog or popover with links in a `nav`; button has `aria-expanded` synced if you build it manually (the Invoker Commands path syncs it for you).

### Head and metadata checklist
```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Service name | Brand</title>                       <!-- unique, <= ~60 chars, keyword first -->
<meta name="description" content="…">                     <!-- unique, ~120-160 chars, real summary -->
<link rel="canonical" href="https://example.com/services/">
<meta name="theme-color" content="#0b0b0c" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:title" content="…"><meta property="og:description" content="…">
<meta property="og:url" content="https://example.com/services/">
<meta property="og:image" content="https://example.com/og/services.png">  <!-- absolute URL, 1200x630 -->
<meta property="og:image:alt" content="…">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
```
- `lang` on `<html>` is mandatory (WCAG 3.1.1); set per page for multilingual sites with `hreflang` alternates.
- In Next.js use the Metadata API instead of hand-written head tags (see `engineering/react-next`). `themeColor` and `colorScheme` moved to the `viewport` export since Next 14 (nextjs.org generate-metadata, verified 2026-11-08).
- Robots: `robots.txt` and `sitemap.xml` (Next: `app/robots.ts`, `app/sitemap.ts`). Do not ship `noindex` to production by accident; staging yes.

### Structured data basics (JSON-LD)
- Add only what the page truly shows; markup describing hidden or invented content violates Google policy (developers.google.com source).
- Common: `Organization` (logo, sameAs real profiles), `WebSite`, `BreadcrumbList`, `Article`/`BlogPosting` (headline, datePublished, author), `Product`/`Offer` (real price), `FAQPage` (only visible Q&A; rich-result eligibility is restricted, UNVERIFIED current status), `LocalBusiness` (address, hours).
- No `AggregateRating`/`Review` markup without real, visible, first-party reviews.
```tsx
<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
```
Escape `<` to prevent script-injection in JSON-LD (Next.js docs recommend this sanitisation; UNVERIFIED wording, verify at nextjs.org/docs/app/guides/json-ld).

## Recipes

### Semantic card list
```tsx
<ul className="cards" role="list">
  {items.map((p) => (
    <li key={p.slug}>
      <article className="card">
        <h3><Link href={`/work/${p.slug}`} className="card__link">{p.title}</Link></h3>
        <p>{p.summary}</p>
      </article>
    </li>
  ))}
</ul>
```
```css
.card { position: relative; } .card__link::after { content: ""; position: absolute; inset: 0; }
```

### Modal dialog, minimal
```html
<button commandfor="menu" command="show-modal">Menu</button>
<dialog id="menu" aria-labelledby="menu-h" closedby="any">
  <h2 id="menu-h" class="sr-only">Menu</h2>
  <nav aria-label="Primary">…</nav>
  <button commandfor="menu" command="close">Close</button>
</dialog>
```
Add the polyfill or a small `showModal()` click handler for browsers older than the Baseline dates above.

## Failure modes → fixes

| Symptom | Fix |
|---|---|
| Several `h1`, or `h1` missing | One `h1` per page; demote others |
| Heading used for size only | Use `p` with a class |
| `<a>` without `href` / `href="#"` acting as button | `<button type="button">` |
| Nested interactive (button inside link) | Single interactive; stretched-link pattern |
| Menu `div` with `role="menu"` but no key handling | `nav` + `ul` + links; only use `role=menu` for app menus following APG |
| Missing `lang` | Set on `<html>` |
| Missing `main` landmark | Wrap primary content in `<main>` |
| `alt` missing or "image" | Descriptive or `""` |
| `<dialog>` shown with `show()` yet expected modal | `showModal()` |
| Off-screen slides still tabbable | `inert` on inactive slides |
| OG image relative URL | Absolute via `metadataBase` |
| Duplicate titles across pages | Per-route metadata with title template |

## Checks

| Check | Automated by | Rubric |
|---|---|---|
| `lang`, main landmark, duplicate/empty/skipped headings | `deos audit` (axe + page-lang-missing, missing-main-landmark, heading checks) | semantics |
| Missing alt, missing accessible name, missing form label | `deos audit` | semantics, accessibility |
| Custom control semantics (click handlers on non-native) | `deos audit` custom-control-semantics-risk; PostToolUse design lint | semantics |
| Modal focus semantics | `deos audit` modal-focus-risk; `deos interact` | accessibility |
| Title, description, canonical, OG presence and length | `deos audit` meta | semantics, message_ia |
| Images missing width/height | PostToolUse design lint, `deos audit` | build_quality |
| Heading text reflects structure, not size; correct element choice; ARIA used only when needed | Critic/QA read of accessibility snapshot (Playwright `ariaSnapshot`) | semantics |
| Structured data truthful and matches visible content | QA review (Rich Results Test is a third-party service: send nothing without the user's request) | semantics |
