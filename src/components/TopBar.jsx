import React from 'react';
import { siteConfig } from '../data/siteConfig';

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-left">
          <span>
            <i className="fa fa-phone" /> {siteConfig.phoneDisplay}
          </span>
          <span>
            <i className="fa fa-envelope" /> {siteConfig.email}
          </span>
        </div>
        <div className="top-right">
          <a href="#" aria-label="Facebook">
            <i className="fab fa-facebook-f" />
          </a>
          <a href="#" aria-label="X Twitter">
            <i className="fab fa-x-twitter" />
          </a>
          <a href="#" aria-label="LinkedIn">
            <i className="fab fa-linkedin-in" />
          </a>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <i className="fab fa-instagram" />
          </a>
        </div>
      </div>
    </div>
  );
}
