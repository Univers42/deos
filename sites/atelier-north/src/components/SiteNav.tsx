'use client';
// Primary navigation. Desktop: an inline list. Mobile (< 768 px): a "Menu" button opening a full-height sheet
// that traps focus, closes on Escape / link / button, and returns focus to the toggle (SITEMAP.md).
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '/work/', label: 'Work' },
  { href: '/#approach', label: 'Approach' },
  { href: '/#studio', label: 'Studio' },
];
const CTA = { href: '/contact/', label: 'Start a project' };

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const current = (href: string) => (href === pathname ? 'page' : undefined);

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
      if (e.shiftKey && i <= 0) { e.preventDefault(); stops[stops.length - 1].focus(); }
      else if (!e.shiftKey && i === stops.length - 1) { e.preventDefault(); stops[0].focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className="site-nav" aria-label="Primary">
      <ul className="site-nav__list">
        {LINKS.map((l) => (
          <li key={l.href}><Link href={l.href} aria-current={current(l.href)}>{l.label}</Link></li>
        ))}
        <li><Link className="site-nav__cta" href={CTA.href} aria-current={current(CTA.href)}>{CTA.label}</Link></li>
      </ul>
      <button
        ref={toggle}
        type="button"
        className="site-nav__toggle"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <div ref={sheet} id="site-menu" className="site-nav__sheet" hidden={!open}>
        <ul>
          {[...LINKS, CTA].map((l) => (
            <li key={l.href}><Link href={l.href} aria-current={current(l.href)} onClick={() => setOpen(false)}>{l.label}</Link></li>
          ))}
        </ul>
        <p className="site-nav__note">Architecture for the hours you live in.</p>
      </div>
    </nav>
  );
}
