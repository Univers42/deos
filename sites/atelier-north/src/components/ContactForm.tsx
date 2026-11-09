'use client';
// Enquiry form (contracts/pages.md § Contact). Native constraints stay on the inputs (checkValidity works);
// noValidate lets us show inline messages. Demo site: nothing is sent, and the success state says so.
import { useRef, useState, type SubmitEvent } from 'react';

type Errors = Partial<Record<'name' | 'email' | 'site', string>>;

const MESSAGES: Record<keyof Errors, (el: HTMLInputElement) => string> = {
  name: () => 'Error: please tell us your name.',
  email: (el) => (el.validity.valueMissing ? 'Error: we need an email address to reply.' : 'Error: this email address looks incomplete (for example name@domain.dk).'),
  site: () => 'Error: where is the site? A town or region is enough.',
};

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const done = useRef<HTMLDivElement>(null);

  function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const next: Errors = {};
    let first: HTMLInputElement | null = null;
    for (const key of Object.keys(MESSAGES) as Array<keyof Errors>) {
      const el = form.elements.namedItem(key) as HTMLInputElement;
      if (!el.checkValidity()) {
        next[key] = MESSAGES[key](el);
        first ??= el;
      }
    }
    setErrors(next);
    if (first) {
      first.focus();
      return;
    }
    setSent(true);
    requestAnimationFrame(() => done.current?.focus());
  }

  if (sent) {
    return (
      <div ref={done} className="form-done" tabIndex={-1} role="status">
        <h2 className="h3">Thank you.</h2>
        <p>This is a demonstration site, so nothing was sent. In a real studio this would reach the partners directly.</p>
      </div>
    );
  }

  const field = (key: keyof Errors) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
  });

  return (
    <form className="form" noValidate onSubmit={onSubmit} aria-label="Project enquiry">
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required {...field('name')} />
        {errors.name && <p id="name-error" className="field__error">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required {...field('email')} />
        {errors.email && <p id="email-error" className="field__error">{errors.email}</p>}
      </div>
      <div className="field">
        <label htmlFor="site">Site location</label>
        <input id="site" name="site" type="text" placeholder="e.g. Mols, Jutland" required {...field('site')} />
        {errors.site && <p id="site-error" className="field__error">{errors.site}</p>}
      </div>
      <div className="field field--half">
        <label htmlFor="programme">Programme</label>
        <select id="programme" name="programme" defaultValue="A house">
          <option>A house</option>
          <option>A cultural building</option>
          <option>A place to stay</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="field field--half">
        <label htmlFor="timeline">Timeline</label>
        <select id="timeline" name="timeline" defaultValue="Not decided yet">
          <option>Within a year</option>
          <option>In one to two years</option>
          <option>Not decided yet</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Message <span className="field__optional">(optional)</span></label>
        <textarea id="message" name="message" rows={4} />
      </div>
      <button className="button" type="submit">Send the enquiry</button>
      <p className="form__note mono">Demonstration site: the form checks your answers but sends nothing.</p>
    </form>
  );
}
