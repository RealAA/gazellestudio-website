// Serves the static site from ./site. The Gazelle Circle app is retired: /gazelle-circle/ is the public service page,
// old app pages (sign-in, dashboards, member cards) redirect to it, and old app APIs (including wallet updates) are gone.
const SERVICE_PAGE = '/gazelle-circle/';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (['/gazelle-circle', '/gazelle-circle/', '/gazelle-circle/index.html'].includes(url.pathname)) {
      return env.ASSETS.fetch(request);
    }
    if (url.pathname.startsWith('/gazelle-circle/api/')) {
      return new Response('Gazelle Circle has been retired.', { status: 410, headers: { 'Cache-Control': 'no-store' } });
    }
    return Response.redirect(new URL(SERVICE_PAGE, url.origin).href, 301);
  },
};
