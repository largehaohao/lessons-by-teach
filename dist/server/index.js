export default {
  async fetch(request, env) {
    const incomingUrl = new URL(request.url);
    const pathname = decodeURIComponent(incomingUrl.pathname);
    const assetPath = pathname === "/" ? "/index.html" : pathname;
    const assetUrl = new URL(incomingUrl);
    assetUrl.pathname = assetPath;
    return env.ASSETS.fetch(new Request(assetUrl, request));
  },
};
