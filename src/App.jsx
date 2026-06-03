import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import Packages from './components/Packages';
import Testimonials from './components/Testimonials';
import Experts from './components/Experts';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import './styles/App.scss';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <Hero />
      <Services />
      <Projects />
      <Packages />
      <Testimonials />
      <Experts />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
