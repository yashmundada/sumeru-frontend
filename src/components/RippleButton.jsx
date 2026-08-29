import React from 'react';

/**
 * A link or button styled as a pill CTA, with a small water-ripple
 * click effect. Renders an <a> when `href` is given, otherwise a <button>.
 */
export default function RippleButton({ href, onClick, className = '', children, type = 'button', ...rest }) {
  function handleClick(e) {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const circle = document.createElement('span');
    circle.className = 'ripple';
    circle.style.width = circle.style.height = `${size}px`;
    circle.style.left = `${e.clientX - rect.left - size / 2}px`;
    circle.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(circle);
    setTimeout(() => circle.remove(), 650);

    if (onClick) onClick(e);
  }

  const classes = `btn ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} onClick={handleClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={handleClick} {...rest}>
      {children}
    </button>
  );
}
