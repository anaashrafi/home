/*
  Work: the landing-zone reference diagram and case studies.

  Everything here is grounded in EXPERIENCES (profile.js). Evidence entries point at an
  experience id plus a phrase that appears in one of its highlights; the UI quotes that
  highlight verbatim, so nothing is shown that the career history doesn't already say.
*/
import { EXPERIENCES } from "./profile";

const byId = Object.fromEntries(EXPERIENCES.map((e) => [e.id, e]));

/** Resolve `{ exp, match }` to the highlight (or description) that contains `match`. */
export const resolveEvidence = ({ exp, match }) => {
  const e = byId[exp];
  if (!e) return null;
  const re = new RegExp(match.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  const text = e.highlights.find((h) => re.test(h)) || (re.test(e.description) ? e.description : null);
  return text ? { id: e.id, company: e.company, duration: e.duration, current: !e.end, text } : null;
};

/*
  Landing zone: a generic AWS multi-account layout. Labelled in the UI as a reference
  architecture, not any one employer's estate.
*/
export const LANDING_ZONE = {
  root: {
    id: "management",
    label: "Management account",
    sub: "AWS Organizations",
    summary:
      "The root of the organisation. It owns consolidated billing and the organisation-wide guardrails, and runs no workloads of its own.",
    controls: ["Service Control Policies (allow-list)", "Consolidated billing", "Delegated administration", "Account vending"],
    evidence: [
      { exp: "auspost", match: "Service Control Policies" },
      { exp: "accenture", match: "multi-account Cloud Landing Zones" },
      { exp: "cognizant", match: "Cloud Landing Zones" },
    ],
  },
  ous: [
    {
      id: "security",
      label: "Security OU",
      summary: "Accounts that security owns. Workload teams can't change them, and every other account reports into them.",
      controls: ["Organisation-wide audit trail", "Immutable log storage", "CSPM findings aggregated centrally"],
      evidence: [
        { exp: "accenture", match: "CSPM" },
        { exp: "cognizant", match: "CSPM" },
      ],
      accounts: [
        {
          id: "log-archive",
          label: "Log archive",
          summary: "A central, write-once destination for audit and access logs from every account.",
          controls: ["Org-wide audit logging", "Retention and object lock", "Read-only access for investigations"],
          evidence: [{ exp: "accenture", match: "audit logging" }],
        },
        {
          id: "audit",
          label: "Audit / security tooling",
          summary: "Delegated admin for posture management: benchmarks, findings and automated remediation.",
          controls: ["CIS benchmark checks", "Automated remediation", "SIEM integration"],
          evidence: [
            { exp: "accenture", match: "CIS benchmark" },
            { exp: "cognizant", match: "SIEM" },
          ],
        },
      ],
    },
    {
      id: "infrastructure",
      label: "Infrastructure OU",
      summary: "Shared platform capabilities: connectivity, and the services teams consume instead of building their own.",
      controls: ["Hub-and-spoke networking", "Centralised IAM", "Self-service within guardrails"],
      evidence: [{ exp: "cognizant", match: "self-service" }],
      accounts: [
        {
          id: "network",
          label: "Network hub",
          summary: "Transit Gateway hub with segmented routing between environments and controlled egress.",
          controls: ["Transit Gateway", "Network segmentation", "Inspected egress"],
          evidence: [
            { exp: "accenture", match: "Transit Gateway" },
            { exp: "cognizant", match: "network segmentation" },
          ],
        },
        {
          id: "shared-services",
          label: "Shared services",
          summary: "Pre-approved building blocks offered as products, plus organisation-wide backup policy.",
          controls: ["Service Catalog products", "Tag-based AWS Backup plans", "New-service onboarding"],
          evidence: [
            { exp: "auspost", match: "Service Catalog" },
            { exp: "auspost", match: "AWS Backup" },
          ],
        },
      ],
    },
    {
      id: "workloads",
      label: "Workloads OU",
      summary: "Application accounts, split by environment so that production gets the strictest policies.",
      controls: ["Environment-scoped SCPs", "Policy-as-code in pipelines", "Signed, scanned artefacts only"],
      evidence: [
        { exp: "accenture", match: "Sentinel" },
        { exp: "accenture", match: "supply chain" },
      ],
      accounts: [
        {
          id: "prod",
          label: "Production",
          summary: "Deployed only by pipelines. Humans get break-glass access, not standing access.",
          controls: ["Pipeline-only deploys", "Least-privilege roles", "Guardrails in the request path"],
          evidence: [{ exp: "thoughtworks", match: "AI security in the request path" }],
        },
        {
          id: "nonprod",
          label: "Non-production",
          summary: "Dev and test accounts that mirror production's guardrails with looser quotas.",
          controls: ["Same modules as prod", "Ephemeral environments", "Cost guardrails"],
          evidence: [{ exp: "accenture", match: "Modular Terraform" }],
        },
      ],
    },
    {
      id: "sandbox",
      label: "Sandbox OU",
      summary: "Room to experiment, with hard limits on spend and no route into production networks.",
      controls: ["Budget alerts and caps", "No peering to prod", "Auto-expiry"],
      evidence: [{ exp: "accenture", match: "cost guardrails" }],
      accounts: [
        {
          id: "experiments",
          label: "Experiments",
          summary: "Short-lived accounts for proofs of concept, cleaned up automatically.",
          controls: ["Time-boxed", "Isolated networking"],
          evidence: [],
        },
      ],
    },
  ],
};

/*
  Case studies. Drafted only from the career history in profile.js.
  `outcomes` is intentionally empty: add real, shareable results (numbers you can stand
  behind) and the section appears automatically. Example:
    outcomes: ["New AWS services approved in days rather than weeks"],
*/
export const CASE_STUDIES = [
  {
    slug: "organisation-guardrails",
    exp: "auspost",
    status: "In progress",
    title: "Allow-list guardrails and service onboarding for an AWS organisation",
    summary:
      "Moving an enterprise AWS organisation to allow-list Service Control Policies, with a Service Catalog offering and an onboarding path for new services.",
    context: [
      "Enterprise AWS estates tend to grow by exception. Deny-list policies stop the known-bad, but every new service is available by default, and nobody quite owns the decision to use it.",
      "The work at Australia Post is part of a wider platform modernisation and multi-cloud governance effort across AWS and hybrid cloud.",
    ],
    approach: [
      { title: "Allow-list SCPs", body: "Implementing allow-list Service Control Policies across the AWS organisation, so a service is used only after it has been reviewed." },
      { title: "A way in, not just a wall", body: "Pairing the guardrails with a new-service onboarding process and an AWS Service Catalog offering, so teams have a supported route to what they need." },
      { title: "Backup as policy", body: "Delivering enterprise backup and recovery with AWS Backup, using tag-based plans for short- and long-term retention." },
      { title: "Standards that outlast the project", body: "Defining multi-cloud and hybrid governance (guardrails, policies and architectural standards), and mentoring platform engineers through workshops and design reviews." },
    ],
    stack: ["AWS Organizations", "SCPs", "Service Catalog", "AWS Backup", "IAM", "Terraform"],
    outcomes: [],
  },
  {
    slug: "secure-agentic-ai",
    exp: "thoughtworks",
    status: "Delivered",
    title: "A secure reference architecture for agentic AI on AWS",
    summary:
      "Designing and building, in Terraform, an AWS reference architecture for agentic AI workloads on Bedrock AgentCore, with security in the request path.",
    context: [
      "Agentic AI workloads add new ways to fail: prompt injection, leaked PII, and agents that call tools with more privilege than they should have.",
      "The goal was a reusable reference architecture with layered ingress, a private runtime and managed agent tiers, all provisioned as code.",
    ],
    approach: [
      { title: "Authenticate every request", body: "A multi-provider Lambda authoriser (Kinde, Cognito, HMAC, SigV4) behind API Gateway and WAF." },
      { title: "Guardrails in the path", body: "Bedrock Guardrails to defend against prompt injection and PII exposure, applied inline rather than after the fact." },
      { title: "Grounded retrieval", body: "Retrieval-augmented generation with Bedrock Knowledge Bases, Titan embeddings and OpenSearch Serverless." },
      { title: "Shift-left on the infrastructure", body: "Terraform throughout, scanned with Checkov in CircleCI and GitHub Actions pipelines." },
    ],
    stack: ["AWS Bedrock", "AgentCore", "Guardrails", "OpenSearch Serverless", "API Gateway", "WAF", "Terraform", "Checkov"],
    outcomes: [],
  },
  {
    slug: "landing-zones-supply-chain",
    exp: "accenture",
    status: "Delivered",
    title: "Multi-account landing zones and a secured software supply chain",
    summary:
      "Multi-account landing zones on AWS and GCP, Terraform with policy as code, and supply-chain security built into CI/CD across several enterprise programmes.",
    context: [
      "Several enterprise programmes each needed secure, repeatable delivery from development through to production, and an audit trail that would stand up to review.",
      "As DevSecOps and Platform Engineering Lead I set the strategy, and built and scaled the teams to deliver it.",
    ],
    approach: [
      { title: "Landing zones first", body: "Multi-account landing zones on AWS and GCP with centralised IAM, Transit Gateway, audit logging and cost guardrails." },
      { title: "Policy as code", body: "Modular Terraform and Terraform Cloud frameworks with Sentinel policies, for audit-ready provisioning." },
      { title: "Supply chain, end to end", body: "SAST, DAST, SCA, SBOM generation and image signing built into CI/CD." },
      { title: "Posture, continuously", body: "CSPM across AWS and GCP with CIS benchmark enforcement and automated remediation." },
    ],
    stack: ["AWS", "GCP", "Terraform Cloud", "Sentinel", "OPA Gatekeeper", "Snyk", "SonarQube", "EKS", "GKE"],
    outcomes: [],
  },
];

export const caseStudyBySlug = (slug) => CASE_STUDIES.find((c) => c.slug === slug);
export const experienceFor = (id) => byId[id];
