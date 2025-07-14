# Technical Specifications

## Core Technology Stack

### Frontend Framework

- **Framework:** Astro 4.x (Static Site Generator)
- **Styling**: Global CSS (common styles + reusables e.g. .btn-primary) + Tailwind CSS
- **Responsive**: Mobile-first approach (Tailwind CSS configuration, responsive breakpoints)
- **UI component strategy** (component architecture)
- **Build target:** Static HTML with minimal JavaScript for interactivity

### Development Environment

- **IDE:** Cursor (AI-powered development)
- **Package Manager:** npm (classic package manager)
- **Node.js version:** LTS v20.x
- **Build tool:** Astro's native build system with Vite

## Architecture Decisions

### Project Structure

```
/
├── public/                 # Static assets copied verbatim to /dist
│   ├── robots.txt         # Configured to block search engines
│   ├── favicon.svg
│   └── images/            # Static images (hero backgrounds, UI elements)
├── src/
│   ├── pages/             # Route-generating files (.astro, .md, .ts)
│   │   ├── index.astro    # Home page with posts stream
│   │   ├── about.astro    # About us page
│   │   ├── journey.astro  # Our journey timeline
│   │   ├── tips.astro     # Travel tips page
│   │   ├── contact.astro  # Contact information
│   │   ├── posts/         # Dynamic post detail pages
│   │   │   └── [slug].astro
│   │   ├── sk/            # Slovak language versions
│   │   │   ├── index.astro
│   │   │   ├── o-nas.astro
│   │   │   └── ...
│   │   ├── privacy.astro  # Privacy policy
│   │   └── content-usage.astro # Content usage policy
│   ├── layouts/           # Shared page layouts
│   │   ├── Layout.astro   # Base layout with header/footer
│   │   └── PostLayout.astro # Layout for post detail pages
│   ├── components/        # Re-usable UI components
│   │   ├── Header.astro   # Navigation with language switcher
│   │   ├── Footer.astro   # Newsletter signup and footer links
│   │   ├── PostCard.astro # Post display component
│   │   ├── TagFilter.tsx  # Interactive tag filtering (React)
│   │   ├── Timeline.astro # Journey timeline component
│   │   └── Newsletter.tsx # Newsletter signup form (React)
│   ├── content/           # Content collections
│   │   ├── posts/         # Blog posts in markdown
│   │   ├── tips/          # Travel tips in markdown
│   │   ├── heroes/        # Hero sections data
│   │   └── journey/       # Timeline events
│   ├── actions/           # Server-only logic for forms
│   │   └── newsletter.ts  # Newsletter subscription handling
│   ├── styles/            # Global CSS and Tailwind
│   │   └── global.css
│   ├── lib/               # Utilities and types
│   │   ├── utils.ts       # Helper functions
│   │   └── types.ts       # TypeScript type definitions
│   └── data/              # Static data files
│       └── navigation.ts  # Navigation structure
├── content.config.ts      # Zod schemas for content collections
├── astro.config.mjs       # Astro configuration
├── tailwind.config.mjs    # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── .env*                  # Environment variables (Resend API key, etc.)
```

### Content Management Strategy

- **Static content:** Markdown files with frontmatter in `src/content/`
- **Dynamic content:** Content collections using Astro's content system with Zod validation
- **Content schema:** Strict schemas for posts, tips, heroes, and journey events
- **Content updates:** AI agent-driven through Git workflow with family member contributions
- **Multilingual content:** File-based routing with `/sk/` prefix for Slovak content
- **External media:** Google Photos integration for images, YouTube unlisted for videos

### Component Architecture

- **Static components:** Astro components (.astro) for server-rendered content
- **Interactive components:** React islands for dynamic functionality (tag filtering, newsletter)
- **Styling approach:** Tailwind utility classes with component variants using cva (class-variance-authority)
- **Accessibility:** WCAG 2.1 AA compliance with semantic HTML and alt text

## Infrastructure & Hosting

### Hosting Platform

- **Primary hosting:** Cloudflare Pages
- **CDN:** Cloudflare global network for asset delivery
- **DNS:** Cloudflare DNS management
- **SSL:** Automatic HTTPS with Cloudflare certificates

### Deployment Strategy

- **Deployment trigger:** Git push to main branch
- **Build command:** `npm run build`
- **Output directory:** `dist/`
- **Environment variables:** Managed through Cloudflare dashboard (RESEND_API_KEY)
- **Branch previews:** Automatic preview deployments for feature branches

### Performance Optimization

- **Image optimization:** External hosting via Google Photos (no processing needed)
- **Code splitting:** Automatic by Astro build process
- **Caching strategy:** Cloudflare edge caching with custom headers
- **Compression:** Brotli and Gzip compression enabled
- **Critical CSS:** Inline critical styles, defer non-critical

## Dynamic Features Implementation

### Forms & Communication

- **Newsletter signup:** Cloudflare Pages Functions with Resend API integration
- **Form validation:** Client-side validation with zod + server-side sanitization
- **CAPTCHA protection:** HTML5 form validation and rate limiting (no external service needed)
- **Success handling:** Inline success messages and email confirmations
- **Error handling:** Graceful error display with retry mechanisms

### Analytics & Tracking

- **Web analytics:** Cloudflare Web Analytics (privacy-focused, GDPR compliant)
- **Performance monitoring:** Core Web Vitals tracking via Cloudflare
- **Newsletter tracking:** Subscription success/failure rate monitoring
- **Popular content:** Most viewed posts and tips identification
- **Privacy compliance:** No personal data collection beyond basic metrics

### SEO Implementation (Disabled)

- **Meta tags:** Basic meta tags without SEO optimization
- **Robots.txt:** Configured to block all search engines (`User-agent: *, Disallow: /`)
- **Sitemap:** No sitemap generation (intentionally blocking discovery)
- **Schema markup:** Minimal structured data

## Security & Privacy

### Security Measures

- **Form protection:** Rate limiting and input sanitization for newsletter forms
- **Content Security Policy:** Strict CSP headers for external embeds (Google Photos, YouTube)
- **XSS protection:** Input sanitization and output encoding
- **HTTPS enforcement:** Redirect all HTTP to HTTPS

### Privacy Compliance

- **Cookie management:** Minimal cookies, basic consent banner for analytics
- **GDPR compliance:** Privacy policy with data handling procedures
- **Newsletter management:** Unsubscribe functionality via Resend API
- **Search engine blocking:** Complete prevention of search engine indexing
- **Analytics privacy:** Cloudflare Analytics without personal data collection

## Development Workflow

### Local Development

- **Dev server:** `npm run dev` with hot reload on port 4321
- **Environment:** Local .env file for development variables
- **Content preview:** Hot reload for content changes
- **Media testing:** Local placeholder system for external media during development

### Version Control

- **Repository:** Git with main branch deployment
- **Branching strategy:** Feature branches with pull request workflow
- **Commit conventions:** Conventional commits for organized history
- **CI/CD:** Automatic deployment on main branch push
- **Multi-author workflow:** All family members can create PRs, parents approve

### Content Updates

- **Content workflow:** AI agent manages content through Git with family input
- **Review process:** Parental oversight for all published content
- **Backup strategy:** Git history as content backup
- **Rollback procedure:** Git revert for quick content rollbacks

## Performance Targets

### Core Web Vitals Goals

- **Largest Contentful Paint (LCP):** < 2.5 seconds
- **First Input Delay (FID):** < 100 milliseconds
- **Cumulative Layout Shift (CLS):** < 0.1
- **Time to First Byte (TTFB):** < 800 milliseconds

### Optimization Strategy

- **External media optimization:** Google Photos and YouTube handle compression
- **JavaScript optimization:** Minimal JS bundle with React islands only where needed
- **CSS optimization:** Tailwind CSS purging, critical CSS inlining
- **Resource hints:** Preconnect to Google Photos and YouTube domains

## Testing & Quality Assurance

### Automated Testing

- **Build validation:** Automated build testing on every deployment
- **Link checking:** Dead link detection for internal navigation
- **Content validation:** Zod schema validation for content collections
- **Performance testing:** Lighthouse CI integration for Core Web Vitals

### Browser Support

- **Modern browsers:** Latest 2 versions of Chrome, Firefox, Safari, Edge
- **Mobile support:** iOS Safari, Chrome Android with responsive design
- **Progressive enhancement:** Core functionality works without JavaScript
- **Accessibility testing:** Automated a11y testing with axe-core

## Monitoring & Maintenance

### Performance Monitoring

- **Core Web Vitals:** Continuous monitoring via Cloudflare Analytics
- **Uptime monitoring:** Cloudflare's built-in uptime tracking
- **Performance budgets:** Bundle size limits (< 50KB JS, < 100KB CSS)
- **Alert system:** Cloudflare notifications for performance degradation

### Maintenance Schedule

- **Security updates:** Monthly dependency updates via Dependabot
- **Content review:** Weekly content freshness review during active travel
- **Performance audit:** Quarterly performance optimization review
- **Backup verification:** Git history provides automatic backup

## Third-Party Integrations

### Required Services

- **Email delivery:** Resend API (EU region) for newsletter functionality
- **Image hosting:** Google Photos private album for family photos
- **Video hosting:** YouTube unlisted videos for family content
- **Analytics:** Cloudflare Web Analytics for visitor insights
- **Hosting:** Cloudflare Pages for static site deployment

### Integration Implementation

- **Resend API:** Newsletter subscription and notification emails
- **Google Photos:** Direct embedding via public share links
- **YouTube:** Iframe embedding of unlisted videos
- **Cloudflare Analytics:** Script-based integration for privacy-focused tracking

## Scalability Considerations

### Traffic Handling

- **Expected traffic:** Low to moderate (family and friends audience)
- **Scaling strategy:** Cloudflare's global CDN handles traffic automatically
- **Resource limits:** Cloudflare Pages free tier sufficient for expected usage
- **Performance degradation:** Graceful degradation for slow connections

### Content Scaling

- **Content volume:** Estimated 200-300 posts over 9 months + travel tips
- **Media storage:** External hosting prevents repository bloat
- **Search functionality:** Client-side tag filtering sufficient for content volume
- **Database needs:** Static file-based approach sufficient for project scope

## Multilingual Implementation

### Language Handling

- **URL structure:** File-based routing with `/sk/` prefix for Slovak content
- **Language switcher:** Header component with language toggle
- **Content organization:** Separate content collections per language
- **Fallback strategy:** English content shown if Slovak version unavailable

### Content Management

- **Translation workflow:** Separate markdown files for each language
- **Shared assets:** Media content shared between language versions
- **Navigation consistency:** Parallel navigation structure for both languages
- **SEO blocking:** Both language versions blocked from search engines

## Development Tools & Configuration

### Build Configuration

- **Astro config:** Optimized for static output with React integration
- **Tailwind config:** Custom design system with family brand colors
- **TypeScript config:** Strict type checking with path aliases
- **ESLint/Prettier:** Code formatting and quality standards

### Content Schemas

```typescript
// content.config.ts schemas
const posts = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.enum(["Johnny", "Simona", "Leo", "Matyas", "Arthur", "Simeon"]),
    date: z.date(),
    tags: z.array(z.string()),
    language: z.enum(["en", "sk"]),
    mainImage: z.string().optional(),
    googlePhotosAlbum: z.string().optional(),
    youtubeVideo: z.string().optional(),
  }),
});
```

### Environment Variables

- **RESEND_API_KEY:** For newsletter email functionality
- **GOOGLE_PHOTOS_ALBUM_ID:** For photo integration
- **CLOUDFLARE_ANALYTICS_TOKEN:** For analytics tracking
- **SITE_URL:** For canonical URLs and sharing
