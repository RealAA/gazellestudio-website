// circle.gazellestudio.ae: the Gazelle Circle app is retired. Pages redirect to SME Solutions for now; APIs are gone.
export default {
  fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith('/api/') || pathname.startsWith('/gazelle-circle/api/')) {
      return new Response('Gazelle Circle has been retired.', { status: 410, headers: { 'Cache-Control': 'no-store' } });
    }
    return Response.redirect('https://gazellestudio.ae/sme-solutions/', 302);
  },
};
