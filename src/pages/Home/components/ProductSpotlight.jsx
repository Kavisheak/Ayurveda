import React, { useEffect, useRef, useState } from 'react';
import spotlightBottleGreen from '../../../assets/spotlight-bottle.jpg';
import spotlightBottleBlue from '../../../assets/spotlight-bottle-blue.jpg';
import spotlightBottleOrange from '../../../assets/spotlight-bottle-orange.jpg';
import spotlightBottleCyan from '../../../assets/spotlight-bottle-cyan.jpg';
import leavesTopRight from '../../../assets/spotlight-leaves-tr.jpg';
import leavesBottomRight from '../../../assets/spotlight-leaves-br.jpg';
import thumb1 from '../../../assets/spotlight-thumb-1.jpg';
import thumb2 from '../../../assets/spotlight-thumb-2.jpg';
import thumb3 from '../../../assets/spotlight-thumb-3.jpg';
import thumb4 from '../../../assets/spotlight-thumb-4.jpg';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from './Icons';

const SPOTLIGHT_PRODUCTS = [
  {
    id: 'cholesterol-qr',
    namePrefix: 'Cholesterol-',
    nameAccent: 'QR',
    form: 'Tablets',
    price: 'LKR1,800',
    image: spotlightBottleGreen,
    thumb: thumb1,
    alt: 'Fair Pharma Cholesterol-QR herbal tablets bottle',
  },
  {
    id: 'diabe-qr',
    namePrefix: 'Diabe-',
    nameAccent: 'QR',
    form: 'Tablets',
    price: 'LKR1,950',
    image: spotlightBottleBlue,
    thumb: thumb2,
    alt: 'Fair Pharma Diabe-QR herbal tablets bottle',
  },
  {
    id: 'immuno-qr',
    namePrefix: 'Immuno-',
    nameAccent: 'QR',
    form: 'Capsules',
    price: 'LKR1,650',
    image: spotlightBottleOrange,
    thumb: thumb3,
    alt: 'Fair Pharma Immuno-QR herbal capsules bottle',
  },
  {
    id: 'cardio-qr',
    namePrefix: 'Cardio-',
    nameAccent: 'QR',
    form: 'Tablets',
    price: 'LKR2,100',
    image: spotlightBottleCyan,
    thumb: thumb4,
    alt: 'Fair Pharma Cardio-QR herbal tablets bottle',
  },
];

export default function ProductSpotlight({ isActiveSlide = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isVisible = isActiveSlide || isInView;

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SPOTLIGHT_PRODUCTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const activeProduct = SPOTLIGHT_PRODUCTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SPOTLIGHT_PRODUCTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SPOTLIGHT_PRODUCTS.length);
  };

  return (
    <section
      id="explore"
      ref={sectionRef}
      className={`spotlight-section${isVisible ? ' is-visible' : ''}`}
      aria-label="Product Spotlight"
    >
      {/* Corner soft-focus leaves */}
      <img src={leavesTopRight} alt="" className="spotlight-leaves-tr" aria-hidden="true" />
      <img src={leavesBottomRight} alt="" className="spotlight-leaves-br" aria-hidden="true" />

      {/* Left bottle & marble pedestal composition */}
      <div className="spotlight-visual">
        <img
          src={activeProduct.image}
          alt={activeProduct.alt}
          className="spotlight-bottle-img"
        />
      </div>

      {/* Right product spotlight details & selector */}
      <div className="spotlight-content">
        <div className="spotlight-eyebrow">
          <span className="spotlight-eyebrow-line" aria-hidden="true" />
          <span className="spotlight-eyebrow-text">PRODUCT SPOTLIGHT</span>
          <span className="spotlight-eyebrow-line" aria-hidden="true" />
        </div>

        <h2 className="spotlight-title">
          <span className="spotlight-title-main">{activeProduct.namePrefix}</span>
          <em className="spotlight-title-accent">{activeProduct.nameAccent}</em>
        </h2>

        <div className="spotlight-title-rule" aria-hidden="true" />

        <p className="spotlight-meta">
          <span>{activeProduct.form}</span>
          <span className="spotlight-meta-divider" aria-hidden="true">|</span>
          <span>{activeProduct.price}</span>
        </p>

        <div className="spotlight-actions">
          <a href={`#product-${activeProduct.id}`} className="btn-primary-pill">
            <span>View product</span>
            <ChevronRightIcon size={15} />
          </a>
          <button type="button" className="btn-outline-pill spotlight-quick-view">
            Quick view
          </button>
        </div>

        <div className="spotlight-carousel" aria-label="Spotlight product selector">
          <button
            type="button"
            className="spotlight-circle-btn"
            onClick={handlePrev}
            aria-label="Previous product"
          >
            <ArrowLeftIcon size={15} />
          </button>

          <div className="spotlight-thumbs">
            {SPOTLIGHT_PRODUCTS.map((product, idx) => (
              <button
                key={product.id}
                type="button"
                className={`spotlight-thumb-card${idx === activeIndex ? ' is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select ${product.namePrefix}${product.nameAccent}`}
                aria-pressed={idx === activeIndex}
              >
                <img src={product.thumb} alt={product.alt} className="spotlight-thumb-img" />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="spotlight-circle-btn"
            onClick={handleNext}
            aria-label="Next product"
          >
            <ArrowRightIcon size={15} />
          </button>

          <button
            type="button"
            className="spotlight-circle-btn"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
          >
            {isPlaying ? <PauseIcon size={13} /> : <PlayIcon size={13} />}
          </button>
        </div>
      </div>
    </section>
  );
}
