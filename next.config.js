/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  redirects: async () => {
    // Old project URLs no longer exist — send everything to the homepage.
    const legacy = [
      "/works",
      "/works/gissues",
      "/works/blackbird",
      "/works/black-bird-blog",
      "/works/louvre",
      "/works/louvre-meaux",
      "/works/prospero",
      "/works/stimuler",
    ];
    return [
      // The resume, GitHub profile and older listings still link to the
      // original Vercel URL — forward it to the canonical domain so there is
      // only one indexable copy of the site.
      ...["portfolio-bay-one-50.vercel.app", "www.astralbuild.dev"].map((value) => ({
        source: "/:path*",
        has: [{ type: "host", value }],
        destination: "https://astralbuild.dev/:path*",
        permanent: true,
      })),
      // Rampify was renamed Rampcut.
      { source: "/works/rampify", destination: "/works/rampcut", permanent: true },
      ...legacy.map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
    ];
  },
  headers: async () => {
    // next/image and the per-project colours use inline style attributes, so
    // style-src needs 'unsafe-inline'. script-src/connect-src allow
    // Vercel Speed Insights' known script + beacon hosts. form-action is
    // scoped to 'self' plus getform.io, which is where the contact form
    // actually posts (a plain HTML form submit, not fetch/XHR).
    // Builds use --webpack because Turbopack adds an inline script that this
    // policy blocks, which would leave every button on the site dead.
    const csp = [
      "default-src 'self'",
      "script-src 'self' https://va.vercel-scripts.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self'",
      "connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com",
      "form-action 'self' https://getform.io",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
