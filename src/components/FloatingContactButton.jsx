import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CONTACT_EMAIL, LINKS } from '../data/profile';
import { copyWithToast } from '../lib/toast';
import '../styles/FloatingContactButton.css';

const OPTIONS = [
  { icon: 'fas fa-paper-plane', label: 'Contact form', to: '/contact' },
  { icon: 'fas fa-calendar-check', label: 'Book a call', href: LINKS.calendly },
  { icon: 'far fa-copy', label: 'Copy email', action: 'copy' },
  { icon: 'fab fa-linkedin', label: 'LinkedIn', href: LINKS.linkedin },
  { icon: 'fab fa-github', label: 'GitHub', href: LINKS.github },
];

const FloatingContactButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const ref = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const show = window.scrollY > 300;
      setIsVisible(show);
      if (!show) setIsExpanded(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Collapse on navigation (state adjusted during render, no effect needed).
  const [path, setPath] = useState(location.pathname);
  if (path !== location.pathname) {
    setPath(location.pathname);
    setIsExpanded(false);
  }

  // Close on outside click or Escape.
  useEffect(() => {
    if (!isExpanded) return undefined;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setIsExpanded(false);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
        ref.current?.querySelector('.floating-contact-button')?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [isExpanded]);

  // The contact page already is the contact surface.
  if (location.pathname.startsWith('/contact')) return null;

  const close = () => setIsExpanded(false);

  const renderOption = (option) => {
    const inner = (
      <>
        <i className={option.icon} aria-hidden="true"></i>
        <span>{option.label}</span>
      </>
    );
    if (option.to) return <Link to={option.to} className="floating-contact-link" onClick={close}>{inner}</Link>;
    if (option.href) return <a href={option.href} className="floating-contact-link" target="_blank" rel="noopener noreferrer" onClick={close}>{inner}</a>;
    return (
      <button
        type="button"
        className="floating-contact-link"
        onClick={() => {
          copyWithToast(CONTACT_EMAIL, { message: 'Email copied to clipboard', fallbackHref: `mailto:${CONTACT_EMAIL}` });
          close();
        }}
      >
        {inner}
      </button>
    );
  };

  return (
    <div ref={ref} className={`floating-contact-container ${isVisible ? 'visible' : ''} ${isExpanded ? 'expanded' : ''}`}>
      {isExpanded && (
        <ul className="floating-contact-options" id="floating-contact-options">
          {OPTIONS.map((option, index) => (
            <li key={option.label} className="floating-contact-option" style={{ animationDelay: `${(OPTIONS.length - 1 - index) * 40}ms` }}>
              {renderOption(option)}
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        className={`floating-contact-button ${isExpanded ? 'active' : ''}`}
        onClick={() => setIsExpanded((v) => !v)}
        aria-expanded={isExpanded}
        aria-controls="floating-contact-options"
        tabIndex={isVisible ? undefined : -1}
      >
        <i className={isExpanded ? 'fas fa-times' : 'fas fa-comment-dots'} aria-hidden="true"></i>
        <span className="floating-contact-text">{isExpanded ? 'Close' : "Let's talk"}</span>
      </button>
    </div>
  );
};

export default FloatingContactButton;
