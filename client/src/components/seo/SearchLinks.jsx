import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LANDING_PAGES } from '../../data/seoLandingPages';

/** Questions as native disclosure widgets: keyboard and screen-reader ready, no JS. */
export function FaqList({ faqs }) {
  return (
    <div className="border-t border-[var(--color-border)]">
      {faqs.map((faq) => (
        <details key={faq.question} className="group border-b border-[var(--color-border)]">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-xl leading-snug text-[var(--color-primary)] sm:text-2xl [&::-webkit-details-marker]:hidden">
            {faq.question}
            <ChevronDown className="h-5 w-5 flex-none text-[var(--color-accent)] transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="max-w-3xl pb-5 text-base leading-[1.75]">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Links to the search landing pages, for the home page, footer-adjacent bands and each other. */
export function LandingLinks({ exclude, dark = false, columns = 'sm:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <ul className={`grid gap-x-8 ${columns}`}>
      {LANDING_PAGES.filter((page) => page.slug !== exclude).map((page) => (
        <li key={page.slug}>
          <Link
            to={`/${page.slug}`}
            className={`group flex min-h-12 items-center justify-between gap-3 border-b py-3 text-[15px] transition-colors ${
              dark ? 'border-white/20 text-white/85 hover:text-[var(--color-accent)]' : 'border-[var(--color-border)] hover:text-[var(--color-primary)]'
            }`}
          >
            {page.nav}
            <ArrowRight className="h-4 w-4 flex-none transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
