import React, { useState } from 'react';
import MobileHeader from './MobileHeader';
import HeroIntroduction from './HeroIntroduction';
import HeroActions from './HeroActions';
import AyurvedicShowcase from './AyurvedicShowcase';
import HeroCarousel from './HeroCarousel';
import BenefitsSection from './BenefitsSection';
import ScrollIndicator from './ScrollIndicator';
import './MobileHomeView.css';

const MOBILE_SLIDES = [
  {
    id: 'traditional-care',
    title: 'Traditional Care',
    eyebrow: 'TRADITIONAL AYURVEDA - MODERN CARE',
    subtitle:
      'Explore Ayurvedic products and arrange a consultation with Fair Pharma in Dehiwala.',
  },
  {
    id: 'herbal-remedies',
    title: 'Herbal Remedies',
    eyebrow: 'AUTHENTIC SRI LANKAN FORMULAS',
    subtitle:
      'Pure botanical tablets, medicinal oils, and classical powders crafted for daily balance.',
  },
  {
    id: 'clinic-consultation',
    title: 'Clinic Consultation',
    eyebrow: 'DEHIWALA AYURVEDIC CLINIC',
    subtitle:
      'Book an in-person or guided consultation with Fair Pharma specialists at Galle Road.',
  },
];

const PANEL_CONTENT = {
  search: {
    title: 'Search Remedies',
    body: 'Browse Cholesterol-QR, Diabe-QR, Immuno-QR, Cardio-QR, and classical Ayurvedic oils.',
    ctaLabel: 'Go to Spotlight',
    targetId: 'explore',
  },
  cart: {
    title: 'Shopping Bag',
    body: 'Select any Fair Pharma remedy below to view dosage details and add it to your order.',
    ctaLabel: 'View Products',
    targetId: 'explore',
  },
  account: {
    title: 'Patient Account',
    body: 'Manage your Dehiwala clinic consultations and saved Ayurvedic prescriptions.',
    ctaLabel: 'Learn About Us',
    targetId: 'about',
  },
  consultation: {
    title: 'Book a Consultation',
    body: 'Visit Fair Pharma at No. 116, Galle Road, Dehiwala for personalized Ayurvedic guidance.',
    ctaLabel: 'Clinic Details',
    targetId: 'about',
  },
};

export default function MobileHomeView({
  onExploreSlide,
  containerRef,
  slideClassName = '',
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activePanel, setActivePanel] = useState(null);

  const currentSlide = MOBILE_SLIDES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? MOBILE_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % MOBILE_SLIDES.length);
  };

  const scrollToSection = (id) => {
    if (id === 'explore' && onExploreSlide) {
      onExploreSlide();
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const panelData = activePanel ? PANEL_CONTENT[activePanel] : null;

  return (
    <div ref={containerRef} className={`mobile-home-view ${slideClassName}`.trim()}>
      {/* Soft mint background: sweeping light ribbons + blurred side foliage */}
      <svg
        className="m-bg-curves"
        viewBox="0 0 412 732"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="m-bg-blur-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <filter id="m-bg-blur-leaf" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
          <linearGradient id="m-bg-ribbon" x1="412" y1="260" x2="20" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Top-right soft swoop */}
        <path d="M250 0C300 60 360 95 412 110V0H250Z" fill="#E3EFD8" fillOpacity="0.7" />
        <path d="M0 0H120C70 40 30 90 0 150V0Z" fill="#E6F1DC" fillOpacity="0.5" />

        {/* Green field behind the showcase */}
        <path
          d="M412 250C340 300 270 330 190 390C120 442 60 500 0 560V732H412V250Z"
          fill="#DCEBCD"
          fillOpacity="0.75"
        />

        {/* Large light ribbon sweeping from right to lower-left */}
        <path
          d="M412 210C330 268 262 300 186 356C118 406 58 470 0 540V590C66 512 128 452 198 402C276 346 344 312 412 282V210Z"
          fill="url(#m-bg-ribbon)"
          filter="url(#m-bg-blur-soft)"
        />

        {/* Blurred foliage – left */}
        <g filter="url(#m-bg-blur-leaf)" fill="#4E9A3C" fillOpacity="0.55">
          <ellipse cx="14" cy="372" rx="22" ry="9" transform="rotate(-28 14 372)" />
          <ellipse cx="30" cy="404" rx="20" ry="8" transform="rotate(18 30 404)" />
          <ellipse cx="8" cy="432" rx="22" ry="9" transform="rotate(-12 8 432)" />
          <ellipse cx="34" cy="462" rx="18" ry="7" transform="rotate(30 34 462)" />
          <ellipse cx="12" cy="494" rx="20" ry="8" transform="rotate(-20 12 494)" />
        </g>

        {/* Blurred foliage – right */}
        <g filter="url(#m-bg-blur-leaf)" fill="#4E9A3C" fillOpacity="0.5">
          <ellipse cx="398" cy="342" rx="22" ry="9" transform="rotate(26 398 342)" />
          <ellipse cx="382" cy="374" rx="20" ry="8" transform="rotate(-16 382 374)" />
          <ellipse cx="404" cy="404" rx="22" ry="9" transform="rotate(14 404 404)" />
          <ellipse cx="384" cy="436" rx="18" ry="7" transform="rotate(-30 384 436)" />
          <ellipse cx="402" cy="468" rx="20" ry="8" transform="rotate(20 402 468)" />
        </g>
      </svg>

      <MobileHeader onAction={(type) => setActivePanel(type)} />

      <main className="m-main">
        <HeroIntroduction
          eyebrow={currentSlide.eyebrow}
          subtitle={currentSlide.subtitle}
        />

        <HeroActions
          onExplore={(e) => {
            e.preventDefault();
            scrollToSection('explore');
          }}
          onConsult={(e) => {
            e.preventDefault();
            setActivePanel('consultation');
          }}
        />

        <AyurvedicShowcase />

        <HeroCarousel
          slides={MOBILE_SLIDES}
          activeIndex={activeSlide}
          onSelect={setActiveSlide}
          onPrev={handlePrev}
          onNext={handleNext}
        />

        <BenefitsSection />
      </main>

      <ScrollIndicator onScrollDown={() => scrollToSection('explore')} />

      {panelData && (
        <div
          className="m-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={panelData.title}
          onClick={() => setActivePanel(null)}
        >
          <div className="m-modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="m-modal-head">
              <h3>{panelData.title}</h3>
              <button
                type="button"
                className="m-modal-close"
                onClick={() => setActivePanel(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <p>{panelData.body}</p>
            <button
              type="button"
              className="m-btn-primary m-modal-cta"
              onClick={() => {
                const targetId = panelData.targetId;
                setActivePanel(null);
                scrollToSection(targetId);
              }}
            >
              {panelData.ctaLabel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
