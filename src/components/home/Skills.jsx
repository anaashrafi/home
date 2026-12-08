import React, { useCallback, useState } from "react";
import Reveal from "../Reveal";
import TechRadar from "../skills/TechRadar";
import FocusAreas from "../skills/FocusAreas";
import SkillModal from "../skills/SkillModal";
import { SKILL_CATEGORIES, CERTIFICATIONS, levelLabel } from "../../data/profile";

const RESPONSIBILITY_CATEGORIES = [
  {
    category: "Cloud Platforms & Governance", icon: "fas fa-cloud",
    items: [
      "Designing multi-account AWS and GCP landing zones with centralised IAM, network segmentation, and audit logging",
      "Enforcing organisation-wide guardrails with allow-list Service Control Policies and AWS Service Catalog",
      "Defining multi-cloud and hybrid governance: policies, guardrails, and architectural standards",
      "Leading cloud migration and modernisation — rehost, replatform, and refactor",
    ],
  },
  {
    category: "Platform Engineering", icon: "fas fa-layer-group",
    items: [
      "Engineering secure OpenShift, EKS, and GKE platforms with Istio, RBAC, and network policies",
      "Building modular Terraform / Terraform Cloud frameworks with policy-as-code enforcement",
      "Delivering developer self-service for infrastructure, secrets, networking, and deployments",
      "Designing enterprise backup and recovery with tag-based AWS Backup plans",
    ],
  },
  {
    category: "DevOps & Automation", icon: "fas fa-infinity",
    items: [
      "Building end-to-end CI/CD with GitHub Actions, GitLab CI, Jenkins, CircleCI, and ArgoCD",
      "Pre-deployment validation, cost estimation, post-deployment health tests, and guarded destroy workflows",
      "Automating provisioning, deployment, and operations to optimise cost, availability, and performance",
      "Full-stack observability with Prometheus, Grafana, ELK, Dynatrace, Splunk, and OpenTelemetry",
    ],
  },
  {
    category: "DevSecOps & Compliance", icon: "fas fa-shield-halved",
    items: [
      "Securing the software supply chain with SAST, DAST, SCA, SBOM generation, and image signing",
      "Policy as code with OPA Gatekeeper, Checkov, and Sentinel",
      "Zero-trust security models: least-privilege IAM, ABAC/RBAC, OAuth2/OIDC",
      "Continuous CSPM and compliance against CIS, ISO 27001, SOC2, NIST, PCI-DSS, and GDPR",
    ],
  },
  {
    category: "AI Platforms", icon: "fas fa-robot",
    items: [
      "Secure reference architectures for agentic AI on AWS Bedrock AgentCore",
      "AI security controls: Bedrock Guardrails, WAF, and multi-provider authorisers",
      "Retrieval-augmented generation with Bedrock Knowledge Bases and OpenSearch Serverless",
      "Rapid GenAI proofs of concept, such as a Groq-powered chatbot",
    ],
  },
  {
    category: "Leadership & Strategy", icon: "fas fa-users",
    items: [
      "Building, hiring, and scaling Platform Engineering and DevSecOps teams",
      "Mentoring engineers through workshops and design reviews",
      "Translating strategic goals into executable platform roadmaps",
      "Aligning platform strategy with C-suite, security, and compliance stakeholders",
    ],
  },
];

/*
  Working strengths, each backed by something concrete from the career history in
  data/profile.js. No self-ratings or unverifiable numbers: evidence over adjectives.
*/
const SOFT_SKILLS = [
  { name: "Building platform teams", icon: "fas fa-users", description: "Standing up teams and the ways of working around them.", evidence: ["Built, hired and scaled Platform Engineering and DevSecOps teams at Accenture", "Introduced team standards, runbooks and on-call", "Led onboarding, mentoring and technology training at Wipro"] },
  { name: "Stakeholder alignment", icon: "fas fa-comments", description: "Turning strategy into something engineers can deliver.", evidence: ["Translating strategic goals into platform roadmaps with architecture, product and engineering leadership", "Working with security and compliance stakeholders on ISO 27001, SOC2 and NIST controls"] },
  { name: "Architecture & problem solving", icon: "fas fa-lightbulb", description: "Designing foundations that other teams build on.", evidence: ["Multi-account landing zones on AWS and GCP", "Secure reference architecture for agentic AI on AWS Bedrock", "Migration assessment and wave planning under the AWS MAP program"] },
  { name: "Mentoring", icon: "fas fa-chalkboard-teacher", description: "Growing engineers through real design work.", evidence: ["Mentoring platform engineers through workshops and design reviews", "Fostering an automation-first culture"] },
  { name: "Governance thinking", icon: "fas fa-chess", description: "Guardrails that keep teams fast and safe.", evidence: ["Allow-list Service Control Policies across an AWS organisation", "Multi-cloud and hybrid governance standards", "Sentinel and OPA policy as code"] },
  { name: "Cross-industry delivery", icon: "fas fa-handshake", description: "Shipping in different domains and team shapes.", evidence: ["Delivery for global clients across financial services, retail and telecommunications", "Consulting engagements at Cognizant, Accenture and Thoughtworks"] },
];

const TABS = [
  { id: "technical", icon: "fas fa-code", label: "Technical Skills" },
  { id: "radar", icon: "fas fa-bullseye", label: "Tech Radar" },
  { id: "responsibilities", icon: "fas fa-star", label: "Responsibilities" },
  { id: "soft", icon: "fas fa-users", label: "Ways of working" },
  { id: "certifications", icon: "fas fa-certificate", label: "Certifications" },
];

const Skills = () => {
  const [activeTab, setActiveTab] = useState("technical");
  const [search, setSearch] = useState("");
  const [activeRespCategory, setActiveRespCategory] = useState(0);
  const respCategory = RESPONSIBILITY_CATEGORIES[activeRespCategory];
  const [openSkill, setOpenSkill] = useState(null);
  const closeSkill = useCallback(() => setOpenSkill(null), []);

  // Focus cards jump to their category in the Technical Skills tab.
  const showCategory = (id) => {
    setActiveTab("technical");
    setSearch("");
    requestAnimationFrame(() => {
      document.getElementById(`skills-${id}`)?.scrollIntoView({ block: "start" });
    });
  };

  const filteredCategories = SKILL_CATEGORIES.map((cat) => ({
    ...cat,
    skills: cat.skills.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    ),
  })).filter((cat) => cat.skills.length > 0);

  return (
    <div className="container">
      <Reveal as="section" style={{ marginBottom: "var(--space-xl)" }}>
        <FocusAreas onSelect={showCategory} />
      </Reveal>

      <Reveal as="section" className="section" style={{ paddingTop: 0 }}>
        <div className="project-toolbar" style={{ marginBottom: 0 }}>
          <div className="tabs" style={{ marginBottom: 0, borderBottom: "none" }} role="tablist">
            {TABS.map((tab) => (
              <button key={tab.id} role="tab" aria-selected={activeTab === tab.id} className={`tab-btn ${activeTab === tab.id ? "active" : ""}`} onClick={() => setActiveTab(tab.id)}>
                <i className={tab.icon} aria-hidden="true"></i> {tab.label}
              </button>
            ))}
          </div>
          {activeTab === "technical" && (
            <div className="project-search">
              <i className="fas fa-search" aria-hidden="true"></i>
              <input type="text" placeholder="Search skills or tags..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          )}
        </div>
        <div style={{ borderBottom: "1px solid var(--color-border)", marginBottom: "var(--space-lg)" }}></div>

        {activeTab === "radar" && <TechRadar />}

        {activeTab === "technical" && (
          <div className="stack" style={{ '--gap': 'var(--space-xl)' }}>
            {(search ? filteredCategories : SKILL_CATEGORIES).map((cat) => (
              <div key={cat.id} id={`skills-${cat.id}`} className="skills-category">
                <h3 className="cluster" style={{ '--gap': 'var(--space-2xs)', fontSize: "var(--fs-md)", marginBottom: "var(--space-sm)" }}>
                  <i className={cat.icon} style={{ color: "var(--color-accent)" }} aria-hidden="true"></i> {cat.title}
                </h3>
                <div className="grid grid-auto-lg">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className={`card card-pad card-hover ${skill.featured ? "skill-featured" : ""}`}>
                      <div className="spread">
                        <h4 style={{ fontSize: "var(--fs-md)" }}>
                          <button
                            type="button"
                            className="card-stretch"
                            aria-haspopup="dialog"
                            onClick={() => setOpenSkill({ ...skill, category: cat.title })}
                          >
                            {skill.name}
                          </button>
                        </h4>
                        <span className={`tag ${skill.featured ? "tag-accent" : ""}`}>{skill.featured ? "Core · " : ""}{levelLabel(skill.level)}</span>
                      </div>
                      {skill.experience && (
                        <p style={{ fontSize: "var(--fs-xs)", color: "var(--color-text-tertiary)", margin: "var(--space-2xs) 0" }}>
                          {skill.experience}
                        </p>
                      )}
                      <div className="tag-list" style={{ marginTop: "var(--space-sm)" }}>
                        {skill.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "responsibilities" && (
          <>
            <div className="tabs" role="tablist">
              {RESPONSIBILITY_CATEGORIES.map((c, i) => (
                <button key={c.category} role="tab" aria-selected={activeRespCategory === i} className={`tab-btn ${activeRespCategory === i ? "active" : ""}`} onClick={() => setActiveRespCategory(i)}>
                  <i className={c.icon} aria-hidden="true"></i> {c.category}
                </button>
              ))}
            </div>
            <div className="grid grid-2" style={{ '--gap': 'var(--space-sm)' }}>
              {respCategory.items.map((item) => (
                <div key={item} className="card card-pad cluster" style={{ '--gap': 'var(--space-xs)', alignItems: 'flex-start', flexWrap: 'nowrap' }}>
                  <span className="icon-tile" style={{ width: 32, height: 32, fontSize: '0.85rem' }}><i className="fas fa-check"></i></span>
                  <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--color-text-secondary)' }}>{item}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "soft" && (
          <div className="grid grid-auto-lg">
            {SOFT_SKILLS.map((skill) => (
              <div key={skill.name} className="card card-pad">
                <span className="icon-tile" style={{ marginBottom: "var(--space-sm)" }}><i className={skill.icon}></i></span>
                <h3 style={{ fontSize: "var(--fs-md)", marginBottom: "var(--space-2xs)" }}>{skill.name}</h3>
                <p style={{ fontSize: "var(--fs-sm)", color: "var(--color-text-secondary)", marginBottom: "var(--space-sm)" }}>{skill.description}</p>
                <ul className="stack" style={{ '--gap': '0.35rem' }}>
                  {skill.evidence.map((a) => (
                    <li key={a} className="cluster" style={{ '--gap': '0.5rem', fontSize: "var(--fs-sm)", flexWrap: "nowrap", alignItems: "flex-start" }}>
                      <i className="fas fa-check-circle" style={{ color: "var(--color-accent)" }} aria-hidden="true"></i> {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {activeTab === "certifications" && (
          <>
            <div className="grid grid-auto-lg">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.name} className="card card-pad">
                  <span className="icon-tile" style={{ marginBottom: "var(--space-sm)" }}><i className={cert.icon}></i></span>
                  <h3 style={{ fontSize: "var(--fs-sm)", lineHeight: 1.3 }}>{cert.name}</h3>
                  <p style={{ fontSize: "var(--fs-xs)", color: "var(--color-text-tertiary)", marginTop: "var(--space-2xs)" }}>{cert.issuer} &middot; earned {cert.year}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </Reveal>

      <SkillModal skill={openSkill} onClose={closeSkill} />
    </div>
  );
};

export default Skills;
