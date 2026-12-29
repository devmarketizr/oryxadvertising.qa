import React, { useState, useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export default function EnquiryModal({ service, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setName('');
    setPhone('');
    setMessage('');
  }, [service]);

  if (!service) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Service: ${service}\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    const url = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="popup-overlay"
      style={{ display: 'flex' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="popup-box">
        <button
          type="button"
          className="close-btn"
          onClick={onClose}
          aria-label="Close popup"
        >
          ×
        </button>
        <h2>Enquiry Form</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" value={service} readOnly />
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="Your Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <textarea
            placeholder="Message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit">Send to WhatsApp</button>
        </form>
      </div>
    </div>
  );
}
