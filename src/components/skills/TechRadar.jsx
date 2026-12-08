import React, { useMemo, useState } from "react";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { radarData, levelLabel } from "../../data/profile";

const SIZE = 420;
const C = SIZE / 2;
const R = 150;
const RINGS = [25, 50, 75, 100];

const polar = (i, n, value) => {
  const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
  const r = (value / 100) * R;
  return [C + r * Math.cos(angle), C + r * Math.sin(angle)];
};

const TechRadar = () => {
  const data = useMemo(() => radarData(), []);
  const [active, setActive] = useState(0);
  const [ref, visible] = useIntersectionObserver({ threshold: 0.3, triggerOnce: true });
  const n = data.length;
  const current = data[active];

  const shape = data.map((d, i) => polar(i, n, d.score).join(",")).join(" ");

  return (
    <div className="radar" ref={ref}>
      <div className="radar-chart">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`Skill radar: ${data.map((d) => `${d.domain} ${levelLabel(d.score)}`).join(", ")}`}>
          <defs>
            <pattern id="radar-fill" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" style={{ fill: "var(--color-accent)", opacity: 0.14 }} />
              <rect width="3" height="8" style={{ fill: "var(--color-accent)", opacity: 0.35 }} />
            </pattern>
          </defs>

          {RINGS.map((ring) => (
            <polygon
              key={ring}
              className="radar-ring"
              points={data.map((_, i) => polar(i, n, ring).join(",")).join(" ")}
            />
          ))}

          {data.map((d, i) => {
            const [x, y] = polar(i, n, 100);
            return <line key={d.domain} x1={C} y1={C} x2={x} y2={y} className={`radar-axis ${i === active ? "active" : ""}`} />;
          })}

          <g className={`radar-shape ${visible ? "in" : ""}`} style={{ transformOrigin: `${C}px ${C}px` }}>
            <polygon points={shape} fill="url(#radar-fill)" style={{ stroke: "var(--color-accent)" }} strokeWidth="2" strokeLinejoin="round" />
            {data.map((d, i) => {
              const [x, y] = polar(i, n, d.score);
              return (
                <circle
                  key={d.domain}
                  cx={x}
                  cy={y}
                  r={i === active ? 7 : 4.5}
                  className={`radar-point ${i === active ? "active" : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                />
              );
            })}
          </g>

          {data.map((d, i) => {
            const [x, y] = polar(i, n, 122);
            const anchor = Math.abs(x - C) < 8 ? "middle" : x > C ? "start" : "end";
            return (
              <text
                key={d.domain}
                x={x}
                y={y}
                textAnchor={anchor}
                dominantBaseline="middle"
                className={`radar-label ${i === active ? "active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                {d.domain}
              </text>
            );
          })}
        </svg>
      </div>

      <div className="radar-side">
        <div className="radar-domains" role="tablist" aria-label="Skill domains">
          {data.map((d, i) => (
            <button
              key={d.domain}
              role="tab"
              aria-selected={i === active}
              className={`radar-domain ${i === active ? "active" : ""}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <span>{d.domain}</span>
              <span className="radar-domain-score">{levelLabel(d.score)}</span>
            </button>
          ))}
        </div>

        <div className="card card-pad radar-detail" role="tabpanel" key={current.domain}>
          <div className="spread" style={{ marginBottom: "var(--space-sm)" }}>
            <h3>{current.domain}</h3>
            <span className="tag tag-accent">{levelLabel(current.score)}</span>
          </div>
          <ul className="stack" style={{ "--gap": "0.85rem" }}>
            {current.skills.map((s) => (
              <li key={s.name}>
                <div className="spread" style={{ fontSize: "var(--fs-sm)", marginBottom: 2 }}>
                  <strong>{s.name}</strong>
                  <span className="radar-meta">{levelLabel(s.level)}</span>
                </div>
                <span className="radar-meta">{s.tags.slice(0, 3).join(" · ")}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TechRadar;
