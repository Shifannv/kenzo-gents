import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Collection from './components/Collection';
import Cart from './components/Cart';
import Login from './components/Login';
import Orders from './components/Orders';
import TrackOrder from './components/TrackOrder';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import './App.css';

function App() {
  const [loaderHide, setLoaderHide] = useState(false);
  const [loaderProgress, setLoaderProgress] = useState(0);

  // Intro Loader animation
  useEffect(() => {
    let count = 0;
    const interval = setInterval(() => {
      count = Math.min(count + Math.floor(Math.random() * 12) + 4, 100);
      setLoaderProgress(count);
      if (count >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setLoaderHide(true);
        }, 500);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Custom Cursor animation
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    const cursorRing = document.getElementById('cursor-ring');
    if (!cursor || !cursorRing) return;

    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    let animId;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      animId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        {/* Custom Cursor */}
        <div className="cursor" id="cursor"></div>
        <div className="cursor-ring" id="cursor-ring"></div>

        {/* Intro Loader */}
        <div id="loader" className={loaderHide ? 'hide' : ''}>
          <div className="loader-ring-outer">
            <div className="loader-ring-mid">
              <div className="loader-ring-inner">
                <span className="loader-icon">✦</span>
              </div>
            </div>
          </div>
          <div className="loader-brand">Kenzo</div>
          <div className="loader-tagline">Gents Wears · Est. 2014</div>
          <div className="loader-bar-wrap">
            <div className="loader-bar" style={{ width: `${loaderProgress}%` }}></div>
          </div>
          <div className="loader-percent">{loaderProgress}%</div>
        </div>

        <Router>
          <Navigation />
          <Routes>
            <Route path="/" element={<><Hero /><Collection /></>} />
            <Route path="/login" element={<Login />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/track/:orderId" element={<TrackOrder />} />
          </Routes>
          <ToastContainer />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
