export default {
  async fetch(request, env) {
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response('Method not allowed', {
        status: 405,
        headers: { Allow: 'GET, HEAD' },
      });
    }

    const url = new URL(request.url);
    if (url.pathname === '/cv/Pham-Minh-Hieu-CV-Portfolio.pdf') {
      url.pathname = '/cv/Pham-Minh-Hieu-CV-VI.pdf';
      return env.ASSETS.fetch(new Request(url, request));
    }
    if (url.pathname === '/assets/cv-preview.png') {
      url.pathname = '/assets/hieu.webp';
      return env.ASSETS.fetch(new Request(url, request));
    }

    const assetResponse = await env.ASSETS.fetch(request);
    if (assetResponse.status !== 404) {
      return assetResponse;
    }

    return new Response(
      'Page not found. Return to https://portfolio.hieu-phamgc.workers.dev/',
      {
        status: 404,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      },
    );
  },
};
