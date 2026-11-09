'use client';
// Primary navigation (SITEMAP.md § Navigation model). ≥ 768 px: an inline list ("Care" at tablet widths).
// < 768 px: a "Menu" button opening a full-height sheet that traps focus, closes on Escape, a link or the
// button, and returns focus to the toggle.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { FOOTER, NAV } from '@/content/copy';
import { registerHref, useFinish } from '../FinishProvider';

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { finish } = useFinish();
  const current = (href: string) => (href === pathname ? 'page' : undefined);
  const register = registerHref(finish);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    sheet.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !sheet.current || !toggle.current) return;
      const stops = [toggle.current, ...sheet.current.querySelectorAll<HTMLElement>('a')];
      const i = stops.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        stops[stops.length - 1].focus();
      } else if (!e.shiftKey && i === stops.length - 1) {
        e.preventDefault();
        stops[0].focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav className="site-nav" aria-label="Primary">
      <ul className="site-nav__list">
        {NAV.map((l) => (
          <li key={l.href}>
            <Link className="nav-link" href={l.href} aria-current={current(l.href)}>
              <span className="site-nav__long">{l.label}</span>
              <span className="site-nav__short" aria-hidden="true">{l.short}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link className="nav-link nav-link--register" href={register} aria-current={current('/register/')}>
            Register interest
          </Link>
        </li>
      </ul>
      <button ref={toggle} type="button" className="site-nav__toggle" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <div ref={sheet} id="site-menu" className="site-nav__sheet" hidden={!open}>
        <ul>
          {NAV.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={current(l.href)} onClick={close}>{l.label}</Link>
            </li>
          ))}
          <li>
            <Link href={register} aria-current={current('/register/')} onClick={close}>Register interest</Link>
          </li>
        </ul>
        <p className="site-nav__note">{FOOTER.disclosure}</p>
      </div>
    </nav>
  );
}
