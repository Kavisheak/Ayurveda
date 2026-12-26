import React from 'react';
import leftLeavesImg from '../../../assets/left-leaves.jpg';

export default function BotanicalBackdrop() {
  return (
    <div className="hero-backdrop-layers" aria-hidden="true">
      <img
        src={leftLeavesImg}
        alt=""
        className="corner-leaves-left-img"
      />
    </div>
  );
}
