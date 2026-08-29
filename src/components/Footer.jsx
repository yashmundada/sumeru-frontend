import React from 'react';
import logoNav from '../assets/logo-nav.png';

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <img src={logoNav} alt="Sumeru" />
        <p>© {new Date().getFullYear()} Sumeru Beverages. Pure life begins here.</p>
      </div>
    </footer>
  );
}
