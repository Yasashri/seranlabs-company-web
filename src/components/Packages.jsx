import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Rocket, Award, Compass, Mail } from 'lucide-react';

export default function Packages() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    package: '',
    message: ''
  });
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const sendWhatsApp = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill in your Name and Email first!");
      return;
    }
    
    const text = `Hello Seran Labs,

I'd like to inquire about a project. Here are my details:
- Name: ${formData.name}
- Email: ${formData.email}
- Project Type: ${formData.projectType || 'Not specified'}
- Package: ${formData.package || 'Not specified'}

Message:
${formData.message || 'No additional message.'}`;

    const encodedText = encodeURIComponent(text);
    const url = `https://wa.me/94766521099?text=${encodedText}`;
    window.open(url, '_blank');
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill in your Name and Email first!");
      return;
    }
    
    const subject = `Project Inquiry - ${formData.name}`;
    const body = `Hello Seran Labs,

I'd like to inquire about a project. Here are my details:
- Name: ${formData.name}
- Email: ${formData.email}
- Project Type: ${formData.projectType || 'Not specified'}
- Package: ${formData.package || 'Not specified'}

Message:
${formData.message || 'No additional message.'}`;

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);
    const url = `mailto:seranlabssl@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
    window.location.href = url;
  };

  const plans = [
    {
      name: 'Starter',
      price: 'LKR 30,000',
      icon: <Compass size={24} />,
      features: ['Up to 5 Pages Website', 'Responsive Design', 'Basic SEO Setup', '1-Month Free Support'],
      buttonText: 'Get Started',
      featured: false
    },
    {
      name: 'Growth',
      price: 'LKR 60,000',
      icon: <Rocket size={24} />,
      features: ['Up to 10 Pages Website', 'Advanced Features', 'Payment Integration','Domain & Hosting Support', '1-Month Free Support'],
      buttonText: 'Choose Growth',
      featured: true
    },
    {
      name: 'Custom Pro',
      price: 'LKR 110,000+',
      icon: <Award size={24} />,
      features: ['Custom Design & Features', 'AI & Automation', 'Priority Support','Domain & Hosting Support', '3-Months Free Support'],
      buttonText: 'Contact Us',
      featured: false
    }
  ];

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
        delay: index * 0.1
      }
    })
  };

  const formVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut', delay: 0.2 }
    }
  };

  return (
    <section id="packages" className="packages-section">
      <div className="container grid-container">
        {/* Left: Pricing Plans */}
        <div className="pricing-area">
          <motion.div 
            className="pricing-title-block"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={titleVariants}
          >
            <span className="section-subtitle">Choose Your Plan</span>
            <h2 className="section-title">Simple Packages, Real Value</h2>
          </motion.div>

          <div className="plans-grid">
            {plans.map((plan, index) => (
              <motion.div 
                key={index} 
                className={`pricing-card ${plan.featured ? 'featured' : ''}`}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={cardVariants}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
              >
                {plan.featured && <div className="popular-badge">Most Popular</div>}
                
                <div className="plan-header">
                  <div className="plan-icon">{plan.icon}</div>
                  <h4>{plan.name}</h4>
                  <div className="price">
                    {plan.price.includes('+') ? 'From' : ''} {plan.price.replace('+', '')}
                    {plan.price.includes('+') && <span>+</span>}
                  </div>
                </div>

                <ul className="plan-features">
                  {plan.features.map((feat, idx) => (
                    <li key={idx}>
                      <Check size={14} />
                      {feat}
                    </li>
                  ))}
                </ul>

                <a 
                  href="#contact-form" 
                  className={`plan-button ${plan.featured ? 'btn-featured' : ''}`}
                  onClick={() => {
                    setFormData(prev => ({ ...prev, package: plan.name }));
                  }}
                >
                  {plan.buttonText}
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Contact Form */}
        <motion.div 
          id="contact-form" 
          className="form-area"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={formVariants}
        >
          <div className="form-header">
            <span className="section-subtitle">Let's Talk</span>
            <h3>Have a Project in Mind?</h3>
            <p>Send us your requirements, and we'll get back to you with the best solution.</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Name"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                name="projectType"
                value={formData.projectType}
                onChange={handleInputChange}
                placeholder="Project Type (e.g. E-Commerce, Portfolio)"
              />
            </div>
            <div className="form-group">
              <select
                name="package"
                value={formData.package}
                onChange={handleInputChange}
              >
                <option value="">Select a package</option>
                <option value="Starter">Starter Package</option>
                <option value="Growth">Growth Package</option>
                <option value="Custom Pro">Custom Pro Package</option>
                <option value="Other">Other / Custom Request</option>
              </select>
            </div>
            <div className="form-group">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Message"
                rows="4"
              ></textarea>
            </div>

            <div className="form-actions-buttons">
              <button type="button" onClick={sendWhatsApp} className="btn-submit btn-whatsapp">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 001.37 5.034L2 22l5.13-1.346a9.921 9.921 0 004.882 1.28h.005c5.507 0 9.99-4.478 9.99-9.985C22.007 6.476 17.519 2 12.012 2zm5.836 14.199c-.24.675-1.399 1.285-1.921 1.343-.464.051-.9-.057-2.923-.86-2.585-1.026-4.223-3.656-4.352-3.827-.129-.17-1.055-1.402-1.055-2.675 0-1.272.665-1.897.902-2.15.237-.253.516-.316.688-.316.172 0 .344.002.494.01.155.008.362-.058.567.443.21.513.719 1.75.781 1.879.062.13.104.28.018.452-.086.173-.13.28-.26.43-.13.153-.272.342-.39.46-.13.13-.265.27-.114.528.151.258.672 1.109 1.439 1.794.987.88 1.815 1.151 2.073 1.28.258.13.41.11.562-.064.153-.173.665-.773.843-1.036.179-.263.359-.22.603-.13.244.09 1.547.73 1.81.86.263.13.438.196.503.308.065.112.065.65-.175 1.325z"/>
                </svg>
                Send via WhatsApp
              </button>
              <button type="button" onClick={sendEmail} className="btn-submit btn-email">
                <Mail size={18} />
                Send via Email
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
