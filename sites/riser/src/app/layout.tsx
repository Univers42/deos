import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import { FinishProvider } from '@/components/FinishProvider';
import { SiteFooter, SiteHeader } from '@/components/ui/Shell';
import { HERO } from '@/content/copy';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://riser.example'),
  title: { default: `Riser — ${HERO.title}`, template: '%s — Riser' },
  description: HERO.deck,
  openGraph: { type: 'website', siteName: 'Riser', locale: 'en_GB' },
  alternates: { canonical: '/' },
};

// INTERACTIONS.md § Load sequence: Schibsted Grotesk 800 and 400 preloaded; Martian Mono swaps in later.
const FONTS = ['/fonts/schibsted-grotesk-latin-800-normal.woff2', '/fonts/schibsted-grotesk-latin-400-normal.woff2'];

// Before first paint: the live stage (pinned, with the rise track) only when motion is allowed and Save-Data is
// off. Without JS, under reduced motion or with Save-Data the page keeps the static stills layout, nothing hidden.
// WebGL2 is probed later by RiserStage, which falls back to "still" if it is missing.
const STAGE_GATE =
  "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!(navigator.connection&&navigator.connection.saveData))document.documentElement.dataset.stage='live'}catch(e){}";

export default function RootLayout({ children }: { children: ReactNode }) {
  for (const href of FONTS) preload(href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: STAGE_GATE }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <FinishProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1}>{children}</main>
          <SiteFooter />
        </FinishProvider>
      </body>
    </html>
  );
}
