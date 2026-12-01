import { ArrowRight, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cdnImage } from '../../utils/formatters';
import { Reveal } from '../ui/motion';
import { ProductCard } from '../product/ProductCard';

function getEventStatus(date) {
  return new Date(date) < new Date() ? 'Previous' : 'Upcoming';
}

// Shared section intro: display serif title, optional description and trailing action.
function SectionIntro({ title, description, action, className = '' }) {
  return (
    <Reveal className={`mb-5 sm:mb-12 ${className}`}>
      <div className="flex flex-col gap-2.5 sm:gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="lux-heading text-[1.75rem] sm:text-4xl md:text-5xl">{title}</h2>
          {description ? (
            <p className="mt-2 text-base leading-relaxed text-[var(--color-text)] sm:mt-4">{description}</p>
          ) : null}
        </div>
        {action}
      </div>
    </Reveal>
  );
}

function RailLink({ to, children }) {
  return (
    <Link
      to={to}
      className="hairline-draw tap-area inline-flex items-center gap-1.5 whitespace-nowrap pb-1 text-[13px] font-medium uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-hover)] sm:gap-2 sm:pb-1.5 sm:text-[13px] sm:tracking-[0.14em]"
    >
      {children} <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
    </Link>
  );
}

export function ProductRail({ title, description, products, link, bgClass = 'bg-transparent' }) {
  // A guest-scoped catalogue can leave a rail with nothing in it; a heading over
  // an empty strip reads as broken, so drop the whole section instead.
  if (!products?.length) return null;
  return (
    <section className={`py-8 sm:py-20 ${bgClass}`}>
      <div className="page-shell">
        <SectionIntro
          title={title}
          description={description}
          action={link ? <RailLink to={link}>View All</RailLink> : null}
        />
        {/* A swipeable rail on touch screens; on desktop a clean row of four, since
            a card cut off at the edge reads as clipped. View All has the rest. */}
        <div className="hide-scrollbar snap-rail flex gap-3 overflow-x-auto pb-4 sm:gap-6 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0 lg:[&>*:nth-child(n+5)]:hidden">
          {products.map((product, index) => (
            <Reveal
              key={product.id}
              delay={Math.min(index, 4) * 80}
              className="min-w-[160px] max-w-[160px] flex-none snap-start sm:min-w-[320px] sm:max-w-[320px] lg:min-w-0 lg:max-w-none"
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EventsRail({ events }) {
  if (!events?.length) return null;
  // One or two events can't fill a rail: they run full width, photo beside text.
  const wide = events.length < 3;

  return (
    <section className="page-shell section-gap">
      <SectionIntro
        title="Previous and upcoming events."
        description="Private previews, trunk shows and showroom moments from the house."
        action={<RailLink to="/events">View All</RailLink>}
      />
      <div className={wide ? 'grid gap-4 sm:gap-5' : 'hide-scrollbar snap-rail flex gap-4 overflow-x-auto pb-3 sm:gap-5'}>
        {events.map((event, index) => {
          const status = getEventStatus(event.date);

          return (
            <Reveal key={event.id} delay={Math.min(index, 3) * 90} className={wide ? '' : 'min-w-[210px] flex-none snap-start sm:min-w-[360px]'}>
              <article className={`group h-full bg-[var(--color-surface)] ${wide ? 'md:grid md:grid-cols-2 md:items-center' : ''}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={cdnImage(event.image, wide ? 1200 : 720)}
                    alt={event.title}
                    className={`w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-lux)] group-hover:scale-[1.05] ${wide ? 'h-52 sm:h-80' : 'h-28 sm:h-64'}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-2 border border-[var(--color-accent)]/50 bg-[var(--color-primary-bg)]/95 px-2 py-0.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)] sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-[13px] sm:tracking-[0.16em]">
                    {status}
                  </span>
                </div>
                <div className="space-y-1.5 p-2.5 sm:space-y-4 sm:p-6">
                  <div className="flex items-center gap-1.5 text-[13px] uppercase tracking-[0.1em] text-[var(--color-text-muted)] sm:gap-2 sm:text-[13px] sm:tracking-[0.14em]">
                    <CalendarDays className="h-3.5 w-3.5 text-[var(--color-accent)] sm:h-4 sm:w-4" />
                    <span>{new Date(event.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                  </div>
                  <h3 className="font-serif text-base leading-tight text-[var(--color-text)] sm:text-[1.7rem]">{event.title}</h3>
                  <p className="line-clamp-3 text-[15px] leading-relaxed text-[var(--color-text)] sm:line-clamp-none sm:text-base sm:leading-7">{event.description}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function TrustedBrandGrid({ brands }) {
  if (!brands?.length) return null;

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-6">
      {brands.map((brand, index) => {
        const Card = brand.websiteUrl ? 'a' : 'div';
        const cardProps = brand.websiteUrl
          ? { href: brand.websiteUrl, target: '_blank', rel: 'noreferrer' }
          : {};

        return (
          <Reveal key={brand.id} delay={Math.min(index, 5) * 60}>
            <Card
              {...cardProps}
              className="group flex h-full flex-col justify-center border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 transition-all duration-500 [transition-timing-function:var(--ease-lux)] hover:-translate-y-1 hover:border-[var(--color-border-active)] hover:shadow-[var(--shadow-lifted)] sm:p-4"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                {brand.logo ? (
                  <img
                    src={cdnImage(brand.logo?.secureUrl || brand.logo, 96)}
                    alt={brand.name}
                    className="h-9 w-9 border border-[var(--color-border)] object-cover sm:h-12 sm:w-12"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center border border-[var(--color-border)] bg-[var(--color-primary-bg)] font-serif text-[13px] text-[var(--color-primary)] sm:h-12 sm:w-12 sm:text-base">
                    {brand.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="hairline-draw inline-block max-w-full truncate pb-0.5 text-[13px] font-semibold text-[var(--color-text)] sm:text-sm">{brand.name}</p>
                  <p className="text-[13px] text-[var(--color-text-muted)]">{brand.sector || 'Trusted partner'}</p>
                </div>
              </div>
              {brand.websiteUrl ? (
                <p className="mt-2.5 text-[13px] uppercase tracking-[0.12em] text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-accent)] sm:mt-4 sm:text-[13px] sm:tracking-[0.16em]">Visit website</p>
              ) : null}
            </Card>
          </Reveal>
        );
      })}
    </div>
  );
}
