import React from 'react';

export function BrandLogoIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="42"
      height="42"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left leaf */}
      <path
        d="M21 20C14 19 9 14 8 8C15 8 20 12 22 19"
        fill="#0d3a21"
      />
      <path
        d="M11 10C15 13 18 16 21 19.5"
        stroke="#f7faf5"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Right main leaf */}
      <path
        d="M23 20C23 12 28 6 36 4C36 12 31 18 24 20"
        fill="#0d3a21"
      />
      <path
        d="M34 6C30 11 27 15 24 19"
        stroke="#f7faf5"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Pestle */}
      <path
        d="M29 15L36 8C37.2 6.8 39.2 7.8 38.5 9.5L32 19"
        fill="#0d3a21"
      />
      {/* Mortar bowl */}
      <path
        d="M9 22H39C39 30.5 33.2 37 24 37C14.8 37 9 30.5 9 22Z"
        fill="#0d3a21"
      />
      {/* Mortar rim highlight */}
      <rect x="8" y="20.5" width="32" height="2.4" rx="1.2" fill="#0d3a21" />
      {/* Mortar base */}
      <path
        d="M17 37.5H31L33 41H15L17 37.5Z"
        fill="#0d3a21"
      />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function BagIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="9.5" r="3" />
      <path d="M6.8 18.2c1.2-2.2 3-3.2 5.2-3.2s4 1 5.2 3.2" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowDownIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

export function LeafBadgeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

export function GridDotsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
      <rect x="1" y="1" width="4" height="4" rx="1" />
      <rect x="7" y="1" width="4" height="4" rx="1" />
      <rect x="13" y="1" width="4" height="4" rx="1" />
      <rect x="1" y="7" width="4" height="4" rx="1" />
      <rect x="7" y="7" width="4" height="4" rx="1" />
      <rect x="13" y="7" width="4" height="4" rx="1" />
      <rect x="1" y="13" width="4" height="4" rx="1" />
      <rect x="7" y="13" width="4" height="4" rx="1" />
      <rect x="13" y="13" width="4" height="4" rx="1" />
    </svg>
  );
}

export function TrustLeafIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 19c-2.5-1.5-3.5-5-1.5-8.5C7.8 6.5 13 4.5 19 4c-.5 6-2.5 11.2-6.5 13.5-2 1.2-4 1.8-5.5 1.5Z" />
      <path d="M4 20c3-3 7-7 12-12" />
      <path d="M12.5 11.5c1.5-.3 3-.2 4.2.3" />
      <path d="M9.5 14.5c-.3-1.5-.2-3 .3-4.2" />
    </svg>
  );
}

export function TrustShieldIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.5 4.5 5.8v5.8c0 5 3.2 9.4 7.5 10.9 4.3-1.5 7.5-5.9 7.5-10.9V5.8L12 2.5Z" />
      <path d="m9 12.2 2.1 2.1 4.2-4.4" />
    </svg>
  );
}

export function TrustHeartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5s-7.5-4.7-9.2-9.5C1.6 7.6 3.8 4.2 7.2 4c2-.1 3.7.9 4.8 2.4C13.1 4.9 14.8 3.9 16.8 4c3.4.2 5.6 3.6 4.4 7-1.7 4.8-9.2 9.5-9.2 9.5Z" />
      <path d="M6.5 11.5h2.3l1.3-2.5 2 5 1.5-2.5h2.9" />
    </svg>
  );
}

export function PauseIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

export function PlayIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7-11-7Z" />
    </svg>
  );
}

export function DiamondIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z" />
      <path d="M12 7.5 16.5 12 12 16.5 7.5 12 12 7.5Z" />
    </svg>
  );
}

export function BotanicalIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21V9" />
      <path d="M12 9c-3-4-7-4-8-1 0 4 4 6 8 6" />
      <path d="M12 9c3-4 7-4 8-1 0 4-4 6-8 6" />
      <path d="M12 3c-1.8 2-1.8 4.5 0 6 1.8-1.5 1.8-4 0-6Z" />
    </svg>
  );
}

export function ScaleIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v18" />
      <path d="M8 21h8" />
      <path d="M5 7h14" />
      <path d="M5 7 3 13h4L5 7Z" />
      <path d="M19 7l-2 6h4l-2-6Z" />
    </svg>
  );
}

export function ClinicIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 21V9l8-5 8 5v12h-5v-5H9v5H4Zm6.8-10.5V8.8h2.4v1.7h1.7v2.4h-1.7v1.7h-2.4v-1.7H9.1v-2.4h1.7Z" />
    </svg>
  );
}

export function LotusIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 4c-2 2.8-2.5 5.8-1.4 8.5-.9-2.2-2.7-4-5.2-4.8-.6 3 .6 6.2 3.2 8-1.8-.4-3.7-.1-5.1.9 2.1 2.2 5.2 3.4 8.5 3.4s6.4-1.2 8.5-3.4c-1.4-1-3.3-1.3-5.1-.9 2.6-1.8 3.8-5 3.2-8-2.5.8-4.3 2.6-5.2 4.8 1.1-2.7.6-5.7-1.4-8.5Z" />
    </svg>
  );
}

export function MenuIcon({ size = 19 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}
