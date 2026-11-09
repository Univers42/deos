// Register interest (PAGE_SPECIFICATIONS.md § Register interest; contracts/pages.md § /register/): the form in
// columns 1–6, the poster of the chosen finish in 8–12; it swaps when a radio changes.
import type { Metadata } from 'next';
import { REGISTER } from '@/content/copy';
import { ALL_FINISHES } from '@/content/finishes';
import { posterId } from '@/content/assets';
import { FinishStill } from '@/components/ui/FinishStill';
import { RegisterForm } from '@/components/ui/RegisterForm';
import { imageSets } from '@/lib/images';

export const metadata: Metadata = { title: 'Register interest', description: REGISTER.lede, alternates: { canonical: '/register/' } };

export default function Register() {
  const posters = imageSets(ALL_FINISHES.map(posterId));
  return (
    <section className="register grid" aria-labelledby="register-title">
      <div className="register__main">
        <h1 id="register-title" className="h1">{REGISTER.title}</h1>
        <p className="deck">{REGISTER.lede}</p>
        <RegisterForm />
      </div>
      <figure className="register__poster">
        <FinishStill kind="poster" stills={posters} sizes="(min-width: 1024px) 38vw, 60vw" eager />
      </figure>
    </section>
  );
}
