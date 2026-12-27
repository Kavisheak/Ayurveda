import React, { useState } from 'react';
import turmericVisual from '../../../assets/turmeric-tradition.jpg';
import turmericVisualMobile from '../../../assets/turmeric-tradition-mobile.jpg';
import turmericTagIcon from '../../../assets/turmeric-tag-icon.jpg';
import {
  ArrowRightIcon,
  BotanicalIcon,
  ChevronRightIcon,
  ClinicIcon,
  DiamondIcon,
  LeafBadgeIcon,
  LotusIcon,
  ScaleIcon,
} from './Icons';

const TRADITION_PILLS = [
  {
    id: 'science',
    label: 'Science of Life',
    icon: LeafBadgeIcon,
    description:
      'Ayurveda is a tradition of medicine from South Asia. Its Sanskrit name draws on āyus, meaning life or longevity, and veda, meaning knowledge.',
  },
  {
    id: 'heritage',
    label: 'Heritage',
    icon: DiamondIcon,
    description:
      'Passed down across generations of Sri Lankan and South Asian practitioners, Fair Pharma preserves authentic classical formulations with modern quality care.',
  },
  {
    id: 'botanicals',
    label: 'Botanicals',
    icon: BotanicalIcon,
    description:
      'Rooted in whole herbs, roots, barks, and natural extracts—such as turmeric, ashwagandha, and medicinal oils—prepared for gentle daily wellness.',
  },
  {
    id: 'balance',
    label: 'Balance',
    icon: ScaleIcon,
    description:
      'Ayurveda focuses on restoring harmony across body, mind, digestion, and seasonal rhythms rather than merely masking temporary symptoms.',
  },
];

function FloatingLeaf({ className }) {
  return (
    <svg
      className={`ayurveda-m-leaf ${className}`}
      viewBox="0 0 64 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${className}-g`} x1="0" y1="0" x2="64" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7CC24F" />
          <stop offset="1" stopColor="#2F8A2C" />
        </linearGradient>
      </defs>
      <path d="M2 24C14 6 38 0 62 3C52 19 30 30 2 24Z" fill={`url(#${className}-g)`} />
      <path d="M4 23C22 16 40 9 60 4" stroke="#E6F5D8" strokeOpacity="0.7" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export default function WhatIsAyurveda() {
  const [activeTab, setActiveTab] = useState(0);
  const currentTab = TRADITION_PILLS[activeTab];

  return (
    <section
      id="about"
      className="what-is-ayurveda-section"
      aria-label="What is Ayurveda"
    >
      {/* Mobile-only backdrop: blurred side foliage + floating leaves */}
      <svg
        className="ayurveda-m-bg"
        viewBox="0 0 412 732"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="ay-m-blur-leaf" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <path d="M250 0L412 0V60L300 0Z" fill="#FFFFFF" fillOpacity="0.5" />
        <path d="M330 0H412V170C390 110 360 50 330 0Z" fill="#FFFFFF" fillOpacity="0.35" />
        <g filter="url(#ay-m-blur-leaf)" fill="#4E9A3C" fillOpacity="0.45">
          <ellipse cx="398" cy="360" rx="26" ry="11" transform="rotate(24 398 360)" />
          <ellipse cx="384" cy="398" rx="24" ry="10" transform="rotate(-18 384 398)" />
          <ellipse cx="404" cy="440" rx="24" ry="10" transform="rotate(16 404 440)" />
          <ellipse cx="392" cy="580" rx="24" ry="10" transform="rotate(-20 392 580)" />
          <ellipse cx="404" cy="620" rx="22" ry="9" transform="rotate(22 404 620)" />
          <ellipse cx="10" cy="620" rx="24" ry="10" transform="rotate(-24 10 620)" />
          <ellipse cx="20" cy="662" rx="22" ry="9" transform="rotate(18 20 662)" />
        </g>
      </svg>
      <FloatingLeaf className="ayurveda-m-leaf-1" />
      <FloatingLeaf className="ayurveda-m-leaf-2" />
      <FloatingLeaf className="ayurveda-m-leaf-3" />

      <div className="ayurveda-container">
        <div className="ayurveda-left">
          <div className="ayurveda-eyebrow">
            <span className="ayurveda-eyebrow-line" aria-hidden="true" />
            <span className="ayurveda-eyebrow-icon">
              <LeafBadgeIcon />
            </span>
            <span className="ayurveda-eyebrow-text">SOUTH ASIAN TRADITION</span>
          </div>

          <h2 className="ayurveda-title">
            <span className="ayurveda-title-top">What is</span>
            <em className="ayurveda-title-accent">Ayurveda?</em>
          </h2>

          <svg
            className="ayurveda-title-underline"
            viewBox="0 0 320 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M4 11C96 3 216 3 316 9"
              stroke="#6ca84b"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.65"
            />
          </svg>

          <div className="ayurveda-pills" role="tablist" aria-label="Ayurveda pillars">
            {TRADITION_PILLS.map((pill, idx) => {
              const PillIcon = pill.icon;
              const isActive = idx === activeTab;
              return (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ayurveda-pill-btn${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveTab(idx)}
                >
                  <span className="ayurveda-pill-icon">
                    <PillIcon size={14} />
                  </span>
                  <span>{pill.label}</span>
                </button>
              );
            })}
          </div>

          <p className="ayurveda-description">{currentTab.description}</p>

          <a href="#remedies" className="ayurveda-read-more">
            <span className="ayurveda-read-more-text">Read about the tradition</span>
            <span className="ayurveda-read-more-circle">
              <ArrowRightIcon size={14} />
            </span>
          </a>

          <div className="ayurveda-info-cards">
            <a href="#contact" className="ayurveda-info-card">
              <span className="ayurveda-info-icon">
                <ClinicIcon size={22} />
              </span>
              <div className="ayurveda-info-text">
                <strong>Dehiwala Clinic</strong>
                <span>No. 116, Galle Road, Sri Lanka</span>
              </div>
              <span className="ayurveda-info-chevron">
                <ChevronRightIcon size={15} />
              </span>
            </a>

            <a href="#consultation" className="ayurveda-info-card">
              <span className="ayurveda-info-icon">
                <LotusIcon size={24} />
              </span>
              <div className="ayurveda-info-text">
                <strong>Whole-Person Care</strong>
                <span>Body, mind, senses &amp; emotions</span>
              </div>
              <span className="ayurveda-info-chevron">
                <ChevronRightIcon size={15} />
              </span>
            </a>
          </div>

          <div className="ayurveda-footer-note">
            <span className="ayurveda-footer-line" aria-hidden="true" />
            <span>Sanskrit · Āyus (Life) + Veda (Knowledge)</span>
          </div>
        </div>

        <div className="ayurveda-right">
          <div className="turmeric-interactive-stage">
            <picture className="ayurveda-turmeric-picture">
              <source media="(max-width: 1023px)" srcSet={turmericVisualMobile} />
              <img
                src={turmericVisual}
                alt="Turmeric root and golden herbal powder on a white marble pedestal"
                className="ayurveda-turmeric-img"
              />
            </picture>

            {/* Hover-only callout tags */}
            <svg
              className="turmeric-callout-lines"
              viewBox="0 0 800 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Pointer to Turmeric Root */}
              <path d="M565 135H520L472 206" stroke="#ffffff" strokeWidth="1.6" />
              <circle cx="472" cy="206" r="4.5" fill="#ffffff" />

              {/* Pointer to Ayurvedic Essence */}
              <path d="M185 415H225L278 365" stroke="#ffffff" strokeWidth="1.6" />
              <circle cx="278" cy="365" r="4.5" fill="#ffffff" />
            </svg>

            <div className="turmeric-hover-tag turmeric-tag-root">
              <img src={turmericTagIcon} alt="" className="turmeric-tag-thumb" />
              <div className="turmeric-tag-text">
                <strong>Turmeric Root</strong>
                <span>Natural Healing Power</span>
              </div>
            </div>

            <div className="turmeric-hover-tag turmeric-tag-essence">
              <span className="turmeric-essence-drop" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.5C12 2.5 6 10 6 14.5a6 6 0 0 0 12 0C18 10 12 2.5 12 2.5Z" />
                </svg>
              </span>
              <div className="turmeric-tag-text">
                <strong>Ayurvedic</strong>
                <strong>Essence</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
