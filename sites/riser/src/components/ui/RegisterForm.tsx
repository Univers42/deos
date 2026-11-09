'use client';
// Register interest (contracts/pages.md § /register/ 01–03): an honest demo. The browser's own email validation
// decides what is valid; nothing is sent or stored (no fetch, no storage, no cookies): "sending" is a timer of
// --duration-slow, then the success state replaces the form and takes focus.
import Link from 'next/link';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { REGISTER } from '@/content/copy';
import { finishQuery, finishWords } from '@/content/finishes';
import { parseDuration } from '@/lib/ease';
import { useFinish } from '../FinishProvider';
import { FinishRadios } from './FinishRadios';

export function RegisterForm() {
  const { finish } = useFinish();
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [invalid, setInvalid] = useState(false);
  const [email, setEmail] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const timer = useRef(0);
  const errorId = useId();

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (state === 'done') heading.current?.focus();
  }, [state]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const field = input.current;
    if (!field || state !== 'idle') return;
    if (!field.validity.valid) {
      setInvalid(true);
      field.focus();
      return;
    }
    setInvalid(false);
    setEmail(field.value.trim());
    setState('busy');
    const seconds = parseDuration(getComputedStyle(document.documentElement).getPropertyValue('--duration-slow'));
    timer.current = window.setTimeout(() => setState('done'), seconds * 1000);
  };

  if (state === 'done') {
    return (
      <div className="register__done">
        <h2 ref={heading} tabIndex={-1} className="h2">{REGISTER.done}</h2>
        <p>{REGISTER.doneBody(finishWords(finish), email)}</p>
        <Link className="link" href={`/${finishQuery(finish)}`}>{REGISTER.back}</Link>
      </div>
    );
  }

  return (
    <form className="register__form" noValidate onSubmit={submit}>
      <div className="field" data-invalid={invalid ? '' : undefined}>
        <label className="field__label" htmlFor="email">{REGISTER.email}</label>
        <input
          ref={input}
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="field__input"
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
          // once shown, the error goes as soon as the address is valid
          onInput={(e) => invalid && e.currentTarget.validity.valid && setInvalid(false)}
        />
        {invalid && (
          <p id={errorId} className="field__error">
            <svg className="field__icon" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="7" />
              <path d="M8 4.5v4.5M8 11v0.5" />
            </svg>
            {REGISTER.error}
          </p>
        )}
      </div>
      <FinishRadios />
      <button className="button register__submit" type="submit" disabled={state === 'busy'} aria-busy={state === 'busy' || undefined}>
        {state === 'busy' ? REGISTER.busy : REGISTER.submit}
      </button>
      <p className="register__note">{REGISTER.note}</p>
    </form>
  );
}
