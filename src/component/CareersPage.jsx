/* eslint-disable jsx-a11y/no-redundant-roles --
   role="list" is intentional: Safari/VoiceOver drop list semantics from lists styled with list-style:none. */
import { LuLayers, LuGlobe, LuRocket, LuGraduationCap, LuBriefcase, LuArrowRight, LuMapPin } from "react-icons/lu";
import Link from "./Link";
import { CompanyHero, Section, CtaBand, Btn, Reveal } from "./CompanyShared";
import { coreValues, operatingCountries } from "../data/company";
import { openRoles, CAREERS_EMAIL } from "../data/companyPages";
import { routeForPage } from "../seo/routing";

/* Only statements already published on the website are used here:
   the solution areas and countries (About page), product and service names (navigation),
   core values (About page) and the founder's commitment to skills and emerging IT talent (CEO's vision).
   No benefits, hiring process or job listings are claimed. Open roles come from data/companyPages.js. */

const countryNames = operatingCountries
  .map((c) => c.replace(/^\S+\s/, "")) // drop the flag emoji
  .map((n) => (/^United /.test(n) ? `the ${n}` : n));
const listWithAnd = (items) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`);

const reasons = [
  {
    Icon: LuLayers,
    title: "Mission-critical technology",
    text: "Deliver GIS, ADMS, SCADA, OSS/BSS, workforce and asset management solutions for electric, water, gas and fibre companies.",
  },
  {
    Icon: LuGlobe,
    title: "A global footprint",
    text: `Work with colleagues and clients across ${listWithAnd(countryNames)}.`,
  },
  {
    Icon: LuRocket,
    title: "Products we build ourselves",
    text: "Build and support products such as rUNr®, ConduitPro®, Ungrid, Fueerza and the SLD Platform.",
  },
  {
    Icon: LuGraduationCap,
    title: "Room for emerging talent",
    text: "Our founder is committed to skill development and to creating opportunities for emerging IT talent.",
  },
];

const workGroups = [
  { title: "Services", ids: ["service-software", "service-implementation", "service-geospatial", "service-managed"] },
  { title: "Products", ids: ["product-ungrid", "product-conduitpro", "product-electricity", "product-runr", "product-energize", "product-fueerza"] },
  { title: "Industries", ids: ["industry-utility", "industry-telecom", "industry-infrastructure", "industry-oilgas"] },
];

// Photos already published in the Gallery. Alt text describes what is visible.
const lifePhotos = [
  { src: "/Gallery/Img1.jpeg",  alt: "Colleagues in a meeting around a table, with the Inovaantage logo on the screen behind them", w: 600, h: 366 },
  { src: "/Gallery/Img13.jpg",  alt: "Inovaantage team members standing together and talking", w: 598, h: 394 },
  { src: "/Gallery/Img4.jpg",   alt: "A team member presenting to colleagues in a meeting room", w: 598, h: 374 },
  { src: "/Gallery/Img18.jpg",  alt: "Three colleagues working together at a laptop", w: 579, h: 450 },
];

const mailto = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent("Career enquiry - Inovaantage")}`;

export default function CareersPage({ h1 }) {
  const route = routeForPage("careers");

  return (
    <div className="cx">
      <CompanyHero
        crumb="Careers"
        tag="Careers"
        title={h1 || route.h1}
        lead="Join a global team delivering mission-critical technology for utilities, telecoms and infrastructure organisations."
        actions={
          <>
            <Btn href={mailto}>Express your interest</Btn>
            <Btn to="careers" hash="openings" variant="ghost" arrow={false}>Open positions</Btn>
          </>
        }
        aside={
          <div className="cx-aside">
            <p className="cx-aside__title"><LuMapPin aria-hidden="true" focusable="false" /> Where we work</p>
            <ul className="cx-aside__list" role="list">
              {operatingCountries.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <Link to="contact" className="cx-link">Office locations <LuArrowRight aria-hidden="true" focusable="false" /></Link>
          </div>
        }
      />

      {/* WHY */}
      <Section
        id="why"
        tag="Why Inovaantage"
        title={<>Work that <em>matters</em></>}
        lead="Our teams help organisations that keep power, water and communications running."
      >
        <ul className="cx-cards cx-cards--4" role="list">
          {reasons.map(({ Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 60} className="cx-card">
              <span className="cx-card__icon" aria-hidden="true"><Icon /></span>
              <h3 className="cx-h3">{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* AREAS OF WORK */}
      <Section
        id="work"
        tone="tint"
        tag="Our work"
        title={<>Explore the work <em>we do</em></>}
        lead="Learn about the services, products and industries our teams work on."
      >
        <div className="cx-cols3">
          {workGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 70} className="cx-panel">
              <h3 className="cx-panel__title">{g.title}</h3>
              <ul className="cx-linklist" role="list">
                {g.ids.map((id) => (
                  <li key={id}>
                    <Link to={id}>{routeForPage(id).crumb}<LuArrowRight aria-hidden="true" focusable="false" /></Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* VALUES */}
      <Section
        id="values"
        tag="Our values"
        title={<>How <em>we work</em></>}
        lead="The principles that shape every decision, and every solution we deliver."
      >
        <ul className="cx-cards cx-cards--values" role="list">
          {coreValues.map((v, i) => (
            <Reveal as="li" key={v.title} delay={(i % 3) * 60} className="cx-card cx-card--value">
              <span className="cx-card__emoji" aria-hidden="true">{v.icon}</span>
              <h3 className="cx-h3">{v.title}</h3>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* LIFE */}
      <Section
        id="life"
        tone="tint"
        tag="Life at Inovaantage"
        title={<>Moments from <em>our teams</em></>}
        lead="A look at the people behind our work."
      >
        <ul className="cx-mosaic" role="list">
          {lifePhotos.map((p, i) => (
            <Reveal as="li" key={p.src} delay={i * 60} className={`cx-mosaic__item cx-mosaic__item--${i + 1}`}>
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
            </Reveal>
          ))}
        </ul>
        <p className="cx-more">
          <Link to="gallery-clicks" className="cx-link">See more in our gallery <LuArrowRight aria-hidden="true" focusable="false" /></Link>
        </p>
      </Section>

      {/* OPEN POSITIONS (data-driven) */}
      <Section
        id="openings"
        tag="Open positions"
        title={<>Opportunities at <em>Inovaantage</em></>}
      >
        {openRoles.length > 0 ? (
          <ul className="cx-roles" role="list">
            {openRoles.map((r) => (
              <Reveal as="li" key={r.title} className="cx-role">
                <div>
                  <h3 className="cx-h3">{r.title}</h3>
                  <p className="cx-role__meta">{[r.team, r.location, r.type].filter(Boolean).join("  ·  ")}</p>
                </div>
                <Btn href={r.applyUrl || mailto} variant="ghost">Apply</Btn>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal className="cx-empty">
            <span className="cx-empty__icon" aria-hidden="true"><LuBriefcase /></span>
            <div>
              <h3 className="cx-h3">No open roles are listed here at the moment</h3>
              <p>Interested in working with Inovaantage? Write to us and tell us a little about yourself.</p>
              <div className="cx-actions">
                <Btn href={mailto}>Email {CAREERS_EMAIL}</Btn>
                <Btn to="contact" variant="ghost" arrow={false}>Contact page</Btn>
              </div>
            </div>
          </Reveal>
        )}
      </Section>

      <CtaBand
        title="Get to know Inovaantage"
        text="Read about our mission, our values and the leaders who guide the company."
        actions={
          <>
            <Btn to="about">About us</Btn>
            <Btn to="about" hash="leadership" variant="light" arrow={false}>Meet our leadership</Btn>
          </>
        }
      />
    </div>
  );
}
