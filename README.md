# Meridian Estates — Luxury Real Estate Website

A premium, production-quality real estate agency website built with React, Vite, and Tailwind CSS.

## Tech Stack

- **React 19 + Vite** — fast dev server and optimized production builds
- **Tailwind CSS 3** — utility-first styling with a custom design token system
- **React Router 7** — client-side routing with animated page transitions
- **Framer Motion** — scroll reveals, hover interactions, parallax, page transitions
- **Lucide React** — icon set
- **Swiper.js** — carousels (featured properties, testimonials, related listings)
- **React Hook Form** — validated contact form

## Getting Started

```bash
npm install
npm run dev       # start local dev server (http://localhost:5173)
npm run build     # production build to /dist
npm run preview   # preview the production build locally
npm run lint      # run oxlint
```

## Project Structure

```
src/
  components/
    layout/          Navbar, Footer, MobileDrawer, ScrollProgress, BackToTop,
                      LoadingScreen, PageTransition, ScrollToTop
    ui/               Button, FadeUp, SectionHeading, Skeleton, CTASection,
                      Helmet (lightweight SEO tag manager), SocialIcons, Misc
                      (Badge, StarRating, FavoriteButton)
    home/             Hero, FeaturedProperties, FeaturedLocations, Stats,
                      WhyChooseUs, Testimonials, Agents, NewsletterCTA
    properties/       PropertyCard, FilterSidebar, PropertiesToolbar,
                      Pagination, CompareBar
    property-details/ Gallery (with lightbox), Amenities, FloorPlan,
                      MapPlaceholder, MortgageCalculator, AgentCard,
                      StickyContactCTA
    about/            StoryHero, MissionValues, Timeline, Awards
    contact/          ContactForm, FAQAccordion, OfficeInfo
  context/            ThemeContext (dark mode), FavoritesContext (localStorage),
                      CompareContext (localStorage), ToastContext
  hooks/              useCountUp, useScrollProgress, useDebounce
  data/               properties.js, agents.js, content.js (testimonials,
                      stats, locations, timeline, awards, FAQs)
  pages/              Home, Properties, PropertyDetails, About, Contact, NotFound
  utils/              format.js (currency/number formatting)
```

## Notes on Placeholder Integrations

- **Maps**: `MapPlaceholder` renders a styled placeholder (no API key wired in).
  Swap its inner content for a real `<iframe src="https://www.google.com/maps/embed?...">`
  once you have a Google Maps embed URL or API key.
- **Contact form / newsletter**: forms simulate a network request and show a toast
  on success. Wire `ContactForm.jsx` and `NewsletterCTA.jsx` up to your email
  service or backend endpoint of choice.
- **Images**: property, agent, and location photography are sourced from Unsplash
  as realistic placeholders. Swap `src/data/*.js` image URLs for your own assets
  before going to production.

## Design System

- **Colors**: background `#FAF8F5`, primary `#0F172A`, gold accent `#C9A14A`,
  secondary `#64748B`, cards `#FFFFFF` — plus a matching dark mode palette.
- **Type**: Playfair Display for headings, Inter for body text.
- **Dark mode**: toggled via the navbar/mobile drawer, persisted to localStorage,
  respects the system preference on first visit.

## Accessibility

- Semantic landmarks, skip-to-content link, visible focus states, `aria-*`
  attributes on interactive controls, alt text on all imagery, and respect for
  `prefers-reduced-motion`.
