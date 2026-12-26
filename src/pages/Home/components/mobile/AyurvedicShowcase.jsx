import React from 'react';
import mobileShowcaseImg from '../../../../assets/mobile-showcase.jpg';

export default function AyurvedicShowcase({ alt }) {
  return (
    <div className="m-showcase">
      <div className="m-showcase-glow" aria-hidden="true" />
      <img
        src={mobileShowcaseImg}
        alt={
          alt ||
          'Ayurvedic white stone mortar and pestle with fresh herbs, wooden bowl of herbal powder, amber oil bottle, white plumeria flower, capsules, and cinnamon sticks on a marble platform'
        }
        className="m-showcase-img"
      />
    </div>
  );
}
