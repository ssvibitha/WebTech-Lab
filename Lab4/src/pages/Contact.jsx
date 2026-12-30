import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="container section-padding">
      <SectionTitle title="Contact Us" subtitle="We're here to answer your queries and welcome you to campus." />

      <div className="grid-2">
        {/* Contact Info */}
        <div className="card">
          <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Get in Touch</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Mail color="#800020" />
              <div>
                <strong>Email Address</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>admissions@aurelia.edu.in</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Phone color="#800020" />
              <div>
                <strong>Phone Support</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>+91 1234567890</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <MapPin color="#800020" />
              <div>
                <strong>Campus Address</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>12, Aurelia University, Chennai - 600123</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Clock color="#800020" />
              <div>
                <strong>Admissions Office Hours</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Monday – Friday<br></br>8:00 AM – 5:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card">
          <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Send Us a Message</h3>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => e.preventDefault()}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.2rem' }}>Full Name</label>
              <input type="text" style={{ width: '100%', padding: '0.6rem', borderRadius: '0.25rem', border: '1px solid var(--border-color)' }} placeholder="Your name" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.2rem' }}>Email Address</label>
              <input type="email" style={{ width: '100%', padding: '0.6rem', borderRadius: '0.25rem', border: '1px solid var(--border-color)' }} placeholder="your.email@example.com" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.2rem' }}>Message</label>
              <textarea rows="4" style={{ width: '100%', padding: '0.6rem', borderRadius: '0.25rem', border: '1px solid var(--border-color)' }} placeholder="How can we help you?"></textarea>
            </div>
            <button className="btn btn-primary" type="submit">Submit Inquiry</button>
          </form>
        </div>
      </div>
    </div>
  );
}