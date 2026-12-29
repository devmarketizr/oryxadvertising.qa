import React from 'react';
import { Link } from 'react-router-dom';

const productCategories = [
  {
    title: 'Design Studio',
    icon: 'fa fa-pencil-ruler',
    to: '/design-studio',
    items: [
      'Branding Elements Overview',
      'Creative Design Studio Workspace',
      'Graphic Designer at Work',
      'Product Development Lifecycle',
    ],
  },
  {
    title: 'Digital & Offset Printing',
    icon: 'fa fa-print',
    to: '/digital-offset',
    items: [
      'Business Cards',
      'Letterheads',
      'Brochures & Flyers',
      'Folders',
      'Notepads & Notebooks',
      'Calendars',
      'Stickers & Labels',
      'View More...',
    ],
  },
  {
    title: 'Indoor & Outdoor Branding',
    icon: 'fa fa-door-open',
    to: '/indoor-outdoor',
    items: [
      'Frosted Stickers',
      'One Way Vision',
      'Window Graphics',
      'Wall Graphics',
      'Canvas & Frames',
      'Rollups & Banners',
    ],
  },
  {
    title: 'Signages',
    icon: 'fa fa-sign',
    to: '/signages',
    items: [
      '3D Signage (Unlit & Lit)',
      'Backlit Signage',
      'Neon Signage',
      'Light Boxes',
      'Metal & Wooden Letters',
      'Acrylic Signage',
    ],
  },
  {
    title: 'Vehicle Branding',
    icon: 'fa fa-truck',
    to: '/vehicle-branding',
    items: [
      'Car Door Branding',
      'Half Wrap Vehicle Branding',
      'Van Branding',
      'Golf Cart Branding',
    ],
  },
  {
    title: 'Backdrops & Exhibition',
    icon: 'fa fa-image',
    to: '/backdrop-exhibitions',
    items: [
      'Rollup Banners',
      'Pop Up Stands',
      'Fabric Backdrops',
      'Exhibition Counters',
      'Tents & Gazebos',
    ],
  },
  {
    title: 'Corporate Gifts',
    icon: 'fa fa-gift',
    to: '/corporate-gifts-bags',
    items: [
      'Pens & Notebooks',
      'T-Shirts & Apparel',
      'Mugs & Bottles',
      'Bags (Tote, Jute)',
      'USB & Tech Gifts',
      'ID Cards & Lanyards',
    ],
  },
  {
    title: 'Flags',
    icon: 'fa fa-flag',
    to: '/flags',
    items: [
      'Sail & Tear Drop Flags',
      'Country & Pole Flags',
      'Table & Desk Flags',
      'Conference Flags',
      'Hand Flags',
    ],
  },
  {
    title: 'Reprographics & CAD',
    icon: 'fa fa-copy',
    to: '/reprographics',
    items: [
      'Large-Format Prints',
      'Architectural Drawings',
      'Blueprints & CAD Plotting',
      'Scanning & Archiving',
    ],
  },
];

export default function AllProductsPage() {
  return (
    <div className="container">
      <div className="back-btn-container">
        <Link to="/" className="back-btn">
          <i className="fas fa-arrow-left" /> Back to Home
        </Link>
      </div>

      <section className="all-products-header">
        <h1>All Products &amp; Services</h1>
        <p>Explore our comprehensive range of printing and branding solutions</p>
      </section>

      <div className="products-grid">
        {productCategories.map((cat) => (
          <div className="product-category-card" key={cat.title}>
            <div className="card-header">
              <i className={cat.icon} /> {cat.title}
            </div>
            <div className="card-body">
              <ul>
                {cat.items.map((item) => (
                  <li key={item}>
                    <Link to={cat.to}>{item}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
