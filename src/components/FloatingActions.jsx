import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';

export default function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="floating-wrapper">
      <button
        type="button"
        className="floating-main"
        onClick={() => setOpen((prev) => !prev)}
      >
        <i className="fa-solid fa-comment-dots" />
        <span>Request a Quote</span>
      </button>

      {open && (
        <div className="floating-actions" style={{ display: 'flex' }}>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="action-btn whatsapp"
            title="WhatsApp"
          >
            <i className="fab fa-whatsapp" />
          </a>

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="action-btn instagram"
            title="Instagram"
          >
            <i className="fab fa-instagram" />
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="action-btn mail"
            title="Email"
          >
            <i className="fa-solid fa-envelope" />
          </a>

          <button
            type="button"
            className="action-btn close"
            onClick={() => setOpen(false)}
            title="Close"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
      )}
    </div>
  );
}
