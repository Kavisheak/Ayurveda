import React, { useCallback, useEffect, useRef, useState } from 'react';
import TopAnnouncementBar from './components/TopAnnouncementBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BotanicalBackdrop from './components/BotanicalBackdrop';
import ProductSpotlight from './components/ProductSpotlight';
import WhatIsAyurveda from './components/WhatIsAyurveda';
import MobileHomeView from './components/mobile/MobileHomeView';
import './HomePage.css';

export default function HomePage({ heroImageSrc }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const activeSlideRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const touchStartYRef = useRef(null);
  const contentScrollRef = useRef(null);

  const goToSlide = useCallback((targetSlide) => {
    if (isAnimatingRef.current) return;
    const clamped = Math.max(0, Math.min(1, targetSlide));
    if (clamped === activeSlideRef.current) return;

    activeSlideRef.current = clamped;
    isAnimatingRef.current = true;
    setActiveSlide(clamped);

    setTimeout(() => {
      isAnimatingRef.current = false;
    }, 1800);
  }, []);

  useEffect(() => {
    const isDesktop = () => window.innerWidth >= 1024;

    const handleWheel = (e) => {
      if (!isDesktop()) return;
      if (Math.abs(e.deltaY) < 2) return;

      if (activeSlideRef.current === 0) {
        if (e.deltaY > 0) {
          e.preventDefault();
          goToSlide(1);
        }
        return;
      }

      // On slide 1, allow normal vertical scrolling down to "What is Ayurveda?"
      // Only swipe back to hero when scrolling up at the very top of slide 1
      const container = contentScrollRef.current;
      if (e.deltaY < 0 && container && container.scrollTop <= 2) {
        e.preventDefault();
        goToSlide(0);
      }
    };

    const handleKeyDown = (e) => {
      if (!isDesktop()) return;
      if (activeSlideRef.current === 0 && (e.key === 'ArrowDown' || e.key === 'PageDown')) {
        e.preventDefault();
        goToSlide(1);
      } else if (
        activeSlideRef.current === 1 &&
        (e.key === 'ArrowUp' || e.key === 'PageUp') &&
        contentScrollRef.current &&
        contentScrollRef.current.scrollTop <= 2
      ) {
        e.preventDefault();
        goToSlide(0);
      }
    };

    const handleTouchStart = (e) => {
      if (!isDesktop()) return;
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      if (!isDesktop() || touchStartYRef.current === null) return;
      const diff = touchStartYRef.current - e.changedTouches[0].clientY;
      touchStartYRef.current = null;
      if (Math.abs(diff) < 25) return;

      if (activeSlideRef.current === 0 && diff > 0) {
        goToSlide(1);
      } else if (
        activeSlideRef.current === 1 &&
        diff < 0 &&
        contentScrollRef.current &&
        contentScrollRef.current.scrollTop <= 2
      ) {
        goToSlide(0);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [goToSlide]);

  return (
    <main className={`home-page presentation-deck slide-${activeSlide}`}>
      <MobileHomeView />

      <div className={`home-page-hero-shell presentation-slide${activeSlide === 0 ? ' is-current' : ' is-past'}`}>
        <BotanicalBackdrop />
        <TopAnnouncementBar />
        <Navbar />
        <HeroSection heroImageSrc={heroImageSrc} />
      </div>

      <div
        ref={contentScrollRef}
        className={`spotlight-slide-wrapper presentation-slide${activeSlide === 1 ? ' is-current' : ' is-upcoming'}`}
      >
        <ProductSpotlight isActiveSlide={activeSlide === 1} />
        <WhatIsAyurveda />
      </div>
    </main>
  );
}
