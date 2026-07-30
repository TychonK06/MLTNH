// Cloudflare Pages runs this before every file in the site, including photos
// and videos. Keep the real password in Cloudflare as the encrypted
// SITE_PASSWORD secret; never put it in this repository.
export async function onRequest(context) {
  const authorization = context.request.headers.get("Authorization");
  const expectedPassword = context.env.SITE_PASSWORD;

  if (expectedPassword && authorization?.startsWith("Basic ")) {
    try {
      const credentials = atob(authorization.slice(6));
      const separator = credentials.indexOf(":");
      const password = separator === -1 ? "" : credentials.slice(separator + 1);

      if (password === expectedPassword) {
        return context.next();
      }
    } catch {
      // A malformed Authorization header should show the normal password prompt.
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
}
