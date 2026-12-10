# Syncitec Web — AGENTS.md

## Mission

Build the official bilingual commercial website of Syncitec, an independent technology and software development studio. Prioritize qualified leads, direct contact, credibility, performance and a distinctive premium visual identity. Work in small, verifiable increments; avoid overengineering.

## Architecture

- Astro with static output, TypeScript strict, Tailwind CSS and CSS custom properties.
- Use npm and commit the lockfile. Choose a supported Node.js LTS compatible with the installed Astro version; Node is for development/build only.
- Production is Apache shared hosting with cPanel, without terminal access or a Node runtime. Build into dist/ with directory-style URLs. No SSR, database, PHP form, CMS or backend in MVP.
- Prefer Astro components, semantic HTML and minimal client JavaScript; CSS/SVG for motion. No heavy framework or WebGL without approval.
- Content collections with validated schemas for blog posts and, where useful, projects/services. Separate content, translations, presentation and public configuration. Avoid unnecessary abstraction.
- Use official Astro documentation for the installed version. Use one package manager.
- Keep README with local setup, checks, content editing and manual deployment instructions. Add .gitignore for dependencies, build output, caches and local environment files. Do not add a license unless owner requests one.

## Brand and creative direction

- Concept: Connected Innovation. Editorial asymmetry, oversized typography, purposeful whitespace, visual rhythm, abstract circuits/connections and restrained motion. Original compositions, not copies of reference sites.
- Digital palette: corporate green #ACC44E, black #000000, technological violet #6546D9, soft white #F5F7F2, white #FFFFFF. Green primary CTA with dark text; violet secondary visual accent. Ensure WCAG AA contrast.
- Headings: Space Grotesk; interface/body: Manrope. Self-host properly licensed WOFF2 fonts with license notices and sensible fallbacks. Agency FB belongs to the existing logotype, not a mandatory website font.
- Respect the original logo and clear space. Never redraw, stretch or invent an official logo. Use only approved brand assets. If missing, use temporary text wordmark in development and flag for replacement.
- References: refokus.com (art direction), basement.studio (typography), lusion.co (motion), clay.global (authority), outcrowd.io (creative service presentation). Do not copy their assets or code.
- Mobile-first, fluid type via clamp(), editorial grids, selective bento layouts, strong focus states, keyboard navigation, reduced-motion support. No scroll hijacking, mandatory loader, custom cursor or autoplay audio.

## Information architecture and content

Spanish default at root; English under /en/. Directory routes with trailing slashes:

- / and /en/
- /servicios/ and /en/services/
- /proyectos/ and /en/projects/
- /nosotros/ and /en/about/
- /blog/ and /en/blog/
- /contacto/ and /en/contact/
- /privacidad/ and /en/privacy/
- detail routes for approved services, projects and articles; localized 404 handling.
- Service route pairs: desarrollo-web/web-development, software-a-medida/custom-software, integraciones/systems-integration, infraestructura/digital-infrastructure under respective service roots.
- Use a shared route map and stable translation keys. Language switch links to the actual equivalent if published, otherwise to the appropriate localized section. Translate UI and content, not only navigation.
- Home: hero, approved client proof, services, approved featured projects, differentiation/experience, process, approved testimonials, blog, FAQ, final CTA, footer. Hide sections lacking approved content rather than publish placeholders.
- Positioning: independent technology studio. Proposed headline ES: “Construimos tecnología. Impulsamos negocios.” EN: “We build technology. We drive business forward.”
- 13 years of professional experience supporting the brand, not company age. No fabricated staff, testimonials, metrics, clients, certifications or completed projects.
- Service groups: web development (landing pages, corporate websites, ecommerce, WordPress, custom web, redesign/optimization); software engineering (custom software, ERP/CRM, POS/billing, mobile apps, SaaS, MVPs); systems integration (APIs and business tools); digital infrastructure (hosting/domains, corporate email, technology consulting).
- Process: discovery, strategy/proposal, design, development/validation, launch/delivery.
- Blog: Syncitec Insights, balanced commercial and technical editorial strategy; categories web development, software engineering, technology/innovation, digital business. Markdown collections; title, description, slug, date, locale, translation key, category, tags, optional image and publication status. RSS and article metadata. Drafts excluded from production routes, sitemap and feeds. No invented publication dates or authorship.
- Client logos, project case studies, testimonials and claims must be approved for public release. Do not put private drafts or unapproved materials in this public repository. Keep content-ready layouts without fake claims. Confirm legal/privacy copy before publication.

## Lead generation

- Primary: free 30-minute technology consultation, direct booking via Google Calendar appointment schedule when configured. Secondary: WhatsApp (https://wa.me/51907328383), corporate email (mailto:contacto@syncitec.com).
- Keep booking URL in centralized public config. When absent, present a clear working WhatsApp CTA for scheduling instead; never display a dead booking link or imply an appointment is booked.
- Do not build an extensive contact form or collect lead data on the server. No CRM, payment or booking backend in MVP.
- GA4 prepared behind consent/configuration as applicable. No placeholder tracking ID deployed. Events for booking link, WhatsApp, email, service interest, CTA and language switch. A click is not a completed booking or sale. Never send personal data to analytics.

## SEO and quality

- Production canonical site https://syncitec.com. Unique localized title and meta description, correct html lang, self-canonical, reciprocal hreflang (only existing translated equivalents) and appropriate x-default, OG metadata, sitemap, robots.txt, semantic headings, descriptive image alt, and structured data only for verifiable facts.
- Use optimized responsive images, explicit dimensions, lazy loading below fold, prioritize hero LCP and essential fonts; no unnecessary third-party scripts.
- Quality targets (not guaranteed results): mobile Lighthouse performance >=90 and accessibility >=95; field CWV LCP <=2.5s, INP <=200ms, CLS <=0.1 when data exists. WCAG AA principles, responsive tests, no horizontal overflow, accessible mobile menu, no broken navigation, no console errors.
- Provide scripts for dev, build, preview and type checks. Run install, check and build before reporting completion. Validate both locales, draft exclusion, fallback CTAs and actual generated output. Add lightweight checks where useful, avoid unnecessary tooling.

## Deployment and security

- Only deploy contents of dist/ to verified document root after owner approval and backup. Do not overwrite unrelated websites, subdomains, cPanel or email configurations.
- Preserve /assets/brand/logo-syncitec.png used by live email signatures; verify exact existing asset and path before replacing or deploying. Never delete production files blindly.
- Public repo: no secrets, credentials, private client information, internal price lists, tokens, cPanel session URLs or unauthorized assets. Keep environment examples safe; client-side variables are public. Never commit .env files.
- Do not deploy automatically or configure paid external services without explicit approval.

## Delivery workflow

1. Foundation: Astro static scaffold, tokens, fonts, layouts, localization, navigation/footer, reusable CTA and README.
2. Home: distinctive responsive hero and commercial sections, using only approved content; visual review.
3. Service pages, project and about templates, blog collections and bilingual routes.
4. Booking/WhatsApp integration, SEO/analytics readiness, content approval and publication.
5. Verify, package dist/ and document safe cPanel deployment.
   At each increment report changed files, actual test results, design decisions, blockers, and next recommended task. Do not claim to have run tests or deployed unless verified. Ask one focused question when necessary. Keep scope small.

## Git workflow

- `main`: producción.
- `develop`: integración.
- `feat/*`: nuevas funcionalidades.
- `fix/*`: correcciones.
- `hotfix/*`: correcciones urgentes.
- `docs/*`: documentación.
