import React, { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, GridDotsIcon } from '../Icons';

export default function HeroCarousel({ slides, activeIndex, onSelect, onPrev, onNext }) {
  const [selectorOpen, setSelectorOpen] = useState(false);

  const currentNum = String(activeIndex + 1).padStart(2, '0');
  const totalNum = String(slides.length).padStart(2, '0');

  return (
    <div className="m-carousel-wrap">
      <div className="m-carousel-bar" role="region" aria-label="Hero slides">
        <div className="m-carousel-pill">
          <button
            type="button"
            className="m-carousel-btn"
            onClick={onPrev}
            aria-label="Previous slide"
          >
            <ArrowLeftIcon size={14} />
          </button>

          <div className="m-carousel-counter" aria-live="polite">
            <span>{currentNum}</span>
            <span className="m-carousel-sep" aria-hidden="true" />
            <span>{totalNum}</span>
          </div>

          <button
            type="button"
            className="m-carousel-btn"
            onClick={onNext}
            aria-label="Next slide"
          >
            <ArrowRightIcon size={14} />
          </button>
        </div>

        <button
          type="button"
          className="m-carousel-grid-btn"
          onClick={() => setSelectorOpen((prev) => !prev)}
          aria-label="Open slide selector"
          aria-expanded={selectorOpen}
        >
          <GridDotsIcon />
        </button>
      </div>

      {selectorOpen && (
        <div className="m-slide-selector" role="menu" aria-label="Select slide">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="menuitemradio"
              aria-checked={idx === activeIndex}
              className={`m-slide-option${idx === activeIndex ? ' is-active' : ''}`}
              onClick={() => {
                onSelect(idx);
                setSelectorOpen(false);
              }}
            >
              <span className="m-slide-option-num">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="m-slide-option-title">{slide.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
