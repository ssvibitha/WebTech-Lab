import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero({ title, subtitle, ctaText, ctaLink }) {
  return (
    <div className="hero">
      <div className="container">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {ctaText && ctaLink && (
          <Link to={ctaLink} className="btn btn-secondary">
            {ctaText}
          </Link>
        )}
      </div>
    </div>
  );
}