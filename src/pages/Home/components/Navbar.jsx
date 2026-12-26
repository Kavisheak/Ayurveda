import React from 'react';
import {
  ArrowRightIcon,
  BagIcon,
  BrandLogoIcon,
  SearchIcon,
  UserIcon,
} from './Icons';

const NAV_LINKS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'About', href: '#about' },
  { label: 'Remedies', href: '#remedies' },
  { label: 'Shop', href: '#shop' },
  { label: 'Consultation', href: '#consultation' },
  { label: 'Patient Reviews', href: '#reviews' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <header className="navbar-shell">
      <nav className="navbar-pill" aria-label="Primary navigation">
        <a href="#home" className="navbar-brand">
          <BrandLogoIcon className="navbar-brand-icon" />
          <div className="navbar-brand-text">
            <span className="navbar-brand-name">Fair Pharma</span>
            <span className="navbar-brand-tagline">NATURAL HEALTH, BETTER LIFE</span>
          </div>
        </a>

        <ul className="navbar-links">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={`navbar-link${item.active ? ' is-active' : ''}`}
                aria-current={item.active ? 'page' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <button type="button" className="navbar-icon-btn" aria-label="Search remedies">
            <SearchIcon />
          </button>
          <button type="button" className="navbar-icon-btn" aria-label="Shopping bag">
            <BagIcon />
          </button>
          <button type="button" className="navbar-icon-btn" aria-label="Account">
            <UserIcon />
          </button>
          <a href="#consultation" className="navbar-cta">
            <span>Book consultation</span>
            <ArrowRightIcon size={14} />
          </a>
        </div>
      </nav>
    </header>
  );
}
