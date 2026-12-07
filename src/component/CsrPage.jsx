/* eslint-disable jsx-a11y/no-redundant-roles --
   role="list" is intentional: Safari/VoiceOver drop list semantics from lists styled with list-style:none. */
import { LuLeaf, LuGraduationCap, LuMapPin, LuPlay, LuArrowRight } from "react-icons/lu";
import Link from "./Link";
import { CompanyHero, Section, CtaBand, Btn, Reveal } from "./CompanyShared";
import { csrProgrammes, csrVideo, GENERAL_EMAIL } from "../data/companyPages";
import { routeForPage } from "../seo/routing";

/* Built only from statements already published on the website:
   the mission statement (About page), the founder's commitment to skill development, emerging IT talent
   and Odisha's technology ecosystem (CEO's vision), the Bhubaneswar office (Contact page) and the
   "Transforming Communities. Shaping Tomorrow." film (Gallery > Videos).
   No programmes, figures or partners are claimed: real programmes are added in data/companyPages.js. */

const focusAreas = [
  {
    Icon: LuLeaf,
    title: "Society & sustainability",
    text: "Using technology and scientific advances for the betterment of society, and to help make the planet more sustainable and livable.",
  },
  {
    Icon: LuGraduationCap,
    title: "Skills & emerging IT talent",
    text: "Fostering skill development and creating opportunities for emerging IT talent.",
  },
  {
    Icon: LuMapPin,
    title: "Odisha's technology ecosystem",
    text: "A strong focus on contributing to Odisha's technology ecosystem, where Inovaantage has an office in Bhubaneswar.",
  },
];

const mailto = `mailto:${GENERAL_EMAIL}?subject=${encodeURIComponent("CSR enquiry - Inovaantage")}`;

export default function CsrPage({ h1 }) {
  const route = routeForPage("csr");

  return (
    <div className="cx">
      <CompanyHero
        crumb="CSR Initiatives"
        tag="Corporate social responsibility"
        title={h1 || route.h1}
        lead="Technology that serves people and the planet: our commitment to society, sustainability and the next generation of IT talent."
        actions={
          <>
            <Btn to="csr" hash="focus">Where we focus</Btn>
            <Btn to="about" variant="ghost" arrow={false}>Our mission</Btn>
          </>
        }
        aside={
          <a className="cx-video" href={csrVideo.url} target="_blank" rel="noopener noreferrer">
            <span className="cx-video__thumb">
              <img src={csrVideo.thumb} alt="" width="480" height="360" decoding="async" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <span className="cx-video__play" aria-hidden="true"><LuPlay /></span>
            </span>
            <span className="cx-video__meta">
              <span className="cx-video__label">Watch the film</span>
              <strong>{csrVideo.title}</strong>
            </span>
            <span className="cx-sr"> (opens in a new tab)</span>
          </a>
        }
      />

      {/* COMMITMENT */}
      <Section
        id="commitment"
        tag="Our commitment"
        title={<>Technology in service <em>of society</em></>}
      >
        <Reveal className="cx-prose">
          <p>
            Our mission is to drive positive transformation in organisational performance while enhancing the
            quality of life for individuals. We believe businesses have a responsibility to use scientific
            advances for the betterment of society.
          </p>
          <p>
            We are committed to ensuring that technology serves humanity in meaningful ways, ultimately making
            our planet more sustainable and livable for all.
          </p>
          <Link to="about" className="cx-link">
            Read our mission and vision <LuArrowRight aria-hidden="true" focusable="false" />
          </Link>
        </Reveal>
      </Section>

      {/* FOCUS AREAS */}
      <Section
        id="focus"
        tone="tint"
        tag="Where we focus"
        title={<>Our areas of <em>focus</em></>}
        lead="The priorities that guide how Inovaantage gives back."
      >
        <ul className="cx-cards cx-cards--3" role="list">
          {focusAreas.map(({ Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 70} className="cx-card">
              <span className="cx-card__icon" aria-hidden="true"><Icon /></span>
              <h3 className="cx-h3">{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
        <p className="cx-more">
          <Link to="careers" className="cx-link">Careers at Inovaantage <LuArrowRight aria-hidden="true" focusable="false" /></Link>
        </p>
      </Section>

      {/* PROGRAMMES (data-driven: hidden until real programmes are added) */}
      {csrProgrammes.length > 0 && (
        <Section id="programmes" tag="Programmes" title={<>Our <em>initiatives</em></>}>
          <ul className="cx-cards cx-cards--3" role="list">
            {csrProgrammes.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 3) * 60} className="cx-card">
                <h3 className="cx-h3">{p.title}</h3>
                <p>{p.summary}</p>
                {(p.period || p.location) && <p className="cx-role__meta">{[p.period, p.location].filter(Boolean).join("  ·  ")}</p>}
                {p.link && <a className="cx-link" href={p.link} target="_blank" rel="noopener noreferrer">Learn more <LuArrowRight aria-hidden="true" focusable="false" /><span className="cx-sr"> (opens in a new tab)</span></a>}
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      <CtaBand
        title="Collaborate with us"
        text="To discuss community or CSR collaborations, get in touch with our team."
        actions={
          <>
            <Btn href={mailto}>Email us</Btn>
            <Btn to="contact" variant="light" arrow={false}>Contact page</Btn>
          </>
        }
      />
    </div>
  );
}
