import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LANDING_ZONE, resolveEvidence } from "../../data/work";

const buildNodes = () => {
  const map = { [LANDING_ZONE.root.id]: { ...LANDING_ZONE.root, kind: "Organisation root" } };
  LANDING_ZONE.ous.forEach((ou) => {
    map[ou.id] = { ...ou, kind: "Organisational unit" };
    ou.accounts.forEach((a) => {
      map[a.id] = { ...a, kind: `Account · ${ou.label}` };
    });
  });
  return map;
};
const NODES = buildNodes();

const Node = ({ node, selected, onSelect, className = "" }) => (
  <button
    type="button"
    className={`lz-node ${className} ${selected ? "selected" : ""}`}
    aria-pressed={selected}
    onClick={() => onSelect(node.id)}
  >
    <span className="lz-node-label">{node.label}</span>
    {node.sub && <span className="lz-node-sub">{node.sub}</span>}
  </button>
);

const LandingZoneDiagram = () => {
  const [selectedId, setSelectedId] = useState(LANDING_ZONE.root.id);
  const detailRef = useRef(null);
  // Stacked layout (narrow screens): bring the details into view after a selection.
  const select = (id) => {
    setSelectedId(id);
    if (window.matchMedia("(max-width: 960px)").matches) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }));
    }
  };
  const selected = NODES[selectedId];
  const evidence = selected.evidence.map(resolveEvidence).filter(Boolean);

  return (
    <div className="lz">
      <div className="lz-diagram card card-pad" role="group" aria-label="Landing zone diagram. Select a layer to see details.">
        <span className="lz-fig" aria-hidden="true">FIG. 02 · Reference architecture</span>
        <div className="lz-root-row">
          <Node node={LANDING_ZONE.root} selected={selectedId === LANDING_ZONE.root.id} onSelect={select} className="lz-root" />
        </div>
        <div className="lz-ous">
          {LANDING_ZONE.ous.map((ou) => (
            <div key={ou.id} className={`lz-ou ${selectedId === ou.id ? "selected" : ""}`}>
              <Node node={ou} selected={selectedId === ou.id} onSelect={select} className="lz-ou-head" />
              <div className="lz-accounts">
                {ou.accounts.map((a) => (
                  <Node key={a.id} node={a} selected={selectedId === a.id} onSelect={select} className="lz-account" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside ref={detailRef} className="lz-detail card card-pad" aria-live="polite">
        <span className="lz-kind">{selected.kind}</span>
        <h3 className="lz-title">{selected.label}</h3>
        <p className="lz-summary">{selected.summary}</p>

        <h4 className="lz-sub">Typical controls</h4>
        <ul className="lz-controls">
          {selected.controls.map((c) => <li key={c}>{c}</li>)}
        </ul>

        <h4 className="lz-sub">Where I've built this</h4>
        {evidence.length ? (
          <ul className="lz-evidence">
            {evidence.map((ev, i) => (
              <li key={`${ev.id}-${i}`}>
                <span className="lz-ev-co">
                  {ev.company}
                  {ev.current && <span className="lz-ev-now">now</span>}
                </span>
                <span className="lz-ev-text">{ev.text}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="lz-empty">Standard pattern; not called out in a specific role.</p>
        )}
        <Link to="/experience" className="lz-more">Full career history →</Link>
      </aside>
    </div>
  );
};

export default LandingZoneDiagram;
