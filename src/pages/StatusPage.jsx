import React, { useCallback, useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import { gitHubUsername } from "../editable-stuff/configurations.json";

/* Build metadata injected by vite.config.js (see `define`). */
/* global __BUILD_INFO__ */
const BUILD = typeof __BUILD_INFO__ !== "undefined" ? __BUILD_INFO__ : { version: "dev", commit: null, time: null };
const REPO = `${gitHubUsername}/home`;
const base = import.meta.env.BASE_URL;

const timed = async (url, init) => {
  const t0 = performance.now();
  const res = await fetch(url, { cache: "no-store", ...init });
  const ms = Math.round(performance.now() - t0);
  return { res, ms };
};

/* Each check resolves to { state: "ok" | "degraded" | "down", value, detail }. */
const CHECKS = [
  {
    id: "site",
    label: "Website",
    detail: "Fetches the site's entry page",
    run: async () => {
      const { res, ms } = await timed(base);
      return { state: res.ok ? (ms > 1500 ? "degraded" : "ok") : "down", value: `${ms} ms`, detail: `HTTP ${res.status}` };
    },
  },
  {
    id: "assets",
    label: "Static assets",
    detail: "Fetches the web app manifest",
    run: async () => {
      const { res, ms } = await timed(`${base}manifest.json`);
      return { state: res.ok ? (ms > 1500 ? "degraded" : "ok") : "down", value: `${ms} ms`, detail: `HTTP ${res.status}` };
    },
  },
  {
    id: "github",
    label: "GitHub API",
    detail: "Powers the Projects page and live repo stats",
    run: async () => {
      const { res, ms } = await timed("https://api.github.com/rate_limit");
      if (!res.ok) return { state: "down", value: `HTTP ${res.status}`, detail: "Unreachable" };
      const { rate } = await res.json();
      const state = rate.remaining === 0 ? "degraded" : "ok";
      const reset = new Date(rate.reset * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      return {
        state,
        value: `${ms} ms`,
        detail: rate.remaining === 0 ? `Rate-limited for your IP until ${reset}` : `${rate.remaining}/${rate.limit} requests left for your IP`,
      };
    },
  },
];

const STATE_TEXT = { ok: "Operational", degraded: "Degraded", down: "Down", pending: "Checking…" };

const fmt = (iso) =>
  iso ? new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "unknown";

const StatusPage = () => {
  const [results, setResults] = useState({});
  const [checkedAt, setCheckedAt] = useState(null);
  const [commit, setCommit] = useState(null);
  const [running, setRunning] = useState(false);

  const runAll = useCallback(async () => {
    setRunning(true);
    setResults({});
    const entries = await Promise.all(
      CHECKS.map(async (c) => {
        try {
          return [c.id, await c.run()];
        } catch {
          return [c.id, { state: "down", value: "—", detail: "Request failed" }];
        }
      })
    );
    setResults(Object.fromEntries(entries));
    setCheckedAt(new Date());
    setRunning(false);
  }, []);

  useEffect(() => {
    // Kick off the first round of checks on mount; state is only set after the awaits resolve.
    const t = setTimeout(runAll, 0);
    fetch(`https://api.github.com/repos/${REPO}/commits?per_page=1`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(([c]) => c && setCommit({ sha: c.sha.slice(0, 7), url: c.html_url, message: c.commit.message.split("\n")[0], date: c.commit.author.date }))
      .catch(() => setCommit(false));
    return () => clearTimeout(t);
  }, [runAll]);

  const states = CHECKS.map((c) => results[c.id]?.state || "pending");
  const overall = states.includes("pending")
    ? "pending"
    : states.includes("down")
      ? "down"
      : states.includes("degraded")
        ? "degraded"
        : "ok";
  const headline = {
    pending: "Running checks…",
    ok: "All systems operational",
    degraded: "Some systems degraded",
    down: "Something is down",
  }[overall];

  return (
    <div>
      <PageHeader kicker="~/status" title="Status" subtitle="Live checks run from your browser when you open this page. There's no stored history and no padded uptime numbers." />

      <section className="section-sm">
        <div className="container status-wrap">
          <div className={`status-banner card card-pad is-${overall}`} role="status">
            <span className={`status-dot is-${overall}`} aria-hidden="true" />
            <div>
              <h2 className="status-headline">{headline}</h2>
              <p className="status-sub">{checkedAt ? `Checked at ${checkedAt.toLocaleTimeString()}` : "Checking from your browser…"}</p>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={runAll} disabled={running}>
              <i className={`fas fa-arrows-rotate ${running ? "fa-spin" : ""}`} aria-hidden="true"></i> Re-run
            </button>
          </div>

          <ul className="status-list card">
            {CHECKS.map((c) => {
              const r = results[c.id];
              const state = r?.state || "pending";
              return (
                <li key={c.id} className="status-row">
                  <span className={`status-dot is-${state}`} aria-hidden="true" />
                  <div className="status-row-main">
                    <span className="status-row-label">{c.label}</span>
                    <span className="status-row-detail">{r?.detail || c.detail}</span>
                  </div>
                  <span className="status-row-value">{r?.value || ""}</span>
                  <span className={`status-pill is-${state}`}>{STATE_TEXT[state]}</span>
                </li>
              );
            })}
          </ul>

          <div className="status-grid">
            <div className="card card-pad status-meta">
              <h3 className="status-meta-title">This build</h3>
              <dl>
                <dt>Version</dt>
                <dd>{BUILD.version}</dd>
                <dt>Commit</dt>
                <dd>
                  {BUILD.commit ? (
                    <a href={`https://github.com/${REPO}/commit/${BUILD.commit}`} target="_blank" rel="noopener noreferrer">{BUILD.commit}</a>
                  ) : "local"}
                </dd>
                <dt>Built</dt>
                <dd>{fmt(BUILD.time)}</dd>
              </dl>
            </div>
            <div className="card card-pad status-meta">
              <h3 className="status-meta-title">Latest commit on GitHub</h3>
              {commit === null && <p className="status-row-detail">Loading…</p>}
              {commit === false && <p className="status-row-detail">Couldn't reach GitHub (likely rate-limited).</p>}
              {commit && (
                <dl>
                  <dt>Commit</dt>
                  <dd><a href={commit.url} target="_blank" rel="noopener noreferrer">{commit.sha}</a></dd>
                  <dt>Message</dt>
                  <dd>{commit.message}</dd>
                  <dt>When</dt>
                  <dd>{fmt(commit.date)}</dd>
                </dl>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StatusPage;
