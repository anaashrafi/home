import React, { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../Reveal";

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

const TABS = [
  { id: "philosophy", icon: "fas fa-lightbulb", label: "Philosophy" },
  { id: "areas", icon: "fas fa-cogs", label: "Core Areas" },
];

const Leadership = () => {
  const [activeTab, setActiveTab] = useState("philosophy");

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
