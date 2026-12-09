import React from "react";
import { Link } from "react-router-dom";
import { CONTACT_EMAIL, LINKS } from "../../data/profile";
import { copyWithToast } from "../../lib/toast";

const SOCIAL_LINKS = [
  { name: "GitHub", url: "https://github.com/anuu1989", icon: "fab fa-github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/anurag-vaidhya-47b93222", icon: "fab fa-linkedin" },
  { name: "Email", url: "mailto:anuragvaidhya786@gmail.com", icon: "fas fa-envelope" },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-email-row">
            <a href={`mailto:${CONTACT_EMAIL}`} className="footer-email">
              <i className="fas fa-envelope" aria-hidden="true"></i>
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              className="copy-chip"
              onClick={() => copyWithToast(CONTACT_EMAIL, { message: "Email copied to clipboard" })}
              aria-label="Copy email address"
            >
              <i className="far fa-copy" aria-hidden="true"></i> Copy
            </button>
            <a href={LINKS.calendly} target="_blank" rel="noopener noreferrer" className="copy-chip">
              <i className="fas fa-calendar-check" aria-hidden="true"></i> Book a call
            </a>
          </div>
          <div className="footer-social">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label={`Connect on ${social.name}`}
              >
                <i className={social.icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-brand">
            <img src="/logo_av_navbar.svg" alt="" />
            <div>
              <span className="footer-brand-name">Anurag Vaidhya</span>
              <span className="footer-brand-loc">Melbourne, Australia</span>
            </div>
          </div>

          <div className="footer-meta">
            <nav className="footer-meta-links" aria-label="Footer">
              <Link to="/work">Architecture</Link>
              <Link to="/resume">Resume</Link>
              <Link to="/status">Status</Link>
            </nav>
            <span>&copy; {new Date().getFullYear()} Anurag Vaidhya. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
