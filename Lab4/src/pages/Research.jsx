import React from 'react';
import SectionTitle from '../components/SectionTitle';

export default function Research() {
  return (
    <div className="container section-padding">
      <SectionTitle title="Research & Innovation" subtitle="Driving breakthroughs that address real-world challenges." />

      {/* Research Areas */}
      <div id="areas" style={{ marginBottom: '3rem' }}>
        <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Pioneer Research Areas</h3>
        <div className="grid-3">
          <div className="card">
            <h4>Artificial Intelligence & Robotics</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Focused on ethical AI models, autonomous systems, and computer vision.</p>
          </div>
          <div className="card">
            <h4>Sustainable Energy & Climate</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Developing next-gen battery chemistries and grid integration models.</p>
          </div>
          <div className="card">
            <h4>Genomics & Precision Health</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Utilizing advanced bioinformatics to discover customized medical therapies.</p>
          </div>
        </div>
      </div>

      {/* Publications */}
      <div id="publications">
        <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Recent Faculty Publications</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <h4>"Neural Network Stability in Variable Signal Processing"</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--secondary-hover)', fontWeight: '600' }}>By Dr. Elena Rostova — Dept. of Computer Science</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '0.5rem 0' }}>An in-depth analysis of high-frequency deep learning convergence metrics under noisy inputs.</p>
            <a href="#" style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '0.85rem' }}>Read Publication Abstract &rarr;</a>
          </div>
          <div className="card">
            <h4>"Economic Impact of Decentralized Renewable Energy Microgrids"</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--secondary-hover)', fontWeight: '600' }}>By Prof. Marcus Thorne — Dept. of Economics</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '0.5rem 0' }}>Evaluating cost-benefit distribution models for rural microgrid adoption.</p>
            <a href="#" style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '0.85rem' }}>Read Publication Abstract &rarr;</a>
          </div>
        </div>
      </div>
    </div>
  );
}