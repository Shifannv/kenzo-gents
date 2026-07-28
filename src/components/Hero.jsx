import React from 'react';

// Ultra-luxurious editorial menswear portrait
const HERO_IMAGE = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1000&q=90&fit=crop&crop=top';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="hero-noise"></div>

      {/* RIGHT SIDE PHOTO */}
      <div className="hero-image-side">
        <img
          src={HERO_IMAGE}
          alt="Kenzo Gents — Bespoke Elegance"
          loading="eager"
        />
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow" id="hero-eyebrow">
          <div className="hero-eyebrow-line"></div>
          <span className="hero-eyebrow-text">New Collection 2026</span>
        </div>

        <h1 className="hero-h1" id="hero-h1">
          <em>Elegance</em>
          <span className="outline-text">Redefined</span>
          For You
        </h1>

        <p className="hero-desc" id="hero-desc">
          Handpicked styles for every man, every occasion,
          every story. From wedding to casual — we have you.
        </p>

        <div className="hero-ctas" id="hero-ctas">
          <a href="#collection" className="btn-primary">Explore Collection →</a>
          <a href="#about" className="btn-secondary">Our Story →</a>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-line-anim"></div>
        <span className="scroll-label">Scroll to explore</span>
      </div>

      <div className="hero-counter">
        <span>500+</span> Styles Available
      </div>
    </section>
  );
}

export default Hero;
