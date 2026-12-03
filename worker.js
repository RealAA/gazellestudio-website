// Serves the static site from ./site. Gazelle Circle is offline for now: its page and every old app path
// redirect (temporarily) to SME Solutions, and old app APIs (including wallet updates) are gone.
const LOCKED_TO = '/sme-solutions/';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/gazelle-circle/api/')) {
      return new Response('Gazelle Circle has been retired.', { status: 410, headers: { 'Cache-Control': 'no-store' } });
    }
    return Response.redirect(new URL(LOCKED_TO, url.origin).href, 302);
  },
};
