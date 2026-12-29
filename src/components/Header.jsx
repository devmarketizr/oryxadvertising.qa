import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { siteConfig, categories } from '../data/siteConfig';

export default function Header() {
  return (
    <>
      <header className="header">
        <div className="container header-flex">
          <Link to="/" className="logo">
            <img src={siteConfig.logoSrc} alt={siteConfig.brandName} />
          </Link>
        </div>
      </header>

      <section className="category-section">
        <div className="category-wrapper">
          {categories.map((cat) => (
            <NavLink
              key={cat.to}
              to={cat.to}
              className={({ isActive }) =>
                `category-item${isActive ? ' active' : ''}`
              }
            >
              <i className={cat.icon} />
              <span>{cat.label}</span>
            </NavLink>
          ))}
        </div>
      </section>
    </>
  );
}
