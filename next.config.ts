import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML/CSS/JS to out/, which the web server delivers
// directly. There is no Node process on the server, so nothing for Passenger to start.
// The security headers live in public/.htaccess, because headers() does not apply to an export.
const nextConfig: NextConfig = {
  output: "export",
  // /kontakt/ -> kontakt/index.html, which Apache and nginx serve without rewrite rules.
  trailingSlash: true,
};

export default nextConfig;
