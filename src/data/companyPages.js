/* Editable content for the Company pages (Careers, CSR).
   Sections that depend on these lists are HIDDEN while a list is empty, so nothing is shown
   that has not been approved. To publish content, add entries here - no other code changes needed. */

// Address candidates write to. Replace with a dedicated careers mailbox when one exists.
export const CAREERS_EMAIL = "info@inovaantage.com";
export const GENERAL_EMAIL = "info@inovaantage.com";

/* Open roles shown on /careers#openings. Example entry:
   { title: "GIS Developer", location: "Bhubaneswar, India", type: "Full-time", team: "Geospatial",
     applyUrl: "mailto:info@inovaantage.com?subject=GIS%20Developer" }                               */
export const openRoles = [];

/* CSR programmes shown on /csr#programmes. Example entry:
   { title: "Programme name", summary: "One or two sentences.", period: "2026", location: "Odisha, India",
     link: "https://..." }                                                                            */
export const csrProgrammes = [];

// The video already featured in the website gallery (Gallery > Videos).
export const csrVideo = {
  id: "lXWf1FK9IWM",
  title: "Transforming Communities. Shaping Tomorrow. Inovaantage",
  url: "https://www.youtube.com/watch?v=lXWf1FK9IWM",
  thumb: "https://img.youtube.com/vi/lXWf1FK9IWM/hqdefault.jpg",
};
