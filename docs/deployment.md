# Static deployment

Run `npm ci` and `npm run build` with Node.js 22 or newer. Publish the contents of `out/` to your static host. The site uses trailing slashes so routes such as `/work/finora/` resolve to their exported `index.html`. Configure the host to serve `404.html` for missing routes.

For Vercel, import the source project, use `npm run build` as the build command, and set the output directory to `out`. To set canonical and social URLs, define `NEXT_PUBLIC_SITE_URL` at build time. Set `INDEX_SITE=true` to allow indexing. Both settings are optional.
