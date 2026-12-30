import React from 'react';
import SectionTitle from '../components/SectionTitle';
import ImagePlaceholder from '../components/ImagePlaceholder';

export default function About() {
  return (
    <div className="container section-padding">
      <SectionTitle title="About Aurelia University" subtitle="Fostering innovation, intellect, and leadership since 1984." />
      
      <div className="grid-2" style={{ alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Our Heritage & Mission</h3>
          <p style={{ marginBottom: '1rem' }}>
            Aurelia University was founded with a single mission: to provide world-class, accessible education that equips individuals to tackle global challenges. 
          </p>
          <p>
            With over 15,000 students and a network of 80,000+ alumni, Aurelia continues to lead in interdisciplinary studies, groundbreaking scientific discovery, and community action.
          </p>
        </div>
        <ImagePlaceholder src="/images/HistoricBuilding.jpg" height="300px" label="Historic University Library Building" />
      </div>
    </div>
  );
}