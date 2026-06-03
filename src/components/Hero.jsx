import React from 'react';
import { ArrowRight, Mail, Phone, MapPin, Code, Cpu, Globe } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container grid-container">
        {/* Left Side: Content */}
        <div className="hero-content">
          <h1 className="hero-headline">
            Build a bold <br />
            <span>digital presence.</span>
          </h1>
          
          <p className="hero-description">
            We craft high-performing websites, integrate AI-powered solutions, and build digital experiences that help your business grow faster and smarter.
          </p>
          
          <div className="hero-actions">
            <a href="#packages" className="btn-primary">
              View Packages <ArrowRight size={18} />
            </a>
            <a href="#packages" className="btn-secondary">
              Request Custom Quote <ArrowRight size={18} />
            </a>
          </div>
        </div>

        {/* Right Side: Laptop and Graphics */}
        <div className="hero-visual">
          {/* Main Laptop Element */}
          <div className="laptop-mockup">
            <div className="laptop-screen">
              <div className="screen-inner">
                {/* Simulated IDE / Analytics */}
                <div className="code-window">
                  <p><span>const</span> company = <em>'Seran Labs'</em>;</p>
                  <p><span>const</span> skills = [<strong>'React'</strong>, <strong>'AI'</strong>, <strong>'SCSS'</strong>];</p>
                  <p><span>function</span> buildPresence() &#123;</p>
                  <p>&nbsp;&nbsp;console.log(<em>'Innovate. Create. Elevate.'</em>);</p>
                  <p>&#125;</p>
                </div>
                <div className="chart-visual">
                  <div className="bar"></div>
                  <div className="bar"></div>
                  <div className="bar"></div>
                  <div className="bar"></div>
                  <div className="bar"></div>
                  <div className="bar"></div>
                </div>
              </div>
            </div>
            <div className="laptop-keyboard"></div>
          </div>

          {/* Floating Badges */}
          <div className="floating-badge badge-1">
            <div className="badge-icon">
              <Code size={16} />
            </div>
            <div>
              <h5>Development</h5>
              <p>React + SCSS</p>
            </div>
          </div>

          <div className="floating-badge badge-2">
            <div className="badge-icon">
              <Cpu size={16} />
            </div>
            <div>
              <h5>AI Core</h5>
              <p>Smart Features</p>
            </div>
          </div>

          <div className="floating-badge badge-3">
            <div className="badge-icon">
              <Globe size={16} />
            </div>
            <div>
              <h5>SEO Ready</h5>
              <p>Top Rankings</p>
            </div>
          </div>
        </div>

        {/* Repositioned Stats Bar */}
        <div className="hero-stats-bar">
          <div className="stat-item">
            <Mail size={16} />
            <a href="mailto:seranlabssl@gmail.com">seranlabssl@gmail.com</a>
          </div>
          <div className="stat-item">
            <Phone size={16} />
            <a href="tel:+94766521099">+94766521099</a>
          </div>
          <div className="stat-item">
            <MapPin size={16} />
            <span>Based in Sri Lanka</span>
          </div>
        </div>
      </div>

      {/* Decorative angled background transition */}
      <div className="hero-divider">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M1200 120L0 0V120H1200Z" className="shape-fill"></path>
        </svg>
      </div>
    </section>
  );
}
