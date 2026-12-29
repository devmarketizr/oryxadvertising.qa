import React, { useState } from 'react';
import EnquiryModal from './EnquiryModal';

export default function ServicePage({ data }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <>
      <section className="service-page-header">
        <h1>{data.title}</h1>
        <p>{data.breadcrumb}</p>
      </section>

      {data.heroImage && (
        <section className="offset-hero">
          <img src={data.heroImage} alt={data.title} className="hero-bg" />
        </section>
      )}

      <section className="offset-content">
        <h3>{data.heading}</h3>
        <p>{data.description}</p>

        <div className="product-grid">
          {data.products.map((product, idx) => (
            <div className="product-card" key={`${product.title}-${idx}`}>
              <img src={product.image} alt={product.title} loading="lazy" />
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <button
                type="button"
                className="view-more-box"
                onClick={() => setSelectedService(product.title)}
              >
                View More →
              </button>
            </div>
          ))}
        </div>
      </section>

      <EnquiryModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </>
  );
}
