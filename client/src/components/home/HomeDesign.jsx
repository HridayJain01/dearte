import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api, { unwrap } from '../../services/api';
import { aiService } from '../../services/aiService';
import { useAuth } from '../../hooks/useAuth';
import { useCategoryTiles, whatsappHref } from '../../hooks/useSiteSettings';
import { cdnImage, formatDate } from '../../utils/formatters';
import { productDisplayName } from '../../utils/productTitle';
import { diamondWeightFor, goldColorSwatch, variantFor, variantImages } from '../../utils/productVariants';
import { Reveal } from '../ui/motion';
import { ProductCard } from '../product/ProductCard';

/*
 * The 2026 home page ("Brilliance, grown."). Every section is fed by the same
 * live data the old page used — /site/home, site settings, the blog and the
 * Instagram feed — and renders nothing when it has nothing real to show.
 *
 * Breakpoints, phone first:
 *   < 640   phone: one column, swipeable rails, full-width buttons
 *   640+    tablet: two to three columns, rails become grids from 768
 *   1024+   desktop: the layout drawn in the design
 */

const SERIF = 'font-serif font-light leading-none';
const H2 = `${SERIF} text-[2.25rem] text-[var(--color-primary)] sm:text-5xl lg:text-[4.25rem]`;
const CAPS = 'text-[12.5px] font-normal uppercase tracking-[0.16em]';
// Solid crimson CTA. Full width on a phone, where a thumb is aiming at it.
const SOLID = `${CAPS} inline-flex min-h-[52px] w-full items-center justify-center bg-[var(--color-primary)] px-7 text-[var(--color-primary-bg)] transition-colors duration-300 hover:bg-[var(--color-primary-hover)] hover:text-white sm:w-auto`;
const UNDERLINE = `${CAPS} inline-flex min-h-11 items-center gap-2 border-b border-[var(--color-accent)] text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-hover)]`;

const NUMBER_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];

// Banner links are typed by hand in the admin, and <Link> treats anything without
// a leading slash as a path on this site. Our own full URLs are reduced to their
// path; anything else lands on the catalogue.
function bannerPath(link = '') {
  if (link.startsWith('/')) return link;
  try {
    const url = new URL(link);
    if (url.hostname.endsWith('deartejewels.com')) return `${url.pathname}${url.search}`;
  } catch {
    // Not a full URL, so not a destination we can trust.
  }
  return '/products';
}

function SectionHead({ title, description, action, dark = false, className = '' }) {
  return (
    <Reveal className={`mb-7 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between lg:mb-12 ${className}`}>
      <div className="max-w-3xl">
        <h2 className={`${H2} ${dark ? 'text-[var(--color-primary-bg)]!' : ''}`}>{title}</h2>
        {description ? (
          <p className={`mt-3 text-base sm:mt-4 ${dark ? 'text-white/75' : 'text-[var(--color-text-muted)]'}`}>{description}</p>
        ) : null}
      </div>
      {action}
    </Reveal>
  );
}

function TextLink({ to, children }) {
  return (
    <Link to={to} className={`${UNDERLINE} self-start md:self-auto`}>
      {children} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
    </Link>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */

const HERO_FACTS = ['BIS hallmarked gold', 'VVS–VS, E–F diamonds', '9K · 14K · 18K', 'Yellow · Rose · White gold'];

export function HeroNecklace({ banners = [] }) {
  const { isAuthenticated } = useAuth();
  const [active, setActive] = useState(0);

  // Admin banners rotate as a one-line "New" link under the buttons.
  useEffect(() => {
    if (banners.length < 2) return undefined;
    const timer = setInterval(() => setActive((current) => (current + 1) % banners.length), 5000);
    return () => clearInterval(timer);
  }, [banners.length]);
  const slide = banners[active % (banners.length || 1)];

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-stage">
        <div className="home-hero-copy">
          {/* The page's one <h1> keeps the words buyers search for; the display
              line is the design's headline. */}
          <h1 id="home-hero-title" className={`${CAPS} text-[11.5px] text-[var(--color-text-muted)] sm:text-[12.5px]`}>
            Lab-grown diamond jewellery manufacturer &amp; wholesaler · Navi Mumbai
          </h1>
          <p className="mt-4 font-serif text-[3rem] font-light leading-none tracking-[-0.01em] text-[var(--color-primary)] sm:text-[clamp(3rem,6vw,4.25rem)]">
            Brilliance, <em>grown.</em>
          </p>
          <p className="mx-auto mt-5 max-w-[28rem] text-base font-light leading-[1.75] text-[var(--color-text)] sm:mt-6">
            Lab-grown diamond jewellery, set by hand in gold in our Navi Mumbai atelier since 2007.
          </p>
        </div>

        <div className="home-hero-necklace">
          <img
            src="/images/hero/necklace-1400.webp"
            srcSet="/images/hero/necklace-900.webp 900w, /images/hero/necklace-1400.webp 1400w, /images/hero/necklace-2000.webp 2000w"
            sizes="(max-width: 639px) 150vw, min(1240px, 104vw)"
            width="2400"
            height="1600"
            alt="Floral lab-grown diamond necklace in white gold"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="home-hero-ctas">
          {isAuthenticated ? (
            <>
              <Link to="/products" className={SOLID}>Explore products</Link>
              <Link to="/contact" className={UNDERLINE}>Talk to sales</Link>
            </>
          ) : (
            <>
              <Link to="/products" className={SOLID}>Explore the catalogue</Link>
              <Link to="/register" className={UNDERLINE}>Become a stockist</Link>
            </>
          )}
        </div>
      </div>

      {slide ? (
        <div className="home-hero-news">
          <Link
            key={slide.id}
            to={bannerPath(slide.ctaLink)}
            className="group inline-flex max-w-full items-center gap-3 text-[15px] text-[var(--color-text)]"
          >
            <span className="bg-[var(--color-accent)] px-2 py-0.5 text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--color-text)]">New</span>
            <span className="truncate underline-offset-4 group-hover:underline">{slide.title}</span>
            <ArrowRight className="h-4 w-4 flex-none transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      ) : null}

      <ul className="home-hero-facts" aria-label="What every piece is made with">
        {HERO_FACTS.map((fact) => <li key={fact}>{fact}</li>)}
      </ul>
    </section>
  );
}

/* ── Brand statement ──────────────────────────────────────────────────────── */

const PILLARS = [
  ['Designed in-house', 'Rings, earrings and pendants drawn by our own team, each one available in three golds.'],
  ['VVS–VS, E–F diamonds', 'Lab-grown stones graded with IGI guidance and set in BIS-hallmarked 9K, 14K or 18K gold.'],
  ['Made to order', 'You choose the style, gold and caratage; we cast, set and finish it for your counter.'],
];

export function BrandStatement() {
  return (
    <section id="about" className="border-t border-[var(--color-accent)] bg-[var(--color-text)] text-[var(--color-primary-bg)]">
      <div className="page-shell max-w-[1200px] py-16 sm:py-24 lg:py-32">
        <Reveal as="p" className="font-serif text-[1.65rem] font-light leading-[1.3] sm:text-[2.25rem] lg:text-[2.9rem]">
          De Arté is a jewellery house and workshop in Navi Mumbai. Since 2007 we have made diamond jewellery for the
          stores that sell it — today in <em className="text-[var(--color-accent)]">lab-grown diamonds</em>, set by hand in{' '}
          <em className="text-[var(--color-accent)]">yellow, rose and white gold.</em>
        </Reveal>
        <div className="mt-10 grid gap-7 sm:mt-14 sm:grid-cols-3 sm:gap-6 lg:mt-18 lg:gap-10">
          {PILLARS.map(([title, copy], index) => (
            <Reveal key={title} delay={index * 90} className="border-t border-[var(--color-accent)] pt-4 sm:pt-5">
              <h3 className="font-serif text-2xl leading-tight text-[var(--color-accent)] lg:text-[1.9rem]">{title}</h3>
              <p className="mt-2 text-[15px] leading-[1.7] text-white/80 sm:mt-3">{copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Collections index ────────────────────────────────────────────────────── */

const COLLECTION_NOTES = {
  'celestial dreams': 'Starbursts and scattered diamonds, drawn to be displayed together — pendants and earrings from everyday pieces to statement pairs.',
  'newly wed': 'Vines of pear and marquise diamonds for the bridal counter — necklaces made to be the centre of a wedding look, with rings to match.',
  'everyday diamonds': 'Light rings and balis made for daily wear, so they stay easy to price and easy to gift.',
};

const ROMAN = ['I', 'II', 'III', 'IV', 'V'];

function firstImage(product) {
  return variantImages(product, product.firstColor || product.customizationOptions?.goldColors?.[0])[0] || '';
}

function shortMetal(product) {
  return String(product.metalColor || product.customizationOptions?.goldColors?.[0] || '').replace(/\s*gold$/i, '');
}

// The home payload carries no collection list for guests, so the index is built
// from the collections its own best sellers and new arrivals belong to.
function collectionsFrom(products) {
  const groups = new Map();
  const seen = new Set();
  for (const product of products) {
    if (!product?.collection || seen.has(product.id) || !firstImage(product)) continue;
    seen.add(product.id);
    if (!groups.has(product.collection)) groups.set(product.collection, []);
    groups.get(product.collection).push(product);
  }
  return [...groups.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 4)
    .map(([name, items]) => ({ name, items }));
}

export function CollectionsIndex({ products }) {
  const collections = useMemo(() => collectionsFrom(products), [products]);
  const [active, setActive] = useState(0);
  if (!collections.length) return null;
  const current = collections[Math.min(active, collections.length - 1)];
  const [lead, ...rest] = current.items;
  const thumbs = (rest.length ? rest : current.items).slice(0, 3);
  const href = `/products?collection=${encodeURIComponent(current.name)}`;
  const note =
    COLLECTION_NOTES[current.name.trim().toLowerCase()] ||
    `Lab-grown diamond styles from ${current.name}, each made to order in your choice of gold and caratage.`;

  return (
    <section id="collections" className="scroll-mt-20 border-y border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="flex flex-col gap-7 px-4 pb-8 pt-12 sm:px-8 sm:pt-16 lg:justify-between lg:gap-14 lg:py-28 lg:pl-[max(20px,calc((100vw-var(--container))/2))] lg:pr-16">
          <div>
            <h2 className={H2}>The collections</h2>
            <p className="mt-3 text-base text-[var(--color-text-muted)] sm:mt-4">Choose one to see it.</p>
          </div>

          {/* A row of tabs to swipe on phones and tablets; the design's tall index on desktop. */}
          <div
            role="tablist"
            aria-label="Collections"
            className="hide-scrollbar -mx-4 flex gap-6 overflow-x-auto border-b border-[var(--color-border)] px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-b-0 lg:px-0"
          >
            {collections.map((collection, index) => {
              const on = collection === current;
              return (
                <button
                  key={collection.name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(index)}
                  className={`flex min-h-12 flex-none items-baseline gap-3 whitespace-nowrap border-b-2 pb-3 pt-2 text-left font-serif transition-[color,padding] duration-300 lg:w-full lg:gap-5 lg:whitespace-normal lg:border-b-0 lg:border-t lg:border-t-[var(--color-border)] lg:py-5 lg:hover:pl-3 ${
                    on ? 'border-[var(--color-primary)] text-[var(--color-primary)]' : 'border-transparent text-[#A9808F] hover:text-[var(--color-primary)]'
                  }`}
                >
                  <span className="text-base italic text-[var(--color-accent)] lg:min-w-8 lg:text-xl">{ROMAN[index]}</span>
                  <span className="text-[1.6rem] font-light leading-[1.05] lg:text-[2.75rem]">{collection.name}</span>
                </button>
              );
            })}
          </div>

          <div key={current.name} className="animate-hero-entry max-lg:hidden">
            <p className="max-w-[440px] text-[17px] leading-[1.75]">{note}</p>
            <Link to={href} className={`${SOLID} mt-7`}>View {current.name}</Link>
          </div>
        </div>

        <div className="flex flex-col bg-[var(--color-primary-bg)]">
          <Link
            key={`${current.name}-lead`}
            to={`/products/${lead.styleCode}`}
            className="animate-hero-entry flex aspect-[4/3] items-center justify-center overflow-hidden bg-[var(--color-surface)] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[560px] lg:flex-1"
          >
            <img
              src={cdnImage(firstImage(lead), 1400)}
              alt={`${productDisplayName(lead)} — ${current.name}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain p-4 transition-transform duration-1000 [transition-timing-function:var(--ease-lux)] hover:scale-[1.04] sm:p-8"
            />
          </Link>
          <div className="grid grid-cols-3 gap-px border-t border-[var(--color-border)] bg-[var(--color-border)]">
            {thumbs.map((product) => (
              <Link key={product.id} to={`/products/${product.styleCode}`} className="group block bg-[var(--color-surface)]">
                <div className="aspect-square overflow-hidden sm:aspect-[4/3] lg:h-[200px] lg:aspect-auto">
                  <img
                    src={cdnImage(firstImage(product), 480)}
                    alt={productDisplayName(product)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain p-2 transition-transform duration-1000 group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex flex-col gap-0.5 px-2 pb-3 pt-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:px-4 sm:pb-3.5">
                  <span className="truncate font-serif text-[15px] text-[var(--color-primary)] sm:text-xl">{product.styleCode}</span>
                  <span className="truncate text-[12px] text-[var(--color-text-muted)] sm:text-[13px]">
                    {diamondWeightFor(product) ? `${diamondWeightFor(product).toFixed(2)} ct` : ''}
                    {shortMetal(product) ? <span className="max-sm:hidden"> · {shortMetal(product)}</span> : null}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Phones and tablets read the description after the picture. */}
        <div key={`${current.name}-note`} className="animate-hero-entry px-4 pb-12 pt-7 sm:px-8 sm:pb-16 lg:hidden">
          <p className="max-w-xl text-base leading-[1.75]">{note}</p>
          <Link to={href} className={`${SOLID} mt-6`}>View {current.name}</Link>
        </div>
      </div>
    </section>
  );
}

/* ── Shop by category ─────────────────────────────────────────────────────── */

export function CategoryGrid() {
  const tiles = useCategoryTiles();
  if (!tiles.length) return null;

  return (
    <section id="shop" className="page-shell scroll-mt-20 pb-8 pt-14 sm:pt-20 lg:pb-14 lg:pt-28">
      <SectionHead
        title={<>Shop by <em>category</em></>}
        action={<TextLink to="/products">All jewellery</TextLink>}
      />
      {/* Swipe on a phone, two-up peeking; a grid of four from tablet up. */}
      <div className="hide-scrollbar snap-rail -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:gap-4 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
        {tiles.map((tile, index) => (
          <Reveal
            key={`${tile.label}-${tile.link}`}
            as={Link}
            to={tile.link}
            delay={Math.min(index, 3) * 80}
            className="group block w-[62vw] flex-none snap-start sm:w-[38vw] md:w-auto"
          >
            <div className="aspect-[4/5] overflow-hidden bg-[var(--color-surface-alt)]">
              <img
                src={cdnImage(tile.image?.secureUrl, 900)}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-1000 [transition-timing-function:var(--ease-lux)] group-hover:scale-[1.06]"
              />
            </div>
            <div className="flex items-baseline justify-between gap-3 border-b border-[var(--color-border)] py-3 sm:py-4">
              <span className="font-serif text-2xl text-[var(--color-primary)] lg:text-[1.9rem]">{tile.label}</span>
              <ArrowRight className="h-4 w-4 flex-none text-[var(--color-text-muted)] transition-transform group-hover:translate-x-1" aria-hidden />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Product showcase (best sellers, new arrivals) ────────────────────────── */

export function ProductShowcase({ title, description, products, link, filterable = false, className = '' }) {
  const [filter, setFilter] = useState('All');
  const categories = useMemo(() => {
    const counts = new Map();
    (products || []).forEach((product) => product.category && counts.set(product.category, (counts.get(product.category) || 0) + 1));
    return [...counts.entries()].filter(([, count]) => count > 1).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name]) => name);
  }, [products]);
  if (!products?.length) return null;
  const shown = filter === 'All' ? products : products.filter((product) => product.category === filter);
  const chips = filterable && categories.length > 1 ? ['All', ...categories] : [];

  return (
    <section className={`py-14 sm:py-20 lg:py-24 ${className}`}>
      <div className="page-shell">
        <SectionHead
          title={title}
          description={description}
          action={
            chips.length ? (
              <div role="group" aria-label="Filter by category" className="hide-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
                {chips.map((chip) => {
                  const on = chip === filter;
                  return (
                    <button
                      key={chip}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setFilter(chip)}
                      className={`${CAPS} min-h-11 flex-none border px-5 text-[12px] transition-colors ${
                        on
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                          : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            ) : link ? (
              <TextLink to={link}>View all</TextLink>
            ) : null
          }
        />
        {/* Swipeable on a phone; three across on a tablet, four on desktop. Each
            grid shows only full rows: View all has the rest. */}
        <div className="hide-scrollbar snap-rail -mx-4 flex gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3 lg:grid-cols-4 lg:gap-5 sm:max-md:[&>*:nth-child(n+5)]:hidden md:max-lg:[&>*:nth-child(n+7)]:hidden lg:[&>*:nth-child(n+9)]:hidden">
          {shown.map((product, index) => (
            <div key={product.id} className="w-[46vw] max-w-[220px] flex-none snap-start sm:w-auto sm:max-w-none">
              <ProductCard product={product} priority={index < 2} />
            </div>
          ))}
        </div>
        {chips.length && link ? (
          <div className="mt-8 flex justify-center sm:mt-10">
            <TextLink to={link}>View all</TextLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ── One design, many ways (configurator) ─────────────────────────────────── */

function photographedMetals(product) {
  return (product.customizationOptions?.goldColors || []).filter((color) => variantFor(product, color)?.views?.length);
}

// A best seller photographed in more than one gold, to show what one style can be.
function pickConfigurable(products = []) {
  return products.find((product) => photographedMetals(product).length > 1) || null;
}

const KARAT_KEY = { '9': 'k9', '14': 'k14', '18': 'k18' };
const grams = (value) => (Number(value) > 0 ? `${Number(value).toFixed(2)} g` : null);

/** Renders nothing unless a best seller is photographed in more than one gold. */
export function StyleConfigurator({ products }) {
  const product = pickConfigurable(products);
  return product ? <Configurator key={product.id} product={product} /> : null;
}

function Configurator({ product }) {
  const metals = photographedMetals(product);
  const karats = (product.customizationOptions?.goldCarats || []).filter((karat) => /\d+\s*k/i.test(karat));
  const [metal, setMetal] = useState(metals[0]);
  const [karat, setKarat] = useState(karats.includes('18K') ? '18K' : karats[karats.length - 1]);
  const ways = (product.customizationOptions?.goldColors?.length || metals.length) * Math.max(karats.length, 1);
  const key = KARAT_KEY[String(karat).match(/\d+/)?.[0]];
  const net = grams(product.weights?.net?.[key]) || grams(product.goldWeight);
  const gross = grams(product.weights?.gross?.[key]);
  const diamonds = diamondWeightFor(product);
  const name = productDisplayName(product).replace(/^(yellow|rose|white)\s+gold\s+/i, '');

  const chip = (on) =>
    `${CAPS} inline-flex min-h-11 items-center justify-center gap-2 border px-4 text-[13px] tracking-[0.08em] transition-colors ${
      on ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[#2A0A17]' : 'border-white/45 text-[var(--color-primary-bg)] hover:border-[var(--color-accent)]'
    }`;

  return (
    <section className="grid grid-cols-1 bg-[var(--color-primary)] text-[var(--color-primary-bg)] md:grid-cols-2" aria-labelledby="configurator-title">
      <div className="contents md:flex md:flex-col md:justify-center md:px-8 md:py-20 lg:py-28 lg:pl-[max(20px,calc((100vw-var(--container))/2))] lg:pr-16">
        <div className="order-1 px-4 pt-14 sm:px-8 md:p-0">
          <h2 id="configurator-title" className={`${SERIF} text-[2.25rem] sm:text-5xl lg:text-[4.25rem]`}>
            One design.
            <br />
            <em className="text-[var(--color-accent)]">{NUMBER_WORDS[ways] || ways} ways to stock it.</em>
          </h2>
          <p className="mt-5 max-w-[460px] text-base leading-[1.75] text-white/85 sm:mt-7 sm:text-[17px]">
            Every style comes in a choice of golds and caratages, so one design can sit at every price point in your
            store. Try it on our best seller, {product.styleCode}.
          </p>
        </div>

        <div className="order-3 flex flex-col gap-5 px-4 pt-8 sm:px-8 md:mt-10 md:p-0">
          <div>
            <p className="mb-2.5 text-[13px] uppercase tracking-[0.12em] text-white/70">Gold colour</p>
            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
              {metals.map((item) => (
                <button key={item} type="button" aria-pressed={item === metal} onClick={() => setMetal(item)} className={chip(item === metal)}>
                  <span className="h-3.5 w-3.5 flex-none" style={{ backgroundColor: goldColorSwatch(item) }} aria-hidden />
                  {item.replace(/\s*gold$/i, '')}
                </button>
              ))}
            </div>
          </div>
          {karats.length > 1 ? (
            <div>
              <p className="mb-2.5 text-[13px] uppercase tracking-[0.12em] text-white/70">Caratage</p>
              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
                {karats.map((item) => (
                  <button key={item} type="button" aria-pressed={item === karat} onClick={() => setKarat(item)} className={`${chip(item === karat)} sm:min-w-16`}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <dl className="order-4 mx-4 mt-8 grid grid-cols-3 gap-3 border-t border-[var(--color-accent)]/50 pt-5 sm:mx-8 md:mx-0 md:mt-9">
          {[
            ['Net gold', net],
            ['Gross weight', gross],
            ['Diamonds', diamonds ? `${diamonds.toFixed(2)} ct` : null],
          ].filter(([, value]) => value).map(([label, value]) => (
            <div key={label}>
              <dt className="text-[13px] text-white/70">{label}</dt>
              <dd className="font-serif text-[1.6rem] leading-tight text-[var(--color-accent)] sm:text-[2.1rem]">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="order-5 px-4 pb-14 pt-8 sm:px-8 md:p-0 md:pt-9">
          <Link to={`/products/${product.styleCode}`} className={`${UNDERLINE} border-[var(--color-accent)] text-[var(--color-primary-bg)]! hover:text-[var(--color-accent)]!`}>
            See {product.styleCode} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* On a phone the picture sits between the copy and the choices, so every
          tap shows its result without scrolling. */}
      <Link
        to={`/products/${product.styleCode}`}
        className="relative order-2 mx-4 mt-8 block aspect-square overflow-hidden bg-white sm:mx-8 md:order-none md:m-0 md:aspect-auto md:min-h-[560px] lg:min-h-[720px]"
        aria-label={`${name} in ${metal}`}
      >
        {metals.map((item) => (
          <img
            key={item}
            src={cdnImage(variantImages(product, item)[0], 1200)}
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-contain p-4 transition duration-700 [transition-timing-function:var(--ease-lux)] sm:p-10 ${item === metal ? 'scale-100 opacity-100' : 'scale-[0.97] opacity-0'}`}
          />
        ))}
      </Link>
    </section>
  );
}

/* ── How trade works ──────────────────────────────────────────────────────── */

const STEPS = [
  ['Open an account', 'Tell us about your store. Once approved, the full catalogue opens and you can order any style.'],
  ['Choose your specs', 'Pick styles, then the gold, caratage and size for each one.'],
  ['We make it', 'Cast, set and finished in our workshop, then hallmarked.'],
  ['Delivered to you', 'Follow each order from your account until it reaches your store.'],
];

export function TradeSteps() {
  return (
    <section className="bg-[var(--color-surface-alt)] py-14 sm:py-20 lg:py-28">
      <div className="page-shell">
        <Reveal as="h2" className={`${H2} mb-9 max-w-[820px] sm:mb-14 lg:mb-16`}>
          Ordering for your store, <em>in four steps.</em>
        </Reveal>
        <ol className="grid gap-0 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4">
          {STEPS.map(([title, copy], index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 90}
              className="grid grid-cols-[3.25rem_1fr] border-t border-[var(--color-primary)] py-5 sm:block sm:pb-0 sm:pt-5"
            >
              <span className="font-serif text-[2rem] leading-none text-[var(--color-accent)] sm:text-[2.75rem]">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-serif text-2xl leading-tight text-[var(--color-primary)] sm:mt-2 lg:text-[1.75rem]">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.7] sm:mt-2.5">{copy}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10 sm:mt-14">
          <Link to="/register" className={SOLID}>Open a trade account</Link>
        </div>
      </div>
    </section>
  );
}

/* ── Reviews ──────────────────────────────────────────────────────────────── */

export function ReviewCarousel({ testimonials }) {
  const reviews = (testimonials || []).filter((item) => item.review);
  const [index, setIndex] = useState(0);
  if (!reviews.length) return null;
  const review = reviews[index % reviews.length];
  const step = (by) => setIndex((current) => (current + by + reviews.length) % reviews.length);

  return (
    <section className="page-shell py-16 text-center sm:py-24 lg:py-32" aria-roledescription="carousel" aria-label="What our retail partners say">
      <h2 className={`${CAPS} mb-8 text-[13px] text-[var(--color-text-muted)] sm:mb-12`}>What our retail partners say</h2>
      <figure key={review.id} className="animate-hero-entry" aria-live="polite">
        <div aria-hidden className="font-serif text-7xl leading-[0.5] text-[var(--color-accent)] sm:text-8xl">“</div>
        <blockquote className="mx-auto mt-6 max-w-[980px] font-serif text-[1.65rem] font-light italic leading-[1.3] text-[var(--color-primary)] sm:mt-7 sm:text-[2.25rem] lg:text-[2.9rem]">
          {review.review}
        </blockquote>
        <figcaption className="mt-7 sm:mt-9">
          <p className="text-[15px]">{review.name}</p>
          {review.company ? <p className={`${CAPS} mt-1 text-[12.5px] text-[var(--color-text-muted)]`}>{review.company}</p> : null}
        </figcaption>
      </figure>
      {reviews.length > 1 ? (
        <div className="mt-9 flex items-center justify-center gap-6 sm:mt-12">
          <button type="button" onClick={() => step(-1)} aria-label="Previous review" className="flex h-12 w-12 items-center justify-center border border-[var(--color-primary)] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <span className="min-w-[60px] font-serif text-[1.35rem] text-[var(--color-primary)]">
            {(index % reviews.length) + 1} / {reviews.length}
          </span>
          <button type="button" onClick={() => step(1)} aria-label="Next review" className="flex h-12 w-12 items-center justify-center border border-[var(--color-primary)] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white">
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      ) : null}
    </section>
  );
}

/* ── Journal ──────────────────────────────────────────────────────────────── */

function JournalImage({ post, width, className = '' }) {
  const src = cdnImage(post.coverImage?.secureUrl, width) || '/og-image.jpg';
  // Stock photos fill the frame; our own product shots sit on white and are shown whole.
  const photo = post.coverCredit?.source === 'Pexels';
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      className={`h-full w-full bg-[var(--color-surface)] ${photo ? 'object-cover' : 'object-contain p-3'} transition-transform duration-1000 [transition-timing-function:var(--ease-lux)] group-hover:scale-[1.05] ${className}`}
    />
  );
}

/** Renders nothing until the blog has posts, and nothing if the request fails. */
export function JournalSection() {
  const { data } = useQuery({
    queryKey: ['blog', 'home'],
    queryFn: () => aiService.blogPosts({ limit: 4 }),
    staleTime: 10 * 60 * 1000,
    retry: false,
  });
  const posts = data?.items || [];
  if (!posts.length) return null;
  const [lead, ...rest] = posts;

  return (
    <section id="journal" className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-20 lg:py-28">
      <div className="page-shell">
        <SectionHead
          title="The Journal"
          description="Notes on lab-grown diamonds, design and selling them well."
          action={<TextLink to="/blog">All articles</TextLink>}
        />
        <div className={`grid gap-9 ${rest.length ? 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10' : ''}`}>
          <Link to={`/blog/${lead.slug}`} className="group block">
            <div className="aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:h-[520px]">
              <JournalImage post={lead} width={1400} />
            </div>
            {lead.publishedAt ? <p className={`${CAPS} mt-5 text-[12.5px] text-[var(--color-text-muted)] sm:mt-6`}>{formatDate(lead.publishedAt)}</p> : null}
            <h3 className="mt-2 font-serif text-[1.75rem] leading-[1.15] text-[var(--color-primary)] group-hover:text-[var(--color-primary-hover)] sm:text-[2.5rem] sm:leading-[1.1]">{lead.title}</h3>
            {lead.excerpt ? <p className="mt-3 line-clamp-3 max-w-[620px] text-base leading-[1.7]">{lead.excerpt}</p> : null}
          </Link>
          {rest.length ? (
            <div className="flex flex-col gap-5 sm:gap-7">
              {rest.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group grid grid-cols-[104px_minmax(0,1fr)] gap-4 border-b border-[var(--color-border)] pb-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6 sm:pb-7"
                >
                  <div className="h-[84px] overflow-hidden sm:h-[130px]">
                    <JournalImage post={post} width={480} />
                  </div>
                  <div className="min-w-0">
                    {post.publishedAt ? <p className={`${CAPS} text-[12px] text-[var(--color-text-muted)]`}>{formatDate(post.publishedAt)}</p> : null}
                    <h3 className="mt-1.5 line-clamp-3 font-serif text-xl leading-[1.2] text-[var(--color-primary)] group-hover:text-[var(--color-primary-hover)] sm:mt-2 sm:text-[1.6rem]">{post.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ── Instagram ────────────────────────────────────────────────────────────── */

function InstagramGlyph({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

/** Latest posts from the feed. Falls back to a follow band when the feed is empty. */
export function InstagramSection({ profileUrl }) {
  const { data } = useQuery({
    queryKey: ['instagram'],
    queryFn: () => unwrap(api.get('/instagram')),
    staleTime: 30 * 60 * 1000,
    retry: false,
  });
  const posts = (data || []).slice(0, 6);
  const handle = profileUrl?.match(/instagram\.com\/([^/?#]+)/i)?.[1];
  if (!posts.length && !profileUrl) return null;

  const follow = profileUrl ? (
    <a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${CAPS} inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 border border-[var(--color-accent)] px-7 text-[var(--color-accent)] transition-colors hover:bg-[var(--color-primary-bg)] hover:text-[var(--color-primary)] sm:w-auto`}
    >
      <InstagramGlyph className="h-[18px] w-[18px]" />
      Follow us
    </a>
  ) : null;

  return (
    <section className="bg-[#2A0A17] py-14 text-[var(--color-primary-bg)] sm:py-20 lg:py-28">
      <div className="page-shell">
        <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${posts.length ? 'mb-8 sm:mb-12' : ''}`}>
          <div>
            {handle ? <p className="mb-3 font-serif text-xl italic text-[var(--color-accent)] sm:text-2xl">@{handle}</p> : null}
            <h2 className={`${SERIF} text-[2.25rem] sm:text-5xl lg:text-[4.25rem]`}>Seen on Instagram</h2>
          </div>
          {follow}
        </div>
        {posts.length ? (
          <div className="hide-scrollbar snap-rail -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
            {posts.map((post) => (
              <a
                key={post.id}
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[4/5] w-[64vw] flex-none snap-start overflow-hidden bg-white/5 sm:w-auto"
              >
                <img
                  src={post.image}
                  alt={post.caption ? post.caption.slice(0, 120) : 'De Arté on Instagram'}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-1000 [transition-timing-function:var(--ease-lux)] group-hover:scale-[1.05]"
                />
                {post.caption ? (
                  <span className="absolute inset-x-0 bottom-0 line-clamp-4 bg-[rgba(42,10,23,0.82)] p-4 text-sm leading-normal opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {post.caption}
                  </span>
                ) : null}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ── Apply ────────────────────────────────────────────────────────────────── */

function phoneLabel(value) {
  if (/^https?:\/\//i.test(value)) return 'WhatsApp us';
  const digits = String(value).replace(/\D/g, '');
  const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits.length === 10 ? digits : '';
  return local ? `WhatsApp +91 ${local.slice(0, 5)} ${local.slice(5)}` : 'WhatsApp us';
}

export function ApplyBand({ whatsapp }) {
  const { isAuthenticated } = useAuth();
  const ghost = `${CAPS} inline-flex min-h-[54px] w-full items-center justify-center border border-white/60 px-8 text-[var(--color-primary-bg)] transition-colors hover:bg-[var(--color-primary-bg)] hover:text-[var(--color-primary)] sm:w-auto`;
  const light = `${CAPS} inline-flex min-h-[54px] w-full items-center justify-center bg-[var(--color-primary-bg)] px-8 text-[var(--color-primary)] transition-colors hover:bg-white sm:w-auto`;

  return (
    <section id="apply" className="bg-[var(--color-primary)] text-[var(--color-primary-bg)]">
      <div className="page-shell grid grid-cols-1 gap-8 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-12 lg:py-32">
        <Reveal as="h2" className={`${SERIF} text-[2.75rem] leading-[0.95] sm:text-6xl lg:text-[5.25rem]`}>
          {isAuthenticated ? 'Your next order, ' : 'Bring De Arté to '}
          <em className="text-[var(--color-accent)]">{isAuthenticated ? 'ready when you are.' : 'your counter.'}</em>
        </Reveal>
        <Reveal delay={120}>
          <p className="mb-7 text-base leading-[1.7] text-white/85 sm:text-[17px]">
            {isAuthenticated
              ? 'Browse the full catalogue, or talk to the trade desk about an assortment for your store.'
              : 'Open a trade account to see the full catalogue, place orders and follow them to delivery. Prefer to talk first? We’re on WhatsApp.'}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {isAuthenticated ? (
              <Link to="/products" className={light}>Browse the catalogue</Link>
            ) : (
              <Link to="/register" className={light}>Apply for an account</Link>
            )}
            {whatsapp ? (
              <a href={whatsappHref(whatsapp)} target="_blank" rel="noopener noreferrer" className={ghost}>
                {phoneLabel(whatsapp)}
              </a>
            ) : (
              <Link to="/contact" className={ghost}>Talk to sales</Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Search section: what we are, in the words buyers search with ─────────── */

export function SearchSection({ faq, links }) {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-20 lg:py-24" aria-labelledby="search-section-title">
      <div className="page-shell">
        <div className="max-w-[900px]">
          <h2 id="search-section-title" className={`${SERIF} text-[2rem] leading-[1.05] text-[var(--color-primary)] sm:text-[2.75rem] lg:text-[3.25rem]`}>
            Lab-grown diamond jewellery manufacturer &amp; wholesaler in Navi Mumbai
          </h2>
          <p className="mt-5 text-base leading-[1.8] sm:text-[17px]">
            De Arté Jewels designs and manufactures lab-grown diamond jewellery in Navi Mumbai and supplies it wholesale
            to jewellery retailers in Mumbai and across India. Since 2007 we have made rings, earrings, pendants, necklaces
            and bracelets for the stores that sell them, set with VVS–VS, E–F lab-grown diamonds in BIS-hallmarked 9K, 14K
            and 18K gold.
          </p>
        </div>
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h3 className={`${CAPS} mb-2 text-[12.5px] text-[var(--color-text-muted)]`}>Find what you stock</h3>
            {links}
          </div>
          <div>
            <h3 className={`${CAPS} mb-2 text-[12.5px] text-[var(--color-text-muted)]`}>Questions buyers ask</h3>
            {faq}
          </div>
        </div>
      </div>
    </section>
  );
}
