import React from 'react';
import { BagIcon, BrandLogoIcon, SearchIcon, UserIcon } from '../Icons';

export default function MobileHeader({ onAction }) {
  return (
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
          aria-label="Search remedies"
          onClick={() => onAction?.('search')}
        >
          <SearchIcon />
        </button>
        <button
          type="button"
          className="m-icon-btn"
          aria-label="Open shopping bag"
          onClick={() => onAction?.('cart')}
        >
          <BagIcon />
        </button>
        <button
          type="button"
          className="m-icon-btn"
          aria-label="Open user account"
          onClick={() => onAction?.('account')}
        >
          <UserIcon />
        </button>
      </div>
    </header>
  );
}
