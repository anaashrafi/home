import React from "react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import {
  EXPERIENCES, SUMMARY, SKILL_CATEGORIES, CERTIFICATIONS, CONTACT_EMAIL, LINKS, LOCATION, CURRENT_ROLE,
} from "../data/profile";

/* A resume generated from the same data as the rest of the site, styled to print cleanly. */
const ResumePage = () => {
  useDocumentTitle("Resume", "Anurag Vaidhya: experience, skills and certifications.");
  const roles = [...EXPERIENCES].reverse();

  return (
    <div className="container resume-wrap">
      <div className="resume-actions no-print">
        <span className="resume-note">Generated from this site's data, so it always matches the rest of the site.</span>
        <div className="resume-buttons">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
            <i className="fas fa-download" aria-hidden="true"></i> Print / save as PDF
          </button>
          <a href={LINKS.resume} className="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer">
            <i className="fas fa-file-arrow-down" aria-hidden="true"></i> Designed PDF
          </a>
        </div>
      </div>

      <article className="resume card">
        <header className="resume-head">
          <div>
            <h1 className="resume-name">Anurag Vaidhya</h1>
            <p className="resume-title">{CURRENT_ROLE.position} · {CURRENT_ROLE.company}</p>
          </div>
          <ul className="resume-contact">
            <li>{LOCATION.city}, {LOCATION.country}</li>
            <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            <li><a href={LINKS.linkedin}>linkedin.com/in/anurag-vaidhya</a></li>
            <li><a href={LINKS.github}>github.com/anuu1989</a></li>
          </ul>
        </header>

        <section className="resume-section">
          <h2>Summary</h2>
          {SUMMARY.map((p) => <p key={p}>{p}</p>)}
        </section>

        <section className="resume-section">
          <h2>Experience</h2>
          {roles.map((e) => (
            <div key={e.id} className="resume-role">
              <div className="resume-role-head">
                <h3>{e.position}</h3>
                <span className="resume-dates">{e.duration}</span>
              </div>
              <p className="resume-co">{e.company}</p>
              <ul>
                {e.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-section resume-cols">
          <div>
            <h2>Skills</h2>
            <dl className="resume-skills">
              {SKILL_CATEGORIES.map((c) => (
                <React.Fragment key={c.id}>
                  <dt>{c.title}</dt>
                  <dd>{c.skills.map((s) => s.name).join(", ")}</dd>
                </React.Fragment>
              ))}
            </dl>
          </div>
          <div>
            <h2>Certifications</h2>
            <ul className="resume-certs">
              {CERTIFICATIONS.map((c) => (
                <li key={c.name}><span>{c.name}</span> <span className="resume-dates">{c.year}</span></li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </div>
  );
};

export default ResumePage;
