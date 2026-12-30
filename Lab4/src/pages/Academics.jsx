import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';

const coursesData = [
  { id: 1, category: 'ug', title: 'B.Sc. Computer Science', desc: 'Comprehensive study of algorithms, software engineering, and AI.', career: 'Software Engineer, Data Analyst, Systems Architect' },
  { id: 2, category: 'ug', title: 'B.A. Economics', desc: 'Focus on macroeconomic theory, quantitative methods, and public policy.', career: 'Financial Consultant, Economic Analyst, Policy Advisor' },
  { id: 3, category: 'pg', title: 'M.Sc. Data Science & AI', desc: 'Advanced analytics, deep learning models, and big data architecture.', career: 'AI Researcher, ML Engineer, Chief Data Officer' },
  { id: 4, category: 'pg', title: 'M.B.A. Strategic Management', desc: 'Leadership, enterprise strategy, and sustainable corporate growth.', career: 'Product Manager, Strategy Consultant, Entrepreneur' },
  { id: 5, category: 'phd', title: 'Ph.D. Quantum Computing', desc: 'Frontier research in quantum algorithms, qubit systems, and cryptography.', career: 'Quantum Scientist, Academic Professor, R&D Director' },
  { id: 6, category: 'phd', title: 'Ph.D. Biotechnology', desc: 'Focused study on genomic engineering and novel biopharmaceuticals.', career: 'Biotech Principal Scientist, Research Fellow' }
];

export default function Academics() {
  const { level } = useParams();
  const [selectedFilter, setSelectedFilter] = useState(level || 'all');

  const filteredCourses = selectedFilter === 'all' 
    ? coursesData 
    : coursesData.filter(c => c.category === selectedFilter);

  return (
    <div className="container section-padding">
      <SectionTitle title="Academic Programs" subtitle="Explore our wide range of degree offerings tailored for future leaders." />

      {/* Selectability Filter */}
      <div className="tabs">
        <button className={`tab-btn ${selectedFilter === 'all' ? 'active' : ''}`} onClick={() => setSelectedFilter('all')}>All Programs</button>
        <button className={`tab-btn ${selectedFilter === 'ug' ? 'active' : ''}`} onClick={() => setSelectedFilter('ug')}>Undergraduate (UG)</button>
        <button className={`tab-btn ${selectedFilter === 'pg' ? 'active' : ''}`} onClick={() => setSelectedFilter('pg')}>Postgraduate (PG)</button>
        <button className={`tab-btn ${selectedFilter === 'phd' ? 'active' : ''}`} onClick={() => setSelectedFilter('phd')}>PhD Doctoral</button>
      </div>

      <div className="grid-3">
        {filteredCourses.map(course => (
          <div className="card" key={course.id}>
            <span style={{ 
              fontSize: '0.75rem', 
              textTransform: 'uppercase', 
              fontWeight: 'bold', 
              color: 'var(--primary)',
              background: 'var(--secondary-light)',
              padding: '0.2rem 0.6rem',
              borderRadius: '0.25rem'
            }}>
              {course.category.toUpperCase()}
            </span>
            <h3 style={{ marginTop: '0.75rem', marginBottom: '0.5rem' }}>{course.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>{course.desc}</p>
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', fontSize: '0.85rem' }}>
              <strong>Career Opportunities:</strong>
              <p style={{ color: '#334155', marginTop: '0.2rem' }}>{course.career}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}