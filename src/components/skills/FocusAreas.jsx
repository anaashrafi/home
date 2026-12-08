import React from "react";
import { FOCUS_AREAS } from "../../data/profile";

/**
 * Ordered core-focus strip: Cloud (AWS → GCP → Azure) → Platform → DevOps → DevSecOps.
 * Pass onSelect to make each card a button (the Skills page uses it to jump to that category).
 */
const FocusAreas = ({ compact = false, onSelect }) => (
  <ol className={`focus ${compact ? "focus-compact" : ""}`} aria-label="Core focus areas, in priority order">
    {FOCUS_AREAS.map((area, i) => (
      <li key={area.id} className="focus-item">
        <span className="focus-rank">0{i + 1}</span>
        <span className="focus-icon"><i className={area.icon} aria-hidden="true"></i></span>
        <span className="focus-body">
          <strong>
            {onSelect ? (
              <button type="button" className="card-stretch" onClick={() => onSelect(area.id)} aria-label={`Show ${area.label} skills`}>
                {area.label}
              </button>
            ) : (
              area.label
            )}
          </strong>
          <span className="focus-items">
            {area.items.map((item, j) => (
              <span key={item} className={i === 0 && j === 0 ? "focus-chip focus-chip-lead" : "focus-chip"}>{item}</span>
            ))}
          </span>
        </span>
      </li>
    ))}
  </ol>
);

export default FocusAreas;
