import { useEffect, useRef } from 'react';

/**
 * Attach to any element ref to have it fade/slide into view the first
 * time it crosses into the viewport. Respects prefers-reduced-motion
 * implicitly, since the CSS class transition is disabled by the
 * global media query in index.css.
 */
export default function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
