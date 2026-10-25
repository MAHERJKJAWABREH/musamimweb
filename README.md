# musamimweb — Web Designer in Istanbul

A refined, multi-page portfolio site for a web designer based in Istanbul, Turkey — showcasing eight complete demo websites for restaurants, furniture stores, supermarkets, fashion, healthcare, real estate, technology, and finance.

Typography: **Instrument Serif** (display) paired with **Inter** (interface).

## Pages

| File | Description |
|------|-------------|
| `index.html` | Home — hero, industries, featured projects, services, process, testimonials, live demo showcase, CTA |
| `services.html` | Services — service breakdown, industry solutions, tech stack, pricing packages |
| `portfolio.html` | Portfolio — filterable project grid with search, load more, and live-site preview modals |
| `about.html` | About — mission, stats, team, values, company timeline |
| `contact.html` | Contact — validated enquiry form with success state + FAQ accordion |

## Live demo websites

`demos/` contains **eight complete, self-contained websites** — one per industry. Each one has its own
brand identity, type pairing, colour palette, responsive layout, and working interactions (reservations,
cart counters, filters, accordions, form states).

| File | Brand | Industry |
|------|-------|----------|
| `demos/restaurant.html` | Saffron & Smoke | Restaurant |
| `demos/furniture.html` | Nordhaus Living | Furniture |
| `demos/supermarket.html` | FreshCart Market | Supermarket |
| `demos/fashion.html` | Atelier Muse | Fashion |
| `demos/healthcare.html` | Vitalis Care | Healthcare |
| `demos/real-estate.html` | Skyline Estates | Real estate |
| `demos/technology.html` | Orbit Analytics | Technology / SaaS |
| `demos/finance.html` | Meridian Capital | Finance |

They are reachable in three ways:

1. **Home → Live Demos** grid (browser windows that open the real site)
2. **Home → featured project cards** (open the matching demo)
3. **Portfolio → any project** (modal loads the live site in an embedded browser frame, plus an
   "Open Full Website" link)

Each demo has a slim top bar linking back to the portfolio, so previewing is never a dead end.

## Files

- `styles.css` — all styling (dark theme, gradient accents, responsive grid, animations)
- `script.js` — all data and interactivity (no build step, no dependencies)
- `demos/*.html` — standalone demo websites (inline CSS + JS, no shared dependencies)

## Features

- **Portfolio filtering** by industry (restaurants, furniture, supermarkets, fashion, healthcare, real estate, technology, finance)
- **Live search** across project titles, descriptions, clients, and tech
- **Load more** pagination on the portfolio grid
- **Embedded live website preview** inside the project modal (iframe) with a full-site link
- **Eight complete demo websites** built as real, browsable sites
- **URL filter support** — `portfolio.html?filter=restaurant` opens pre-filtered
- **Contact form validation** (required fields, email format, phone, message length) + success screen
- **Testimonials carousel** with autoplay, dots, and prev/next controls
- **Animated counters** and **scroll-reveal** effects
- **Canvas particle** hero background
- **Accessible** — keyboard-navigable cards, ARIA attributes, reduced-motion support
- Fully **responsive** from mobile to desktop

## Run it

Just open `index.html` in your browser — no installation, build step, or server required.

For a local server instead:

```bash
npx serve .
# or
npx http-server .
```

## Logo & brand assets

| File | Use |
|------|-----|
| `assets/logo-mark.png` | Emblem on a white tile — navbar + footer (square, 256×256) |
| `assets/logo-source.jpg` | Original artwork supplied by the client (1248×1248) |
| `assets/logo-full.png` | Full lockup — emblem + name + tagline (social, print, invoices) |
| `assets/favicon.png` · `assets/apple-touch-icon.png` | Browser / iOS icons |

To swap the logo later, replace `assets/logo-mark.png` with another **square** image — every page picks it up automatically.

## Deploy (Cloudflare Workers / static assets)

This repo is ready for `npx wrangler deploy`. There is **no build step** — the HTML/CSS/JS at the repo root is the output.

| File | Purpose |
|------|---------|
| `wrangler.jsonc` | Tells Wrangler to serve the repo root as static assets (`assets.directory: "./"`) |
| `.assetsignore` | Keeps tooling files (`README.md`, `wrangler.jsonc`, `.git`, `.wrangler`, …) out of the public site |
| `.gitignore` | Ignores local `.wrangler/` and `.tmpout/` folders |

Routing is set to `html_handling: "auto-trailing-slash"`, so:

- `/` → serves `index.html`
- `/portfolio.html` → 307 → `/portfolio` (served from `portfolio.html`)
- `/demos/restaurant.html` → 307 → `/demos/restaurant`
- missing pages → plain `404`

Deploy from the repo root:

```bash
npx wrangler deploy
```

For a Cloudflare **Workers Build**, set the deploy command to `npx wrangler deploy` and leave the build command empty. For **Cloudflare Pages**, use build output directory `/` (or none) and the framework preset **None**.

> Note: `.assetsignore` also excludes `README.md`, so the docs are not publicly served.

## Custom domain — musamimweb.com

The site is built to live at **https://musamimweb.com**. Canonical URLs, `og:` social tags, `robots.txt` and `sitemap.xml` already point at that domain, so nothing else needs editing.

**Attach the domain to the Worker (Cloudflare dashboard):**

1. **Workers & Pages** → **musamimweb** → **Settings** → **Domains & Routes**.
2. **Add** → **Custom domain** → type `musamimweb.com` → **Add domain**.
3. Repeat for `www.musamimweb.com` if you want the `www` version served too.
4. Cloudflare creates the DNS record and issues the certificate — usually 1–5 minutes.

**If it says the record already exists:** open the zone → **DNS** → **Records** and delete the stale `A` records for `@` (they currently point at `188.114.96.7` / `188.114.97.7`) → then add the custom domain again.

**Recommended:** redirect `www` to the apex so both hostnames don't serve duplicate content — **Rules** → **Redirect rules** → *if hostname equals* `www.musamimweb.com` → *dynamic redirect* to `concat("https://musamimweb.com", http.request.uri.path)` → **301**.

Once attached, every `npx wrangler deploy` keeps updating the same site — the custom domain stays attached. No application-level redirect is needed because the Worker is served at both the apex and `www`.

## Customizing

All content lives in plain objects at the top of `script.js`:

- `INDUSTRIES`, `PROJECTS`, `SERVICES`, `PROCESS_STEPS`
- `TESTIMONIALS`, `TEAM`, `VALUES`, `TIMELINE`, `FAQS`

Colors, spacing, and typography are defined as CSS variables in `:root` at the top of `styles.css`.
