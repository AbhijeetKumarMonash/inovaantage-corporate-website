import { pageToPath, navigate } from "../seo/routing";

/* A real, crawlable <a href> that navigates client-side (no page reload).
   `to` is a page id from seo/routes.json (e.g. "contact", "product-runr").
   `hash` (optional, no "#") deep-links to an element id on that page, e.g. <Link to="about" hash="leadership">. */
export default function Link({ to, hash, onClick, children, ...rest }) {
  const handle = (e) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === "_blank") return;
    e.preventDefault();
    navigate(to, hash);
  };
  return (
    <a href={pageToPath(to) + (hash ? "#" + hash : "")} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
