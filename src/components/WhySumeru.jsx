import React from 'react';
import useReveal from '../useReveal.js';

const pillars = [
  {
    title: 'Sourced with care',
    text: 'Every batch is drawn and purified under controlled conditions before it ever reaches the filling line.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18l5-9 4 6 3-4 6 7" />
      </svg>
    )
  },
  {
    title: 'Quality checked',
    text: 'Each batch is tested for purity and packed in line with recognised drinking-water standards.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    )
  },
  {
    title: 'Sealed for freshness',
    text: 'A tamper-proof cap and food-grade bottle keep every 200ml pack fresh until you break the seal.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="3" width="10" height="18" rx="3" />
        <path d="M9 8h6" />
      </svg>
    )
  }
];

function Pillar({ title, text, icon }) {
  const ref = useReveal();
  return (
    <div className="pillar reveal" ref={ref}>
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default function WhySumeru() {
  const headRef = useReveal();
  return (
    <section className="pillars" id="why">
      <div className="wrap">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow">Why Sumeru</span>
          <h2>A small bottle, held to a high standard.</h2>
          <p>We keep the range small on purpose — one bottle, made properly, every single time.</p>
        </div>
        <div className="pillar-grid">
          {pillars.map((p) => (
            <Pillar key={p.title} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
