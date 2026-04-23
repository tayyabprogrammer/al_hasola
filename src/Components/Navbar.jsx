import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Services' },
    { path: '/jobs', label: 'Jobs' },
    { path: '/employers', label: 'For Employers' },
    { path: '/workers', label: 'For Workers' },
    { path: '/countries', label: 'Countries' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=DM+Sans:wght@300;400;500&display=swap');

        .navbar-root {
          position: sticky;
          top: 0;
          z-index: 1000;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.4s ease;
        }

        /* Top bar */
        .navbar-topbar {
          background-color: #0a1628;
          color: #c9a84c;
          font-size: 12.5px;
          font-weight: 400;
          letter-spacing: 0.3px;
          padding: 6px 0;
          border-bottom: 1px solid rgba(201,168,76,0.15);
        }
        .navbar-topbar-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .topbar-left {
          display: flex;
          gap: 20px;
          align-items: center;
        }
        .topbar-item {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #b8c0cc;
        }
        .topbar-item span.icon {
          color: #c9a84c;
          font-size: 13px;
        }
        .topbar-right {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        .topbar-badge {
          background: rgba(201,168,76,0.12);
          border: 1px solid rgba(201,168,76,0.3);
          color: #c9a84c;
          font-size: 11px;
          padding: 2px 10px;
          border-radius: 20px;
          letter-spacing: 0.5px;
          font-weight: 500;
        }

        /* Main navbar */
        .navbar-main {
          background: #ffffff;
          border-bottom: 1px solid #e8edf3;
          box-shadow: ${scrolled ? '0 2px 20px rgba(10,22,40,0.08)' : 'none'};
          transition: box-shadow 0.3s ease;
        }
        .navbar-main-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 68px;
        }

        /* Logo */
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }
        .logo-icon {
          width: 42px;
          height: 42px;
          background: linear-gradient(135deg, #0a1628 60%, #c9a84c);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .logo-icon svg {
          width: 22px;
          height: 22px;
          fill: #c9a84c;
        }
        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }
        .logo-name {
          font-family: 'Playfair Display', serif;
          font-size: 17px;
          color: #0a1628;
          font-weight: 600;
          letter-spacing: 0.2px;
        }
        .logo-sub {
          font-size: 10.5px;
          color: #c9a84c;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          font-weight: 500;
        }

        /* Nav links */
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 2px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-link {
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 400;
          color: #3d4f63;
          padding: 6px 12px;
          border-radius: 6px;
          transition: all 0.2s ease;
          position: relative;
          letter-spacing: 0.2px;
          white-space: nowrap;
        }
        .nav-link:hover {
          color: #0a1628;
          background: #f4f7fb;
        }
        .nav-link.active {
          color: #0a1628;
          font-weight: 500;
          background: #f0f4fa;
        }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 2px;
          background: #c9a84c;
          border-radius: 2px;
        }

        /* CTA Button */
        .navbar-cta {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-left: 16px;
        }
        .btn-cta {
          background: #0a1628;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          padding: 9px 20px;
          border-radius: 8px;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: all 0.25s ease;
          letter-spacing: 0.3px;
          white-space: nowrap;
        }
        .btn-cta:hover {
          background: #c9a84c;
          color: #0a1628;
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(201,168,76,0.3);
        }

        /* Hamburger */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 4px;
          background: none;
          border: none;
        }
        .hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: #0a1628;
          border-radius: 2px;
          transition: all 0.3s ease;
          transform-origin: center;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* Mobile Menu */
        .mobile-menu {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: #fff;
          z-index: 999;
          flex-direction: column;
          padding: 80px 24px 32px;
          overflow-y: auto;
          transform: translateX(100%);
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
        }
        .mobile-menu.show {
          transform: translateX(0);
        }
        .mobile-close {
          position: absolute;
          top: 18px;
          right: 20px;
          background: #f4f7fb;
          border: none;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0a1628;
        }
        .mobile-logo-area {
          position: absolute;
          top: 18px;
          left: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .mobile-nav-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .mobile-nav-link {
          text-decoration: none;
          font-size: 16px;
          font-weight: 400;
          color: #3d4f63;
          padding: 13px 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.2s ease;
        }
        .mobile-nav-link:hover,
        .mobile-nav-link.active {
          background: #f4f7fb;
          color: #0a1628;
          font-weight: 500;
        }
        .mobile-nav-link.active {
          border-left: 3px solid #c9a84c;
        }
        .mobile-divider {
          height: 1px;
          background: #e8edf3;
          margin: 16px 0;
        }
        .mobile-cta {
          display: block;
          background: #0a1628;
          color: #fff;
          text-align: center;
          padding: 14px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          margin-top: 8px;
          letter-spacing: 0.3px;
        }
        .mobile-license {
          margin-top: 20px;
          text-align: center;
          font-size: 12px;
          color: #8a96a3;
        }
        .mobile-license strong {
          color: #c9a84c;
        }

        @media (max-width: 900px) {
          .navbar-topbar-inner .topbar-left {
            gap: 12px;
          }
          .topbar-item:last-child {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .navbar-links, .navbar-cta {
            display: none;
          }
          .hamburger {
            display: flex;
          }
          .mobile-menu {
            display: flex;
          }
          .navbar-topbar .topbar-right {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .navbar-topbar {
            display: none;
          }
        }
      `}</style>

      <nav className="navbar-root">
        {/* Top Bar */}
        <div className="navbar-topbar">
          <div className="navbar-topbar-inner">
            <div className="topbar-left">
              <span className="topbar-item">
                <span className="icon">📞</span> +92-3319866709
              </span>
              <span className="topbar-item">
                <span className="icon">✉️</span> info@alhaosla.com
              </span>
              <span className="topbar-item">
                <span className="icon">📍</span> Office no.9,Rose Arcade Plaza, Rehmanabad, Rawalpindi, Pakistan
              </span>
            </div>
            <div className="topbar-right">
              <span className="topbar-badge">BEOE License: 5009</span>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="navbar-main">
          <div className="navbar-main-inner">

            {/* Logo */}
            <Link to="/" className="navbar-logo">
              <div className="logo-icon">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div className="logo-text">
                <span className="logo-name">AL-Haosla</span>
                <span className="logo-sub">International Recruitment</span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <ul className="navbar-links">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="navbar-cta">
              <Link to="/contact" className="btn-cta">
                free Consultation
              </Link>
            </div>

            {/* Hamburger */}
            <button
              className={`hamburger ${isOpen ? 'open' : ''}`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isOpen ? 'show' : ''}`}>
        <div className="mobile-logo-area">
          <div className="logo-icon" style={{ width: 36, height: 36, borderRadius: 8 }}>
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 18, height: 18, fill: '#c9a84c' }}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-name" style={{ fontSize: 15 }}>AL-Haosla</span>
            <span className="logo-sub">International Recruitment</span>
          </div>
        </div>

        <button className="mobile-close" onClick={() => setIsOpen(false)}>✕</button>

        <ul className="mobile-nav-links">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
              >
                {link.label}
                <span style={{ color: '#c9a84c', fontSize: 12 }}>›</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mobile-divider" />
        <Link to="/jobs" className="mobile-cta">View Available Jobs</Link>

        <p className="mobile-license">
          BEOE Licensed Agency &nbsp;|&nbsp; <strong>License No. 5009</strong>
        </p>
      </div>
    </>
  );
};

export default Navbar;