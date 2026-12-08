import React from "react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import NotFound from "../components/NotFound";
import { CASE_STUDIES, caseStudyBySlug, experienceFor } from "../data/work";

const CaseStudyPage = () => {
  const { slug } = useParams();
  const study = caseStudyBySlug(slug);
  if (!study) return <NotFound />;

  const exp = experienceFor(study.exp);
  const idx = CASE_STUDIES.indexOf(study);
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return (
    <div className="cs-page">
      <PageHeader kicker={`~/work/${study.slug}`} title={study.title} subtitle={study.summary} />

      <section className="section-sm">
        <div className="container cs">
          <aside className="cs-facts card card-pad">
            <dl>
              <dt>Role</dt>
              <dd>{exp.position}</dd>
              <dt>Where</dt>
              <dd>{exp.company}</dd>
              <dt>When</dt>
              <dd>{exp.duration}</dd>
              <dt>Status</dt>
              <dd><span className={`work-status ${study.status === "In progress" ? "live" : ""}`}>{study.status}</span></dd>
            </dl>
            <h3 className="cs-facts-sub">Stack</h3>
            <div className="tag-list">
              {study.stack.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </aside>

          <article className="cs-body">
            <Reveal as="section" className="cs-section">
              <h2><span className="cs-num">01</span> Context</h2>
              {study.context.map((p) => <p key={p}>{p}</p>)}
            </Reveal>

            <Reveal as="section" className="cs-section">
              <h2><span className="cs-num">02</span> Approach</h2>
              <ol className="cs-steps">
                {study.approach.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            {study.outcomes.length > 0 && (
              <Reveal as="section" className="cs-section">
                <h2><span className="cs-num">03</span> Outcomes</h2>
                <ul className="cs-outcomes">
                  {study.outcomes.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </Reveal>
            )}

            <div className="cs-foot">
              <Link to="/work" className="btn btn-ghost btn-sm">← All work</Link>
              <Link to={`/work/${next.slug}`} className="btn btn-secondary btn-sm">Next: {next.title.split(" ").slice(0, 5).join(" ")}… →</Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyPage;
