import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

const heroSlides = [
  '/assets/home-page-image-a.jpg',
  '/assets/home-page-image-b.jpg',
  '/assets/home-page-image-c.jpg',
];

const processSteps = [
  {
    icon: '/assets/icone1.png',
    alt: 'Print',
    title: 'Print',
    text: 'Our printing process starts from matching the CMYK codes with the customers to creating sample patches and further printing it after the clients’ confirmation.',
  },
  {
    icon: '/assets/icone2.png',
    alt: 'Quality Check',
    title: 'Quality check',
    text: 'Our print auditors carry out thorough quality check to ensure that the finished print product passes all our parameters from ink quality.',
  },
  {
    icon: '/assets/icone3.png',
    alt: 'Packaging',
    title: 'Packaging',
    text: 'We offer extremely cautious packaging as it affects the quality of the print. Our luxury packaging engages your audience with your brand instantly.',
  },
  {
    icon: '/assets/icone4.png',
    alt: 'Delivery',
    title: 'Order ships to our customer',
    text: 'We offer premium services to our clients with timely delivery. Our package reaches you within the deadline allotted or at times even before the deadline.',
  },
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* HERO SLIDER */}
      <section className="hero">
        <div className="hero-slider">
          {heroSlides.map((src, idx) => (
            <div
              key={src}
              className={`slide${idx === currentSlide ? ' active' : ''}`}
              style={{ backgroundImage: `url("${src}")` }}
            />
          ))}
        </div>

        <div className="hero-overlay" />

        <div className="hero-content">
          <h1>
            Transforming Ideas <span>into Print</span>
          </h1>
          <p>
            Delivering Exceptional Quality and Timely Solutions for Your
            Printing Needs
          </p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn primary">
              Enquire Now
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT CONTENT SECTION */}
      <section className="about-section">
        <div className="container">
          <h2 className="about-title">
            <span>Printing Press</span> in Qatar
          </h2>

          <p className="about-intro">
            {siteConfig.brandName} is a well-established printing company in
            Qatar, specializing in designing, digital &amp; offset printing,
            branding, large-format printing, AutoCAD plotting, customized gift
            printing, and complete packaging solutions. We serve as a one-stop
            destination for businesses seeking high-quality printing and
            creative branding under one roof.
          </p>

          <span className="about-tag">LET’S GET PRINTING</span>

          <h3 className="about-heading">
            Partner with a <span>trusted printing company</span> in Qatar
          </h3>

          <p>
            With over a decade of industry experience, {siteConfig.brandName}{' '}
            has earned a strong reputation as a reliable commercial printing
            press in Qatar. We utilize advanced printing technology, premium
            materials, and modern equipment to deliver results that meet
            international quality standards.
          </p>

          <p>
            Every project undergoes strict quality control at each stage of
            production to ensure precision, consistency, and excellence. Our
            hands-on approach and close collaboration with clients allow us to
            deliver customized solutions that align perfectly with their
            branding and business goals.
          </p>

          <p>
            From concept development and design to printing, finishing, and
            packaging, we work as your creative partner throughout the entire
            process. Our commitment is to provide durable, visually impactful,
            and professionally finished products that help your brand stand out
            in the market.
          </p>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="process-section">
        <div className="container">
          <div className="process-grid">
            {processSteps.map((step) => (
              <div className="process-item" key={step.title}>
                <div className="process-icon">
                  <img src={step.icon} alt={step.alt} />
                </div>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section">
        <div className="container">
          <h2 className="services-title">
            We offer a broad range of <span>printing press services</span> in
            Qatar
          </h2>

          <p>
            We offer commercial offset and digital printing that spans a wide
            range of materials, from{' '}
            <span className="highlight-red">brochures and flyers</span> to
            signages and vehicles. Our{' '}
            <span className="highlight-purple">digital printing</span> services
            include prints for window glass, vehicles, banners, and sign
            boards. Additionally, our offset printing services cover{' '}
            <span className="highlight-red">
              catalogues, brochures, invitations, calendar printing, business
              cards printing, letterhead printing, menus, magazine printing, and
              flyers
            </span>
            . No matter the kind of materials, design, or print method you
            prefer, we can produce stellar results that meet your every need and
            expectation.
          </p>

          <p>
            Aside from these services, we also provide clients with events and
            exhibitions planning and implementation services. This includes
            conceptualization and design of exhibition stands and roll-up/pop-up
            banners, as well as fabrication and on-site installation.
          </p>

          <p>
            For all your exhibition requirements, including graphics production
            to furniture and audio visuals, we’ll provide what you need to
            achieve the impact and recognition you’re aiming for.
          </p>

          {/* CTA BANNER */}
          <div className="cta-banner">
            <div className="cta-content">
              <h3>Get an upfront quotation for your project today!</h3>
              <Link to="/contact" className="cta-btn">
                Order yours now
              </Link>
            </div>

            <div className="cta-image">
              <img src="/assets/bigbanner.jpg" alt="Printing Samples" />
            </div>
          </div>
        </div>
      </section>

      {/* PRINTING PROCESS SECTION */}
      <section className="printing-process">
        <div className="container">
          <h2 className="process-title">Printing Process</h2>

          <p>
            Offset is one of oldest and most commonly used printing services.
            Even today, offset printing has its own set of consumers. As a
            quicker and easier production facility, {siteConfig.brandName}, the
            renowned printing press in Qatar, offers the best of offset printing
            machines for products ranging from bags, calendars, cards to posters
            and more.
          </p>

          <p>
            We also cater to your digital printing needs simultaneously. Digital
            printing finds its use in a range of applications like office
            printing, variable data printing, mass stationery, and even
            architectural design. At our Qatar printing press, we do it all for
            you. Each project we undertake goes through multiple stages of
            production and inspection to meet client’s requirements. With us,
            there is no scope of pixilated images and most importantly, the
            final check oversees any wrinkles or bubbles. In all forms of
            prints, we make sure that the product is of the best quality.
          </p>

          <p>
            As a prominent printing press in Qatar we have evolved with time and
            upgraded our technologies to deliver the best quality. For sure, we
            can be the most trustworthy brand strategy partner for your business.
          </p>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="newsletter-section">
        <div className="newsletter-box">
          <div className="newsletter-left">
            <div className="newsletter-icon">✉</div>
            <h2>
              Sign up for
              <br />
              exclusive offers
              <br />
              from us
            </h2>
          </div>

          <div className="newsletter-right">
            <p>
              Sign up to our newsletter for all the latest news and our printing
              exclusive promotions.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
