/* Runs automatically after `npm run build`.
   Turns the single-page build into crawler-friendly output, without changing the app:
   - build/<route>/index.html for every route (own <title>, description, canonical,
     Open Graph, JSON-LD schema, and a <noscript> copy of the page's key content + links)
   - sitemap.xml, robots.txt and llms.txt generated from the same route data            */
const fs = require("fs");
const path = require("path");
try { require("dotenv").config({ path: path.join(__dirname, "..", ".env") }); } catch (e) { /* optional */ }

const routes = require("../src/seo/routes.json");
const faqs = require("../src/seo/faqs.json");
const { DEFAULT_SITE, clean, abs, orgGraph, pageGraph, toJson } = require("../src/seo/schema.js");

const SITE = clean(process.env.REACT_APP_SITE_URL || DEFAULT_SITE);
const BUILD = path.join(__dirname, "..", "build");
const template = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const media = fs.existsSync(path.join(BUILD, "static", "media")) ? fs.readdirSync(path.join(BUILD, "static", "media")) : [];
const pick = (re) => media.find((f) => re.test(f));
const preload = (keys) => keys
  .map((k) => pick(new RegExp("^" + k + "\\..*\\.woff2$")))
  .filter(Boolean)
  .map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/static/media/${f}"/>`)
  .join("");
// Refreshed pages (Home, Oil & Gas) use Space Grotesk/Inter; the other pages use Syne/DM Sans.
const PRELOAD_MODERN = preload(["space-grotesk-latin-700-normal", "inter-latin-400-normal"]);
const PRELOAD_LEGACY = preload(["space-grotesk-latin-700-normal", "syne-latin-700-normal", "syne-latin-800-normal", "dm-sans-latin-400-normal"]);

function noscript(route) {
  const links = routes.filter((r) => r.sitemap !== false)
    .map((r) => `<li><a href="${r.path}">${esc(r.crumb)}</a></li>`).join("");
  const qa = (faqs[route.faq] || []).map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<noscript><header><a href="/">Inovaantage</a></header><main><h1>${esc(route.h1 || route.crumb)}</h1><p>${esc(route.description)}</p>${qa ? "<h2>Frequently Asked Questions</h2>" + qa : ""}<p>Email <a href="mailto:info@inovaantage.com">info@inovaantage.com</a> or call +1 720 263 9280.</p><nav aria-label="Site"><ul>${links}</ul></nav></main></noscript>`;
}

function render(route) {
  const url = abs(SITE, route.canonical || route.path);
  const head = [
    `<link rel="canonical" href="${url}"/>`,
    `<meta property="og:title" content="${esc(route.title)}"/>`,
    `<meta property="og:description" content="${esc(route.description)}"/>`,
    `<meta property="og:url" content="${url}"/>`,
    `<meta property="og:image" content="${SITE}/og-image.png"/>`,
    `<meta name="twitter:title" content="${esc(route.title)}"/>`,
    `<meta name="twitter:description" content="${esc(route.description)}"/>`,
    `<meta name="twitter:image" content="${SITE}/og-image.png"/>`,
    route.canonical && route.canonical !== route.path ? `<meta name="robots" content="noindex,follow"/>` : "",
    route.id === "home" || route.id === "industry-oilgas" ? PRELOAD_MODERN : PRELOAD_LEGACY,
    `<script type="application/ld+json" id="ld-org">${toJson(orgGraph(SITE))}</script>`,
    `<script type="application/ld+json" id="ld-page">${toJson(pageGraph(SITE, route, route.faq ? faqs[route.faq] : null))}</script>`,
  ].join("");
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(route.description)}"/>`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, noscript(route))
    .replace("</head>", head + "</head>");
  return html;
}

let written = 0;
for (const route of routes) {
  const html = render(route);
  if (route.path === "/") fs.writeFileSync(path.join(BUILD, "index.html"), html);
  else { const dir = path.join(BUILD, route.path); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, "index.html"), html); }
  written++;
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = routes.filter((r) => r.sitemap !== false)
  .map((r) => `  <url><loc>${abs(SITE, r.path)}</loc><lastmod>${today}</lastmod><priority>${r.priority || "0.5"}</priority></url>`).join("\n");
fs.writeFileSync(path.join(BUILD, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

// robots.txt
fs.writeFileSync(path.join(BUILD, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

// llms.txt (https://llmstxt.org)
const link = (r) => `- [${r.crumb}](${abs(SITE, r.path)}): ${r.description}`;
const group = (prefix) => routes.filter((r) => r.id.startsWith(prefix) && r.sitemap !== false).map(link).join("\n");
const llms = `# Inovaantage

> Inovaantage provides IT and geospatial solutions for utilities, telecom and infrastructure organisations worldwide: GIS and Esri Utility Network migration, geospatial data management, field force management, outage management and managed services. Authorized Esri GIS solutions partner, ISO 27001 certified and GDPR compliant.

## Products
${group("product-")}

## Services
${group("service-")}

## Industries
${group("industry-")}

## Company
${["about", "partners-clients", "careers", "csr", "contact", "blogs", "gallery"].map((id) => link(routes.find((r) => r.id === id))).join("\n")}

## Contact
- Email: info@inovaantage.com
- Phone: +1 720 263 9280
- Offices: United States, United Kingdom, Singapore, India, Malaysia, Australia (teams also in the Philippines)
`;
fs.writeFileSync(path.join(BUILD, "llms.txt"), llms);

console.log(`[postbuild] ${written} route pages, sitemap.xml, robots.txt, llms.txt written (site: ${SITE})`);
