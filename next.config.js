const production = process.env.VERCEL_ENV === "production";
const routes = {
  "/property-audit": "/property-strategy",
  "/system-plan": "/property-strategy",
  "/services": "/property-strategy",
  "/services/consulting": "/property-strategy",
  "/why-it-matters": "/property-strategy",
  "/execution": "/property-strategy#implementation",
  "/services/execution": "/property-strategy#implementation",
  "/services/implementation": "/property-strategy#implementation",
  "/capture/property-audit/thank-you": "/contact",
  "/capture/:old(property-audit|system-plan|consulting|implementation|execution)":
    "/contact",
};
module.exports = {
  devIndicators: false,
  poweredByHeader: false,
  experimental: { cpus: 2 },
  async redirects() {
    return Object.entries(routes).map(([source, destination]) => ({
      source,
      destination,
      permanent: production,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          ...(production
            ? []
            : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
        ],
      },
    ];
  },
};
