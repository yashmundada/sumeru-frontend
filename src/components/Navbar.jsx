import React from 'react';
import logoNav from '../assets/logo-nav.png';
import RippleButton from './RippleButton.jsx';

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="brand-mark" aria-label="Sumeru home">
          <img src={logoNav} alt="Sumeru — pure life begins here" />
        </a>
        <nav className="links" aria-label="Primary">
          <a href="#why">Why Sumeru</a>
          <a href="#product">Product</a>
          <a href="#contact">Contact</a>
        </nav>
        <RippleButton href="#contact">Enquire Now</RippleButton>
      </div>
    </header>
  );
}
