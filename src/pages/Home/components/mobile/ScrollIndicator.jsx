import React from 'react';
import { ArrowDownIcon } from '../Icons';

export default function ScrollIndicator({ onScrollDown }) {
  const handleClick = (e) => {
    if (onScrollDown) {
      e.preventDefault();
      onScrollDown();
    }
  };

  return (
    <div className="m-scroll-section">
      <div className="m-scroll-header">
        <span className="m-scroll-line" aria-hidden="true" />
        <span className="m-scroll-text">SCROLL TO EXPLORE</span>
        <span className="m-scroll-line" aria-hidden="true" />
      </div>

      <a
        href="#explore"
        className="m-scroll-btn"
        aria-label="Scroll to next section"
        onClick={handleClick}
      >
        <ArrowDownIcon size={15} />
      </a>
    </div>
  );
}
