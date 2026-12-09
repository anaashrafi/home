/*
  Work: the landing-zone reference diagram.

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
