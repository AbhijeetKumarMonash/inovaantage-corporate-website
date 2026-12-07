/* eslint-disable jsx-a11y/no-redundant-roles --
   role="list" is intentional: Safari/VoiceOver drop list semantics from lists styled with list-style:none. */
import { LuAward, LuArrowRight } from "react-icons/lu";
import Link from "./Link";
import { CompanyHero, Section, CtaBand, Btn, Reveal } from "./CompanyShared";
import { clientOrganisations, certifications } from "../data/company";
import { routeForPage } from "../seo/routing";

/* Everything on this page comes from content already published on the site:
   client logos (home page), Esri partner status / ISO 27001 / GDPR (About page),
   headline figures (footer + About page) and the industry pages' own descriptions. */

const SECTOR_IDS = ["industry-utility", "industry-telecom", "industry-infrastructure", "industry-oilgas"];

const stats = [
  { value: "40+", label: "Global clients" },
  { value: "10+", label: "Countries" },
  { value: "100+", label: "Projects delivered" },
];

export default function PartnersClientsPage({ h1 }) {
  const route = routeForPage("partners-clients");

  return (
    <div className="cx">
      <CompanyHero
        crumb="Partners & Clients"
        tag="Partners & Clients"
        title={h1 || route.h1}
        lead="Inovaantage works with utility, telecom and infrastructure organisations across more than ten countries, delivering GIS, digital transformation and managed services."
        actions={
          <>
            <Btn to="contact">Work with us</Btn>
            <Btn to="partners-clients" hash="clients" variant="ghost" arrow={false}>See who we work with</Btn>
          </>
        }
        aside={
          <ul className="cx-statcard" aria-label="Inovaantage at a glance">
            {stats.map((s) => (
              <li key={s.label}>
                <span className="cx-statcard__v">{s.value}</span>
                <span className="cx-statcard__l">{s.label}</span>
              </li>
            ))}
          </ul>
        }
      />

      {/* CLIENT LOGOS */}
      <Section
        id="clients"
        tag="Our clients"
        title={<>Organisations <em>we work with</em></>}
        lead="A selection of the utility, telecom and infrastructure organisations that Inovaantage serves."
      >
        <ul className="cx-logos" role="list">
          {clientOrganisations.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={(i % 6) * 50} className="cx-logo">
              <span className="cx-logo__img">
                <img src={c.logo} alt="" width="200" height="80" loading="lazy" decoding="async" />
              </span>
              <span className="cx-logo__name">{c.name}</span>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* TECHNOLOGY PARTNERSHIP + CREDENTIALS */}
      <Section
        id="partnership"
        tone="tint"
        tag="Partnership & credentials"
        title={<>Recognised <em>expertise</em></>}
        lead="Our status as an Esri partner and our security and data-protection credentials."
      >
        <div className="cx-split">
          <Reveal className="cx-feature">
            <span className="cx-feature__icon" aria-hidden="true"><LuAward /></span>
            <h3 className="cx-h3">Authorised Esri GIS solutions partner</h3>
            <p>
              Inovaantage is an authorised Esri GIS solutions partner. Our rUNr® platform automates the
              migration of utility data from the Esri Geometric Network to the Esri Utility Network.
            </p>
            <Link to="product-runr" className="cx-link">
              Explore rUNr® <LuArrowRight aria-hidden="true" focusable="false" />
            </Link>
          </Reveal>

          <ul className="cx-creds" role="list" aria-label="Credentials">
            {certifications.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 70} className="cx-cred">
                <span className="cx-cred__icon" aria-hidden="true">{c.icon}</span>
                <span>
                  <strong>{c.title}</strong>
                  <span>{c.sub}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* SECTORS */}
      <Section
        id="sectors"
        tag="Sectors"
        title={<>Industries <em>we serve</em></>}
        lead="Explore how we support each sector."
      >
        <ul className="cx-cards cx-cards--4" role="list">
          {SECTOR_IDS.map((id, i) => {
            const r = routeForPage(id);
            return (
              <Reveal as="li" key={id} delay={i * 60} className="cx-card cx-card--link">
                <h3 className="cx-h3">
                  <Link to={id} className="cx-card__a">{r.crumb}</Link>
                </h3>
                <p>{r.description}</p>
                <span className="cx-card__more" aria-hidden="true">Explore <LuArrowRight /></span>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <CtaBand
        title="Partner with Inovaantage"
        text="Tell us about your network, data or migration challenge and our team will get back to you."
        actions={
          <>
            <Btn to="contact">Contact us</Btn>
            <Btn to="about" variant="light" arrow={false}>About Inovaantage</Btn>
          </>
        }
      />
    </div>
  );
}
