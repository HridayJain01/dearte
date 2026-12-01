/*
 * Search landing pages: one page per thing a jewellery buyer types into Google
 * ("lab grown diamond jewellery manufacturer", "... wholesale", "... Navi
 * Mumbai", "lab grown diamond rings wholesale" ...).
 *
 * One source, three readers: the LandingPage component renders it, the route
 * table (seoRoutes.js) takes each page's title and description for <Seo>, the
 * sitemap and the static HTML shells, and scripts/pageShell.mjs prerenders the
 * full text so crawlers read it without running JavaScript.
 *
 * Rules for the copy, because these pages are what Google judges the site on:
 *   - one page per real search intent; no near-duplicate city pages
 *   - only facts the business states elsewhere (since 2007, Navi Mumbai,
 *     BIS-hallmarked gold, IGI-guided grading, VVS–VS E–F, 9K/14K/18K, three
 *     gold colours, made to order, trade accounts)
 *   - no prices, delivery times, minimum orders or certification claims beyond
 *     those, and nothing the AI blog guard bans (guarantees, "best price",
 *     investment talk, competitor names)
 */

import { LANDING_LINKS } from './landingSlugs.js';

const shop = (label, to) => ({ label, to });

// Shared closing questions; each page adds its own first.
const ACCOUNT_FAQ = {
  question: 'How do I open a trade account?',
  answer:
    'Register on the website with your store details. Once the account is approved you can see the full catalogue, choose the gold colour, caratage and size for each style, place orders and follow them to delivery from your account.',
};
const QUALITY_FAQ = {
  question: 'What diamond quality do you use?',
  answer:
    'Every piece is set with lab-grown diamonds of VVS–VS clarity and E–F colour: inclusions are invisible to the naked eye and the stones are colourless. Stones are graded with IGI guidance, and the gold is BIS hallmarked.',
};
const GOLD_FAQ = {
  question: 'Which golds can I order in?',
  answer: 'Styles are made in 9K, 14K or 18K gold, in yellow, rose or white gold, so one design can be stocked at several price points.',
};

const PAGES = [
  {
    slug: 'lab-grown-diamond-jewellery-manufacturer',
    title: 'Lab-Grown Diamond Jewellery Manufacturer in India',
    description:
      'De Arté is a lab-grown diamond jewellery manufacturer in Navi Mumbai since 2007: rings, earrings, pendants and bracelets in 9K–18K gold for retailers.',
    h1: 'Lab-grown diamond jewellery manufacturer in India',
    intro:
      'De Arté Jewels designs and manufactures lab-grown diamond jewellery in our own workshop in Navi Mumbai, and has made diamond jewellery for the stores that sell it since 2007. We work only with the trade: jewellery retailers, chains and brands who need a dependable manufacturing partner.',
    sections: [
      {
        heading: 'What we manufacture',
        body: [
          'Our range covers ladies’ rings, men’s rings, stud and drop earrings, balis, pendants, necklaces, bracelets and bridal sets. Every style is drawn by our own design team and is available in yellow, rose and white gold.',
        ],
        bullets: [
          'Rings: solitaires, halo, cluster and band styles, men’s rings and bridal rings',
          'Earrings: studs, drops, balis and statement pairs',
          'Pendants and necklaces: everyday pendants to bridal necklaces',
          'Bracelets: tennis bracelets and bangles',
        ],
      },
      {
        heading: 'How a piece is made',
        body: [
          'Each order is made to your specification. You choose the style, the gold colour, the caratage and the size; we cast the piece, set the lab-grown diamonds by hand, finish and polish it, and send it for hallmarking before it ships to your store.',
          'Because we design and manufacture in-house, the same design is available in 9K, 14K and 18K gold. That lets a retailer stock one style at several price points instead of buying three different designs.',
        ],
      },
      {
        heading: 'Quality you can sell with confidence',
        bullets: [
          'Lab-grown diamonds of VVS–VS clarity and E–F colour',
          'Stones graded with IGI guidance',
          'BIS-hallmarked 9K, 14K and 18K gold',
          'Weights for every style and caratage published in the catalogue',
        ],
      },
      {
        heading: 'Why retailers choose lab-grown diamonds',
        body: [
          'Lab-grown diamonds are real diamonds: chemically, physically and optically the same as mined diamonds, and graded on the same cut, colour, clarity and carat scale. They let a store offer more diamond weight at the same budget, which is why more customers now ask for them by name.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you sell to individual customers?',
        answer: 'No. De Arté is a business-to-business manufacturer. We supply jewellery retailers, chains and brands through trade accounts.',
      },
      QUALITY_FAQ,
      GOLD_FAQ,
      ACCOUNT_FAQ,
    ],
    shop: shop('Browse the catalogue', '/products'),
  },
  {
    slug: 'wholesale-lab-grown-diamond-jewellery',
    title: 'Wholesale Lab-Grown Diamond Jewellery for Retailers',
    description:
      'Buy lab-grown diamond jewellery wholesale, direct from the manufacturer. Rings, earrings, pendants and bracelets in 9K, 14K and 18K gold for jewellery stores.',
    h1: 'Wholesale lab-grown diamond jewellery for jewellery retailers',
    intro:
      'Stock lab-grown diamond jewellery direct from the workshop that makes it. De Arté supplies jewellery stores, chains and brands across India with wholesale lab-grown diamond rings, earrings, pendants and bracelets, ordered online through a trade account.',
    sections: [
      {
        heading: 'Buying direct from the manufacturer',
        body: [
          'Because we design and manufacture every piece ourselves in Navi Mumbai, you deal with the people who make your stock. Questions about a style, a weight or a size go straight to the workshop, and repeat orders of a best seller come out the same every time.',
        ],
      },
      {
        heading: 'How wholesale ordering works',
        bullets: [
          'Open a trade account and tell us about your store',
          'Once approved, browse the full catalogue with weights for every style',
          'Choose the gold colour, caratage and size for each piece',
          'We make the order, hallmark it and deliver it to your store',
          'Follow every order from your account until it arrives',
        ],
      },
      {
        heading: 'Building an assortment that sells',
        body: [
          'One design in 9K, 14K and 18K gold can sit at three price points in the same showcase. Light everyday rings and balis keep the entry price low, while statement earrings, bridal necklaces and tennis bracelets carry the higher tickets. Our sales team can share curated catalogues for your store, and best sellers are marked in the catalogue so you can see what other stores reorder.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Who can buy wholesale from De Arté?',
        answer: 'Jewellery retailers, chains and brands. We sell only to the trade, through approved trade accounts.',
      },
      {
        question: 'Can I talk to someone before I order?',
        answer: 'Yes. Contact the trade desk from the website or message us on WhatsApp, and we will help you plan your first order.',
      },
      QUALITY_FAQ,
      ACCOUNT_FAQ,
    ],
    shop: shop('See best sellers', '/products?sort=best-sellers'),
  },
  {
    slug: 'lab-grown-diamond-jewellery-navi-mumbai',
    title: 'Lab-Grown Diamond Jewellery Manufacturer in Navi Mumbai',
    description:
      'De Arté Jewels makes lab-grown diamond jewellery in Navi Mumbai for jewellers in Mumbai, Maharashtra and across India. Wholesale rings, earrings and pendants.',
    h1: 'Lab-grown diamond jewellery manufacturer in Navi Mumbai',
    intro:
      'De Arté Jewels is a lab-grown diamond jewellery manufacturer based in Navi Mumbai. Since 2007 our workshop has made diamond jewellery for jewellers in Mumbai, across Maharashtra and throughout India.',
    sections: [
      {
        heading: 'A workshop close to Mumbai’s jewellery trade',
        body: [
          'Jewellers in Mumbai, Thane and Pune can work with a manufacturer just across the harbour. Every piece is designed, cast, set and finished in our Navi Mumbai workshop, so stock is made close to where it is sold.',
          'For stores elsewhere in India the process is the same: open a trade account, order online, and follow each order from your account until it reaches your counter.',
        ],
      },
      {
        heading: 'What we make in Navi Mumbai',
        bullets: [
          'Lab-grown diamond rings for women and men',
          'Stud, drop and bali earrings',
          'Pendants and bridal necklaces',
          'Tennis bracelets and bangles',
          'Every style in 9K, 14K or 18K yellow, rose or white gold',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where is De Arté based?',
        answer: 'Our design studio and manufacturing workshop are in Navi Mumbai, Maharashtra. We supply jewellery retailers in Mumbai and across India.',
      },
      {
        question: 'Do you supply jewellers outside Mumbai?',
        answer: 'Yes. Retailers anywhere in India can open a trade account, order online and follow each order to delivery.',
      },
      QUALITY_FAQ,
      ACCOUNT_FAQ,
    ],
    shop: shop('Browse the catalogue', '/products'),
  },
  {
    slug: 'lab-grown-diamond-rings-wholesale',
    title: 'Lab-Grown Diamond Rings Wholesale for Jewellers',
    description:
      'Wholesale lab-grown diamond rings for retailers: solitaire, halo, cluster, bridal and men’s rings in 9K, 14K and 18K yellow, rose and white gold.',
    h1: 'Wholesale lab-grown diamond rings',
    intro:
      'Rings are the backbone of a diamond counter. De Arté manufactures lab-grown diamond rings for jewellery retailers, from light everyday bands to statement and bridal rings, every one available in three golds and three caratages.',
    sections: [
      {
        heading: 'Ring styles for every part of the counter',
        bullets: [
          'Everyday rings: light, easy to price and easy to gift',
          'Solitaire, halo and cluster rings',
          'Engagement and bridal rings',
          'Men’s diamond rings',
        ],
      },
      {
        heading: 'Sized for your customers',
        body: [
          'Choose the ring size for every piece you order. Our size guide covers Indian, US and UK ring sizes and how to measure, so the pieces you stock fit the customers who buy them.',
          'Each ring can be made in 9K, 14K or 18K gold, in yellow, rose or white, with the gold and diamond weight shown for every option before you order.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I choose the ring size?',
        answer: 'Yes. You pick the size for each ring when you order; the size guide on the website shows Indian, US and UK sizes.',
      },
      GOLD_FAQ,
      QUALITY_FAQ,
      ACCOUNT_FAQ,
    ],
    shop: shop('Shop rings', '/products?category=Rings'),
  },
  {
    slug: 'lab-grown-diamond-earrings-wholesale',
    title: 'Lab-Grown Diamond Earrings Wholesale — Studs & Balis',
    description:
      'Wholesale lab-grown diamond earrings for jewellery stores: studs, drops, balis and statement pairs in 9K, 14K and 18K yellow, rose and white gold.',
    h1: 'Wholesale lab-grown diamond earrings',
    intro:
      'Earrings sell every day of the year, as gifts, for festivals and to match a ring or pendant. De Arté makes lab-grown diamond earrings for retailers, from small studs and balis to statement pairs for occasions.',
    sections: [
      {
        heading: 'Earring styles we make',
        bullets: [
          'Diamond studs for everyday wear',
          'Drop and dangle earrings',
          'Balis and hoops',
          'Statement earrings for weddings and occasions',
        ],
      },
      {
        heading: 'Matching sets that sell together',
        body: [
          'Many of our earring designs belong to a collection with a matching pendant or ring, so a customer who buys one piece has a reason to come back for the next. Every pair is available in 9K, 14K or 18K yellow, rose or white gold.',
        ],
      },
      {
        heading: 'Choosing earrings for your store',
        body: [
          'Studs and light balis are the everyday sellers: easy to gift and easy to wear to work. Drops and statement pairs carry more diamond weight and suit festive, wedding and occasion buyers. Stocking a few of each, in the gold colours your customers prefer, covers most of the counter.',
          'Every pair can be ordered in 9K, 14K or 18K gold, and the catalogue shows the gold and diamond weight of each option before you order, so you can plan your price points in advance.',
        ],
      },
    ],
    faqs: [GOLD_FAQ, QUALITY_FAQ, ACCOUNT_FAQ],
    shop: shop('Shop earrings', '/products?category=Earring'),
  },
  {
    slug: 'lab-grown-diamond-pendants-necklaces-wholesale',
    title: 'Lab-Grown Diamond Pendants & Necklaces Wholesale',
    description:
      'Wholesale lab-grown diamond pendants and necklaces for retailers, from everyday pendants to bridal necklaces, in 9K, 14K and 18K gold.',
    h1: 'Wholesale lab-grown diamond pendants and necklaces',
    intro:
      'From a small everyday pendant to a bridal necklace that anchors a wedding look, De Arté manufactures lab-grown diamond pendants and necklaces for jewellery retailers.',
    sections: [
      {
        heading: 'Pendants and necklaces in the range',
        bullets: [
          'Everyday diamond pendants',
          'Statement pendants',
          'Layering pieces',
          'Bridal necklaces with matching earrings',
        ],
      },
      {
        heading: 'Made in the gold your customers ask for',
        body: [
          'Every pendant and necklace is available in 9K, 14K or 18K gold and in yellow, rose or white gold, so you can stock the same design at more than one price point.',
        ],
      },
      {
        heading: 'Pendants that sell all year',
        body: [
          'A light diamond pendant is one of the easiest pieces in a store to gift, which keeps it moving through birthdays, anniversaries and festivals. Statement pendants and bridal necklaces sit at the top of the counter and give a customer something to come back for.',
          'Many of our pendants belong to a collection with matching earrings or rings, so one design can anchor a small display. The catalogue shows the gold and diamond weight for every caratage before you order.',
        ],
      },
    ],
    faqs: [GOLD_FAQ, QUALITY_FAQ, ACCOUNT_FAQ],
    shop: shop('Shop pendants', '/products?category=Pendant'),
  },
  {
    slug: 'lab-grown-diamond-bracelets-wholesale',
    title: 'Lab-Grown Diamond Bracelets Wholesale — Tennis & Bangles',
    description:
      'Wholesale lab-grown diamond tennis bracelets and bangles for jewellery retailers, in 9K, 14K and 18K yellow, rose and white gold.',
    h1: 'Wholesale lab-grown diamond bracelets',
    intro:
      'A diamond tennis bracelet is one of the pieces lab-grown diamonds have made far easier to sell. De Arté manufactures lab-grown diamond bracelets and bangles for jewellery retailers.',
    sections: [
      {
        heading: 'Bracelet styles',
        bullets: ['Tennis bracelets', 'Diamond bangles', 'Lighter everyday bracelets'],
      },
      {
        heading: 'Why lab-grown works for bracelets',
        body: [
          'A tennis bracelet carries many diamonds, so the stone budget decides the price. Lab-grown diamonds let a store offer a full line of stones at a price more customers can reach, in the gold and caratage that suits the store.',
        ],
      },
      {
        heading: 'Ordering bracelets and bangles',
        body: [
          'Choose the style, then the gold colour, caratage and size for each piece. Every bracelet is made to order in our Navi Mumbai workshop, set by hand, finished and hallmarked before it is sent to your store, and you can follow the order from your account.',
          'Lighter bracelets keep the entry price within reach, while full tennis bracelets carry the higher tickets. Offering both in yellow, rose and white gold covers most of what customers ask for.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I choose the bracelet or bangle size?',
        answer: 'Yes. You choose the size when you order; the size guide on the website explains bangle and bracelet sizes and how to measure.',
      },
      GOLD_FAQ,
      QUALITY_FAQ,
      ACCOUNT_FAQ,
    ],
    shop: shop('Shop bracelets', '/products?category=Bracelet'),
  },
  {
    slug: 'lab-grown-diamond-bridal-jewellery',
    title: 'Lab-Grown Diamond Bridal Jewellery for Retailers',
    description:
      'Lab-grown diamond bridal jewellery wholesale: bridal necklaces, engagement rings and matching earrings in 9K, 14K and 18K gold, made in Navi Mumbai.',
    h1: 'Lab-grown diamond bridal jewellery, wholesale',
    intro:
      'Brides are choosing lab-grown diamonds for more diamond at the same budget. De Arté manufactures bridal necklaces, engagement and wedding rings and matching earrings for jewellery retailers who want a strong bridal counter.',
    sections: [
      {
        heading: 'The bridal range',
        bullets: [
          'Bridal necklaces of pear and marquise diamonds',
          'Engagement and wedding rings',
          'Matching earrings and pendants',
        ],
      },
      {
        heading: 'Planning a bridal assortment',
        body: [
          'A bridal counter needs a few statement pieces to draw the eye and enough rings and earrings to complete a look. Because every De Arté style comes in three golds and three caratages, you can offer the same bridal design to different budgets without stocking extra designs.',
        ],
      },
      {
        heading: 'Made to order for your bridal counter',
        body: [
          'Every bridal piece is made to your order in our Navi Mumbai workshop: cast, set by hand with VVS–VS, E–F lab-grown diamonds, finished and hallmarked. Rings are made in the size you choose, and the catalogue shows the gold and diamond weight for every caratage before you order.',
        ],
      },
    ],
    faqs: [GOLD_FAQ, QUALITY_FAQ, ACCOUNT_FAQ],
    shop: shop('Browse the catalogue', '/products'),
  },
  {
    slug: '9k-14k-18k-lab-grown-diamond-jewellery',
    title: '9K, 14K & 18K Lab-Grown Diamond Jewellery Wholesale',
    description:
      'Every De Arté lab-grown diamond style is made in 9K, 14K or 18K gold, in yellow, rose or white. How each caratage differs and who it suits.',
    h1: '9K, 14K and 18K lab-grown diamond jewellery',
    intro:
      'Every De Arté design is made in 9K, 14K or 18K gold, so one style can sit at three price points in your store. Here is how the caratages differ and where each one fits.',
    sections: [
      {
        heading: '18K gold',
        body: ['75% gold: the richest colour and the traditional choice for fine and bridal jewellery. The highest price point of the three.'],
      },
      {
        heading: '14K gold',
        body: ['58.5% gold: a balance of colour, strength and price, and a strong choice for rings and everyday pieces that are worn often.'],
      },
      {
        heading: '9K gold',
        body: [
          '37.5% gold: the most affordable option and the hardest-wearing of the three. It opens diamond jewellery to younger customers and gift buyers.',
        ],
      },
      {
        heading: 'Yellow, rose and white gold',
        body: [
          'Each caratage is available in yellow, rose and white gold. The catalogue shows the gold weight of each style in each caratage, so you can compare before you order. All gold is BIS hallmarked.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is 9K gold real gold?',
        answer: 'Yes. 9K gold is 37.5% pure gold alloyed with other metals for strength, and it is hallmarked like 14K and 18K.',
      },
      QUALITY_FAQ,
      ACCOUNT_FAQ,
    ],
    shop: shop('Read the gold guide', '/education/metals'),
  },
];

// Each page takes its short name (`nav`) from landingSlugs.js, which the
// footer reads without loading this file's copy.
export const LANDING_PAGES = PAGES.map((page) => ({
  ...page,
  nav: LANDING_LINKS.find((link) => link.slug === page.slug)?.nav || page.title,
}));

export const landingPageBySlug = (slug) => LANDING_PAGES.find((page) => page.slug === slug) || null;

/** The homepage's own questions, shown in its FAQ and marked up as FAQPage. */
export const HOME_FAQS = [
  {
    question: 'What does De Arté Jewels make?',
    answer:
      'De Arté Jewels is a lab-grown diamond jewellery manufacturer in Navi Mumbai. Since 2007 we have designed and made rings, earrings, pendants, necklaces and bracelets for jewellery retailers.',
  },
  {
    question: 'Do you sell lab-grown diamond jewellery wholesale?',
    answer:
      'Yes. We sell only to the trade: jewellery retailers, chains and brands order wholesale through an approved trade account on this website.',
  },
  QUALITY_FAQ,
  GOLD_FAQ,
  ACCOUNT_FAQ,
];
