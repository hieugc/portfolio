# Portfolio — Phạm Minh Hiếu

Bilingual engineering portfolio (`EN` / `VI`) served on **Cloudflare Workers Static Assets** at [portfolio.hieu-phamgc.workers.dev](https://portfolio.hieu-phamgc.workers.dev/).

## Structure

- `public/index.html` — Semantic bilingual markup, CV links, work projects (`01` open by default), and GitHub-synced personal projects (`BusinessForge`, `DocMind-RAG`).
- `public/styles.css` — Responsive layout, solid white sticky header, non-wrapping skill labels and mobile tables, and `@media print` fallback.
- `public/app.js` — `EN` / `VI` language switcher (`?lang=en|vi`, `localStorage`), CV download & `Print / Save PDF` sync, mobile drawer menu, and section scroll-spy.
- `public/_headers` — CSP, security headers, cache policy, and CV PDF `Content-Disposition` headers.
- `src/worker.js` & `wrangler.jsonc` — Cloudflare Workers Static Assets handler with `405` / `404` handling and legacy asset aliases.
- `tests/portfolio.test.mjs` — Contract tests for i18n parity, links, assets, and CSS regression guards.
- `scripts/generate_cv.py` — ReportLab generator producing the aligned 2-page EN & VI CV PDFs in `public/cv/`.

## Verify

```bash
npm test
```
