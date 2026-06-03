import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Seran Labs built our tourism website perfectly. Fast, professional, and very easy to work with!",
      author: "Ldorado Tours",
      stars: 5
    },
    {
      quote: "The QuickPair platform exceeded our expectations. Clean design and smooth functionality.",
      author: "QuickPair admins",
      stars: 5
    },
    {
      quote: "Our MedGlobe landing page looks amazing. Highly recommended!",
      author: "MedGlobe team",
      stars: 5
    }
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: index * 0.1, ease: 'easeOut' }
    })
  };

  return (
    <section className="testimonials-section">
      <div className="container">
        {/* Section Header */}
        <motion.div 
          className="testimonials-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={headerVariants}
        >
          <span className="section-subtitle">What People Say</span>
          <h2 className="section-title">Trusted by Clients, Loved for Results</h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {testimonials.map((test, index) => (
            <motion.div 
              key={index} 
              className="testimonial-card"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
              <div className="quote-icon">
                <Quote size={32} fill="currentColor" />
              </div>
              <p className="quote-text">"{test.quote}"</p>
              <div className="client-info">
                <div className="rating">
                  {[...Array(test.stars)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" stroke="none" />
                  ))}
                </div>
                <div className="name-row">
                  - {test.author}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
