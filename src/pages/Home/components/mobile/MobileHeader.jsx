import React, { useState } from 'react';
import {
  ArrowRightIcon,
  BagIcon,
  BrandLogoIcon,
  ChevronRightIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from '../Icons';

function NavItemIcon({ name }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'home':
      return (
        <svg {...props}>
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
        </svg>
      );
    case 'about':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 16v-4" />
          <circle cx="12" cy="8.2" r="0.6" fill="currentColor" />
        </svg>
      );
    case 'remedies':
      return (
        <svg {...props}>
          <path d="M6 19c-1.5-2.5-.8-6.5 2-9.2C11 6.8 15.5 5 20 4.5c-.5 4.5-2.3 9-5.3 12-2.7 2.8-6.7 3.5-8.7 2.5Z" />
          <path d="M5 20c3.5-3.5 7.5-7.5 12-12" />
        </svg>
      );
    case 'shop':
      return (
        <svg {...props}>
          <circle cx="9" cy="19.5" r="1.4" />
          <circle cx="17" cy="19.5" r="1.4" />
          <path d="M3 4h2.5l2.1 10.5a1.5 1.5 0 0 0 1.5 1.2h7.8a1.5 1.5 0 0 0 1.4-1.1L20 7.5H6.2" />
        </svg>
      );
    case 'consultation':
      return (
        <svg {...props}>
          <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
          <path d="M8 3v4M16 3v4M3.5 10h17" />
        </svg>
      );
    case 'reviews':
      return (
        <svg {...props}>
          <path d="m12 3.2 2.6 5.4 6 .9-4.3 4.2 1 5.9-5.3-2.8-5.3 2.8 1-5.9-4.3-4.2 6-.9L12 3.2Z" />
        </svg>
      );
    case 'blog':
      return (
        <svg {...props}>
          <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
          <path d="M8 8.5h8M8 12.5h8M8 16.5h5" />
        </svg>
      );
    case 'contact':
    default:
      return (
        <svg {...props}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" />
          <path d="m4 6.5 8 6 8-6" />
        </svg>
      );
  }
}

const MOBILE_NAV_LINKS = [
  { label: 'Home', href: '#home', icon: 'home', active: true },
  { label: 'About', href: '#about', icon: 'about' },
  { label: 'Remedies', href: '#remedies', icon: 'remedies' },
  { label: 'Shop', href: '#shop', icon: 'shop' },
  { label: 'Consultation', href: '#consultation', icon: 'consultation' },
  { label: 'Patient Reviews', href: '#reviews', icon: 'reviews' },
  { label: 'Blog', href: '#blog', icon: 'blog' },
  { label: 'Contact', href: '#contact', icon: 'contact' },
];

export default function MobileHeader({ onAction }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleUtilityClick = (type) => {
    setMenuOpen(false);
    onAction?.(type);
  };

  return (
    <>
      <header className="m-header">
        <a href="#home" className="m-brand">
          <BrandLogoIcon className="m-brand-logo" />
          <div className="m-brand-text">
            <span className="m-brand-name">Fair Pharma</span>
            <span className="m-brand-sub">NATURAL HEALTH, BETTER LIFE</span>
          </div>
        </a>

        <div className="m-header-actions">
          <button
            type="button"
            className="m-icon-btn"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      <div
        className={`m-drawer-backdrop${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
        aria-label="Mobile navigation"
        onClick={() => setMenuOpen(false)}
      >
        <nav className="m-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="m-drawer-head">
              <div className="m-brand">
                <BrandLogoIcon className="m-brand-logo" />
                <div className="m-brand-text">
                  <span className="m-brand-name">Fair Pharma</span>
                  <span className="m-brand-sub">NATURAL HEALTH, BETTER LIFE</span>
                </div>
              </div>
              <button
                type="button"
                className="m-drawer-close"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                ×
              </button>
            </div>

            <ul className="m-drawer-links">
              {MOBILE_NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`m-drawer-link${item.active ? ' is-active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="m-drawer-link-left">
                      <span className="m-drawer-link-icon">
                        <NavItemIcon name={item.icon} />
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {!item.active && (
                      <span className="m-drawer-link-chevron" aria-hidden="true">
                        <ChevronRightIcon size={15} />
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#consultation"
              className="m-btn-primary m-drawer-cta"
              onClick={(e) => {
                e.preventDefault();
                handleUtilityClick('consultation');
              }}
            >
              <NavItemIcon name="consultation" />
              <span>Book a Consultation</span>
              <ArrowRightIcon size={15} />
            </a>

            <div className="m-drawer-footer-icons" aria-label="Quick actions">
              <button
                type="button"
                className="m-drawer-icon-item"
                onClick={() => handleUtilityClick('search')}
              >
                <span className="m-icon-btn">
                  <SearchIcon />
                </span>
                <span>Search</span>
              </button>
              <button
                type="button"
                className="m-drawer-icon-item"
                onClick={() => handleUtilityClick('cart')}
              >
                <span className="m-icon-btn">
                  <BagIcon />
                </span>
                <span>Bag</span>
              </button>
              <button
                type="button"
                className="m-drawer-icon-item"
                onClick={() => handleUtilityClick('account')}
              >
                <span className="m-icon-btn">
                  <UserIcon />
                </span>
                <span>Account</span>
              </button>
            </div>

            <div className="m-drawer-follow">
              <div className="m-drawer-follow-head">
                <span className="m-drawer-follow-line" aria-hidden="true" />
                <span>Follow Us</span>
                <span className="m-drawer-follow-line" aria-hidden="true" />
              </div>
              <div className="m-drawer-socials">
                <a href="#facebook" className="m-drawer-social-btn" aria-label="Facebook">
                  f
                </a>
                <a href="#youtube" className="m-drawer-social-btn" aria-label="YouTube">
                  ▶
                </a>
                <a href="#instagram" className="m-drawer-social-btn" aria-label="Instagram">
                  ◎
                </a>
                <a href="#linkedin" className="m-drawer-social-btn" aria-label="LinkedIn">
                  in
                </a>
              </div>
            </div>
          </nav>
        </div>
    </>
  );
}
