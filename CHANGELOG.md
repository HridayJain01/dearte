# Changelog

## 2026-12-01

- Search: nine landing pages for the generic searches buyers make (manufacturer, wholesale, Navi Mumbai, rings, earrings, pendants and necklaces, bracelets, bridal, 9K/14K/18K), each prerendered with FAQ and breadcrumb markup, linked from the home page and the footer, and in the sitemap and llms.txt
- Search: home page title, H1 and description now name what De Arté is and where; a home FAQ with FAQPage markup; Organization markup gains alternate names, Navi Mumbai, founding year and Instagram; served and rendered titles now follow one rule
- New home page from the final "Brilliance, grown." design, rebuilt for phone (< 768), tablet (768–1023) and desktop (1024+): necklace hero, brand statement, collections index, categories, best sellers with category filters, a gold/caratage configurator on a real best seller, ordering steps, reviews, journal, Instagram and a trade-account / WhatsApp band
- Every section is fed by live data (/site/home, site settings, blog, Instagram) and hides itself when there is nothing real to show; the admin's guest toggles keep working and are relabelled to match
- Link-preview image (og-image) redrawn and cut from 334 KB to 51 KB, under WhatsApp's ~300 KB preview limit; Instagram post and story artwork in `docs/social/`

## 2026-04-19

- Migrated persistence from file-backed runtime storage to MongoDB/Mongoose models
- Added Cloudinary upload signing and asset deletion endpoints for admin-managed media
- Switched authentication to cookie-only access and refresh sessions
- Removed sync and external jewellery-system integration endpoints from the API and app navigation
- Added admin CRUD APIs for categories, subcategories, collections, metal options, products, orders, catalogues, promotions, testimonials, and site settings
- Added living documentation under `/Users/hridayjain/Documents/Projects/dearte/docs`
