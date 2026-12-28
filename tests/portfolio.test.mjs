import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const pub = path.join(root, 'public');
const html = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(pub, 'styles.css'), 'utf8');
const appJs = fs.readFileSync(path.join(pub, 'app.js'), 'utf8');
const workerJs = fs.readFileSync(path.join(root, 'src', 'worker.js'), 'utf8');

function extractViKeys(source) {
  const match = source.match(/const vi = \{([\s\S]*?)\n\};/);
  assert.ok(match, 'vi dictionary must exist in app.js');
  const keys = new Set();
  for (const line of match[1].split('\n')) {
    const keyMatch = line.match(/^\s*([a-zA-Z0-9_]+)\s*:/);
    if (keyMatch) keys.add(keyMatch[1]);
  }
  return keys;
}

test('every data-i18n and data-i18n-aria key in HTML has a VI translation without unused keys', () => {
  const viKeys = extractViKeys(appJs);
  const htmlKeys = new Set();
  for (const m of html.matchAll(/data-i18n(?:-aria)?="([^"]+)"/g)) {
    htmlKeys.add(m[1]);
  }
  for (const k of htmlKeys) {
    assert.ok(viKeys.has(k), `Missing Vietnamese key "${k}" in app.js`);
  }
  for (const k of viKeys) {
    assert.ok(htmlKeys.has(k), `Unused Vietnamese key "${k}" in app.js`);
  }
});

test('all referenced local assets exist inside public/', () => {
  const expectedAssets = [
    'styles.css',
    'app.js',
    'favicon.svg',
    'assets/hieu.webp',
    'assets/docmind-showcase.mp4',
    'assets/docmind-showcase-poster.png',
    'cv/Pham-Minh-Hieu-CV-EN.pdf',
    'cv/Pham-Minh-Hieu-CV-VI.pdf',
  ];
  for (const rel of expectedAssets) {
    const p = path.join(pub, rel);
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 0, `Missing or empty public/${rel}`);
  }
});

test('navigation targets #projects and item 01 is open by default while 02-07 stay collapsed', () => {
  assert.match(html, /<nav[^>]*>[\s\S]*href="#projects"[^>]*><span data-i18n="navPersonal">Projects<\/span>/);
  const projectsBlock = html.slice(html.indexOf('id="projects"'), html.indexOf('id="recent-work"'));
  const detailsMatches = [...projectsBlock.matchAll(/<details\b([^>]*)>/g)];
  assert.equal(detailsMatches.length, 7, 'Expected 7 work/university project items');
  assert.ok(/\bopen\b/.test(detailsMatches[0][1]), 'Item 01 should be open by default');
  for (let i = 1; i < detailsMatches.length; i++) {
    assert.ok(!/\bopen\b/.test(detailsMatches[i][1]), `Item 0${i + 1} should remain closed by default`);
  }
});

test('Print/Save PDF button exports active CV PDF and external links open safely in new tab', () => {
  const printBtn = html.match(/<a[^>]*id="print-cv"[^>]*>/);
  assert.ok(printBtn, '#print-cv must be an anchor that downloads the CV PDF');
  assert.match(printBtn[0], /href="\/cv\/Pham-Minh-Hieu-CV-EN\.pdf"/);
  assert.match(printBtn[0], /download="Pham-Minh-Hieu-CV-EN\.pdf"/);

  const externalAnchors = [...html.matchAll(/<a\b[^>]*href="https:\/\/[^"]+"[^>]*>/g)].map((m) => m[0]);
  assert.equal(externalAnchors.length, 4, 'Expected 4 external https links (GitHub, LinkedIn, BusinessForge, DocMind-RAG)');
  for (const a of externalAnchors) {
    assert.match(a, /target="_blank"/, `External link missing target="_blank": ${a}`);
    assert.match(a, /rel="noopener noreferrer"/, `External link missing rel="noopener noreferrer": ${a}`);
  }
  assert.ok(!/href="#"/.test(html), 'Placeholder # href is not allowed');
});

test('UI regressions remain fixed in styles.css and synced copy matches GitHub/CV', () => {
  assert.match(css, /\.topbar\s*\{[\s\S]*background:\s*#ffffff/);
  assert.ok(!/\.languages\s*\{[^}]*overflow:\s*hidden/.test(css), '.languages must not clip focus-visible outlines');
  assert.match(css, /\.skills-list\s*>\s*div\s*\{[\s\S]*grid-template-columns:\s*270px\s+1fr/);
  const maxWidth400Block = css.slice(css.indexOf('@media screen and (max-width: 400px)'));
  assert.match(maxWidth400Block, /\.bf-detail table\s*\{[\s\S]*overflow-wrap:\s*normal/);
  assert.ok(!/\.bf-detail table\s*\{[^}]*overflow-wrap:\s*anywhere/.test(css), 'bf-detail table must not split short app names anywhere');
  assert.match(css, /\.bf-detail tbody th[\s\S]*white-space:\s*nowrap/);
  assert.match(html, /Enterprise Systems &amp; AI \(\.NET Core, React, TypeScript\)/);
  assert.match(html, /Software Engineer \(\.NET\) · Full-stack Developer/);
  assert.match(html, /https:\/\/github\.com\/hieugc\/businessforge/);
  assert.match(html, /https:\/\/github\.com\/hieugc\/docmind-rag/);
  assert.match(html, /Focused on clean architecture, database\/API performance, React\/TypeScript interfaces/);
  assert.ok(!/At Vũ Thảo, I built a React interface for configuring workflows/.test(html), 'Hero intro must not repeat Vũ Thảo workflow bullet');
  assert.match(appJs, /Tập trung vào Clean Architecture, tối ưu hiệu năng SQL\/API/);
  assert.match(html, /id="docmind-rag"/);
  assert.match(html, /<video[^>]+poster="\/assets\/docmind-showcase-poster\.png"/);
  assert.match(html, /src="\/assets\/docmind-showcase\.mp4"/);
  assert.ok(!/CAD Agent Platform/i.test(html), 'Removed CAD Agent Platform block must not appear in public/index.html');
  assert.match(html, /131 unit tests, 248 PostgreSQL integration tests, and 32 frontend contract checks/);
  assert.match(workerJs, /media-src 'self'/);
  assert.match(workerJs, /env\.ASSETS\.fetch/);
  assert.match(workerJs, /status:\s*405/);
  assert.match(workerJs, /status:\s*404/);
});

test('IELTS public copy is linked from education and both CVs', () => {
  const cert = '/certificates/ielts-academic.pdf';
  const url = 'https://portfolio.hieu-phamgc.workers.dev' + cert;
  const education = html.split('<section id="education"')[1].split('</section>')[0];
  assert.ok(education.includes('id="certificates"'));
  assert.ok(education.includes('href="' + cert + '" target="_blank" rel="noopener noreferrer"'));
  assert.ok(education.includes('data-i18n="ieltsCertificate"'));
  assert.equal(fs.readFileSync(path.join(pub, cert)).subarray(0, 5).toString(), '%PDF-');
  for (const lang of ['EN', 'VI']) {
    const pdf = fs.readFileSync(path.join(pub, 'cv', 'Pham-Minh-Hieu-CV-' + lang + '.pdf'));
    assert.ok(pdf.includes('/URI (' + url + ')') || pdf.includes('/URI(' + url + ')'), lang + ' certificate link missing');
  }
});

test('certificate opens inline, CVs still download', async () => {
  const { default: worker } = await import('../src/worker.js');
  const env = { ASSETS: { fetch: async () => new Response(null, {
    headers: { 'Content-Type': 'application/pdf' },
  }) } };
  for (const method of ['GET', 'HEAD']) {
    const base = 'https://portfolio.hieu-phamgc.workers.dev';
    const cert = await worker.fetch(new Request(base + '/certificates/ielts-academic.pdf', { method }), env);
    assert.equal(cert.status, 200);
    assert.equal(cert.headers.get('Content-Type'), 'application/pdf');
    assert.match(cert.headers.get('Content-Disposition'), /^inline;/);
    assert.match(cert.headers.get('X-Robots-Tag'), /noindex/);
    const cv = await worker.fetch(new Request(base + '/cv/Pham-Minh-Hieu-CV-VI.pdf', { method }), env);
    assert.match(cv.headers.get('Content-Disposition'), /^attachment;/);
  }
});
