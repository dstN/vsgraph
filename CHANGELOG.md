# Changelog

## [0.2.1] - 2026-12-03

### Security
- Next.js and eslint-config-next 16.2.9 → 16.4.6. 16.2.9 has several critical advisories (remote code execution in the image optimization API, `use cache` and `next/og`). The static export does not run any of that on the server, but the build does, and the old version should not come back if the site ever runs as a Node app again.
- `npm audit fix` for baseline-browser-mapping (moderate, build only). `npm audit` reports 0 vulnerabilities.

### Changed
- Next 16.4 no longer writes the per-segment prefetch files (`__next.*.txt`) into the export; the HTML pages and `.htaccess` are unchanged.

## [0.2.0] - 2026-12-01

### Changed
- VSGraph is a static site now. `next build` exports plain HTML, JS and CSS to `out/`, and the web server delivers it without a Node process. The Node app kept going down: Passenger stops it after a few idle minutes and sometimes did not start it again, which answered every request with 500 until a manual restart.
- The contact form posts to the shared mail script on contact.yinside.de, like lawnetz.de, instead of the `/api/contact` route. The privacy policy says so in section 4.
- The security headers moved from `next.config.ts` to `public/.htaccess`, with `connect-src` extended to contact.yinside.de.
- The deploy uploads `out/` and swaps it in; no restart, no logging wrapper. It goes into `public/` of the app directory, the Document Root the Node app already had, so nothing changes in Plesk except switching Node.js off.

### Removed
- `/api/contact` and the nodemailer dependency. As a side effect, name and message no longer go unescaped into an HTML mail.
- `plesk_entry.js` and `deploy/server.js`.

## [0.1.2] - 2026-11-23

### Fixed
- Every deploy deleted the live app directory before uploading the new build, so the site answered with 500 for the length of the upload. The build is now uploaded next to the live app and swapped in afterwards; the previous release stays as `<app dir>.prev`.
- `/icon` and `/apple-icon` ran in the edge runtime and were rendered again on every page view. They are generated once at build time now.

### Added
- `server.js` is now a small wrapper around Next's standalone server. It writes start, shutdown (with exit code or signal), uncaught errors and memory use every 10 minutes to `vsgraph-logs/app.log` next to the app directory, so an outage leaves a trace. It logs no request data and no IP addresses.

## [0.1.1] - 2026-11-23

### Changed
- Page title, description, hero line and the method notes in the charts use commas and colons instead of dashes, and the comparison placeholder just says it is loading.
- The theme toggle is labelled in German ("Zum dunklen Design wechseln") instead of "Dark Mode".

### Fixed
- The note on the 2005 change closed "Ausländisch" with a straight quote; it uses the German closing quote now.
