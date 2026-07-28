import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AI_BOT_NUMBER = '919544531014';
const AI_BOT_MESSAGE = encodeURIComponent('Hello Kenzo AI Assistant! I visited Kenzo Gents and would like to enquire about your collection.');

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('kenzo-theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('kenzo-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <Link to="/" className="nav-logo">Kenzo</Link>

      <ul className="nav-links">
        <li><a href="#collection">Collection</a></li>
        <li><a href="#categories">Categories</a></li>
        <li><a href="#about">Our Story</a></li>
        <li><a href="#instagram">Gallery</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="nav-right">
        {/* Theme Switcher Button */}
        <button
          onClick={toggleTheme}
          className="theme-toggle-btn"
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
              <span>Dark Mode</span>
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
              <span>Light Mode</span>
            </>
          )}
        </button>

        {/* AI WhatsApp Bot Button */}
        <a
          href={`https://wa.me/${AI_BOT_NUMBER}?text=${AI_BOT_MESSAGE}`}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-wa-btn"
        >
          ✦ AI WhatsApp Bot
        </a>
      </div>
    </nav>
  );
}

export default Navigation;
