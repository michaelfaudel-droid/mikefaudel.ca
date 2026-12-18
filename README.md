# mikefaudel.ca

Portfolio site for Mike Faudel, a product designer focused on conversational AI. I moved it off Framer and rebuilt it as a hand-coded Astro site, working with Claude Code. I wanted to see how far a designer can take a production site with an AI coding agent, and to run my own work on a real design system rather than a style guide.

What's worth a look:

- **Enforced design tokens.** Every raw value lives in `src/styles/tokens.css`. Stylelint fails the build if a hex colour, px spacing or raw font size shows up anywhere else.
- **Semantic over primitive.** Components reference tokens like `--color-text-muted`, never `--gray-300`.
- **Component layers.** Generic primitives in `ui/`, portfolio-specific compositions in `patterns/`.
- **Living styleguide** at [/styleguide](https://www.mikefaudel.ca/styleguide), where every token and component gets a sample.
- **Content as data.** Each case study is one MDX file and appears across the site automatically.
- **Continuous deploy** to Cloudflare Workers on every push to `main`.

## Working on the site

New here, or back after a while? Read [SITE-GUIDE.md](https://github.com/michaelfaudel-droid/mikefaudel.ca/blob/main/SITE-GUIDE.md) first. It covers where everything lives (hosting, DNS, domain, Search Console), how to make common changes, and the design decisions already made.

## Commands

| Command            | What it does                                 |
| ------------------ | -------------------------------------------- |
| `npm run dev`      | Local dev server at http://localhost:4321    |
| `npm run build`    | Build the static site to `dist/`             |
| `npm run lint:css` | Check styles follow the design system        |
| `npm run check`    | Lint, then build (what CI should run)        |
| `npm run format`   | Format all files with Prettier               |

## Structure

```
src/
  styles/tokens.css        Design tokens: the only place raw values live
  styles/global.css        Base element styles
  components/ui/           Primitives: Button, Tag, Container, SectionHeading
  components/patterns/     Composed pieces: CaseStudyFeature, WorkStack, ExperienceCard
  layouts/BaseLayout.astro Page shell: head, header, footer
  content/work/*.mdx       One file per case study
  pages/                   Routes (URLs match the old Framer site)
  pages/styleguide.astro   Living styleguide at /styleguide (noindex)
```

## Design system rules

1. **Tokens first.** Colours, font sizes, spacing, radii and motion come from
   `src/styles/tokens.css`. Stylelint rejects hex/rgb colours, px spacing and raw
   font sizes anywhere else.
2. **Semantic over primitive.** Components use `--color-text-muted`, not
   `--gray-300`. Add a semantic token rather than reaching for a primitive.
3. **Reuse before you build.** Check `/styleguide` for an existing component first.
   New components go in `ui/` (generic) or `patterns/` (portfolio-specific).
4. **Document as you go.** Every new token or component gets a sample on
   `/styleguide`.

## Adding a case study

Create `src/content/work/<slug>.mdx` with this frontmatter. It appears at `/work/<slug>`
and in the case study stacks automatically:

```yaml
title: "Full page title"
cardTitle: "Shorter title for the card"
summary: "One or two sentences."
company: "Company"
role: "Product Designer"
duration: "2024 – 2025"
cover: "../../assets/work/<slug>/cover.png"
coverAlt: "What the cover image shows"
tint: "blue" # page header colour: blue | purple | green | brown | red
glow: "blue" # card glow: green | orange | blue
order: 5
featured: true # set false to hide it from the home page (still on /work)
stats:
  - { value: "90%", label: "Stat label" }
  - { value: "2x", label: "Another stat" }
```

## Hidden pages

`src/pages/_consulting.astro` is the Services page, kept but not published (Astro skips
files starting with `_`). To bring it back, rename it to `consulting.astro` and add
`{ href: "/consulting", label: "Services" }` to the links in `src/components/SiteHeader.astro`.

## Link-preview image

`public/og.jpg` is what LinkedIn, Slack and messages show when the site's main pages are
shared (case studies use their own cover). Its source is `scripts/og-image.html`. To
regenerate it after editing:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
  --allow-file-access-from-files --force-device-scale-factor=1 --window-size=1200,630 \
  --virtual-time-budget=3000 --screenshot="$PWD/og.png" "file://$PWD/scripts/og-image.html"
node -e "require('sharp')('og.png').jpeg({quality:88,mozjpeg:true}).toFile('public/og.jpg')" && rm og.png
```
