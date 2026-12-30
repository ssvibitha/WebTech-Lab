import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="brand-logo" style={{ color: 'white', marginBottom: '1rem' }}>
              <GraduationCap size={28} color="#d4af37" />
              <span>AURELIA</span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
              Empowering leaders, researchers, and innovators of tomorrow through global academic excellence.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/academics">Academics</Link></li>
              <li><Link to="/admissions">Admissions</Link></li>
              <li><Link to="/placements">Career & Placements</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Research & Impact</h4>
            <ul>
              <li><Link to="/research">Research Areas</Link></li>
              <li><Link to="/research">Faculty Publications</Link></li>
              <li><Link to="/campus-life">Campus Life</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                <Mail size={14} color="#d4af37" /> info@aurelia.edu
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                <Phone size={14} color="#d4af37" /> +1 (800) 555-AURELIA
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <MapPin size={14} color="#d4af37" /> Crestview Campus, CA
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Aurelia University. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}