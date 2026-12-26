import React from 'react';
import { LeafBadgeIcon } from '../Icons';

export default function HeroIntroduction({ eyebrow, subtitle }) {
  return (
    <div className="m-hero-intro">
      <div className="m-eyebrow">
        <span className="m-eyebrow-icon" aria-hidden="true">
          <LeafBadgeIcon />
        </span>
        <span className="m-eyebrow-text">
          {eyebrow || 'TRADITIONAL AYURVEDA - MODERN CARE'}
        </span>
      </div>

      <h1 className="m-hero-title">
        <span className="m-hero-title-line">Ayurveda.</span>
        <span className="m-hero-title-line m-hero-title-second">
          Science of <em className="m-hero-title-accent">Life.</em>
        </span>
      </h1>

      <svg
        className="m-hero-underline"
        viewBox="0 0 260 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M6 10C76 3 176 2 254 8"
          stroke="#328B27"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.72"
        />
      </svg>

      <p className="m-hero-desc">
        {subtitle ||
          'Explore Ayurvedic products and arrange a consultation with Fair Pharma in Dehiwala.'}
      </p>
    </div>
  );
}
