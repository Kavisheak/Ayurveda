import React, { useState } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronRightIcon,
  GridDotsIcon,
  LeafBadgeIcon,
} from './Icons';

const SLIDES = [
  { id: '01', label: '01 — 03' },
  { id: '02', label: '02 — 03' },
  { id: '03', label: '03 — 03' },
];

export default function HeroSection({ heroImageSrc }) {
  const [slideIndex, setSlideIndex] = useState(0);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-icon">
              <LeafBadgeIcon />
            </span>
            <span className="hero-eyebrow-text">TRADITIONAL AYURVEDA · MODERN CARE</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-line">Ayurveda.</span>
            <span className="hero-title-line">
              Science of <em className="hero-title-accent">Life.</em>
            </span>
          </h1>

          {/* Subtle green brush underline under "Science of" */}
          <svg
            className="hero-title-underline"
            viewBox="0 0 260 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M4 11C72 4 176 3 256 9"
              stroke="#7cb356"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>

          <p className="hero-subtitle">
            Explore Ayurvedic products and arrange a
            <br />
            consultation with Fair Pharma in Dehiwala.
          </p>

          <div className="hero-cta-group">
            <a href="#shop" className="btn-primary-pill">
              <span>Explore products</span>
              <ArrowRightIcon size={15} />
            </a>
            <a href="#consultation" className="btn-outline-pill">
              <span>Book a consultation</span>
              <ChevronRightIcon size={15} />
            </a>
          </div>

          <div className="hero-slider-bar" aria-label="Hero slide controls">
            <div className="hero-slider-arrows">
              <button
                type="button"
                className="hero-slider-btn"
                onClick={handlePrev}
                aria-label="Previous slide"
              >
                <ArrowLeftIcon size={14} />
              </button>
              <button
                type="button"
                className="hero-slider-btn"
                onClick={handleNext}
                aria-label="Next slide"
              >
                <ArrowRightIcon size={14} />
              </button>
            </div>

            <span className="hero-slider-counter">{SLIDES[slideIndex].label}</span>

            <button
              type="button"
              className="hero-slider-grid"
              aria-label="View all highlights"
            >
              <GridDotsIcon />
            </button>
          </div>
        </div>

        <div className="hero-visual">
          {heroImageSrc ? (
            <img
              src={heroImageSrc}
              alt="Ayurvedic mortar and pestle with fresh herbs, herbal powder, apothecary oil bottle, frangipani flower, and cinnamon sticks"
              className="hero-still-life-img"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
