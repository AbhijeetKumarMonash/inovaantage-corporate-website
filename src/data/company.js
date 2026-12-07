/* Single source of truth for company facts that appear on more than one page.
   Everything here was moved out of AboutPage.jsx / HomePage.jsx unchanged so the About page,
   Home page and the Company pages (Partners & Clients, Careers, CSR) cannot drift apart.
   Do not add facts here that are not already approved for the public website. */

// Core values (About page, Careers page)
export const coreValues = [
  { icon: "🔍", title: "Curiosity Delivers Growth",  text: "We are endlessly curious — asking questions is the surest way to growth. We never stop looking for better ways to do things. Innovation and continuous learning are part of our corporate DNA." },
  { icon: "⚖️", title: "Integrity is Life",          text: "We take the standards we set very seriously. We are fully committed to being honest with prospects, clients, employees, authorities and all other stakeholders. Everything we do is fair, transparent, and ethical." },
  { icon: "🤝", title: "Relationships Win",          text: "We invest deeply in the relationships we build — with clients, partners, and our people. We believe long-term trust and collaboration are the foundations of lasting business success." },
  { icon: "🎯", title: "Obsess Over Results",        text: "We are relentlessly focused on delivering measurable outcomes. Our success lies in what we actually achieve for our clients, not what we promise on a slide deck." },
  { icon: "⚙️", title: "Processes Empower",         text: "We know that disciplined, well-designed processes are what allow teams to scale, innovate, and deliver reliably — especially in mission-critical environments where failure is not an option." },
];

// Countries where Inovaantage currently operates (About page, Careers page)
export const operatingCountries = ["🇬🇧 United Kingdom", "🇦🇺 Australia", "🇮🇳 India", "🇸🇬 Singapore", "🇲🇾 Malaysia", "🇺🇸 United States"];

// Certifications & partner status (About page, Partners & Clients page)
export const certifications = [
  { icon: "🏆", title: "ISO 27001",      sub: "Information Security Management" },
  { icon: "🛡️", title: "GDPR Compliant", sub: "Data Protection & Privacy" },
  { icon: "⭐", title: "ESRI Partner",   sub: "Authorized GIS Solutions Partner" },
];

// Organisations whose logos are shown on the website. Logo files live in /public/partners.
// Names are the ones the home page already used for the logo alt text.
export const clientOrganisations = [
  { slug: "allo",              name: "Allo" },
  { slug: "bristol-water",     name: "Bristol Water" },
  { slug: "cem",               name: "CEM Macau electricity" },
  { slug: "edison",            name: "Southern California Edison" },
  { slug: "psma",              name: "PSMA" },
  { slug: "sabah-electricity", name: "Sabah Electricity" },
  { slug: "sarawak-energy",    name: "Sarawak Energy" },
  { slug: "scottish-water",    name: "Scottish Water" },
  { slug: "sp-group",          name: "SP Group" },
  { slug: "tenaga-nasional",   name: "Tenaga Nasional Berhad" },
  { slug: "western-power",     name: "Western Power" },
  { slug: "yorkshire-water",   name: "Yorkshire Water" },
].map((c) => ({ ...c, logo: `/partners/${c.slug}.png` }));
