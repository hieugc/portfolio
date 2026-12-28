const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

export default {
  async fetch(request, env) {
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response('Method not allowed', {
        status: 405,
        headers: { Allow: 'GET, HEAD' },
      });
    }

    const url = new URL(request.url);
    const rewritten = new URL(request.url);
    if (url.pathname === '/cv/Pham-Minh-Hieu-CV-Portfolio.pdf') {
      rewritten.pathname = '/cv/Pham-Minh-Hieu-CV-VI.pdf';
    } else if (url.pathname === '/assets/cv-preview.png') {
      rewritten.pathname = '/assets/hieu.webp';
    }

    const assetResponse = await env.ASSETS.fetch(new Request(rewritten, request));
    if (assetResponse.status === 404) {
      return new Response(
        'Page not found. Return to https://portfolio.hieu-phamgc.workers.dev/',
        {
          status: 404,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        },
      );
    }

    const headers = new Headers(assetResponse.headers);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
      headers.set(k, v);
    }
    const targetPath = rewritten.pathname;
    if (targetPath === '/' || targetPath === '/index.html' || targetPath === '/styles.css' || targetPath === '/app.js') {
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    } else if (targetPath.startsWith('/assets/')) {
      headers.set('Cache-Control', 'public, max-age=86400, must-revalidate');
    } else if (targetPath === '/certificates/ielts-academic.pdf') {
      headers.set('Content-Disposition', 'inline; filename="ielts-academic.pdf"');
      headers.set('X-Robots-Tag', 'noindex, noarchive');
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    } else if (targetPath.startsWith('/cv/')) {
      headers.set('Content-Disposition', `attachment; filename="${targetPath.split('/').pop()}"`);
      headers.set('Cache-Control', 'public, max-age=3600, must-revalidate');
    }

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
