---
title: Accessibility, WCAG 2.2 AA Working Checklist
id: ux/accessibility
load_when: any UI build, contrast or colour decisions, focus styles, motion, forms, media, reviewing axe output, final QA
rubric: [accessibility, readability, interaction, semantics]
sources: [https://www.w3.org/TR/WCAG22/, https://www.w3.org/WAI/WCAG22/Understanding/, https://www.w3.org/WAI/WCAG22/quickref/, https://dequeuniversity.com/rules/axe/4.10, .design-engineering/research/05-tooling.md, modern-web-guidance guides/accessibility/accessibility.md, modern-web-guidance guides/accessibility/accessible-error-announcement.md, modern-web-guidance guides/accessibility/respect-os-text-scale.md]
---
# Accessibility, WCAG 2.2 AA Working Checklist

## Why it matters
DEOS scores accessibility out of 10 and has a hard floor: no serious or critical axe violations. axe finds only the machine-checkable subset; the rest (focus order, meaningful alt, obscured focus, motion comfort, content order) needs the QA or critic agents. Target: WCAG 2.2 level AA, plus reduced-motion handling (2.3.3 is AAA but treated as required for DEOS because every site ships scroll-driven motion).

Note: 4.1.1 Parsing was removed in WCAG 2.2; do not report it. New in 2.2 at A/AA: 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8. 2.4.13 Focus Appearance is AAA in the final 2.2 (source: W3C WCAG 2.2 TR); DEOS adopts it as a house rule.

## Principles
- Build semantics first (native elements), ARIA last. No ARIA is better than bad ARIA.
- Every interactive element is reachable and operable by keyboard, has a visible focus indicator, a name, a role, and a state.
- Never rely on colour, motion, or hover alone to convey information.
- Test with real assistive-technology behaviours where possible: keyboard-only walk, 200% zoom, 320 px reflow, reduced motion, forced colours.

## Decisions & defaults (checklist by success criterion)

### Perceivable
| SC | Level | Requirement | DEOS rule of thumb |
|---|---|---|---|
| 1.1.1 Non-text content | A | Informative images have meaningful alt; decorative `alt=""`; icons-only buttons named | Alt describes function/content, not "image of"; background-image content has text equivalent |
| 1.2.1-1.2.5 Media | A/AA | Captions for prerecorded video with speech (1.2.2), transcript/alt for audio-only (1.2.1), audio description or media alternative (1.2.3/1.2.5) | Decorative looping muted hero video needs no captions but needs pause control (2.2.2) |
| 1.3.1 Info and relationships | A | Structure in markup: headings, lists, tables with `th`, labels bound to inputs | See `engineering/semantic-html` |
| 1.3.2 Meaningful sequence | A | DOM order = reading order; CSS `order`/grid placement must not scramble it | Test by Tab walk and reading the accessibility snapshot |
| 1.3.4 Orientation | AA | No lock to portrait/landscape | |
| 1.3.5 Identify input purpose | AA | `autocomplete` tokens on personal-data inputs | `autocomplete="given-name email tel"` etc. |
| 1.4.1 Use of colour | A | Colour not the only cue (errors, links in text, charts) | Underline in-text links; icon + text for status |
| 1.4.3 Contrast (minimum) | AA | Text 4.5:1; large text (>= 24 px, or >= 18.66 px bold) 3:1 | Design for 4.5:1 body, 7:1 small caption on image overlays; check every token pair (`deos tokens check`) |
| 1.4.4 Resize text | AA | 200% text zoom without loss | Use rem/clamp, never fixed-height text boxes |
| 1.4.5 Images of text | AA | Use real text, except logos | |
| 1.4.10 Reflow | AA | No two-dimensional scrolling at 320 CSS px width (= 400% zoom on 1280); exceptions: data tables, maps, code | Test at 320x256; tables get `overflow-x:auto` wrapper with focusable region |
| 1.4.11 Non-text contrast | AA | UI component boundaries/states and meaningful graphics >= 3:1 against adjacent colours | Input borders, focus rings, checkbox, icon-only controls, chart series |
| 1.4.12 Text spacing | AA | No loss of content when user sets line-height 1.5, paragraph spacing 2x font size, letter-spacing 0.12em, word-spacing 0.16em | No fixed `height` on text containers, avoid `overflow:hidden` on text; test with the bookmarklet CSS below |
| 1.4.13 Content on hover or focus | AA | Dismissible (Esc), hoverable, persistent | Tooltips/mega-menus: pointer can move onto them; Esc closes |

### Operable
| SC | Level | Requirement | DEOS rule of thumb |
|---|---|---|---|
| 2.1.1 Keyboard | A | All functionality via keyboard | Custom widgets implement the APG key pattern or use native element |
| 2.1.2 No keyboard trap | A | Focus can always leave | Dialogs trap only while modal and release on close; use `<dialog>.showModal()` |
| 2.2.2 Pause, stop, hide | A | Moving content > 5 s with no user action needs pause/stop/hide | Marquees, autoplay video, ambient loops: provide a visible control |
| 2.3.1 Three flashes | A | No content flashes > 3 times per second | No strobe effects |
| 2.3.3 Animation from interactions | AAA | Disable non-essential motion triggered by interaction | Required in DEOS: `prefers-reduced-motion` handled for scroll-driven, parallax, smooth scroll, auto-play |
| 2.4.1 Bypass blocks | A | Skip link or landmarks | Skip link as first focusable; visible on focus |
| 2.4.2 Page titled | A | Unique descriptive `<title>` | |
| 2.4.3 Focus order | A | Meaningful order | No positive `tabindex` |
| 2.4.4 Link purpose | A | Purpose from link text + context | Avoid repeated "Learn more"; use `aria-label` or visually hidden suffix |
| 2.4.6 Headings and labels | AA | Descriptive | One `h1`, no skipped levels |
| 2.4.7 Focus visible | AA | Visible focus indicator for keyboard | Never `outline:none` without replacement; use `:focus-visible` |
| 2.4.11 Focus not obscured (minimum) | AA | Focused element not entirely hidden by author-created content (sticky header, cookie bar, chat widget) | Add `scroll-padding-top` >= sticky header height; test by tabbing through the page at 1440 and 390 |
| 2.4.13 Focus appearance | AAA (house rule) | Indicator area >= perimeter of the unfocused component x 2 CSS px, contrast change >= 3:1 | Use `outline: 2px solid` + `outline-offset: 2px`, 3:1 vs both adjacent colours; two-tone ring for unknown backgrounds |
| 2.5.1 Pointer gestures | A | Multi-point/path gestures have single-pointer alternative | Pinch/swipe galleries get buttons |
| 2.5.2 Pointer cancellation | A | Action fires on up-event, can be aborted | Use `click`, not `pointerdown`, for actions |
| 2.5.3 Label in name | A | Accessible name contains visible label text | |
| 2.5.7 Dragging movements | AA | Any drag has a single-pointer non-drag alternative | Sliders, sortable lists, before/after compare: add buttons or keyboard arrows plus click-to-set |
| 2.5.8 Target size (minimum) | AA | Pointer targets >= 24x24 CSS px, or a 24 px circle centred on each does not overlap another target; exceptions: inline text links, user-agent controls, essential | DEOS default 44x44 for primary touch targets; keep 8 px spacing between small targets |

### Understandable
| SC | Level | Requirement | DEOS rule of thumb |
|---|---|---|---|
| 3.1.1 Language of page | A | `<html lang>` | Set per page; `lang` on foreign phrases (3.1.2 AA) |
| 3.2.1/3.2.2 On focus / on input | A | No unexpected context change | No auto-submit on select change |
| 3.2.3/3.2.4 Consistent navigation / identification | AA | Same order and names across pages | Shared layout component |
| 3.2.6 Consistent help | A | Help mechanism in same relative place | Contact link in the same footer slot |
| 3.3.1 Error identification | A | Errors identified in text | See `ux/forms-and-states` |
| 3.3.2 Labels or instructions | A | Visible labels | Placeholder is not a label |
| 3.3.3 Error suggestion | AA | Suggest the fix | |
| 3.3.4 Error prevention (legal, financial, data) | AA | Reversible, checked, or confirmed | |
| 3.3.7 Redundant entry | A | Do not make users re-enter info within a process | Autofill shipping = billing option |
| 3.3.8 Accessible authentication (minimum) | AA | No cognitive function test (memory, transcription) unless alternative; allow paste and password managers | No `onpaste` blocking; no puzzle-only CAPTCHA |

### Robust
| SC | Level | Requirement | Rule |
|---|---|---|---|
| 4.1.2 Name, role, value | A | Custom controls expose them | Prefer native; `aria-expanded`, `aria-current`, `aria-pressed` kept in sync |
| 4.1.3 Status messages | AA | Announced without focus | `role="status"` (polite) / `role="alert"` (assertive); live region must exist in DOM before content changes |

### Headings, landmarks, forms, media quick rules
- One `<main>`, `<header>`/`<nav>`/`<footer>` at page level, `aria-label` when more than one `nav`. Headings form an outline; do not choose level by font size.
- Forms: visible `<label for>`; group radios in `fieldset/legend`; `aria-describedby` for hint + error; `aria-invalid` on invalid fields; use `:user-invalid` for styling (Baseline widely available since 2023-11-02; modern-web-guidance accessible-error-announcement.md).
- Media: `<video muted playsinline>` for ambient loops, `controls` for content video, `<track kind="captions">`; provide poster; respect `prefers-reduced-motion` by not autoplaying or by swapping to poster.
- Respect OS text scale: `<meta name="text-scale" content="scale">` is Chrome/Edge 146+ only (modern-web-guidance respect-os-text-scale.md); use rem and avoid px font sizes either way.

## Recipes

### Focus ring that works on any background
```css
:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--color-focus);        /* >= 3:1 vs adjacent colours */
  outline-offset: 2px;
  box-shadow: 0 0 0 4px var(--color-focus-halo);   /* second tone for dark/light surfaces */
}
html { scroll-padding-block-start: var(--header-h, 5rem); }  /* 2.4.11 */
```

### Reduced motion, global guard plus per-effect opt-out
```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important;
    transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```
In JS: `const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;` and do not initialise Lenis/ScrollTrigger scrub when true; show final state.

### Text-spacing stress test (inject in Playwright `addStyleTag`)
```css
* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; }
p { margin-bottom: 2em !important; }
```

### Touch target with small visual
```css
.icon-btn { inline-size: 2.75rem; block-size: 2.75rem; display: grid; place-items: center; } /* 44px hit area */
```

### Skip link
```html
<a class="skip" href="#main">Skip to content</a>
<style>.skip{position:absolute;inset-inline-start:1rem;inset-block-start:-4rem}.skip:focus{inset-block-start:1rem}</style>
```

## Failure modes → fixes

| Symptom | SC | Fix |
|---|---|---|
| Light-grey caption on photo fails contrast | 1.4.3 | Scrim gradient behind text, or solid chip; verify at darkest and lightest crop |
| `outline:none` on buttons | 2.4.7 | Remove; style `:focus-visible` instead |
| Sticky header covers focused link | 2.4.11 | `scroll-padding-top`, avoid sticky bars taller than ~20% of viewport on mobile |
| Cookie banner covers footer links at 390x844 | 2.4.11, 1.4.10 | Dismissible, bottom sheet max 30% height, keep tabbable |
| Icon buttons 20x20 | 2.5.8 | Pad to 24 minimum, 44 for touch |
| Slider only draggable | 2.5.7 | Add steppers or arrow keys |
| Hover-only menu | 2.1.1, 1.4.13 | Open on focus/click; Esc closes; keep hoverable |
| Scroll hijack with smooth scroll ignoring reduce | 2.3.3 | Gate Lenis and scrub behind media query |
| Placeholder-as-label | 3.3.2 | Visible label, placeholder only as example |
| Error colour only | 1.4.1 | Add icon + text and `aria-describedby` |
| `div onClick` | 4.1.2, 2.1.1 | `<button>` |
| Toast not announced | 4.1.3 | Persistent `role="status"` region |
| Text clipped at 200% zoom | 1.4.4, 1.4.12 | Remove fixed heights, allow wrap |

## Checks

| Check | Automated by | Rubric |
|---|---|---|
| axe-core 4.14 tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`: name/role/value, labels, alt, landmarks, lang, heading order, duplicate id, colour-contrast on solid backgrounds, target-size | `deos audit` (axe) | accessibility |
| DOM contrast estimate with alpha compositing, text-clipping, tap-target-risk (24x24 with spacing exception) | `deos audit` | accessibility, readability |
| Keyboard focus visibility, tab traversal, mobile nav operable | `deos interact` | accessibility, interaction |
| Reduced-motion run (emulated `prefers-reduced-motion`) with no stuck-hidden content | `deos capture` motion strips + `deos audit` content-stuck-hidden | accessibility |
| Horizontal overflow at 375/390/768 (reflow proxy) | `deos audit` overflow | responsive, accessibility |
| `outline:none`, `transition:all`, missing alt in the edited file | PostToolUse design lint | accessibility |

### What axe cannot decide (route to QA or critic)
- Contrast over gradients, images, video (axe reports "incomplete"); critic samples crops and measures.
- Alt text quality and decorative vs informative judgement; link text meaning in context.
- Focus order sense, focus obscured by sticky UI (2.4.11), focus-ring contrast (1.4.11, 2.4.13).
- Dragging alternatives (2.5.7), gesture alternatives, hover/focus content behaviour (1.4.13).
- Reading order vs visual order (1.3.2), motion comfort and parallax intensity, captions accuracy, authentication cognitive tests (3.3.8).
- Zoom/reflow beyond overflow detection: QA walks 320 px and 400% zoom.
Report such items as `needs-review`, not pass. A check that could not run is SKIP (house rule).
