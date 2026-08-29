import React from 'react';

export default function WaveDivider() {
  return (
    <div className="wave" aria-hidden="true">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none">
        <path
          d="M0,40 C150,90 350,0 600,30 C850,60 1050,10 1200,40 L1200,80 L0,80 Z"
          fill="#eef5fb"
        />
      </svg>
    </div>
  );
}
