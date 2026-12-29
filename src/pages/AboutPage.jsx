import React from 'react';
import { siteConfig } from '../data/siteConfig';

export default function AboutPage() {
  return (
    <>
      <section className="about-page-section">
        <div className="container about-grid">
          <div className="about-content">
            <h2>Who We Are</h2>
            <p>
              {siteConfig.brandName} is one of Qatar’s trusted names in
              commercial printing, branding, and creative production. With years
              of experience and a commitment to quality, we deliver end-to-end
              printing solutions under one roof.
            </p>
            <p>
              From concept to completion, we support businesses with innovative
              designs, advanced printing technologies, and timely delivery. Our
              focus is on building long-term partnerships by delivering
              consistent quality and value.
            </p>

            <div className="about-highlights">
              <div><i className="fa fa-check-circle" /> High-Quality Printing</div>
              <div><i className="fa fa-check-circle" /> Modern Machinery</div>
              <div><i className="fa fa-check-circle" /> Expert Creative Team</div>
              <div><i className="fa fa-check-circle" /> On-Time Delivery</div>
            </div>
          </div>

          <div className="about-image">
            <img
              src="/assets/brochures-bn598ph4.webp"
              alt={siteConfig.brandName}
            />
          </div>
        </div>
      </section>

      <section className="mission-vision">
        <div className="container mv-grid">
          <div className="mv-box">
            <i className="fa fa-bullseye" />
            <h3>Our Mission</h3>
            <p>
              To provide innovative, reliable, and cost-effective printing and
              branding solutions that help our clients strengthen their brand
              presence in the market.
            </p>
          </div>

          <div className="mv-box">
            <i className="fa fa-eye" />
            <h3>Our Vision</h3>
            <p>
              To become Qatar’s most preferred printing and branding partner by
              setting benchmarks in quality, creativity, and customer
              satisfaction.
            </p>
          </div>
        </div>
      </section>

      <section className="why-us">
        <div className="container">
          <h2>Why Choose {siteConfig.brandName}</h2>
          <div className="why-grid">
            <div className="why-box">
              <i className="fa fa-print" />
              <h4>Advanced Printing</h4>
              <p>Digital &amp; offset printing with superior finish.</p>
            </div>

            <div className="why-box">
              <i className="fa fa-palette" />
              <h4>Creative Design</h4>
              <p>Professional designers for impactful visuals.</p>
            </div>

            <div className="why-box">
              <i className="fa fa-truck-fast" />
              <h4>Fast Turnaround</h4>
              <p>On-time delivery without compromising quality.</p>
            </div>

            <div className="why-box">
              <i className="fa fa-handshake" />
              <h4>Trusted Partner</h4>
              <p>Long-term relationships with businesses in Qatar.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
