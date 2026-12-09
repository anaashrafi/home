import React, { useState, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { showBlog, FirstName, LastName } from "../editable-stuff/configurations.json";
import { useTheme } from "../context/ThemeContext";
import { CONTACT_EMAIL, LINKS } from "../data/profile";
import { copyWithToast } from "../lib/toast";

const PRIMARY = [
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
];

const MORE = [
  { to: "/work", label: "Architecture", icon: "fas fa-diagram-project", desc: "Interactive landing zone" },
  { to: "/resume", label: "Resume", icon: "fas fa-file-lines", desc: "Printable, always current" },
  { to: "/leadership", label: "Leadership", icon: "fas fa-users-cog", desc: "Style & engineering management" },
  { to: "/interests", label: "Interests", icon: "fas fa-compass", desc: "Life outside work" },
  { to: "/status", label: "Status", icon: "fas fa-heart-pulse", desc: "Live site health" },
];

const useScrollProgress = () => {
  const [state, setState] = useState({ progress: 0, scrolled: false });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setState({
        progress: max > 0 ? Math.min(window.scrollY / max, 1) : 0,
        scrolled: window.scrollY > 12,
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return state;
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Theme switch as a circular wipe from the click point (View Transitions API). */
const toggleWithReveal = (event, toggleTheme) => {
  if (!document.startViewTransition || prefersReducedMotion()) {
    toggleTheme();
    return;
  }
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX || rect.left + rect.width / 2;
  const y = event.clientY || rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = document.startViewTransition(() => flushSync(toggleTheme));
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  }).catch(() => {});
};

const Navbar = ({ onOpenCommandPalette }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const { progress, scrolled } = useScrollProgress();
  const { resolvedTheme, toggleTheme } = useTheme();
  const location = useLocation();
  const moreRef = useRef(null);
  const menuBtnRef = useRef(null);
  const [menuOrigin, setMenuOrigin] = useState({ x: "100%", y: "0px" });

  const more = showBlog ? [...MORE, { to: "/blog", label: "Blog", icon: "fas fa-pen-nib", desc: "Writing & notes" }] : MORE;
  const isActive = (to) => (to === "/" ? location.pathname === "/" : location.pathname.startsWith(to));
  const moreActive = more.some((m) => isActive(m.to));

  useEffect(() => {
    setIsMenuOpen(false);
    setIsMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMoreOpen) return;
    const onDown = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setIsMoreOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsMoreOpen(false);
        moreRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [isMoreOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    if (!isMenuOpen) return () => { document.body.style.overflow = ""; };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  // Arrow keys move between "More" items; opening it from the keyboard focuses the first one.
  const onMoreKeyDown = (e) => {
    const items = [...(moreRef.current?.querySelectorAll('[role="menuitem"]') ?? [])];
    if (!items.length) return;
    const i = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isMoreOpen) setIsMoreOpen(true);
      requestAnimationFrame(() => items[(i + 1) % items.length].focus());
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      requestAnimationFrame(() => items[(i - 1 + items.length) % items.length].focus());
    } else if (e.key === "Home" && isMoreOpen) {
      e.preventDefault();
      items[0].focus();
    } else if (e.key === "End" && isMoreOpen) {
      e.preventDefault();
      items[items.length - 1].focus();
    }
  };

  const toggleMenu = () => {
    const rect = menuBtnRef.current?.getBoundingClientRect();
    if (rect) setMenuOrigin({ x: `${rect.left + rect.width / 2}px`, y: `${rect.top + rect.height / 2}px` });
    setIsMenuOpen((v) => !v);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""} ${isMenuOpen ? "menu-open" : ""}`} aria-label="Main navigation">
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand" aria-label={`${FirstName} ${LastName} — home`}>
            <img src="/logo_av_navbar.svg" alt="" />
            <span className="navbar-brand-title">
              {FirstName} {LastName}
              <span className="navbar-brand-sub">Cloud · Platform · DevSecOps</span>
            </span>
          </Link>

          <div className="navbar-links">
            {PRIMARY.map((item) => (
              <Link key={item.to} to={item.to} className={`navbar-link ${isActive(item.to) ? "active" : ""}`} aria-current={isActive(item.to) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
            <div className="navbar-more" ref={moreRef} onKeyDown={onMoreKeyDown}>
              <button
                type="button"
                className={`navbar-link ${moreActive ? "active" : ""}`}
                aria-expanded={isMoreOpen}
                aria-haspopup="true"
                onClick={(e) => {
                  setIsMoreOpen((v) => !v);
                  // Keyboard activation (Enter/Space) reports detail 0: move focus into the menu.
                  if (e.detail === 0 && !isMoreOpen) {
                    requestAnimationFrame(() => moreRef.current?.querySelector('[role="menuitem"]')?.focus());
                  }
                }}
              >
                More <i className={`fas fa-chevron-down navbar-more-chev ${isMoreOpen ? "open" : ""}`} aria-hidden="true"></i>
              </button>
              <div className={`navbar-more-menu ${isMoreOpen ? "open" : ""}`} role="menu">
                {more.map((item, i) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    tabIndex={isMoreOpen ? 0 : -1}
                    className={`navbar-more-item ${isActive(item.to) ? "active" : ""}`}
                    style={{ "--i": i }}
                  >
                    <span className="icon-tile"><i className={item.icon} aria-hidden="true"></i></span>
                    <span className="navbar-more-text">
                      <strong>{item.label}</strong>
                      <small>{item.desc}</small>
                    </span>
                    <i className="fas fa-arrow-right navbar-more-arrow" aria-hidden="true"></i>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="navbar-actions">
            <button type="button" className="cmdk-trigger" onClick={onOpenCommandPalette} aria-label="Search (Command K)">
              <i className="fas fa-search cmdk-trigger-icon" aria-hidden="true"></i>
              <span>Search</span>
              <kbd>&#8984;K</kbd>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={(e) => toggleWithReveal(e, toggleTheme)}
              aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
            >
              <i className={resolvedTheme === "dark" ? "fas fa-sun" : "fas fa-moon"} aria-hidden="true"></i>
            </button>
            <Link to="/contact" className="btn btn-primary btn-sm navbar-cta">
              Let's talk
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              className="navbar-menu-btn"
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="hamburger"><span></span><span></span><span></span></span>
            </button>
          </div>
        </div>
        <div className="navbar-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true"></div>
      </nav>

      <div
        className={`navbar-mobile ${isMenuOpen ? "open" : ""}`}
        aria-hidden={!isMenuOpen}
        style={{ "--menu-x": menuOrigin.x, "--menu-y": menuOrigin.y }}
      >
        <nav className="navbar-mobile-links" aria-label="Mobile navigation">
          {[{ to: "/", label: "Home" }, ...PRIMARY, ...more, { to: "/contact", label: "Contact" }].map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              tabIndex={isMenuOpen ? 0 : -1}
              className={`navbar-mobile-link ${isActive(item.to) ? "active" : ""}`}
              style={{ transitionDelay: isMenuOpen ? `${80 + i * 35}ms` : "0ms" }}
            >
              <span><span className="navbar-mobile-index">{String(i + 1).padStart(2, "0")}</span>{item.label}</span>
              <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </Link>
          ))}
        </nav>

        <div className="navbar-mobile-foot">
          <span className="navbar-mobile-foot-label">Say hello</span>
          <button
            type="button"
            className="navbar-mobile-email"
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={() => copyWithToast(CONTACT_EMAIL, { message: "Email copied to clipboard", fallbackHref: `mailto:${CONTACT_EMAIL}` })}
          >
            {CONTACT_EMAIL} <i className="far fa-copy" aria-hidden="true"></i>
          </button>
          <div className="navbar-mobile-social">
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="icon-btn" tabIndex={isMenuOpen ? 0 : -1} aria-label="GitHub"><i className="fab fa-github" aria-hidden="true"></i></a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" tabIndex={isMenuOpen ? 0 : -1} aria-label="LinkedIn"><i className="fab fa-linkedin" aria-hidden="true"></i></a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
