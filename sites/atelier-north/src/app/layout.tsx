import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import { SiteFooter, SiteHeader } from '@/components/Shell';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://atelier-north.example'),
  title: { default: 'Atelier North — architecture drawn with the sun', template: '%s — Atelier North' },
  description:
    'Atelier North designs houses, small cultural buildings and places to stay in Northern Europe, starting every project with a sun study. A fictional studio made with DEOS.',
  openGraph: { type: 'website', siteName: 'Atelier North', locale: 'en_GB', images: [{ url: '/img/pavilion-wide-1440.webp', width: 1440, height: 900 }] },
  alternates: { canonical: '/' },
};

const FONTS = ['/fonts/cormorant-garamond-latin-300-normal.woff2', '/fonts/hanken-grotesk-latin-wght-normal.woff2'];

export default function RootLayout({ children }: { children: ReactNode }) {
  for (const href of FONTS) preload(href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Before first paint: enables the progressive reveal styles only when JS runs. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
