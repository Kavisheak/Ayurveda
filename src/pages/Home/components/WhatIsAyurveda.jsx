import React, { useState } from 'react';
import turmericVisual from '../../../assets/turmeric-tradition.jpg';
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

export default function WhatIsAyurveda() {
  const [activeTab, setActiveTab] = useState(0);
  const currentTab = TRADITION_PILLS[activeTab];

  return (
    <section
      id="about"
      className="what-is-ayurveda-section"
      aria-label="What is Ayurveda"
    >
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
            <img
              src={turmericVisual}
              alt="Turmeric root and golden herbal powder on a white marble pedestal"
              className="ayurveda-turmeric-img"
            />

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
