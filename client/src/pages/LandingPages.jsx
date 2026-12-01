import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Seo } from '../components/seo/Seo';
import { ApplyBand } from '../components/home/HomeDesign';
import { ProductCard } from '../components/product/ProductCard';
import { Reveal } from '../components/ui/motion';
import { landingPageBySlug } from '../data/seoLandingPages';
import { FaqList, LandingLinks } from '../components/seo/SearchLinks';
import { useHomePage } from '../hooks/useProducts';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { breadcrumbSchema, faqSchema } from '../utils/seo';
import { routeSeo } from '../utils/seoRoutes';

const CAPS = 'text-[12.5px] uppercase tracking-[0.16em]';

// Styles from the home payload (already cached from the home page) in the
// page's category, so a category page shows real pieces, not just words.
function useCategoryStyles(category) {
  const { data } = useHomePage();
  if (!category || !data) return [];
  const seen = new Set();
  return [...(data.bestSellers || []), ...(data.newArrivals || [])]
    .filter((product) => product.category === category && !seen.has(product.id) && seen.add(product.id))
    .slice(0, 4);
}

export function LandingPage() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  const page = landingPageBySlug(slug);
  const settings = useSiteSettings();
  const category = page ? new URLSearchParams(page.shop.to.split('?')[1] || '').get('category') : null;
  const styles = useCategoryStyles(category);
  if (!page) return null;
  const path = `/${page.slug}`;
  const meta = routeSeo(path);

  return (
    <article>
      <Seo
        title={meta.title}
        description={meta.description}
        path={path}
        schema={[
          faqSchema(page.faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: page.nav, path },
          ]),
        ].filter(Boolean)}
      />

      <header className="border-b border-[var(--color-border)]">
        <div className="page-shell max-w-[980px] py-12 text-center sm:py-20 lg:py-24">
          <nav aria-label="Breadcrumb" className={`${CAPS} text-[12px] text-[var(--color-text-muted)]`}>
            <Link to="/" className="tap-area hover:text-[var(--color-primary)]">Home</Link>
            <span aria-hidden> / </span>
            <span>{page.nav}</span>
          </nav>
          <h1 className="mt-5 font-serif text-[2.4rem] font-light leading-[1.05] text-[var(--color-primary)] sm:text-[3.4rem] lg:text-[4rem]">
            {page.h1}
          </h1>
          <p className="mx-auto mt-6 max-w-[44rem] text-base leading-[1.8] sm:text-[17px]">{page.intro}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
            <Link
              to="/register"
              className={`${CAPS} inline-flex min-h-[52px] w-full items-center justify-center bg-[var(--color-primary)] px-7 text-[var(--color-primary-bg)] transition-colors hover:bg-[var(--color-primary-hover)] sm:w-auto`}
            >
              Open a trade account
            </Link>
            <Link to={page.shop.to} className={`${CAPS} inline-flex min-h-11 items-center gap-2 border-b border-[var(--color-accent)] text-[var(--color-primary)]`}>
              {page.shop.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </header>

      <div className="page-shell max-w-[980px] py-12 sm:py-16">
        {page.sections.map((section) => (
          <Reveal as="section" key={section.heading} className="border-b border-[var(--color-border)] py-8 first:pt-0 sm:py-10">
            <h2 className="font-serif text-[1.9rem] leading-tight text-[var(--color-primary)] sm:text-[2.4rem]">{section.heading}</h2>
            {(section.body || []).map((text) => (
              <p key={text.slice(0, 40)} className="mt-4 text-base leading-[1.8] sm:text-[17px]">{text}</p>
            ))}
            {section.bullets?.length ? (
              <ul className="mt-5 grid gap-2.5">
                {section.bullets.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-[1.6]">
                    <span className="mt-[0.6em] h-1.5 w-1.5 flex-none rotate-45 bg-[var(--color-accent)]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </Reveal>
        ))}
      </div>

      {styles.length ? (
        <section className="bg-[var(--color-surface)] py-12 sm:py-16">
          <div className="page-shell">
            <div className="mb-7 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-serif text-[2rem] font-light leading-none text-[var(--color-primary)] sm:text-5xl">From the catalogue</h2>
              <Link to={page.shop.to} className={`${CAPS} inline-flex min-h-11 items-center gap-2 self-start border-b border-[var(--color-accent)] text-[var(--color-primary)]`}>
                {page.shop.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {styles.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          </div>
        </section>
      ) : null}

      <section className="page-shell max-w-[980px] py-12 sm:py-16">
        <h2 className="mb-6 font-serif text-[2rem] font-light leading-none text-[var(--color-primary)] sm:mb-8 sm:text-5xl">Questions buyers ask</h2>
        <FaqList faqs={page.faqs} />
      </section>

      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface-alt)] py-12 sm:py-16">
        <div className="page-shell">
          <h2 className="mb-6 font-serif text-[1.8rem] leading-tight text-[var(--color-primary)] sm:text-[2.2rem]">More from De Arté</h2>
          <LandingLinks exclude={page.slug} />
        </div>
      </section>

      <ApplyBand whatsapp={settings.whatsapp} />
    </article>
  );
}
