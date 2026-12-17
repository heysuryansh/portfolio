# Suryansh Srivastava, portfolio

Senior Visual Designer and Design Engineer. This repo is the source of my portfolio site: a static site with four case studies.

## Case studies

1. [Raven Design System](work/raven-design-system.html): one visual language for four safety products (design system).
2. [Near-miss reporting](work/near-miss-reporting.html): a reporting flow for plant floors, built on the same system.
3. [Raven Copilot](work/raven-copilot.html): answers from a plant's own documents, with the page beside every claim.
4. [Studio](work/studio.html): a desktop and phone app for my two open-source video agents, [product-studio](https://github.com/heysuryansh/product-studio) and [reel-maker](https://github.com/heysuryansh/reel-maker).

Also on [Behance](https://www.behance.net/SuryanshSrivastava).

## About the content

Client names, plants and data in the case studies are mock. No Raven source code or client data is in this repo. Outcomes are marked "Shipped, not yet measured" where nothing was measured.

## How the three stay in sync

This repo is the master copy. The website and Behance follow it.

1. Change a case study here first (the pages in `work/`, images in `media/`, Behance copy in `behance/`).
2. The website on Vercel rebuilds from this repo on every push to `main`.
3. For Behance, render fresh image modules with `tools/behance.js` (needs Node and Puppeteer), then update the post with the copy in `behance/<project>.md`.

## Run it

Plain HTML, no build step. Open `index.html`, or serve the folder:

```
python3 -m http.server 8000
```

Deploys as a static site on Vercel with the default settings.

Built with AI-assisted development.
