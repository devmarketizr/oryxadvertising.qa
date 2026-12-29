import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

const sectors = [
  { icon: 'fa fa-building', label: 'Corporate & Enterprises' },
  { icon: 'fa fa-store', label: 'Retail & Hospitality' },
  { icon: 'fa fa-calendar-check', label: 'Events & Exhibitions' },
  { icon: 'fa fa-helmet-safety', label: 'Construction & Engineering' },
  { icon: 'fa fa-graduation-cap', label: 'Education & Institutions' },
  { icon: 'fa fa-hospital', label: 'Healthcare & Clinics' },
];

export default function ClientsPage() {
  return (
    <>
      <section className="service-page-header">
        <h1>Our Clients</h1>
        <p>Trusted printing &amp; branding partner across Qatar</p>
      </section>

      <section className="clients-section">
        <div className="container">
          <h2>Industries We Serve</h2>
          <p className="clients-intro">
            {siteConfig.brandName} proudly supports businesses, government
            entities, event organizers, and agencies throughout Qatar with
            dependable printing, signage, and branding solutions.
          </p>

          <div className="why-grid">
            {sectors.map((s) => (
              <div className="why-box" key={s.label}>
                <i className={s.icon} />
                <h4>{s.label}</h4>
              </div>
            ))}
          </div>

          <div className="clients-cta">
            <h3>Want to partner with us on your next project?</h3>
            <Link to="/contact" className="btn primary">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
