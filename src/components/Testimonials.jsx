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

  return (
    <section className="testimonials-section">
      <div className="container">
        {/* Section Header */}
        <div className="testimonials-header">
          <span className="section-subtitle">What People Say</span>
          <h2 className="section-title">Trusted by Clients, Loved for Results</h2>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {testimonials.map((test, index) => (
            <div key={index} className="testimonial-card">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
