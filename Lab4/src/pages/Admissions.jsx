import React from 'react';
import SectionTitle from '../components/SectionTitle';

export default function Admissions() {
  return (
    <div className="container section-padding">
      <SectionTitle title="Admissions" subtitle="Start your journey towards an extraordinary educational experience." />

      {/* Eligibility Section */}
      <div style={{ marginBottom: '4rem' }}>
        <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Eligibility Criteria</h3>
        <ul style={{ paddingLeft: '1.25rem', lineHeight: '2' }}>
          <li><strong>Undergraduate:</strong> Minimum 85% aggregate in High School / 10+2 system with English proficiency.</li>
          <li><strong>Postgraduate:</strong> Bachelor’s degree in a relevant discipline with a minimum CGPA of 3.0/4.0 or 65% equivalent.</li>
          <li><strong>PhD Programs:</strong> Master’s degree with a strong academic track record and a pre-submitted research proposal.</li>
        </ul>
      </div>

      {/* Application Process Timeline */}
      <div style={{ marginBottom: '4rem' }}>
        <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem', textAlign: 'center' }}>Application Process (Step-by-Step)</h3>
        <div className="timeline">
          <div className="timeline-step">
            <div className="step-number">1</div>
            <div>
              <h4>Online Portal Registration</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Create an account on the Aurelia admissions portal and submit personal info.</p>
            </div>
          </div>
          <div className="timeline-step">
            <div className="step-number">2</div>
            <div>
              <h4>Document Submission</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Upload transcripts, letters of recommendation, statement of purpose, and standardized test scores.</p>
            </div>
          </div>
          <div className="timeline-step">
            <div className="step-number">3</div>
            <div>
              <h4>Application Evaluation & Interview</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Shortlisted candidates undergo a panel evaluation and an interactive interview.</p>
            </div>
          </div>
          <div className="timeline-step">
            <div className="step-number">4</div>
            <div>
              <h4>Offer & Enrollment</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Receive conditional/unconditional offer letters and complete tuition deposit requirements.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Important Dates Table */}
      <div>
        <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Important Dates</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', border: '1px solid var(--border-color)' }}>
          <thead>
            <tr style={{ background: 'var(--primary)', color: 'white', textAlign: 'left' }}>
              <th style={{ padding: '1rem' }}>Date</th>
              <th style={{ padding: '1rem' }}>Action Required</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '1rem', fontWeight: 'bold' }}>October 15, 2026</td>
              <td style={{ padding: '1rem' }}>Applications Open</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '1rem', fontWeight: 'bold' }}>January 15, 2027</td>
              <td style={{ padding: '1rem' }}>Application Deadline</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '1rem', fontWeight: 'bold' }}>March 30, 2027</td>
              <td style={{ padding: '1rem' }}>Notification of Admission Results</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}