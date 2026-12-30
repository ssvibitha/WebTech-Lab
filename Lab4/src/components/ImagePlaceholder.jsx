import React from 'react';

export default function ImagePlaceholder({ src, alt = "Aurelia University", width = "100%", height = "240px", label }) {
  if (src) {
    return (
      <div style={{ width, height, overflow: 'hidden', borderRadius: '0.5rem' }}>
        <img 
          src={src} 
          alt={alt} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
        />
      </div>
    );
  }

  return (
    <div className="placeholder-img" style={{ width, height }}>
      <svg width="40" height="40" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.6, marginBottom: '0.5rem' }}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
      </svg>
      <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>{label || "Image Placeholder"}</span>
    </div>
  );
}