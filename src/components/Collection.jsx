import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const AI_BOT_NUMBER = '919544531014';
const AI_BOT_MESSAGE = encodeURIComponent('Hello Kenzo AI Assistant! I visited Kenzo Gents and would like assistance with your collection.');

// Ultra reliable, high-definition Unsplash fashion photography
const IMAGES = {
  item1: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=85&fit=crop&crop=center', // Midnight Elegance
  item2: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=85&fit=crop&crop=top',   // Rose Blossom / Suit
  item3: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=85&fit=crop&crop=top',   // Golden Hour
  item4: 'https://images.unsplash.com/photo-1559563458-527698bf5295?w=800&q=85&fit=crop&crop=top',   // Summer Grace
  item5: 'https://images.unsplash.com/photo-1583394293453-2e53c6b0a9c5?w=800&q=85&fit=crop&crop=top',   // Pearl Dreams
  item6: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=85&fit=crop&crop=top',   // Ivory Mist
  featured: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=85&fit=crop&crop=top',
  cat1: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=700&q=80&fit=crop&crop=top',
  cat2: 'https://images.unsplash.com/photo-1611937661591-70f4f073bfdb?w=700&q=80&fit=crop&crop=top',
  cat3: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=700&q=80&fit=crop&crop=top',
  cat4: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=700&q=80&fit=crop&crop=top',
  about: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=85&fit=crop&crop=center',
  insta1: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80&fit=crop&crop=top',
  insta2: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&q=80&fit=crop&crop=top',
  insta3: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80&fit=crop&crop=top',
  insta4: 'https://images.unsplash.com/photo-1583394293453-2e53c6b0a9c5?w=500&q=80&fit=crop&crop=top',
  insta5: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500&q=80&fit=crop&crop=top'
};

const PRODUCTS = [
  { _id: '1', name: 'Midnight Elegance', price: 2499, category: 'Party Wear', badge: 'New', image: IMAGES.item1 },
  { _id: '2', name: 'Rose Blossom', price: 1899, category: 'Casual', badge: 'Trending', image: IMAGES.item2 },
  { _id: '3', name: 'Golden Hour', price: 3199, category: 'Wedding', badge: null, image: IMAGES.item3 },
  { _id: '4', name: 'Summer Grace', price: 1599, category: 'Casual', badge: null, image: IMAGES.item4 },
  { _id: '5', name: 'Pearl Dreams', price: 2799, category: 'Party', badge: 'New', image: IMAGES.item5 },
  { _id: '6', name: 'Ivory Mist', price: 2199, category: 'Traditional', badge: null, image: IMAGES.item6 }
];

const TESTIMONIALS = [
  {
    stars: '★★★★★',
    quote: '"I wore their wedding collection for my brother\'s wedding — every guest asked where the suits were from. Absolutely stunning quality and the price was unbelievable."',
    author: 'Fahad Nizar',
    location: 'Padikkal, Kerala',
    avatar: 'F'
  },
  {
    stars: '★★★★★',
    quote: '"Finally a shop in Padikkal that matches the quality of big city stores. The party wear collection is fire — I keep coming back every month!"',
    author: 'Amin Shareef',
    location: 'Malappuram, Kerala',
    avatar: 'A'
  },
  {
    stars: '★★★★★',
    quote: '"Ordered through WhatsApp, got it delivered in 2 days. The outfit fit perfectly and looked exactly as in the photo. Highly recommend to everyone!"',
    author: 'Sreejith R.',
    location: 'Kozhikode, Kerala',
    avatar: 'S'
  },
  {
    stars: '★★★★★',
    quote: '"Their traditional collection is absolutely beautiful. I got my Onam outfit here and it was the best purchase I made this year. Will definitely shop again!"',
    author: 'Pranav Menon',
    location: 'Thrissur, Kerala',
    avatar: 'P'
  }
];

function Collection() {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Scroll Reveal Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
      .forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleAddToCart = (product) => {
    if (!isAuthenticated) {
      toast.warning('Please login to add items to cart');
      navigate('/login');
      return;
    }
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const getWaProductLink = (prodName, price) => {
    const msg = encodeURIComponent(`Hello Kenzo AI Assistant! I want to enquire about "${prodName}" (₹${price.toLocaleString()}).`);
    return `https://wa.me/${AI_BOT_NUMBER}?text=${msg}`;
  };

  return (
    <>
      {/* MARQUEE TICKER */}
      <div className="ticker">
        <div className="ticker-track">
          <span className="ticker-item"><span className="ticker-text">New Arrivals</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Wedding Collection</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Party Wear</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Casual Chic</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Traditional Wear</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Premium Quality</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Best Prices</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Kerala's Finest</span><span className="ticker-dot"></span></span>
          {/* Repeat */}
          <span className="ticker-item"><span className="ticker-text">New Arrivals</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Wedding Collection</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Party Wear</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Casual Chic</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Traditional Wear</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Premium Quality</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Best Prices</span><span className="ticker-dot"></span></span>
          <span className="ticker-item"><span className="ticker-text">Kerala's Finest</span><span className="ticker-dot"></span></span>
        </div>
      </div>

      {/* COLLECTION SECTION */}
      <section className="collection-section" id="collection">
        <div className="section-inner">
          <div className="section-header reveal">
            <div>
              <div className="section-label">Our Collection</div>
              <h2 className="section-title">Crafted for<br /><em>Every Man</em></h2>
            </div>
            <a href="#categories" className="section-link">View All Items →</a>
          </div>

          <div className="collection-grid">
            {PRODUCTS.map((prod, idx) => (
              <div key={prod._id} className={`product-card liquid-glass-card reveal delay-${(idx % 4) + 1}`}>
                {prod.badge && (
                  <div className={`product-badge ${prod.badge === 'New' ? 'badge-new' : 'badge-trending'}`}>
                    {prod.badge}
                  </div>
                )}
                <div className="product-img-wrap">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = IMAGES.item1;
                    }}
                  />
                  <div className="product-img-overlay">
                    <a
                      href={getWaProductLink(prod.name, prod.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="product-quick-wa"
                    >
                      ✦ Order via AI Bot
                    </a>
                  </div>
                </div>
                
                {/* Liquid Glass Info Panel */}
                <div className="product-info liquid-glass-panel">
                  <div className="product-tag">{prod.category}</div>
                  <div className="product-name">{prod.name}</div>
                  <div className="product-bottom">
                    <div className="product-price"><span>₹</span> {prod.price.toLocaleString()}</div>
                    <button
                      className="product-btn"
                      onClick={() => handleAddToCart(prod)}
                      title="Add to Cart"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PIECE SECTION */}
      <section className="featured-section" id="featured">
        <div className="featured-inner">
          <div className="featured-visual reveal-left">
            <img src={IMAGES.featured} alt="Featured Wedding Collection" />
            <div className="featured-visual-label">Collection 2026</div>
            <div className="featured-visual-num">01</div>
          </div>

          <div className="featured-content reveal-right">
            <div className="featured-collection-name">✦ &nbsp; Featured This Season</div>
            <h2 className="featured-title">The Wedding<br /><em>Masterpiece</em><br />Collection</h2>
            <p className="featured-desc">
              Every stitch tells a story. Our wedding collection is crafted
              for the man who believes his wedding day deserves nothing
              less than perfection. Exclusive fabrics, elegant silhouettes,
              and timeless design — all at prices that celebrate love.
            </p>

            <div className="featured-details">
              <div>
                <div className="featured-detail-label">Starting From</div>
                <div className="featured-detail-value">₹ 4,999</div>
              </div>
              <div>
                <div className="featured-detail-label">Styles</div>
                <div className="featured-detail-value">50+ Designs</div>
              </div>
              <div>
                <div className="featured-detail-label">Customization</div>
                <div className="featured-detail-value">Available</div>
              </div>
            </div>

            <a
              href={`https://wa.me/${AI_BOT_NUMBER}?text=${encodeURIComponent('Hello Kenzo AI Assistant! I want to enquire about your Wedding Masterpiece Collection.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Enquire on AI WhatsApp Bot →
            </a>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="categories-section" id="categories">
        <div className="section-inner">
          <div className="section-header reveal">
            <div>
              <div className="section-label">Browse by Style</div>
              <h2 className="section-title">Shop by<br /><em>Category</em></h2>
            </div>
          </div>
        </div>

        <div className="categories-grid reveal">
          <div className="cat-card">
            <div className="cat-bg"><img src={IMAGES.cat1} alt="Wedding Collection" /></div>
            <div className="cat-overlay">
              <div className="cat-icon">🤵</div>
              <div className="cat-name">Wedding<br /><em>Collection</em></div>
              <div className="cat-count">50+ Styles</div>
            </div>
            <div className="cat-arrow">→</div>
          </div>

          <div className="cat-card">
            <div className="cat-bg"><img src={IMAGES.cat2} alt="Party Wear" /></div>
            <div className="cat-overlay">
              <div className="cat-icon">✨</div>
              <div className="cat-name">Party<br /><em>Wear</em></div>
              <div className="cat-count">120+ Styles</div>
            </div>
            <div className="cat-arrow">→</div>
          </div>

          <div className="cat-card">
            <div className="cat-bg"><img src={IMAGES.cat3} alt="Casual Chic" /></div>
            <div className="cat-overlay">
              <div className="cat-icon">🌸</div>
              <div className="cat-name">Casual<br /><em>Chic</em></div>
              <div className="cat-count">200+ Styles</div>
            </div>
            <div className="cat-arrow">→</div>
          </div>

          <div className="cat-card">
            <div className="cat-bg"><img src={IMAGES.cat4} alt="Traditional Kerala" /></div>
            <div className="cat-overlay">
              <div className="cat-icon">🪷</div>
              <div className="cat-name">Traditional<br /><em>Kerala</em></div>
              <div className="cat-count">80+ Styles</div>
            </div>
            <div className="cat-arrow">→</div>
          </div>
        </div>
      </section>

      {/* ABOUT / OUR STORY SECTION */}
      <section className="about-section" id="about">
        <div className="section-inner">
          <div className="about-grid">
            <div className="about-photo-wrap reveal-left">
              <img src={IMAGES.about} alt="Our Shop in Padikkal" />
              <div className="about-photo-corners">
                <span></span><span></span><span></span><span></span>
              </div>
              <div className="about-photo-tag">
                <div className="about-tag-num">14+</div>
                <div className="about-tag-text">Years of<br />Fashion</div>
              </div>
            </div>

            <div className="about-body reveal-right">
              <div className="section-label">Our Story</div>
              <h2 className="section-title">More Than<br />a <em>Gents Shop</em></h2>

              <p className="about-text">
                Born from a passion for making every man look stylish,
                Kenzo in Padikkal has been the destination for fashion-conscious
                men across Kerala. What started as a retail shop is now
                growing into an online platform — because great fashion
                deserves to reach every corner.
              </p>
              <p className="about-text">
                Every piece we carry is personally curated for quality, style,
                and fit. We believe you shouldn't have to choose between
                elegance and affordability.
              </p>

              <div className="about-stats">
                <div className="about-stat-item">
                  <div className="about-stat-num">500+</div>
                  <div className="about-stat-label">Unique Styles</div>
                </div>
                <div className="about-stat-item">
                  <div className="about-stat-num">5K+</div>
                  <div className="about-stat-label">Happy Customers</div>
                </div>
                <div className="about-stat-item">
                  <div className="about-stat-num">14</div>
                  <div className="about-stat-label">Years of Love</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section" id="testimonials">
        <div className="section-inner">
          <div className="section-header reveal">
            <div>
              <div className="section-label">What Men Say</div>
              <h2 className="section-title">Customer<br /><em>Love</em></h2>
            </div>
            <div className="testimonial-controls">
              <button
                className="testimonial-btn"
                onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
              >
                ←
              </button>
              <div className="testimonial-dots">
                {TESTIMONIALS.map((_, i) => (
                  <div
                    key={i}
                    className={`t-dot ${currentSlide === i ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(i)}
                  />
                ))}
              </div>
              <button
                className="testimonial-btn"
                onClick={() => setCurrentSlide(prev => (prev + 1) % TESTIMONIALS.length)}
              >
                →
              </button>
            </div>
          </div>

          <div className="testimonials-track-wrap reveal">
            <div
              className="testimonials-track"
              style={{ transform: `translateX(-${currentSlide * 340}px)` }}
            >
              {TESTIMONIALS.map((item, index) => (
                <div key={index} className="testimonial-card liquid-glass-panel">
                  <div className="testimonial-stars">{item.stars}</div>
                  <p className="testimonial-text">{item.quote}</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{item.avatar}</div>
                    <div>
                      <div className="testimonial-name">{item.author}</div>
                      <div className="testimonial-location">{item.location}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INSTAGRAM / GALLERY SECTION */}
      <section className="instagram-section" id="instagram">
        <div className="section-inner">
          <div className="reveal">
            <div className="section-label" style={{ justifyContent: 'center' }}>Follow Our Journey</div>
            <h2 className="section-title">As Seen on<br /><em>Instagram</em></h2>
          </div>
        </div>

        <div className="instagram-grid reveal" style={{ maxWidth: '1400px', margin: '48px auto 0', padding: '0 60px' }}>
          <div className="insta-post">
            <img src={IMAGES.insta1} alt="Kenzo Instagram 1" />
            <div className="insta-post-hover">
              <span className="insta-hover-icon">♡</span>
              <span className="insta-hover-label">View Post</span>
            </div>
          </div>
          <div className="insta-post">
            <img src={IMAGES.insta2} alt="Kenzo Instagram 2" />
            <div className="insta-post-hover">
              <span className="insta-hover-icon">♡</span>
              <span className="insta-hover-label">View Post</span>
            </div>
          </div>
          <div className="insta-post">
            <img src={IMAGES.insta3} alt="Kenzo Instagram 3" />
            <div className="insta-post-hover">
              <span className="insta-hover-icon">♡</span>
              <span className="insta-hover-label">View Post</span>
            </div>
          </div>
          <div className="insta-post">
            <img src={IMAGES.insta4} alt="Kenzo Instagram 4" />
            <div className="insta-post-hover">
              <span className="insta-hover-icon">♡</span>
              <span className="insta-hover-label">View Post</span>
            </div>
          </div>
          <div className="insta-post">
            <img src={IMAGES.insta5} alt="Kenzo Instagram 5" />
            <div className="insta-post-hover">
              <span className="insta-hover-icon">♡</span>
              <span className="insta-hover-label">View Post</span>
            </div>
          </div>
        </div>

        <p className="instagram-handle">
          <a href={`https://wa.me/${AI_BOT_NUMBER}?text=${AI_BOT_MESSAGE}`} target="_blank" rel="noopener noreferrer">@kenzogents</a>
          &nbsp;&nbsp;·&nbsp;&nbsp; Follow us on Instagram
        </p>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="newsletter-section">
        <div className="newsletter-inner reveal">
          <div className="section-label" style={{ justifyContent: 'center' }}>Stay Connected</div>
          <h2 className="newsletter-title">Get <em>Exclusive</em><br />Offers First</h2>
          <p className="newsletter-desc">
            Join our WhatsApp community and be the first to know about new
            arrivals, seasonal sales, and exclusive member discounts.
          </p>

          <a
            href={`https://wa.me/${AI_BOT_NUMBER}?text=${AI_BOT_MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ margin: '0 auto', display: 'inline-flex' }}
          >
            Join AI WhatsApp Bot Community →
          </a>

          <p className="newsletter-note" style={{ marginTop: '24px' }}>Or share your email below for updates</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()} style={{ marginTop: '12px' }}>
            <input type="email" className="newsletter-input" placeholder="your@email.com" />
            <button className="newsletter-submit" type="submit">Subscribe</button>
          </form>
          <p className="newsletter-note">No spam, ever. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">Kenzo</div>
              <p>Where every man finds his perfect outfit.
              Premium fashion at honest prices, curated with love from Padikkal, Kerala.</p>

              <div className="footer-socials">
                <a href={`https://wa.me/${AI_BOT_NUMBER}?text=${AI_BOT_MESSAGE}`} className="footer-social-btn" target="_blank" rel="noopener noreferrer">💬</a>
                <a href="https://instagram.com/kenzo" className="footer-social-btn" target="_blank" rel="noopener noreferrer">📷</a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Shop</h4>
              <ul>
                <li><a href="#collection">New Arrivals</a></li>
                <li><a href="#categories">Wedding Collection</a></li>
                <li><a href="#categories">Party Wear</a></li>
                <li><a href="#categories">Casual Wear</a></li>
                <li><a href="#categories">Traditional</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Information</h4>
              <ul>
                <li><a href="#about">Our Story</a></li>
                <li><a href="#featured">Featured Collection</a></li>
                <li><a href="#testimonials">Reviews</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <div className="footer-contact-item">
                <span className="footer-contact-icon">📍</span>
                <span className="footer-contact-text">Kenzo Gents Wears,<br />Padikkal, Malappuram,<br />Kerala — 676101</span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-icon">🤖</span>
                <span className="footer-contact-text">AI Bot: +91 95445 31014</span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-icon">⏰</span>
                <span className="footer-contact-text">Mon–Sun: 9am – 9pm</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">© 2026 Kenzo · All Rights Reserved · Made with ♡ in Kerala</p>
            <div className="footer-legal">
              <a href="#">Terms</a>
              <a href="#">Privacy</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <div className="whatsapp-float">
        <div className="whatsapp-bubble">
          Hi! 👔 Chat with Kenzo AI Bot to find your perfect outfit
        </div>
        <a
          href={`https://wa.me/${AI_BOT_NUMBER}?text=${AI_BOT_MESSAGE}`}
          className="whatsapp-btn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <svg className="wa-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </div>
    </>
  );
}

export default Collection;
