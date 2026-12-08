import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import LandingZoneDiagram from "../components/work/LandingZoneDiagram";
import { CASE_STUDIES, experienceFor } from "../data/work";

const WorkPage = () => (
  <div>
    <PageHeader
      kicker="~/work"
      title="Selected Work"
      subtitle="Case studies from recent roles, and the multi-account pattern most of them start from."
    />

    <section className="section-sm">
      <div className="container">
        <div className="work-grid">
          {CASE_STUDIES.map((c, i) => {
            const exp = experienceFor(c.exp);
            return (
              <Reveal key={c.slug} as="article" className="card card-hover card-pad work-card">
                <div className="work-card-meta">
                  <span className="work-card-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>{exp.company}</span>
                  <span className={`work-status ${c.status === "In progress" ? "live" : ""}`}>{c.status}</span>
                </div>
                <h2 className="work-card-title">
                  <Link to={`/work/${c.slug}`} className="card-stretch">{c.title}</Link>
                </h2>
                <p className="work-card-summary">{c.summary}</p>
                <div className="tag-list">
                  {c.stack.slice(0, 5).map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <span className="work-card-cta" aria-hidden="true">Read case study →</span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{"// interactive"}</span>
          <h2 className="section-title">Anatomy of a landing zone.</h2>
          <p className="lz-intro">
            A generic AWS multi-account layout. It isn't any one employer's estate. Select a layer to see what it's for, the controls it usually carries, and where I've built it.
          </p>
        </div>
        <LandingZoneDiagram />
      </div>
    </section>
  </div>
);

export default WorkPage;
