import { motion } from 'framer-motion';
import {
  Code,
  Brain,
  CreditCard,
  Server,
  Headphones,
  BrickWall,
  Bug,
  GlobeCheck,
} from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      title: "Web Development",
      description:
        "Responsive, fast, and SEO-friendly websites tailored to your brand.",
      icon: <Code size={22} />,
    },
    {
      title: "Backend",
      description: "Powerful backend systems fast secure and scalable.",
      icon: <BrickWall size={22} />,
    },
    {
      title: "Payment Integration",
      description: "Secure payment gateways for local and global transactions.",
      icon: <CreditCard size={22} />,
    },
    {
      title: "Hosting & Domain Support",
      description:
        "Reliable hosting, domain setup, and ongoing technical support.",
      icon: <Server size={22} />,
    },
    {
      title: "AI Integration",
      description:
        "Integrate AI-powered features such as chatbots, content generation, automation, and intelligent data processing into your applications.",
      icon: <Brain size={22} />,
    },
    {
      title: "Bug Fixing",
      description:
        "Identify, troubleshoot, and resolve issues in your website or application to ensure smooth performance, stability, and reliability.",
      icon: <Bug size={22} />,
    },
    {
      title: "WordPress Development & Bug Fixes",
      description:
        "Custom WordPress development, theme and plugin customization, performance optimization, and reliable bug fixing to keep your website running smoothly.",
      icon: <GlobeCheck size={22} />,
    },
    {
      title: "Free 1-Month Support",
      description:
        "We've got your back after launch with free 1-month support.",
      icon: <Headphones size={22} />,
    },
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
        delay: index * 0.05
      }
    })
  };

  return (
    <section id='services' className='services-section'>
      <div className='container'>
        {/* Section Header */}
        <motion.div 
          className='services-header'
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={headerVariants}
        >
          <div>
            <span className='section-subtitle'>What We Do</span>
            <h2 className='section-title'>Services That Power Your Business</h2>
          </div>
          <div>
            <p className='header-desc'>
              End-to-end digital solutions designed to build, scale, and
              future-proof your online presence. We focus on modern performance,
              visual aesthetics, and robust functionality.
            </p>
          </div>
        </motion.div>

        {/* Services Grid */}
        <div className='services-grid'>
          {servicesList.map((service, index) => (
            <motion.div 
              key={index} 
              className='service-card'
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div className='card-icon'>{service.icon}</div>
              <h4>{service.title}</h4>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
