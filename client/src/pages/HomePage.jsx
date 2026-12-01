import { useQuery } from '@tanstack/react-query';
import { useHomePage } from '../hooks/useProducts';
import { siteSettingsQuery } from '../hooks/useSiteSettings';
import { useAuth } from '../hooks/useAuth';
import { LoadingBlock, PageError } from '../components/ui/Primitives';
import { EventsRail, ProductRail, TrustedBrandGrid } from '../components/home/HomeSections';
import {
  ApplyBand,
  BrandStatement,
  CategoryGrid,
  CollectionsIndex,
  HeroNecklace,
  InstagramSection,
  JournalSection,
  ProductShowcase,
  ReviewCarousel,
  SearchSection,
  StyleConfigurator,
  TradeSteps,
} from '../components/home/HomeDesign';
import { PopupPromo } from '../components/home/PopupPromo';
import { FaqList, LandingLinks } from '../components/seo/SearchLinks';
import { HOME_FAQS } from '../data/seoLandingPages';
import { faqSchema } from '../utils/seo';
import { Seo } from '../components/seo/Seo';
import { routeSeo } from '../utils/seoRoutes';
import { recentlyViewed } from '../utils/recentlyViewed';

// Stand-in for the data-driven sections, sized like what replaces them so the
// sections below don't jump when /site/home lands. Same pulse blocks as the
// product grid skeleton.
function RailSkeleton() {
  return (
    <div className="page-shell py-8 sm:py-20" aria-busy="true" aria-label="Loading products">
      <div className="mb-4 h-7 w-48 animate-pulse bg-[var(--color-surface-alt)] sm:mb-14 sm:h-12 sm:w-80" />
      <div className="flex gap-3 overflow-hidden sm:gap-6">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="min-w-[160px] flex-none animate-pulse sm:min-w-[320px]">
            <div className="h-40 bg-[var(--color-surface-alt)] sm:h-72" />
            <div className="mt-3 h-2.5 w-1/3 bg-[var(--color-surface-alt)]" />
            <div className="mt-2 h-3.5 w-3/4 bg-[var(--color-surface-alt)]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HomePage() {
  const { user } = useAuth();
  const { data, isLoading, isFetching, refetch, error } = useHomePage();
  // Which sections show is decided by site settings. /site/home carries a copy,
  // but the header has already started the much lighter settings request, so
  // the sections that need no data can render before the product rails do.
  const { data: settings } = useQuery(siteSettingsQuery);
  const siteSettings = data?.siteSettings ?? settings;

  // Offline, API down or erroring. This is where the installed app opens, so it
  // has to say which, rather than crash to a blank screen on `data.siteSettings`.
  // (A query paused for being offline has no error; describeError reads
  // navigator.onLine for that case.)
  if (!data && !isLoading) {
    return <PageError error={error} onRetry={() => refetch()} retrying={isFetching} />;
  }

  // Neither request has answered yet, so there is nothing to lay out.
  if (!siteSettings) {
    return (
      <div className="page-shell py-10 sm:py-16">
        <LoadingBlock />
      </div>
    );
  }

  const guestAccess = siteSettings.guestAccess || {};
  const show = (section) => user || guestAccess[section] !== false;
  // Collections are read off the styles the home payload already carries.
  const homeProducts = data ? [...(data.bestSellers || []), ...(data.newArrivals || [])] : [];

  // Section order follows the 2026 design. The admin's guest toggles keep their
  // meaning: Brand Expression is the brand statement, Process Image the four
  // ordering steps, Collections Showcase the collections and categories.
  return (
    <>
      {/* Organization and WebSite JSON-LD are baked into index.html so they are
          in the served HTML before React boots; only the page-level tags are
          rendered here. */}
      <Seo {...routeSeo('/')} path="/" schema={[faqSchema(HOME_FAQS)]} />
      {data && show('showPopupPromo') && <PopupPromo ads={data.popupAds} />}
      {/* Static artwork, so it paints before /site/home answers; the admin's
          banners join it as a "New" link once they arrive. */}
      {show('showHeroSlider') && <HeroNecklace banners={data?.banners} />}
      {show('showBrandExpression') && <BrandStatement />}
      {show('showCollections') && (data ? <CollectionsIndex products={homeProducts} /> : <RailSkeleton />)}
      {show('showCollections') && <CategoryGrid />}
      {show('showBestSellers') &&
        (data ? (
          <ProductShowcase
            title="What stores reorder most"
            description={user ? 'Our current best sellers.' : 'Our current best sellers. Open a trade account to order.'}
            products={data.bestSellers}
            link="/products?sort=best-sellers"
            filterable
          />
        ) : (
          <RailSkeleton />
        ))}
      {show('showBestSellers') && data && <StyleConfigurator products={data.bestSellers} />}
      {show('showNewArrivals') && data && (
        <ProductShowcase
          title={<>New <em>this season</em></>}
          description="Fresh silhouettes and trending pieces."
          products={data.newArrivals}
          link="/products?sort=new-arrivals"
          className="bg-[var(--color-surface)]"
        />
      )}
      {/* Buyers with an account already know how ordering works. */}
      {!user && show('showProcessImage') && <TradeSteps />}
      {data && show('showTestimonials') && <ReviewCarousel testimonials={data.testimonials} />}
      {/* Personal to this browser, so it needs no admin toggle; empty on a first visit. */}
      <ProductRail
        title="Recently Viewed"
        description="Pick up where you left off."
        products={recentlyViewed(user?.id).slice(0, 8)}
      />
      {data && show('showEvents') && <EventsRail events={data.events} />}
      {data && show('showTrustedBrands') && data.trustedBrands?.length ? (
        <section className="page-shell section-gap">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[2.25rem] font-light leading-none text-[var(--color-primary)] sm:text-5xl">Brands that keep coming back.</h2>
            <p className="mt-4 text-base text-[var(--color-text-muted)]">The houses and retail partners who return to De Arté, season after season.</p>
          </div>
          <div className="mt-8">
            <TrustedBrandGrid brands={data.trustedBrands} />
          </div>
        </section>
      ) : null}
      {/* Both render nothing until there is something real to show. */}
      <JournalSection />
      <InstagramSection profileUrl={siteSettings.instagram} />
      {/* Always shown: it is the page's plain-words answer to what De Arté is,
          which is what search engines rank it on. */}
      <SearchSection faq={<FaqList faqs={HOME_FAQS} />} links={<LandingLinks columns="sm:grid-cols-2" />} />
      {show('showCTABanner') && <ApplyBand whatsapp={siteSettings.whatsapp} />}
    </>
  );
}
