import React from 'react';
import SectionTitle from '../components/SectionTitle';
import ImagePlaceholder from '../components/ImagePlaceholder';

export default function CampusLife() {
  return (
    <div className="container section-padding">
      <SectionTitle title="Campus Life" subtitle="A vibrant ecosystem where curiosity meets community." />

      <div className="grid-2" style={{ gap: '2rem' }}>
        <div className="card">
          <ImagePlaceholder src="/images/Extracurricular.jpg" height="180px" label="Extracurricular Clubs & Sports" />
          <h3 style={{ marginTop: '1rem' }}>Extracurricular Activities</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Over 50+ student-run clubs including robotics, debate, performing arts, and collegiate sports teams.
          </p>
        </div>

        <div className="card">
          <ImagePlaceholder src="/images/AcademicTalk.jpg" height="180px" label="Academic Symposium & Seminars" />
          <h3 style={{ marginTop: '1rem' }}>Academic & Cultural Events</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Annual hackathons, guest lectures by international scholars, and seasonal cultural festivals.
          </p>
        </div>

        <div className="card">
          <ImagePlaceholder src="/images/Hostel.jpg" height="180px" label="Modern On-Campus Hostels" />
          <h3 style={{ marginTop: '1rem' }}>Hostel & Residential Life</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Secure, fully furnished modern residence halls equipped with high-speed internet and recreation hubs.
          </p>
        </div>

        <div className="card">
          <ImagePlaceholder src="/images/DayScholar.jpg" height="180px" label="Day Scholar Lounge & Transit Hub" />
          <h3 style={{ marginTop: '1rem' }}>Day Scholar Life</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Dedicated commuter lounges, university shuttle buses, and flexible dining plans for off-campus students.
          </p>
        </div>
      </div>
    </div>
  );
}