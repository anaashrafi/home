import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Reveal from "../Reveal";
import { resolveEvidence } from "../../data/work";
import { CERTIFICATIONS } from "../../data/profile";

const PRINCIPLES = [
  { icon: "fas fa-users", title: "Empowerment", desc: "Enabling team members to take ownership and make decisions" },
  { icon: "fas fa-lightbulb", title: "Innovation", desc: "Fostering creativity and encouraging calculated risk-taking" },
  { icon: "fas fa-handshake", title: "Collaboration", desc: "Building bridges across teams and breaking down silos" },
  { icon: "fas fa-seedling", title: "Growth", desc: "Investing in continuous learning and development" },
];

/*
  Each item is drawn from the career history in data/profile.js, with the company
  named as the source. Keep it that way: specific and checkable beats big numbers.
*/
const AREAS = [
  { title: "Building Teams", icon: "fas fa-users", description: "Standing up platform and DevSecOps teams, and the practices that keep them healthy.", achievements: [
    "Built, hired and scaled Platform Engineering and DevSecOps teams (Accenture)",
    "Team standards, runbooks, on-call and a security-by-default culture (Accenture)",
    "Onboarding, mentoring and technology training on niche skills (Wipro)",
  ] },
  { title: "Mentoring & Coaching", icon: "fas fa-chalkboard-teacher", description: "Growing engineers through real design work rather than slide decks.", achievements: [
    "Mentoring platform engineers through workshops and design reviews (Australia Post)",
    "Championing an automation-first culture across delivery teams",
  ] },
  { title: "Technical Direction", icon: "fas fa-code-branch", description: "Setting the architectural foundations other teams build on.", achievements: [
    "Multi-account landing zones on AWS and GCP (Cognizant, Accenture)",
    "Policy as code with Sentinel and OPA as a delivery standard (Accenture)",
    "Secure reference architecture for agentic AI on AWS Bedrock (Thoughtworks)",
  ] },
  { title: "Strategy & Governance", icon: "fas fa-lightbulb", description: "Connecting business goals to platform roadmaps and guardrails.", achievements: [
    "DevSecOps and Platform Engineering strategy across enterprise programs (Accenture)",
    "Platform roadmaps with architecture, product and engineering leadership (Australia Post)",
    "Multi-cloud and hybrid governance: guardrails, policies and standards (Australia Post)",
  ] },
];

/*
  Leadership styles. "In practice" items are { exp, match } references into
  EXPERIENCES highlights (see resolveEvidence in data/work.js), quoted verbatim.
*/
const STYLES = [
  {
    id: "transformational",
    name: "Transformational",
    tagline: "Set a direction worth following, then help people grow into it.",
    traits: ["Clear vision", "Raise the bar", "Coach, don't rescue", "Lead by example"],
    evidence: [
      { exp: "accenture", match: "Defined and led" },
      { exp: "accenture", match: "security-by-default culture" },
      { exp: "cognizant", match: "Led cloud migration and modernisation" },
    ],
  },
  {
    id: "democratic",
    name: "Democratic",
    tagline: "The people closest to the work help make the call, and everyone knows how decisions get made.",
    traits: ["Design reviews over decrees", "Shared standards", "Autonomy inside guardrails", "Explain the why"],
    evidence: [
      { exp: "auspost", match: "workshops and design reviews" },
      { exp: "cognizant", match: "self-service" },
      { exp: "auspost", match: "product, and engineering leadership" },
    ],
  },
];

/* What an engineering manager is accountable for, mapped to evidence from past roles. */
const EM_COMPETENCIES = [
  { icon: "fas fa-users", title: "Building & running teams", desc: "Who to hire, how the team scales, and how it runs day to day: standards, runbooks, on-call.", evidence: [{ exp: "accenture", match: "hired, and scaled" }] },
  { icon: "fas fa-seedling", title: "Growing people", desc: "Regular coaching, stretch work and honest feedback.", evidence: [{ exp: "auspost", match: "Mentoring platform engineers" }, { exp: "wipro", match: "mentoring" }] },
  { icon: "fas fa-compass-drafting", title: "Technical judgement", desc: "Enough depth to make good calls, review designs and earn engineers' trust.", evidence: [{ exp: "thoughtworks", match: "AI security in the request path" }, { exp: "accenture", match: "Modular Terraform" }] },
  { icon: "fas fa-route", title: "Strategy & roadmap", desc: "Turning organisational goals into a plan a team can deliver.", evidence: [{ exp: "auspost", match: "Translating strategic goals" }] },
  { icon: "fas fa-handshake", title: "Stakeholders", desc: "Working across product, architecture, security and the business.", evidence: [{ exp: "wipro", match: "stakeholder management" }, { exp: "auspost", match: "Defining multi-cloud" }] },
  { icon: "fas fa-calendar-check", title: "Delivery & planning", desc: "Sequencing work, managing risk and keeping commitments realistic.", evidence: [{ exp: "thoughtworks", match: "wave sequencing" }, { exp: "wipro", match: "global clients" }] },
];

/* Forward-looking: how I'd start, stated as a plan rather than a claim. */
const FIRST_90 = [
  { when: "Days 1–30", title: "Listen", items: ["1:1 with every engineer: goals, frustrations, what to keep", "Map systems, on-call load and where time really goes", "Meet product, security and architecture partners"] },
  { when: "Days 31–60", title: "Stabilise", items: ["Agree team working norms and how decisions get made", "Fix the top on-call and toil pain points", "Make the roadmap and priorities visible"] },
  { when: "Days 61–90", title: "Shape", items: ["Growth plans with each engineer", "A roadmap co-owned with product and stakeholders", "Health metrics the team chooses and reviews together"] },
];

const scrumCert = CERTIFICATIONS.find((c) => /scrum/i.test(c.name));

const Evidence = ({ refs }) => {
  const items = refs.map(resolveEvidence).filter(Boolean);
  if (!items.length) return null;
  return (
    <ul className="lead-evidence">
      {items.map((ev, i) => (
        <li key={`${ev.id}-${i}`}>
          <span className="lead-ev-text">{ev.text}</span>
          <span className="lead-ev-co">{ev.company}</span>
        </li>
      ))}
    </ul>
  );
};

const TABS = [
  { id: "philosophy", icon: "fas fa-lightbulb", label: "Philosophy" },
  { id: "em", icon: "fas fa-users-cog", label: "Engineering Manager" },
  { id: "areas", icon: "fas fa-cogs", label: "Core Areas" },
];
const tabFromHash = (hash) => {
  const h = (hash || "").slice(1);
  return TABS.some((t) => t.id === h) ? h : "philosophy";
};

const Leadership = () => {
  // The active tab lives in the URL hash, so /leadership#em can be shared and linked to.
  const location = useLocation();
  const navigate = useNavigate();
  const activeTab = tabFromHash(location.hash);
  const setActiveTab = (id) => navigate({ hash: `#${id}` }, { replace: true, preventScrollReset: true });

  return (
    <div className="container">
      <Reveal as="section" className="section" style={{ paddingTop: 0 }}>
        <div className="tabs" role="tablist">
          {TABS.map((tab) => (
            <button key={tab.id} role="tab" aria-selected={activeTab === tab.id} className={`tab-btn ${activeTab === tab.id ? "active" : ""}`} onClick={() => setActiveTab(tab.id)}>
              <i className={tab.icon} aria-hidden="true"></i> {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "philosophy" && (
          <>
          <div className="lead-styles-head">
            <span className="section-kicker">{"// leadership style"}</span>
            <h2 className="section-title">Transformational, with a democratic default.</h2>
            <p>I set direction and raise the bar, and the people doing the work help decide how we get there.</p>
          </div>
          <div className="lead-styles">
            {STYLES.map((st, i) => (
              <article key={st.id} className="card card-pad lead-style">
                <span className="lead-style-num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="lead-style-name">{st.name}</h3>
                <p className="lead-style-tag">{st.tagline}</p>
                <ul className="lead-traits">
                  {st.traits.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <h4 className="lead-sub">In practice</h4>
                <Evidence refs={st.evidence} />
              </article>
            ))}
          </div>
          <div style={{ maxWidth: 760 }}>
            <div className="card card-pad" style={{ padding: "var(--space-lg)" }}>
              <span className="icon-tile"><i className="fas fa-heart"></i></span>
              <h3 style={{ margin: "var(--space-sm) 0 var(--space-2xs)" }}>People-First Approach</h3>
              <p style={{ color: "var(--color-text-secondary)", lineHeight: "var(--lh-normal)" }}>
                I believe that great technology solutions come from great teams. My leadership philosophy
                centers on creating environments where people can thrive, innovate, and deliver their best work
                while growing both personally and professionally.
              </p>
              <div className="grid grid-2" style={{ '--gap': 'var(--space-sm)', marginTop: "var(--space-md)" }}>
                {PRINCIPLES.map((p) => (
                  <div key={p.title} className="cluster" style={{ '--gap': 'var(--space-2xs)', alignItems: "flex-start", flexWrap: "nowrap" }}>
                    <i className={p.icon} style={{ color: "var(--color-accent)", marginTop: 4 }} aria-hidden="true"></i>
                    <div>
                      <h4 style={{ fontSize: "var(--fs-sm)" }}>{p.title}</h4>
                      <p style={{ fontSize: "var(--fs-xs)", color: "var(--color-text-secondary)" }}>{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </>
        )}

        {activeTab === "em" && (
          <div className="em">
            <div className="lead-styles-head">
              <span className="section-kicker">{"// engineering manager"}</span>
              <h2 className="section-title">Already doing much of the job.</h2>
              <p>
                As a lead I've hired, coached, run on-call and owned roadmaps alongside hands-on platform work.
                Here's that experience mapped against what an engineering manager is accountable for, quoted from my roles.
              </p>
            </div>

            <div className="em-grid">
              {EM_COMPETENCIES.map((c) => (
                <article key={c.title} className="card card-pad em-card">
                  <div className="em-card-head">
                    <span className="icon-tile"><i className={c.icon} aria-hidden="true"></i></span>
                    <h3>{c.title}</h3>
                  </div>
                  <p className="em-desc">{c.desc}</p>
                  <Evidence refs={c.evidence} />
                </article>
              ))}
            </div>

            {scrumCert && (
              <p className="em-note">
                <i className="fas fa-certificate" aria-hidden="true"></i> {scrumCert.name} ({scrumCert.issuer}, {scrumCert.year})
              </p>
            )}

            <div className="lead-styles-head" style={{ marginTop: "var(--space-2xl)" }}>
              <span className="section-kicker">{"// first 90 days"}</span>
              <h2 className="section-title">How I'd start.</h2>
              <p>A plan, not a promise of results: what I'd do in a new engineering manager role.</p>
            </div>
            <ol className="em-90">
              {FIRST_90.map((phase) => (
                <li key={phase.when} className="card card-pad em-phase">
                  <span className="em-when">{phase.when}</span>
                  <h3>{phase.title}</h3>
                  <ul>
                    {phase.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </li>
              ))}
            </ol>

          </div>
        )}

        {activeTab === "areas" && (
          <div className="grid grid-2" style={{ '--gap': 'var(--space-sm)' }}>
            {AREAS.map((area) => (
              <div key={area.title} className="card card-pad" style={{ padding: "var(--space-md)" }}>
                <div className="cluster" style={{ '--gap': 'var(--space-2xs)', marginBottom: "var(--space-2xs)" }}>
                  <span className="icon-tile"><i className={area.icon}></i></span>
                  <h3 style={{ fontSize: "var(--fs-md)" }}>{area.title}</h3>
                </div>
                <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--fs-sm)", marginBottom: "var(--space-sm)" }}>{area.description}</p>
                <ul className="stack" style={{ '--gap': '0.4rem' }}>
                  {area.achievements.map((a) => (
                    <li key={a} className="cluster" style={{ '--gap': '0.5rem', fontSize: "var(--fs-sm)", color: "var(--color-text)", flexWrap: "nowrap", alignItems: "flex-start" }}>
                      <i className="fas fa-check-circle" style={{ color: "var(--color-accent)" }} aria-hidden="true"></i> {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

      </Reveal>

      <Reveal as="section" className="card card-pad leadership-journey-cta">
        <div>
          <h3>Leadership journey, role by role</h3>
          <p>The leadership highlights from each company now live inside the interactive career timeline.</p>
        </div>
        <Link to="/experience" className="btn btn-primary">
          Open the timeline <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </Reveal>
    </div>
  );
};

export default Leadership;
