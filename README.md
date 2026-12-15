# Qilin Huang — academic website

A static Astro + TypeScript academic website, with independent Markdown files for papers, reusable components, and custom responsive CSS. No backend or paid services. Source content was imported from Qilin's original Google Site; review all public files before publishing.

## Run locally

Install Node.js 24 LTS, then in this folder:

```sh
npm ci
npm run dev
```

Open http://localhost:4321. Stop the server with Ctrl+C.

```sh
npm run check
npm run build
npm run preview
```

The production output is `dist/`. No publication is performed by these commands. Dependencies are pinned by `package-lock.json`.

## Update content

- Biography, affiliations, email, photo, CV and academic profile links: `src/data/profile.ts`.
- Teaching: `src/data/teaching.ts`. Empty the array to hide Teaching from navigation.
- Working papers / work in progress: `src/content/research/*.md`.
- Publications: `src/content/publications/*.md`.
- Visual design: `src/styles/global.css`.
- Drafts in a public repository are visible in source even if hidden on the site. Keep unpublished material outside Git.

Each paper contains a YAML-compatible JSON frontmatter block and an optional Markdown abstract below it. You can use ordinary YAML instead. Copy an existing file and give it a unique filename; the filename becomes the research anchor. Set `order` to control ordering within each category. `draft: true` keeps a paper off the public site. The homepage omits selected work.

Example:

```yaml
---
title: "Exact paper title"
order: 1
category: Working Papers
authors:
  - name: Coauthor Name
    url: https://their-verified-homepage.example
status: "R&R"
journal: "Journal name"
summary: "A verified one- or two-sentence summary."
links:
  - label: PDF
    url: files/papers/manuscript.pdf
  - label: Slides
    url: files/papers/slides.pdf
presentations:
  - name: "Conference 2027"
    scheduled: true
updated: "December 2026"
featured: false
draft: true
---

Full verified abstract goes here.
```

Replace all example values with real information before setting `draft: false`. Supported link labels include PDF, SSRN, DOI, Publication and Slides. Local paths omit a leading slash and automatically receive the deployment base path. Author homepage links must be absolute URLs. Optional fields include `year`, `grants`, `awards`, and `findings` (arrays of text). Status and journal are separate fields; an R&R status receives a subtle visual emphasis.

## CV and academic profiles

Put your actual CV at `public/files/cv/qilin-huang-cv.pdf`; set `cv: 'files/cv/qilin-huang-cv.pdf'` in `profile.ts`. This enables the homepage CV button. Replace the file to update it. Add verified profiles to `links`, e.g. `{label: 'Google Scholar', url: 'YOUR_ACTUAL_URL'}`. These appear on the homepage and in Person structured data. No missing links are shown.

## Research figures

Place actual PNG, SVG, WebP or JPEG figures in `public/images/research/`. Add to a paper's frontmatter:

```yaml
figures:
  - src: images/research/paper/figure-1.webp
    alt: "Describe the chart and its important empirical pattern."
    caption: "Exact figure caption and any necessary source attribution."
```

The gallery appears only when figures exist. It supports previous/next buttons, a figure counter, left/right keyboard navigation, touch swipes, and an enlarged modal. Escape closes the modal and browser focus returns to the trigger. Use meaningful alternative text and legible exports. Do not use mock empirical figures. Images are referenced directly; optimize files before adding them.

## Enable the future Job Market Paper

After choosing a paper, set `jobMarketPaper: true` on that paper and `enableJobMarketPaper: true` in `profile.ts`. Only mark one paper. The feature appears on Home and Research, with the same abstract, figures, manuscript/slides links, presentations and optional `findings`. Both switches are off initially.

## GitHub Pages — after approval

1. Create or select your GitHub repository and push this code to its `main` branch.
2. In Settings → Pages, set Source to GitHub Actions.
3. Review the local site, public files, and the workflow in `.github/workflows/deploy.yml`.
4. When you approve publication, set the repository Actions variable `ENABLE_PAGES_DEPLOY` to `true` under Settings → Secrets and variables → Actions → Variables.
5. Run the workflow manually, or push to `main`. The first push checks the source. The Pages build and deployment run only after the opt-in variable is enabled. Subsequent main-branch pushes automatically deploy.

The workflow reads `origin` and `base_path` from `actions/configure-pages`, so both `username.github.io` and `username.github.io/repository/` work without changing links. For a custom domain, configure the domain and DNS in GitHub Pages settings, enable HTTPS, then rerun the workflow. Do not purchase or register a domain as part of local setup. GitHub's configured domain becomes the canonical origin for metadata, sitemap, robots.txt, and Person JSON-LD.

To simulate a project path in PowerShell:

```powershell
$env:SITE_URL = 'https://your-username.github.io'
$env:BASE_PATH = '/academic-website'
npm run build
npm run preview
```

Clear the variables afterward with `Remove-Item Env:SITE_URL, Env:BASE_PATH`. A local default deliberately uses localhost instead of an invented live URL.

## Accessibility and performance

Semantic page landmarks, a skip link, visible keyboard focus, native expandable abstracts, responsive layouts, descriptive portrait text, and native modal focus handling are included. The portrait is locally hosted as a compressed WebP. Fonts currently load from Google Fonts with system fallbacks; the site remains usable if that request fails. No analytics or tracking scripts are installed. The only client JavaScript is the optional figure-gallery component.

## Double-click preview on Windows

Open `offline/index.html` directly in a browser. Keep the offline folder together. After editing, run `npm run build` with the default local base, then `npm run offline` to refresh this copy. External websites and videos still require internet access.
