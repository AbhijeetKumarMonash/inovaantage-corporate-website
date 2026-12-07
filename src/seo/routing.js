import routes from "./routes.json";
import faqs from "./faqs.json";

const byId = {};
const byPath = {};
routes.forEach((r) => {
  byId[r.id] = r;
  (r.idAliases || []).forEach((a) => { byId[a] = r; });
  byPath[r.path] = r;
});

export const ROUTES = routes;
export const FAQS = faqs;

export function normalizePath(p) {
  let x = String(p || "/").split("?")[0].split("#")[0].toLowerCase();
  if (x.length > 1) x = x.replace(/\/+$/, "");
  return x || "/";
}
export const routeForPath = (p) => byPath[normalizePath(p)] || byPath["/"];
export const pathToPage = (p) => routeForPath(p).id;
export const routeForPage = (id) => byId[id] || byPath["/"];
export const pageToPath = (id) => routeForPage(id).path;

/* "/about#leadership" -> { path: "/about", hash: "leadership" } */
export function splitHref(href) {
  const [path, ...rest] = String(href || "/").split("#");
  return { path: path || "/", hash: rest.join("#") };
}

/* Client-side navigation that still produces real URLs (History API).
   `hash` (optional, without "#") deep-links to an element id on the page, e.g. navigate("about", "leadership"). */
export function navigate(id, hash = "") {
  const path = pageToPath(id);
  if (typeof window === "undefined") return;
  const h = hash ? "#" + String(hash).replace(/^#/, "") : "";
  const same = normalizePath(window.location.pathname) === path && window.location.hash === h;
  if (!same) window.history.pushState({}, "", path + h);
  // Always notify, so clicking a link to the section you are already on scrolls to it again.
  window.dispatchEvent(new Event("inov:navigate"));
}

/* Scrolls to #hash once the element exists. Pages are lazy-loaded, so on a direct visit or refresh
   the target is not in the DOM yet: wait for it (up to 10 s) instead of failing silently.
   Moves keyboard/screen-reader focus to the target. Returns a cleanup function. */
export function scrollToHash(hash, { instant = false } = {}) {
  if (typeof document === "undefined") return () => {};
  let id = String(hash || "").replace(/^#/, "");
  try { id = decodeURIComponent(id); } catch (e) { /* keep the raw value */ }
  if (!id) return () => {};

  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = instant || reduce ? "instant" : "smooth";
  let done = false, observer = null, userMoved = false;
  const timers = [];
  const onUser = () => { userMoved = true; };
  const userEvents = ["wheel", "touchstart", "keydown", "mousedown"];
  userEvents.forEach((ev) => window.addEventListener(ev, onUser, { passive: true }));

  const settle = (el) => {
    if (done) return;
    done = true;
    if (observer) observer.disconnect();
    el.scrollIntoView({ block: "start", behavior });
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    if (instant) {
      // Late font/image layout can nudge the target after the first jump: re-align, unless the visitor already scrolled.
      [500, 1400].forEach((ms) => timers.push(setTimeout(() => {
        if (userMoved) return;
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        if (Math.abs(el.getBoundingClientRect().top - margin) > 12) el.scrollIntoView({ block: "start", behavior: "instant" });
      }, ms)));
    }
  };

  const found = document.getElementById(id);
  if (found) settle(found);
  else {
    window.scrollTo({ top: 0, behavior: "instant" }); // new page still loading: never leave the previous page's scroll offset
    observer = new MutationObserver(() => { const el = document.getElementById(id); if (el) settle(el); });
    observer.observe(document.body, { childList: true, subtree: true });
    timers.push(setTimeout(() => { if (observer) observer.disconnect(); }, 10000));
  }
  return () => {
    done = true;
    if (observer) observer.disconnect();
    timers.forEach(clearTimeout);
    userEvents.forEach((ev) => window.removeEventListener(ev, onUser));
  };
}
