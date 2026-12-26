import React from 'react';
import {
  ArrowDownIcon,
  TrustHeartIcon,
  TrustLeafIcon,
  TrustShieldIcon,
} from './Icons';

const TRUST_ITEMS = [
  {
    id: 'natural',
    icon: TrustLeafIcon,
    label: (
      <>
        100% Natural
        <br />
        Products
      </>
    ),
  },
  {
    id: 'care',
    icon: TrustShieldIcon,
    label: 'Trusted Care',
  },
  {
    id: 'health',
    icon: TrustHeartIcon,
    label: 'Better Health',
  },
];

export default function TrustBadgesBar({ onExploreClick }) {
  const handleExplore = (e) => {
    if (onExploreClick) {
      e.preventDefault();
      onExploreClick();
    }
  };

  return (
    <div className="trust-bar">
      <div className="trust-bar-inner">
        <div className="trust-bar-spacer" aria-hidden="true" />

        <div className="trust-items">
          {TRUST_ITEMS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.id} className="trust-item">
                <span className="trust-item-icon">
                  <IconComponent />
                </span>
                <span className="trust-item-label">{item.label}</span>
              </div>
            );
          })}
        </div>

        <a href="#explore" className="scroll-explore" onClick={handleExplore}>
          <span className="scroll-explore-text">SCROLL TO EXPLORE</span>
          <span className="scroll-explore-circle">
            <ArrowDownIcon size={14} />
          </span>
        </a>
      </div>
    </div>
  );
}
