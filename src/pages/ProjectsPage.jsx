import React from "react";
import PageHeader from "../components/PageHeader";
import GitHubStats from "../components/github/GitHubStats";
import PortfolioSection from "../components/modern/PortfolioSection";

const ProjectsPage = () => (
  <div>
    <PageHeader
      kicker="~/projects"
      title="Projects"
      subtitle="Public repositories on GitHub: infrastructure code, automation experiments and side projects."
    />
    <div className="container" style={{ marginBottom: "var(--space-xl)" }}>
      <GitHubStats />
    </div>
    <PortfolioSection />
  </div>
);

export default ProjectsPage;
