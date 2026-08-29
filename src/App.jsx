import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import WaveDivider from './components/WaveDivider.jsx';
import WhySumeru from './components/WhySumeru.jsx';
import ProductSection from './components/ProductSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <WaveDivider />
        <WhySumeru />
        <ProductSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
