---
title: Forms and Interaction States
id: ux/forms-and-states
load_when: building any form, input, button, link, card, toggle, loading/empty/error UI, reviewing hover and focus styling
rubric: [interaction, accessibility, semantics, readability]
sources: [modern-web-guidance guides/accessibility/accessible-error-announcement.md, modern-web-guidance guides/forms/validate-input-after-interaction.md, modern-web-guidance guides/forms/required-field-feedback.md, modern-web-guidance guides/forms/form-fields-automatically-fit-contents.md, modern-web-guidance guides/forms/brand-consistent-forms.md, https://www.w3.org/WAI/WCAG22/Understanding/, https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill, https://www.nngroup.com/articles/errors-forms-design-guidelines/]
---
# Forms and Interaction States

## Why it matters
Forms are where conversion happens and where most accessibility failures live. States are where "AI templates" show: hover only, no focus, no empty or error design. Every interactive element ships with a full state set, and every form ships with validation, error, and success handled.

## Principles
- Native controls first; style them, do not rebuild them (accessible semantics, IME, autofill, mobile keyboards come free).
- Label every field visibly. Placeholder is an example, never the label.
- Validate late, correct early: do not flag a field as invalid before the user has finished interacting; once flagged, clear the error as soon as it is fixed.
- Errors name the field, the problem, and the fix, in plain words, next to the field, and are announced.
- States must be distinguishable without colour alone and with >= 3:1 contrast for component boundaries (WCAG 1.4.11).

## Decisions & defaults

### Form design
- Single column. Label above input. Group related fields with `fieldset` + `legend`. Order follows the user's mental model.
- Ask for the minimum. Optional fields marked "(optional)", not required fields marked with an asterisk alone. If an asterisk is used, explain it.
- Width hints length: postcode short, email wide; do not force all inputs full width on desktop. `field-sizing: content` helps textarea auto-grow (see `engineering/modern-css`).
- Inputs >= 44 px tall on touch; font-size >= 16 px on mobile to prevent iOS zoom-on-focus (UNVERIFIED version-specific behaviour; widely observed on iOS Safari).
- Button labels name the outcome ("Send message"). Primary button last in the DOM and visually at the start edge of the actions row; secondary is lesser; never two equal-weight buttons.
- Help text under the field via `aria-describedby`; persistent, not tooltips.
- Multi-step only when > ~7 fields or branching; show step count; preserve data; allow back (WCAG 3.3.7 redundant entry).

### Input types and autocomplete
| Need | Markup |
|---|---|
| Email | `type="email" autocomplete="email" inputmode="email"` |
| Phone | `type="tel" autocomplete="tel" inputmode="tel"` |
| Name | `autocomplete="given-name"` / `family-name` or single `name` |
| Address | `autocomplete="street-address" postal-code country-name` |
| One-time code | `inputmode="numeric" autocomplete="one-time-code"` |
| Password | `autocomplete="current-password"` or `"new-password"`; allow paste (3.3.8) |
| Number counts | `type="number"` only for quantities; use `inputmode="numeric"` + `pattern` for codes, IDs, card numbers |
| Search | `type="search"`, a `<form role="search">` |
| Long text | `<textarea>` with `rows` and `maxlength` only when needed |
Use the HTML autofill tokens (WCAG 1.3.5). Disable `autocomplete` only for genuine anti-pattern cases.

### Validation timing
| Moment | Rule |
|---|---|
| While typing | No error. Allow format helpers (mask) but do not block characters silently |
| On blur / change | Validate fields the user has touched; style via `:user-invalid` / `:user-valid` (Baseline widely available since 2023-11-02; modern-web-guidance validate-input-after-interaction.md) |
| After an error shows | Re-validate on input so the error clears the moment it is fixed |
| On submit | Validate all; move focus to the first invalid field (or an error summary with links when >= 3 errors); keep entered values |
| Server error | Same visual and ARIA treatment; map server messages to fields |
- Do not use `:invalid` for styling: it matches an empty required field on load (modern-web-guidance forms.md/validate-input-after-interaction.md).
- Prefer constraint attributes (`required`, `type`, `pattern`, `min`, `maxlength`) plus `novalidate` + custom messages only when the brand needs copy control, keeping `aria-invalid` and live announcements.
- Required-field feedback: see modern-web-guidance forms/required-field-feedback.md for pattern details.

### Error message copy
- Format: what happened + how to fix. "Enter an email like name@company.com", not "Invalid input".
- Do not blame ("You entered..."). No codes, no all-caps, no exclamation marks.
- Position: directly below the field, same width; icon + text + red-ish token with >= 4.5:1 text contrast; border thickens or changes to >= 3:1.
- Announce: `aria-invalid="true"` on field, `aria-describedby` pointing at the message, and a summary with `role="alert"` or focus management on submit. Live region must pre-exist (WCAG 4.1.3; modern-web-guidance accessible-error-announcement.md).
- Success: confirm what happened and what next ("Thanks, we will reply by Friday" only if true); `role="status"`; keep the user oriented, optionally move focus to the confirmation heading.

### State matrix (every interactive component)
| State | Visual treatment | Notes |
|---|---|---|
| Default | Clear affordance: filled, outlined, or underlined | Links in text underlined or otherwise distinct (1.4.1) |
| Hover | Subtle change in one or two properties: colour/background shift, translate/underline offset, icon nudge. 120-200 ms, `ease-out` | Gate with `@media (hover: hover)` so touch does not stick; never the only affordance; do not animate layout properties |
| Focus-visible | 2px outline, 2px offset, >= 3:1, distinct from hover | Use `:focus-visible`; never remove; two-tone on mixed backgrounds |
| Active/pressed | Immediate (<= 100 ms): slight darken or `scale(.98)` / translateY(1px) | Pointer cancellation: fire on `click` |
| Disabled | Reduced contrast is allowed (exempt from 1.4.3), but keep the label legible; `cursor: not-allowed`; no hover/focus change | Prefer leaving enabled and explaining; if disabled, say why nearby. Disabled controls are skipped by Tab, so critical explanation cannot live only in them |
| Loading / pending | Spinner or label swap within 100 ms, width kept stable, `aria-busy` on region, disabled repeat submission via `aria-disabled` | Skeleton for known layouts; progress for > 1 s; timeout message at 10+ s |
| Empty | Illustration or icon optional; headline saying what belongs here, one-line reason, primary action to fill it | Distinct from loading and error; never a blank panel |
| Error | Red-family token + icon + text + fix + retry action | Preserve user data; do not wipe the form |
| Success | Check icon + message + next action; auto-dismiss toast >= 5 s with pause on hover/focus, or persistent for important | Do not rely on colour alone |
| Selected / checked / current | Not colour only: check mark, weight, underline, background plus `aria-current`/`aria-selected`/`checked` | |
| Visited (links) | Optional; keep distinguishable and >= 3:1 | |
| Drag / grab | Cursor change, shadow lift, placeholder slot | Provide non-drag alternative (2.5.7) |
| Offline / unavailable | Banner with retry | |

## Recipes

### Accessible field
```html
<div class="field">
  <label for="email">Work email</label>
  <input id="email" name="email" type="email" autocomplete="email" inputmode="email" required
         aria-describedby="email-hint email-err">
  <p id="email-hint" class="hint">We only use it to reply.</p>
  <p id="email-err" class="error" hidden></p>
</div>
```
```css
input:user-invalid { border-color: var(--color-danger-600); outline-color: var(--color-danger-600); }
input:user-invalid ~ .error { display: block; }
.field:has(input:user-invalid) .hint { display: none; }
```
`:user-invalid`/`:has()` support: Baseline. Verify `:has()` on target browsers in modern-web-guidance guides/css/style-parent-with-has.md.

### Error summary on submit
```ts
form.addEventListener('submit', (e) => {
  const bad = [...form.elements].filter((el) => el instanceof HTMLInputElement && !el.checkValidity());
  if (!bad.length) return;
  e.preventDefault();
  bad.forEach((el) => el.setAttribute('aria-invalid', 'true'));
  summary.replaceChildren(...bad.map((el) => Object.assign(document.createElement('a'),
    { href: `#${el.id}`, textContent: el.validationMessage })));
  summary.hidden = false; summary.focus();   // summary has tabindex="-1" role="alert"
});
```

### State styles with tokens
```css
.btn { transition: background-color var(--duration-fast) var(--ease-out), translate var(--duration-fast) var(--ease-out); }
@media (hover: hover) { .btn:hover { background: var(--color-accent-600); translate: 0 -1px; } }
.btn:active { translate: 0 0; background: var(--color-accent-700); }
.btn:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.btn[aria-disabled="true"], .btn:disabled { opacity: .5; cursor: not-allowed; translate: 0; }
.btn[data-pending] { cursor: progress; }
```
Never `transition: all`; the design lint flags it.

### Empty state
```html
<section aria-labelledby="empty-h" class="empty">
  <h2 id="empty-h">No projects yet</h2>
  <p>Projects you create appear here.</p>
  <a class="btn" href="/new">Create your first project</a>
</section>
```

## Failure modes → fixes

| Symptom | Fix |
|---|---|
| Red borders on load for required fields | Use `:user-invalid`, not `:invalid` |
| Placeholder-only labels | Add visible label; placeholder as example |
| Error text red on white, 3:1 | Darken token to >= 4.5:1; check pair in `deos tokens check` |
| Error announced nowhere | `aria-describedby` + live region/summary focus |
| Submit button disabled until valid, no reason | Keep enabled; validate on submit with clear messages |
| Hover styles stick on touch | Wrap in `@media (hover: hover)` |
| Focus ring removed | Restore `:focus-visible` |
| Loading button changes width | Fix `min-inline-size` or swap content in a fixed slot |
| Phone input `type=number` | `type="tel"` |
| Paste blocked on password/code | Remove handler (3.3.8) |
| Form wipes on error | Keep values; return server-validated state |
| Success only a colour flash | Persistent confirmation text with `role="status"` |
| Native select unstyled vs brand | Style via `appearance`/`accent-color`; customizable select is Chrome/Edge 135+/Safari 27 only (modern-web-guidance branded-select-styling.md), so keep a fallback |

## Checks

| Check | Automated by | Rubric |
|---|---|---|
| Missing form labels, names, autocomplete tokens | `deos audit` (axe label, autocomplete-valid) | accessibility |
| Invalid control without `aria-describedby`/errormessage | `deos audit` form-error-association-risk | accessibility |
| Disabled control with no explanation | `deos audit` disabled-without-explanation | interaction |
| Colour-only state | `deos audit` color-only-state-risk | accessibility |
| Status/toast without live-region semantics | `deos audit` status-live-region-risk | accessibility |
| Focus visibility on every interactive element; form smoke (submit empty, submit valid) | `deos interact` | interaction |
| Hover/focus/active/disabled/loading/empty/error design quality, error copy | Critic on state screenshots (capture with forced states) | interaction |
| `outline:none`, `transition:all` | PostToolUse design lint | interaction |
| Contrast of state colours (error, success, disabled legibility) | `deos tokens check` pairs | accessibility |
