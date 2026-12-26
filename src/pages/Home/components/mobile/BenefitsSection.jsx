import React from 'react';
import { TrustHeartIcon, TrustLeafIcon, TrustShieldIcon } from '../Icons';

const BENEFITS = [
  {
    id: 'natural',
    icon: TrustLeafIcon,
    label: (
      <>
        100% Natural
        <br />
        Products
      </>
    ),
  },
  {
    id: 'trusted',
    icon: TrustShieldIcon,
    label: 'Trusted Care',
  },
  {
    id: 'health',
    icon: TrustHeartIcon,
    label: 'Better Health',
  },
];

export default function BenefitsSection() {
  return (
    <section className="m-benefits-card" aria-label="Fair Pharma benefits">
      {BENEFITS.map((item) => {
        const IconComponent = item.icon;
        return (
          <div key={item.id} className="m-benefit-col">
            <span className="m-benefit-icon">
              <IconComponent />
            </span>
            <span className="m-benefit-label">{item.label}</span>
          </div>
        );
      })}
    </section>
  );
}
