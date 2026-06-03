import React, { useState, useEffect } from 'react';
import logoImg from '../assets/logo.png';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section highlighters on scroll
      const sections = ['home', 'services', 'projects', 'packages', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Packages', href: '#packages', id: 'packages' },
    { label: 'Contact', href: '#packages', id: 'contact' } // Contact form is inside packages section container
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Logo */}
        <a href="#home" className="logo-block" onClick={() => setActiveSection('home')}>
          <div className="logo-icon">
            <img src={logoImg} alt="Seran Labs Logo" width="40" height="40" style={{ objectFit: 'contain' }} />
          </div>
          <div className="logo-text">
            <h3>Seran Labs</h3>
            <span>Inovate. Create. Elevate.</span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="nav-links">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => setActiveSection(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Burger Toggle */}
        <button
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Nav Drawer */}
        <nav className={`mobile-nav-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => {
                setIsMobileMenuOpen(false);
                setActiveSection(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Overlay */}
        <div
          className={`mobile-overlay ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      </div>
    </header>
  );
}
