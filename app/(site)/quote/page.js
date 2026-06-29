import Link from 'next/link';
import QuoteForm from '@/components/QuoteForm';

export const metadata = { title: 'Get a Quote' };

export default function QuotePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Get a Quote</div>
          <h1>Get a free quote.</h1>
          <p>Tell us about your home or business. We&apos;ll get back to you fast — usually same day — to set up your free, no-pressure walk-through.</p>
        </div>
      </section>
      <section>
        <div className="container">
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
