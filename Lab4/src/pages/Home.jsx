import React from 'react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import ImagePlaceholder from '../components/ImagePlaceholder';
import { Award, BookOpen, Users, Compass } from 'lucide-react';

export default function Home() {
  return (
    <div>
      <Hero 
        title="Shape the Future at Aurelia" 
        subtitle="A premier academic institution dedicated to pioneering research, inclusive education, and world-class excellence."
        ctaText="Explore Admissions"
        ctaLink="/admissions"
      />

      <section className="section-padding container">
        <SectionTitle title="Why Choose Aurelia?" subtitle="Discover the core pillars of our institution" />
        <div className="grid-4">
          <div className="card" style={{ textAlign: 'center' }}>
            <Award size={40} color="#800020" style={{ marginBottom: '1rem' }} />
            <h3>Top Tier Ranking</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Ranked among top universities for research output and student outcomes.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <BookOpen size={40} color="#800020" style={{ marginBottom: '1rem' }} />
            <h3>Modern Curriculum</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Industry-aligned programs with focus on hands-on application.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <Users size={40} color="#800020" style={{ marginBottom: '1rem' }} />
            <h3>Global Faculty</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Learn directly under distinguished scholars and industry veterans.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <Compass size={40} color="#800020" style={{ marginBottom: '1rem' }} />
            <h3>Vibrant Campus</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>A rich ecosystem of athletics, student clubs, and cultural events.</p>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: '#f1f5f9' }}>
        <div className="container">
          <SectionTitle title="Campus Experience" subtitle="A modern learning space designed for collaboration" />
          <div className="grid-3">
            <ImagePlaceholder src="/images/MainQuad.jpg" height="240px" />
            <ImagePlaceholder src="/images/Research.jpg" height="240px" label="Advanced Research Lab" />
            <ImagePlaceholder src="/images/StudentActivity.jpg" height="240px" label="Student Activity Center" />
          </div>
        </div>
      </section>
    </div>
  );
}