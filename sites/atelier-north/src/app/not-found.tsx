import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="page-intro grid" aria-labelledby="nf-title">
      <h1 id="nf-title" className="h1 page-intro__title">This page is not on the plan.</h1>
      <p className="lead page-intro__lead">
        Try <Link href="/work/">the work</Link>, or <Link href="/contact/">tell us about your site</Link>.
      </p>
    </section>
  );
}
