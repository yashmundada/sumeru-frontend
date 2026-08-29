import React from 'react';
import bottlePhoto from '../assets/bottle.jpeg';
import RippleButton from './RippleButton.jsx';

export default function Hero() {
  return (
    <section className="hero">
      <div
        className="hero-bg"
        role="img"
        aria-label="Sumeru 200ml water bottle amid a fresh splash of water, mint and lemon"
        style={{ backgroundImage: `url(${bottlePhoto})` }}
      />
      <div className="hero-scrim" />
      <div className="hero-inner">
        <div className="hero-content">
          <span className="eyebrow">Packaged Drinking Water · 200ML</span>
          <h1>
            Pure life
            <br />
            <em>begins here.</em>
          </h1>
          <p className="lede">
            Sumeru is clean, refreshing packaged drinking water — sealed at the source
            and sized for the moments when you need water on the go.
          </p>
          <div className="hero-ctas">
            <RippleButton href="#contact">Enquire Now</RippleButton>
            <RippleButton href="tel:+919766168111" className="ghost">
              Call +91 97661 68111
            </RippleButton>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <b>200 ML</b>
            <span>Pack size</span>
          </div>
          <div className="hero-stat">
            <b>100%</b>
            <span>Sealed &amp; tamper-proof</span>
          </div>
          <div className="hero-stat">
            <b>1</b>
            <span>Product, done right</span>
          </div>
        </div>
      </div>
    </section>
  );
}
