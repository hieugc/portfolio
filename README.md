# Portfolio — Phạm Minh Hiếu

Bilingual engineering portfolio (`EN` / `VI`) served on **Cloudflare Workers Static Assets** at [portfolio.hieu-phamgc.workers.dev](https://portfolio.hieu-phamgc.workers.dev/).

## Structure

- `public/index.html` — Semantic bilingual markup, CV links, work projects (`01` open by default), and GitHub-synced personal projects (`BusinessForge`, `DocMind-RAG`).
- `public/styles.css` — Responsive layout, solid white sticky header, non-wrapping skill labels and mobile tables, and `@media print` fallback.
- `public/app.js` — `EN` / `VI` language switcher (`?lang=en|vi`, `localStorage`), CV download & `Print / Save PDF` sync, mobile drawer menu, and section scroll-spy.
- `public/_headers` — CSP, security headers, cache policy, and CV PDF `Content-Disposition` headers.
- `src/worker.js` & `wrangler.jsonc` — Cloudflare Workers Static Assets handler with `405` / `404` handling and legacy asset aliases.
- `tests/portfolio.test.mjs` — Contract tests for i18n parity, links, assets, and CSS regression guards.
- `scripts/generate_cv.py` — ReportLab generator producing two-page EN/VI drafts outside the published `public/cv/` directory.

## Verify

```bash
npm test
```

## CV generation and release

The published PDFs in `public/cv/` are the approved release artifacts. The generator writes drafts to `build/cv-drafts/` by default; it never publishes or copies into a parent project folder.

```bash
python scripts/generate_cv.py --language en
python scripts/generate_cv.py --language vi
```

Use `pdftotext -layout` to compare each draft with its approved PDF, inspect both pages, and verify the certificate link. Copy only the reviewed language PDF into `public/cv/` when explicitly publishing an approved revision. Do not regenerate PDFs just to deploy an already approved release. Portfolio project descriptions are independent from the CV copy. After deployment, verify both live PDF downloads against the intended Git artifacts.
