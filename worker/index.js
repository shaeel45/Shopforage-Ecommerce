export default {
  async fetch(request, env) {
    const requestUrl = new URL(request.url);

    if (requestUrl.pathname === "/api" || requestUrl.pathname.startsWith("/api/")) {
      const apiPath = requestUrl.pathname.replace(/^\/api(?=\/|$)/, "") || "/";
      const upstreamUrl = new URL(apiPath, env.API_ORIGIN);
      upstreamUrl.search = requestUrl.search;

      return fetch(new Request(upstreamUrl, request));
    }

    return env.ASSETS.fetch(request);
  },
};
