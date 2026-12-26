import React from 'react';
import { ArrowRightIcon } from '../Icons';

export default function HeroActions({ onExplore, onConsult }) {
  return (
    <div className="m-hero-actions">
      <a href="#shop" className="m-btn-primary" onClick={onExplore}>
        <span>Explore products</span>
        <ArrowRightIcon size={14} />
      </a>
      <a href="#consultation" className="m-btn-outline" onClick={onConsult}>
        <span>Book a consultation</span>
        <ArrowRightIcon size={14} />
      </a>
    </div>
  );
}
