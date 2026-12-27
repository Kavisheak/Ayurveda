import React, { useEffect, useRef, useState } from 'react';
import spotlightBottleGreen from '../../../assets/spotlight-bottle.jpg';
import spotlightBottleBlue from '../../../assets/spotlight-bottle-diabe.jpg';
import spotlightBottleOrange from '../../../assets/spotlight-bottle-immuno.jpg';
import spotlightBottleCyan from '../../../assets/spotlight-bottle-cardio.jpg';
import leavesTopRight from '../../../assets/spotlight-leaves-tr.jpg';
import leavesBottomRight from '../../../assets/spotlight-leaves-br.jpg';
import thumb1 from '../../../assets/spotlight-thumb-cholesterol.jpg';
import thumb2 from '../../../assets/spotlight-thumb-diabe.jpg';
import thumb3 from '../../../assets/spotlight-thumb-immuno.jpg';
import thumb4 from '../../../assets/spotlight-thumb-cardio.jpg';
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
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return undefined;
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
      {/* Mobile-only soft mint backdrop: sweeping ribbons + blurred side foliage */}
      <svg
        className="spotlight-m-bg"
        viewBox="0 0 412 732"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="sp-m-blur-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id="sp-m-blur-leaf" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.4" />
          </filter>
        </defs>
        <path d="M0 0H150C90 50 40 130 0 210V0Z" fill="#DDEBD0" fillOpacity="0.8" />
        <path d="M0 40C40 140 30 260 0 330V40Z" fill="#E6F1DC" fillOpacity="0.9" />
        <path d="M412 0H300C350 60 390 150 412 230V0Z" fill="#E4EFD9" fillOpacity="0.85" />
        <path
          d="M412 200C380 300 330 360 300 430C280 480 300 540 340 590C370 620 395 640 412 650V200Z"
          fill="#DCEBCD"
          fillOpacity="0.75"
        />
        <path
          d="M412 230C370 320 330 380 312 440C298 490 318 545 360 590L412 630V560C380 530 360 490 368 450C378 400 398 360 412 330V230Z"
          fill="#FFFFFF"
          fillOpacity="0.8"
          filter="url(#sp-m-blur-soft)"
        />
        <g filter="url(#sp-m-blur-leaf)" fill="#4E9A3C" fillOpacity="0.45">
          <ellipse cx="14" cy="330" rx="24" ry="10" transform="rotate(-24 14 330)" />
          <ellipse cx="6" cy="370" rx="22" ry="9" transform="rotate(16 6 370)" />
          <ellipse cx="22" cy="420" rx="20" ry="8" transform="rotate(-30 22 420)" />
          <ellipse cx="398" cy="420" rx="22" ry="9" transform="rotate(24 398 420)" />
          <ellipse cx="404" cy="458" rx="20" ry="8" transform="rotate(-14 404 458)" />
          <ellipse cx="388" cy="492" rx="18" ry="7" transform="rotate(30 388 492)" />
        </g>
      </svg>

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
            className="spotlight-circle-btn spotlight-play-pause-btn"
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
