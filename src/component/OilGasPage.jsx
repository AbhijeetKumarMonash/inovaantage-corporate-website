import { useEffect, useRef, useState } from "react";
import {
  LuArrowRight, LuCheck, LuLayers, LuUsers, LuCloud, LuDatabase, LuMap,
  LuServer, LuLayoutGrid, LuCompass, LuCpu, LuNetwork, LuTarget, LuRocket,
} from "react-icons/lu";
import Link from "./Link";
import "./OilGasPage.css";

/* ───────────── Content (source: Oil_gas.docx) ───────────── */
const services = [
  {
    id: "og-domain", n: "01", title: "Domain Translation — Subsurface to Spatial", Icon: LuLayers,
    blurb: "Complex subsurface information needs to be understood in the context of how exploration and production teams actually work.",
  },
  {
    id: "og-delivery", n: "02", title: "Scalable Operations & Delivery", Icon: LuUsers,
    blurb: "Modern Oil & Gas data programs require collaboration across multiple specialist disciplines.",
  },
  {
    id: "og-infra", n: "03", title: "Modern Spatial Data Infrastructure", Icon: LuCloud,
    blurb: "Traditional subsurface mapping environments can be highly dependent on static datasets, desktop applications and fragmented workflows.",
  },
];

const workflows = [
  "Seismic interpretation", "Well and log data", "Geological modelling",
  "Basin analysis", "Subsurface data management",
];
const domainHelps = [
  "Translate subsurface concepts and workflows into spatial data models",
  "Structure seismic, well, geological and interpretation datasets for GIS environments",
  "Develop spatial frameworks that reflect real-world E&P workflows",
  "Standardize complex datasets for consistent use across teams and applications",
  "Automate repetitive data preparation and spatial processing workflows",
  "Connect subsurface information with broader enterprise geospatial datasets",
];

const disciplines = ["Geoscience", "GIS", "Data engineering", "Software development"];
const capabilities = [
  "Multidisciplinary team leadership and coordination",
  "Data architecture and information modelling",
  "GIS and spatial data engineering",
  "Geoscience and subsurface data integration",
  "Data quality and governance frameworks",
  "Workflow standardization and automation",
  "Delivery models designed for mid-tier and major Oil & Gas operators",
  "Transitioning from project-based data management to sustainable operational capabilities",
];

const infraWork = [
  "Modernizing legacy subsurface and spatial datasets",
  "Designing cloud-ready spatial data architectures",
  "Migrating data from legacy environments into modern GIS platforms",
  "Building automated data ingestion and transformation pipelines",
  "Integrating subsurface, well, geological and spatial datasets",
  "Establishing scalable spatial databases and services",
  "Supporting enterprise GIS and cloud adoption",
  "Creating automated workflows for data refresh, validation and distribution",
];

const chain = [
  { label: "Subsurface Data", Icon: LuCompass },
  { label: "Data Engineering", Icon: LuCpu },
  { label: "Spatial Data", Icon: LuMap },
  { label: "Cloud Infrastructure", Icon: LuServer },
  { label: "Enterprise GIS", Icon: LuNetwork },
  { label: "Business Applications", Icon: LuLayoutGrid },
];

const why = [
  { title: "Domain-led", Icon: LuTarget, text: "We understand that successful spatial transformation starts with understanding the underlying E&P workflows, terminology and data." },
  { title: "Technology-enabled", Icon: LuCpu, text: "We combine GIS, data engineering, automation and cloud technologies to modernize traditional data environments." },
  { title: "Multidisciplinary", Icon: LuLayers, text: "Our approach brings together geoscience, GIS, data architecture and engineering capabilities rather than treating them as separate disciplines." },
  { title: "Scalable", Icon: LuDatabase, text: "We design solutions and operating models that can expand across assets, datasets, teams and geographies." },
  { title: "Delivery-focused", Icon: LuRocket, text: "We focus not only on architecture and strategy, but also on the practical implementation, governance and operationalization of modern data environments." },
];

/* ───────────── Small helpers ───────────── */
function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setShown(true); return; }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`og-reveal ${shown ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

function Tag({ children }) {
  return <span className="og-tag"><i />{children}</span>;
}

/* Rotating particle sphere — echoes the particle globe in the reference hero */
function ParticleSphere() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 2600;
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r };
    });
    let raf, rot = 0, w = 0, h = 0;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.42, cx = w / 2, cy = h / 2;
      const cs = Math.cos(rot), sn = Math.sin(rot);
      for (const p of pts) {
        const x = p.x * cs + p.z * sn, z = -p.x * sn + p.z * cs;
        const s = (z + 1) / 2;
        ctx.globalAlpha = 0.18 + s * 0.8;
        ctx.fillStyle = s > 0.55 ? "#F04E0F" : "#F58A1F";
        ctx.beginPath();
        ctx.arc(cx + x * R, cy + p.y * R, 0.55 + s * 1.15, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) { rot += 0.0035; raf = requestAnimationFrame(draw); }
    };
    size(); draw();
    const onResize = () => { size(); if (reduce) draw(); };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return <canvas ref={ref} className="og-sphere" aria-hidden="true" />;
}

/* ───────────── Page ───────────── */
export default function OilGasPage() {
  const [active, setActive] = useState(0);
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const svc = services[active];

  return (
    <div className="og">
      {/* ── Hero ── */}
      <section className="og-hero">
        <div className="og-wrap og-hero__grid">
          <div className="og-hero__copy">
            <Tag>Oil &amp; Gas</Tag>
            <h1 className="og-h1">
              Connecting <em>Subsurface Intelligence</em> to Spatial Data
            </h1>
            <p className="og-lead">
              The energy industry generates vast volumes of complex subsurface, well, geological and geospatial data. Turning that information into trusted, scalable and actionable spatial data requires more than GIS expertise—it requires a deep understanding of Exploration &amp; Production workflows and the ability to translate domain knowledge into modern data architectures.
            </p>
            <p className="og-strong">
              Inovaantage helps Oil &amp; Gas organizations bridge the gap between subsurface science, spatial data and modern technology.
            </p>
            <p className="og-body">
              We bring together expertise across geoscience, GIS, data engineering and cloud technologies to help organizations transform complex E&amp;P information into structured, automated and scalable spatial data environments.
            </p>
            <div className="og-actions">
              <Link to="contact" className="og-btn og-btn--primary">
                Talk to Inovaantage <LuArrowRight />
              </Link>
              <button className="og-btn og-btn--ghost" onClick={() => scrollTo("og-services")}>
                Our Oil &amp; Gas Consulting Services
              </button>
            </div>
          </div>

          <div className="og-hero__visual" aria-hidden="true">
            <div className="og-orbit" />
            <ParticleSphere />
            <span className="og-chip og-chip--a">Seismic interpretation</span>
            <span className="og-chip og-chip--b">Well and log data</span>
            <span className="og-chip og-chip--c">Geological modelling</span>
            <span className="og-chip og-chip--d">Basin analysis</span>
          </div>
        </div>
      </section>

      {/* ── Our Oil & Gas Consulting Services ── */}
      <section className="og-sec" id="og-services">
        <div className="og-wrap">
          <Reveal className="og-head">
            <Tag>Oil &amp; Gas</Tag>
            <h2 className="og-h2">Our Oil&nbsp;&amp;&nbsp;Gas <em>Consulting Services</em></h2>
          </Reveal>

          <div className="og-showcase">
            <Reveal className="og-panel" aria-live="polite">
              <div className="og-panel__top">
                <span className="og-mini"><i />Oil &amp; Gas</span>
                <span className="og-mini og-mini--solid">{svc.n}</span>
              </div>
              <div className="og-panel__body" key={svc.id}>
                <span className="og-panel__icon"><svc.Icon /></span>
                <h3>{svc.title}</h3>
                <p>{svc.blurb}</p>
              </div>
              <p className="og-panel__hint">Hover a service to preview it</p>
            </Reveal>

            <div className="og-list">
              {services.map((s, i) => (
                <Reveal key={s.id} delay={i * 70}>
                  <button
                    className={"og-row" + (active === i ? " is-on" : "")}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => { setActive(i); scrollTo(s.id); }}
                  >
                    <span className="og-row__n">{s.n}</span>
                    <span className="og-row__t">{s.title}</span>
                    <span className="og-row__go"><LuArrowRight /></span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 Domain Translation ── */}
      <section className="og-sec og-sec--alt" id="og-domain">
        <div className="og-wrap og-split">
          <Reveal className="og-split__intro">
            <Tag>01</Tag>
            <h2 className="og-h2">Domain Translation — <em>Subsurface to Spatial</em></h2>
            <p className="og-body">Complex subsurface information needs to be understood in the context of how exploration and production teams actually work.</p>
            <p className="og-body">
              Our consultants bring knowledge of key E&amp;P workflows—including <strong>seismic interpretation, well and log data, geological modelling, basin analysis and subsurface data management</strong>—and translate these requirements into robust spatial data frameworks.
            </p>
            <div className="og-chips">
              {workflows.map((w) => <span key={w} className="og-pill">{w}</span>)}
            </div>
          </Reveal>

          <Reveal className="og-card" delay={90}>
            <h3 className="og-card__h">We help organizations:</h3>
            <ul className="og-checks">
              {domainHelps.map((t) => (<li key={t}><span><LuCheck /></span>{t}</li>))}
            </ul>
            <p className="og-result"><strong>The result:</strong> a clear connection between subsurface interpretation and the spatial information used across the wider organization.</p>
          </Reveal>
        </div>
      </section>

      {/* ── 02 Scalable Operations & Delivery ── */}
      <section className="og-sec" id="og-delivery">
        <div className="og-wrap og-split og-split--flip">
          <Reveal className="og-split__intro">
            <Tag>02</Tag>
            <h2 className="og-h2">Scalable Operations &amp; <em>Delivery</em></h2>
            <p className="og-body">Modern Oil &amp; Gas data programs require collaboration across multiple specialist disciplines.</p>
            <p className="og-body">
              Inovaantage can support the design and delivery of multidisciplinary teams spanning <strong>geoscience, GIS, data engineering and software development</strong>.
            </p>
            <div className="og-chips">
              {disciplines.map((w) => <span key={w} className="og-pill">{w}</span>)}
            </div>
            <p className="og-body">We provide delivery leadership and technical oversight to help operators establish repeatable processes and scalable data architectures.</p>
          </Reveal>

          <Reveal className="og-card" delay={90}>
            <h3 className="og-card__h">Our capabilities include:</h3>
            <ul className="og-checks">
              {capabilities.map((t) => (<li key={t}><span><LuCheck /></span>{t}</li>))}
            </ul>
            <p className="og-result">
              We focus on building delivery models that can scale across <strong>assets, regions, disciplines and business units</strong> while maintaining consistency and data quality.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── 03 Modern Spatial Data Infrastructure ── */}
      <section className="og-sec og-sec--alt" id="og-infra">
        <div className="og-wrap og-split">
          <Reveal className="og-split__intro">
            <Tag>03</Tag>
            <h2 className="og-h2">Modern Spatial <em>Data Infrastructure</em></h2>
            <p className="og-body">Traditional subsurface mapping environments can be highly dependent on static datasets, desktop applications and fragmented workflows.</p>
            <p className="og-body">
              We help Oil &amp; Gas organizations modernize these environments by connecting subsurface data with <strong>cloud-based, automated and enterprise spatial data infrastructures</strong>.
            </p>
          </Reveal>

          <Reveal className="og-card" delay={90}>
            <h3 className="og-card__h">Our work can include:</h3>
            <ul className="og-checks">
              {infraWork.map((t) => (<li key={t}><span><LuCheck /></span>{t}</li>))}
            </ul>
            <p className="og-result">
              The objective is to move from <strong>static maps and disconnected datasets to dynamic, governed and reusable spatial information</strong>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── From Subsurface Data to Enterprise Intelligence ── */}
      <section className="og-sec" id="og-chain">
        <div className="og-wrap og-center">
          <Reveal className="og-head og-head--center">
            <h2 className="og-h2">From Subsurface Data to <em>Enterprise Intelligence</em></h2>
            <p className="og-body og-narrow">The value of Oil &amp; Gas data increases when information can move seamlessly between disciplines.</p>
            <p className="og-body og-narrow">Our approach connects the different layers of the data landscape:</p>
          </Reveal>

          <ol className="og-chain">
            {chain.map(({ label, Icon }, i) => (
              <Reveal as="li" key={label} className="og-node" delay={i * 80}>
                <span className="og-node__c"><Icon /><b>{String(i + 1).padStart(2, "0")}</b></span>
                <span className="og-node__l">{label}</span>
              </Reveal>
            ))}
          </ol>

          <Reveal className="og-body og-narrow" as="p">
            By bringing these capabilities together, Inovaantage helps organizations create a more connected foundation for exploration, development, asset management and operational decision-making.
          </Reveal>
        </div>
      </section>

      {/* ── Why Inovaantage? ── */}
      <section className="og-sec og-sec--alt" id="og-why">
        <div className="og-wrap">
          <Reveal className="og-head og-head--center">
            <h2 className="og-h2">Why <em>Inovaantage?</em></h2>
          </Reveal>
          <div className="og-why">
            {why.map(({ title, Icon, text }, i) => (
              <Reveal key={title} className="og-why__card" delay={i * 70}>
                <span className="og-why__icon"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Building the Next Generation of Oil & Gas Data ── */}
      <section className="og-sec og-manifesto">
        <div className="og-wrap og-center">
          <Reveal>
            <h2 className="og-h2 og-h2--xl">Building the Next Generation of <em>Oil&nbsp;&amp;&nbsp;Gas Data</em></h2>
            <p className="og-body og-narrow">
              As Oil &amp; Gas organizations modernize their technology landscapes, the ability to connect <strong>subsurface knowledge, spatial intelligence and enterprise data</strong> becomes increasingly important.
            </p>
            <p className="og-strong og-narrow">Inovaantage helps organizations make that connection.</p>
            <p className="og-body og-narrow">
              From <strong>subsurface-to-spatial data modelling</strong> and <strong>E&amp;P workflow translation</strong> to <strong>cloud migration, spatial data engineering and multidisciplinary delivery</strong>, we help transform complex Oil &amp; Gas information into scalable digital foundations.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="og-sec og-cta-sec">
        <div className="og-wrap">
          <Reveal className="og-cta">
            <h2 className="og-h2">Ready to modernize your <em>Oil&nbsp;&amp;&nbsp;Gas data environment?</em></h2>
            <p className="og-body og-narrow">Talk to Inovaantage about your subsurface, spatial data and GIS transformation initiatives.</p>
            <Link to="contact" className="og-btn og-btn--primary">
              Talk to Inovaantage <LuArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
