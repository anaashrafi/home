import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ANNOUNCEMENT } from "../data/announcement";

const STORAGE_KEY = "announcement-dismissed";

const isDismissed = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === ANNOUNCEMENT.id;
  } catch {
    return false;
  }
};

/*
  Fixed bar above the navbar. While it is showing (and the page is near the top),
  html gets [data-banner] so the navbar drops below it; scrolling down tucks it away.
  Dismissal is remembered per announcement id.
*/
const AnnouncementBanner = () => {
  const [open, setOpen] = useState(() => ANNOUNCEMENT.enabled && !isDismissed());
  const [tucked, setTucked] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onScroll = () => setTucked(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // data-banner-open reserves room at the top of the page for as long as the bar exists,
  // so content doesn't jump when it tucks away on scroll.
  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-banner-open", open);
    return () => root.removeAttribute("data-banner-open");
  }, [open]);

  useEffect(() => {
    const root = document.documentElement;
    if (open && !tucked) root.setAttribute("data-banner", "");
    else root.removeAttribute("data-banner");
    return () => root.removeAttribute("data-banner");
  }, [open, tucked]);

  if (!open) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, ANNOUNCEMENT.id);
    } catch {
      /* storage blocked: dismiss for this visit only */
    }
    setOpen(false);
  };

  const Cta = ANNOUNCEMENT.href ? "a" : Link;
  const ctaProps = ANNOUNCEMENT.href
    ? { href: ANNOUNCEMENT.href, target: "_blank", rel: "noopener noreferrer" }
    : { to: ANNOUNCEMENT.to };

  return (
    <div className={`announce ${tucked ? "tucked" : ""}`} role="region" aria-label="Announcement">
      <div className="announce-inner">
        <span className="announce-tag">
          <span className="pulse-dot" aria-hidden="true"></span>
          {ANNOUNCEMENT.tag}
        </span>
        <p className="announce-text">
          <span className="announce-long">{ANNOUNCEMENT.text}</span>
          <span className="announce-short">{ANNOUNCEMENT.shortText}</span>
        </p>
        <Cta className="announce-cta" {...ctaProps} tabIndex={tucked ? -1 : undefined}>
          {ANNOUNCEMENT.cta} <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </Cta>
      </div>
      <button type="button" className="announce-close" onClick={dismiss} aria-label="Dismiss announcement" tabIndex={tucked ? -1 : undefined}>
        <i className="fas fa-times" aria-hidden="true"></i>
      </button>
    </div>
  );
};

export default AnnouncementBanner;
