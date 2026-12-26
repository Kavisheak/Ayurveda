import React from 'react';
import { PinIcon } from './Icons';

export default function TopAnnouncementBar() {
  return (
    <div className="top-announcement-bar" role="region" aria-label="Store location announcement">
      <div className="top-announcement-inner">
        <span className="top-announcement-line" aria-hidden="true" />
        <p className="top-announcement-text">
          <PinIcon />
          <span>We have moved to No. 116, Galle Road, Dehiwala</span>
        </p>
        <span className="top-announcement-line" aria-hidden="true" />
      </div>
    </div>
  );
}
