import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useMountTransition } from "../../hooks/useMountTransition";
import { levelLabel, skillUsage } from "../../data/profile";

/*
  Detail dialog for one skill: level, scope note, every tag, and the roles in the
  career history where it shows up (see skillUsage in data/profile.js).
  Esc / backdrop / close button dismiss it; focus moves in on open and back on close.
*/
const SkillModal = ({ skill, onClose }) => {
  const [mounted, animateIn] = useMountTransition(Boolean(skill));
  const closeRef = useRef(null);
  // Keep the last skill rendered while the dialog animates out.
  const [shown, setShown] = useState(skill);
  if (skill && skill !== shown) setShown(skill);

  useEffect(() => {
    if (!skill) return undefined;
    const previouslyFocused = document.activeElement;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [skill, onClose]);

  // Move focus into the dialog once it is actually rendered.
  useEffect(() => {
    if (skill && mounted) closeRef.current?.focus();
  }, [skill, mounted]);

  if (!mounted || !shown) return null;
  const usage = skillUsage(shown);

  return (
    <div className={`cmdk-overlay ${animateIn ? "open" : ""}`} onMouseDown={onClose}>
      <div
        className="cmdk-panel skill-modal"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="skill-modal-title"
      >
        <header className="skill-modal-head">
          <div>
            <span className="skill-modal-kicker">{shown.category}</span>
            <h2 id="skill-modal-title">{shown.name}</h2>
            <span className={`tag ${shown.featured ? "tag-accent" : ""}`}>
              {shown.featured ? "Core · " : ""}{levelLabel(shown.level)}
            </span>
            {shown.experience && <span className="skill-modal-note">{shown.experience}</span>}
          </div>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <i className="fas fa-times" aria-hidden="true"></i>
          </button>
        </header>

        <div className="skill-modal-body">
          <section>
            <h3 className="skill-modal-label">Covers</h3>
            <div className="tag-list">
              {shown.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </section>

          {usage.length > 0 && (
            <section>
              <h3 className="skill-modal-label">Where it shows up in my roles</h3>
              <ol className="skill-usage">
                {usage.map((u) => (
                  <li key={u.id}>
                    <div className="skill-usage-head">
                      <strong>{u.company}</strong>
                      <span>{u.current ? "Current" : u.duration}</span>
                    </div>
                    {u.highlights.map((h) => <p key={h}>{h}</p>)}
                    {u.stack.length > 0 && (
                      <div className="tag-list">
                        {u.stack.map((t) => <span key={t} className="tag tag-accent">{t}</span>)}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <footer className="skill-modal-foot">
          <Link to="/experience" className="btn btn-secondary btn-sm" onClick={onClose}>
            Full career timeline <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </Link>
        </footer>
      </div>
    </div>
  );
};

export default SkillModal;
