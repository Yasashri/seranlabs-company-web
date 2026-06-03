import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, MapPin, Code, Cpu, Globe } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const laptopVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 70,
        damping: 15,
        delay: 0.3
      }
    }
  };

  const badgeVariants = (delay) => ({
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 90,
        damping: 12,
        delay: delay
      }
    }
  });

  return (
    <section id="home" className="hero-section">
      <div className="container grid-container">
        {/* Left Side: Content */}
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 className="hero-headline" variants={itemVariants}>
            Build a bold <br />
            <span>digital presence.</span>
          </motion.h1>
          
          <motion.p className="hero-description" variants={itemVariants}>
            We craft high-performing websites, integrate AI-powered solutions, and build digital experiences that help your business grow faster and smarter.
          </motion.p>
          
          <motion.div className="hero-actions" variants={itemVariants}>
            <a href="#packages" className="btn-primary">
              View Packages <ArrowRight size={18} />
            </a>
            <a href="#packages" className="btn-secondary">
              Request Custom Quote <ArrowRight size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side: Laptop and Graphics */}
        <div className="hero-visual">
          {/* Main Laptop Element */}
          <motion.div 
            className="laptop-mockup"
            variants={laptopVariants}
            initial="hidden"
            animate="visible"
          >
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
          </motion.div>

          {/* Floating Badges */}
          <motion.div 
            className="floating-badge badge-1"
            variants={badgeVariants(0.6)}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -5, scale: 1.05 }}
          >
            <div className="badge-icon">
              <Code size={16} />
            </div>
            <div>
              <h5>Development</h5>
              <p>React + SCSS</p>
            </div>
          </motion.div>

          <motion.div 
            className="floating-badge badge-2"
            variants={badgeVariants(0.8)}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -5, scale: 1.05 }}
          >
            <div className="badge-icon">
              <Cpu size={16} />
            </div>
            <div>
              <h5>AI Core</h5>
              <p>Smart Features</p>
            </div>
          </motion.div>

          <motion.div 
            className="floating-badge badge-3"
            variants={badgeVariants(1.0)}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -5, scale: 1.05 }}
          >
            <div className="badge-icon">
              <Globe size={16} />
            </div>
            <div>
              <h5>SEO Ready</h5>
              <p>Top Rankings</p>
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div 
          className="hero-stats-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: 'easeOut' }}
        >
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
        </motion.div>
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
