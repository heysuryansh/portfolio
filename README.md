# Suryansh Srivastava · Portfolio

**Senior Visual Designer & Design Engineer**

The source repository for [heysuryansh.vercel.app](https://heysuryansh.vercel.app), a portfolio of visual design, digital products, design systems and work brought into production.

**[View the portfolio](https://heysuryansh.vercel.app/) · [Résumé](https://heysuryansh.vercel.app/resume) · [Behance](https://www.behance.net/SuryanshSrivastava) · [Contact](mailto:heysuryansh@gmail.com)**

## Selected work

1. [Raven Copilot](work/raven-copilot.html) · Answers from industrial documents, with the source page beside every claim.
2. [Raven Design System](work/raven-design-system.html) · The design system for AI agents and humans, behind four Raven products.
3. [Near-miss reporting](work/near-miss-reporting.html) · A reporting experience for plant floors, across desktop and mobile.
4. [Valuater](work/valuater.html) · A camera-first web app that names a collectible or artwork and estimates its value.
5. [ESS](work/ess.html) · A plant worker's idea, followed from submission to closure.
6. [Studio](work/studio.html) · A desktop and phone experience for two working video agents.

The portfolio also documents [Coolcom](work/coolcom-design-system.html), a brand from 2019 turned into a [design system](coolcom.html) anyone can use, [BhūmiCheck](work/bhumicheck.html), [Design Inspire](work/design-inspire.html) and [FlexCloud](work/flexcloud.html).

## About the work

I bring a visual communication background to digital products: typography, colour, hierarchy, interaction and motion, supported by design systems and front-end implementation.

At Raven, I built a React and MUI design system now used across four products, with Storybook documentation and Playwright screenshot checks. Earlier, I worked as a Senior Visual Designer at ValueLabs on products and brand-led digital experiences.

Client names, plant names and data in the Raven case studies are mock. No Raven source code or client data is included. Outcomes are labelled as shipped but not yet measured wherever verified impact data is unavailable.

## How this repository works

This repository is the master copy. The personal website deploys from `main` through the personal Vercel project. Behance follows the website and remains a separately published presentation.

1. Update case studies in `work/`, images in `media/` and Behance copy in `behance/`.
2. Review the local site before merging changes to `main`.
3. The personal Vercel project rebuilds from `main` on push.
4. For Behance, render image modules with `tools/behance.js` (Node and Puppeteer required), then publish the approved post.

## Run locally

Plain HTML, no build step:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

Built with AI-assisted development.
