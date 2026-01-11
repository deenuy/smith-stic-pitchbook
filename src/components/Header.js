// src/components/Header.js
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/directory', label: 'Directory' },
    { path: '/opportunities', label: 'Opportunities' },
    { path: '/submit', label: 'Submit Startup' },
    { path: '/team', label: 'Team' },
    { path: '/launch-event', label: 'Launch Event' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          {/* Logo Section */}
          <Link to="/" className="logo">
            <div className="logo-container">
              {/* Smith Logo */}
              <div className="logo-image-placeholder">
                <img 
                  src="/images/logos/smith-vertical-logo-blue.svg" 
                  alt="Smith School of Business"
                  width="80"
                />
              </div>
              
              {/* Logo Text */}
              <div className="logo-text">
                <span className="logo-main">STIC Pitchbook</span>
                <span className="logo-sub">by Smith School of Business</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="nav-links desktop">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={isActive(link.path) ? 'active' : ''}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="#login" className="btn-login">Login</a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <ul className="nav-links mobile">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={isActive(link.path) ? 'active' : ''}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="#login" className="btn-login">Login</a>
            </li>
          </ul>
        )}
      </div>

      {/* Support Banner */}
      <div className="support-banner">
        <div className="container">
          <span>With support from</span>
          <div className="support-logos">
            <span className="support-org">Smith School of Business</span>
            <span className="support-org">Queen's University</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
