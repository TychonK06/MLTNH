// Cloudflare runs this before it serves any website file, including photos
// and videos. The password stays in Cloudflare as the encrypted
// SITE_PASSWORD secret and is never saved in this repository.
export default {
  async fetch(request, env) {
    const authorization = request.headers.get("Authorization");
    const expectedPassword = env.SITE_PASSWORD;

    if (expectedPassword && authorization?.startsWith("Basic ")) {
      try {
        const credentials = atob(authorization.slice(6));
        const separator = credentials.indexOf(":");
        const password = separator === -1 ? "" : credentials.slice(separator + 1);

        if (password === expectedPassword) {
          return env.ASSETS.fetch(request);
        }
      } catch {
        // Invalid credentials should show the normal password prompt.
      }
    }

    return new Response("This website is private.", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="A private surprise"',
        "Cache-Control": "no-store",
        "Content-Type": "text/plain; charset=UTF-8",
      },
    });
  },
};
