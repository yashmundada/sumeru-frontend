import React, { useEffect, useRef, useState } from 'react';

const CIRCUMFERENCE = 163; // ~2*pi*26, matches the SVG circle radius below

export default function PurityDial({ percent = 99.9 }) {
  const wrapRef = useRef(null);
  const [offset, setOffset] = useState(CIRCUMFERENCE);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setOffset(CIRCUMFERENCE - CIRCUMFERENCE * (percent / 100));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [percent]);

  return (
    <div className="purity" ref={wrapRef}>
      <div className="purity-dial">
        <svg viewBox="0 0 60 60">
          <circle className="track" cx="30" cy="30" r="26" />
          <circle
            className="fill"
            cx="30"
            cy="30"
            r="26"
            style={{ strokeDasharray: CIRCUMFERENCE, strokeDashoffset: offset }}
          />
        </svg>
        <span className="pct">{percent}%</span>
      </div>
      <div className="purity-text">
        <b>{percent}% pure, every bottle</b>
        <span>Purified and packed under quality-checked conditions.</span>
      </div>
    </div>
  );
}
