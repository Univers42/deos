// Contact (contracts/pages.md § Contact).
import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Start a project',
  description: 'Tell Atelier North where your site is, what you want to build, and when (demonstration site: the form sends nothing).',
  alternates: { canonical: '/contact/' },
};

export default function Contact() {
  return (
    <section className="contact grid" aria-labelledby="contact-title">
      <div className="contact__head">
        <h1 id="contact-title" className="h1">Tell us about your site.</h1>
        <p className="lead">Three things help us most: where the site is, what you want to build, and when you hope to start.</p>
        <div className="contact__alt">
          <p>Or write to <a href="mailto:studio@atelier-north.example">studio@atelier-north.example</a></p>
          <p className="mono">Studio in Aarhus, Denmark</p>
        </div>
      </div>
      <div className="contact__form">
        <ContactForm />
      </div>
    </section>
  );
}
