/*
 * URL slugs and short link names of the search landing pages
 * (src/data/seoLandingPages.js). Kept in their own tiny module so App.jsx and
 * the site footer can link to them without pulling the pages' copy into the
 * main bundle. scripts/check-landing-pages.mjs fails if this list and the
 * content drift apart.
 */
export const LANDING_LINKS = [
  { slug: 'lab-grown-diamond-jewellery-manufacturer', nav: 'Lab-grown diamond jewellery manufacturer' },
  { slug: 'wholesale-lab-grown-diamond-jewellery', nav: 'Wholesale lab-grown diamond jewellery' },
  { slug: 'lab-grown-diamond-jewellery-navi-mumbai', nav: 'Lab-grown diamond jewellery in Navi Mumbai' },
  { slug: 'lab-grown-diamond-rings-wholesale', nav: 'Lab-grown diamond rings wholesale' },
  { slug: 'lab-grown-diamond-earrings-wholesale', nav: 'Lab-grown diamond earrings wholesale' },
  { slug: 'lab-grown-diamond-pendants-necklaces-wholesale', nav: 'Lab-grown diamond pendants & necklaces' },
  { slug: 'lab-grown-diamond-bracelets-wholesale', nav: 'Lab-grown diamond bracelets wholesale' },
  { slug: 'lab-grown-diamond-bridal-jewellery', nav: 'Lab-grown diamond bridal jewellery' },
  { slug: '9k-14k-18k-lab-grown-diamond-jewellery', nav: '9K, 14K & 18K lab-grown diamond jewellery' },
];

export const LANDING_SLUGS = LANDING_LINKS.map((link) => link.slug);
