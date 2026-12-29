import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : '',
      form.subject ? `Subject: ${form.subject}` : '',
      form.message ? `Message: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <>
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>Let’s discuss your printing &amp; branding needs</p>
      </section>

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>
              We’re here to help with all your commercial printing, branding,
              and signage requirements in Qatar.
            </p>

            <ul>
              <li>
                <i className="fas fa-map-marker-alt" /> {siteConfig.location}
              </li>
              <li>
                <i className="fas fa-phone" /> {siteConfig.phoneDisplay}
              </li>
              <li>
                <i className="fas fa-envelope" /> {siteConfig.email}
              </li>
              <li>
                <i className="fas fa-clock" /> {siteConfig.hours}
              </li>
            </ul>

            <div className="contact-socials">
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f" />
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram" />
              </a>
              <a href="#" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in" />
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp" />
              </a>
            </div>
          </div>

          <div className="contact-form">
            <h2>Send Us a Message</h2>

            {submitted && (
              <div className="form-success-note">
                Thank you! WhatsApp opened with your enquiry details. You can
                also email us at{' '}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
              />
              <textarea
                rows={5}
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
              />
              <button type="submit">Send Message via WhatsApp</button>
            </form>
          </div>
        </div>
      </section>

      <section className="map-section">
        <iframe
          title="Doha Qatar Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d577179.3931911504!2d50.49852282941179!3d25.285447324386584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45c534ffdce87f%3A0x44d9319f78cfd4b1!2sDoha%2C%20Qatar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="420"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
