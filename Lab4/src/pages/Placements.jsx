import React from 'react';
import SectionTitle from '../components/SectionTitle';

export default function Placements() {
  return (
    <div className="container section-padding">
      <SectionTitle title="Career & Placements" subtitle="Bridging academic learning with industry success." />
      <div className="grid-3">
        <div className="card" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'var(--primary)', fontSize: '2.5rem' }}>96%</h2>
          <p style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Placement Rate</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Within 6 months of graduation</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'var(--primary)', fontSize: '2.5rem' }}>Rs. 13 LPA</h2>
          <p style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Average Starting Salary</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Across all disciplines</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'var(--primary)', fontSize: '2.5rem' }}>150+</h2>
          <p style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Recruiting Partners</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Top global companies & research firms</p>
        </div>
      </div>
    </div>
  );
}