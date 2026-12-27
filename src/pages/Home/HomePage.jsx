import React from 'react';
import TopAnnouncementBar from './components/TopAnnouncementBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BotanicalBackdrop from './components/BotanicalBackdrop';
import ProductSpotlight from './components/ProductSpotlight';
import WhatIsAyurveda from './components/WhatIsAyurveda';
import MobileHomeView from './components/mobile/MobileHomeView';
import './HomePage.css';

export default function HomePage({ heroImageSrc }) {
  const scrollToExplore = () => {
    const target = document.getElementById('explore');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="home-page">
      <MobileHomeView
        slideClassName="hero-sticky-layer"
        onExploreSlide={scrollToExplore}
      />

      <div className="home-page-hero-shell hero-sticky-layer">
        <BotanicalBackdrop />
        <TopAnnouncementBar />
        <Navbar />
        <HeroSection heroImageSrc={heroImageSrc} />
      </div>

      <div className="spotlight-slide-wrapper shutter-sheet">
        <ProductSpotlight isActiveSlide />
        <WhatIsAyurveda />
      </div>
    </main>
  );
}
