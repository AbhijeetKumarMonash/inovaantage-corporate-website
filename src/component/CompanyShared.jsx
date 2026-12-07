import { useEffect, useRef } from "react";
import { LuArrowRight } from "react-icons/lu";
import Link from "./Link";
import "./CompanyPages.css";

/* Building blocks shared by the Company pages (Partners & Clients, Careers, CSR).
   All class names are prefixed `cx-` so the legacy global stylesheet cannot affect them. */

/* Fade/slide in when scrolled into view. Content that is already on screen is never hidden,
   and nothing is hidden at all for reduced-motion visitors or browsers without IntersectionObserver. */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return undefined;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return undefined;
    el.classList.add("cx-rv");
    let cleanup;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("cx-in");
        io.disconnect();
        // Drop the reveal classes once the animation is done so they never fight with hover styles.
        cleanup = setTimeout(() => el.classList.remove("cx-rv", "cx-in"), 1000 + delay);
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(cleanup); };
  }, [delay]);
  return (
    <Tag ref={ref} className={className} style={delay ? { "--cx-d": `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  );
}

/* Internal link (client-side navigation, real href) or external/mailto link styled as a pill button. */
export function Btn({ to, hash, href, variant = "primary", arrow = true, external = false, children }) {
  const cls = `cx-btn cx-btn--${variant}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <LuArrowRight aria-hidden="true" focusable="false" />}
    </>
  );
  if (to) return <Link to={to} hash={hash} className={cls}>{inner}</Link>;
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
      {external && <span className="cx-sr"> (opens in a new tab)</span>}
    </a>
  );
}

/* "Careers at Inovaantage" -> Careers at <em>Inovaantage</em> (orange italic accent, same look as the home hero). */
function accentLast(text) {
  const words = String(text).split(" ");
  const last = words.pop();
  return <>{words.join(" ")}{words.length ? " " : ""}<em>{last}</em></>;
}

export function CompanyHero({ tag, title, lead, actions, aside, crumb }) {
  return (
    <header className="cx-hero">
      <div className="cx-hero__bg" aria-hidden="true" />
      <div className="cx-wrap cx-hero__grid">
        <div className="cx-hero__copy">
          <nav className="cx-crumb" aria-label="Breadcrumb">
            <ol>
              <li><Link to="home">Home</Link></li>
              <li aria-current="page">{crumb}</li>
            </ol>
          </nav>
          <span className="cx-tag"><i />{tag}</span>
          <h1 className="cx-h1">{accentLast(title)}</h1>
          <p className="cx-hero__lead">{lead}</p>
          {actions && <div className="cx-actions">{actions}</div>}
        </div>
        {aside && <div className="cx-hero__aside">{aside}</div>}
      </div>
    </header>
  );
}

export function Section({ id, tone = "white", tag, title, lead, children }) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} className={`cx-sec cx-sec--${tone}`} aria-labelledby={headingId}>
      <div className="cx-wrap">
        {title && (
          <Reveal className="cx-head">
            {tag && <span className="cx-tag"><i />{tag}</span>}
            <h2 id={headingId} className="cx-h2">{title}</h2>
            {lead && <p className="cx-lead">{lead}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title, text, actions }) {
  return (
    <section className="cx-sec cx-sec--cta" aria-label={title}>
      <div className="cx-wrap">
        <Reveal className="cx-cta">
          <div className="cx-cta__glow" aria-hidden="true" />
          <div className="cx-cta__copy">
            <h2 className="cx-cta__title">{title}</h2>
            {text && <p className="cx-cta__text">{text}</p>}
          </div>
          <div className="cx-actions cx-actions--cta">{actions}</div>
        </Reveal>
      </div>
    </section>
  );
}
