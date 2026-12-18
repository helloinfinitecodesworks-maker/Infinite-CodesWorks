# Infinite CodesWorks

**"Infinite Ideas. Limitless Possibilities."**

A responsive HTML5, CSS3, and Vanilla JavaScript agency website for **Infinite CodesWorks**, built around the official Infinite CodesWorks logo with smooth scroll choreography, interactive portfolio filtering, and accessible interactions.

## Structure

- `index.html` — Semantic HTML5 markup, SEO metadata, Open Graph tags, JSON-LD `Organization` schema, and all page sections.
- `public/css/style.css` — Brand design system, typography, preloader, sticky header, hero, services, portfolio mockups, process timeline, testimonials slider, contact form, modal, and dark footer.
- `public/css/responsive.css` — Mobile-first breakpoints and `prefers-reduced-motion` accessibility rules.
- `public/js/animations.js` — Scroll progress bar, Intersection Observer reveals, animated counters, subtle parallax, service spotlight hover, and hero infinity canvas.
- `public/js/portfolio.js` — Editable sample project entries, category filtering (`All`, `Websites`, `Applications`, `UI/UX Design`), and interactive preview/details modal.
- `public/js/script.js` — Preloader lifecycle, scroll-spy navbar, mobile drawer, testimonials slider, contact form validation, and back-to-top buttons.
- `public/assets/aistudio/Website_Design___Development_20261217_195343_0000_e42e510a.png` — Official unmodified Infinite CodesWorks logo asset.

## Customization

1. **Portfolio Projects**: Edit the `PORTFOLIO_PROJECTS` array in `public/js/portfolio.js` to replace the clearly labeled sample entries with real client work and live URLs.
2. **Testimonials**: Replace the sample entries inside `#testimonialTrack` in `index.html` with verified client reviews.
3. **Contact Backend**: Connect the `#contactForm` submit handler in `public/js/script.js` to your preferred form endpoint or email service. Currently it validates all fields and prepares a direct email draft to `hello.infinitecodesworks@gmail.com`.

## Contact

- **Email**: hello.infinitecodesworks@gmail.com
- **Mobile**: +91 63528 65904
