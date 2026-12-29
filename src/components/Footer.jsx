import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <img
            src={siteConfig.logoSrc}
            alt={siteConfig.brandName}
            className="footer-logo"
          />
          <p>
            Elevate your brand&apos;s presence with {siteConfig.brandName} –
            Qatar&apos;s premier destination for quality prints and creative
            solutions.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              ig
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Get In Touch</h4>
          <p>📞 {siteConfig.phoneDisplay}</p>
          <p>✉ {siteConfig.email}</p>

          <h5>Office Details</h5>
          <p>📍 {siteConfig.location}</p>
          <p>📞 {siteConfig.phoneDisplay}</p>
          <p>✉ {siteConfig.email}</p>
        </div>

        <div className="footer-col">
          <h4>Products &amp; Services</h4>
          <ul>
            <li><Link to="/design-studio">Design Studio</Link></li>
            <li><Link to="/digital-offset">Digital &amp; Offset</Link></li>
            <li><Link to="/indoor-outdoor">Indoor &amp; Outdoor</Link></li>
            <li><Link to="/signages">Signages</Link></li>
            <li><Link to="/vehicle-branding">Vehicle Branding</Link></li>
            <li><Link to="/backdrop-exhibitions">Backdrop</Link></li>
            <li><Link to="/corporate-gifts-bags">Corporate Gifts</Link></li>
            <li><Link to="/flags">Flags</Link></li>
            <li><Link to="/reprographics">Reprographics</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/all-products">All Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/clients">Clients</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
        <div className="footer-bottom-right">
          <span className="iso">ISO 9001 CERTIFIED</span>
          <a href="#top" className="back-to-top" onClick={scrollToTop}>
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
