import React, { useEffect, useState } from 'react';
import bottlePhoto from '../assets/bottle.jpeg';
import useReveal from '../useReveal.js';
import PurityDial from './PurityDial.jsx';
import RippleButton from './RippleButton.jsx';
import { fetchProducts } from '../api.js';

// Shown immediately and used as a fallback if the API call fails,
// so the page still looks right even if the backend isn't running yet.
const FALLBACK_PRODUCT = {
  name: 'Sumeru 200ml',
  tagline: 'Packaged drinking water in a compact, single-serve bottle.',
  volume: '200 ml',
  material: 'Food-grade PET',
  cap: 'Tamper-proof seal',
  bestFor: 'Events, travel, everyday use',
  purityPercent: 99.9
};

export default function ProductSection() {
  const [product, setProduct] = useState(FALLBACK_PRODUCT);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchProducts()
      .then((products) => {
        if (!cancelled && products && products.length > 0) {
          setProduct(products[0]);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const headRef = useReveal();
  const panelRef = useReveal();

  return (
    <section className="product" id="product">
      <div className="wrap">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow">Our Product</span>
          <h2>Just one bottle. Made right.</h2>
          <p>
            Sumeru keeps things simple — a single 200ml pack designed for everyday moments:
            at your desk, on a journey, or on the table at an event.
          </p>
        </div>

        <div className="product-panel reveal" ref={panelRef}>
          <div className="product-media">
            <img src={bottlePhoto} alt="Sumeru 200ml packaged drinking water bottle" />
          </div>
          <div className="product-info">
            <span className="eyebrow">Flagship &amp; only pack</span>
            <h2>{product.name}</h2>
            <p className="tagline">{product.tagline}</p>

            <ul className="specs">
              <li>
                <b>Volume</b>
                {product.volume}
              </li>
              <li>
                <b>Bottle</b>
                {product.material}
              </li>
              <li>
                <b>Cap</b>
                {product.cap}
              </li>
              <li>
                <b>Best for</b>
                {product.bestFor}
              </li>
            </ul>

            <PurityDial percent={product.purityPercent} />

            {loadError && (
              <p className="api-note">
                Showing default product details — couldn&apos;t reach the backend just now.
              </p>
            )}

            <div className="product-ctas">
              <RippleButton href="mailto:sumerubpl@gmail.com?subject=Enquiry%20-%20Sumeru%20200ml%20Water%20Bottle">
                Email an Enquiry
              </RippleButton>
              <RippleButton href="tel:+919766168111" className="ghost">
                Call Now
              </RippleButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
