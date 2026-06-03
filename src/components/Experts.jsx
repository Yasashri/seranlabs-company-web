import { motion } from 'framer-motion';
import { Code, PenTool, Bot, Brain } from "lucide-react";

export default function Experts() {
  const expertSkills = [
    {
      role: "React & Frontend Development",
      skills: "React, TypeScript, Vite, SCSS, Tailwind CSS",
      icon: <Code size={24} />,
    },
    {
      role: "Laravel API Development",
      skills: "Laravel, PHP, MySQL, REST APIs, Authentication",
      icon: <PenTool size={24} />,
    },
    {
      role: "AI Integration & Automation",
      skills: "OpenAI APIs, Chatbots, Workflow Automation, AI Features",
      icon: <Bot size={24} />,
    },
    {
      role: "Custom Solutions",
      skills: "Tailored development using client-preferred tech stacks",
      icon: <Brain size={24} />,
    },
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
      transition: { duration: 0.5, delay: index * 0.08, ease: 'easeOut' }
    })
  };

  return (
    <section className='experts-section'>
      <div className='container'>
        {/* Section Header */}
        <motion.div 
          className='experts-header'
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={headerVariants}
        >
          <span className='section-subtitle'>Services & Expertise</span>
          <h2 className='section-title'>
            Helping Businesses Build, Improve, and Automate
          </h2>
        </motion.div>

        {/* Experts Grid */}
        <div className='experts-grid'>
          {expertSkills.map((expert, index) => (
            <motion.div 
              key={index} 
              className='expert-card'
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className='expert-icon'>{expert.icon}</div>
              <div className='expert-details'>
                <h4>{expert.role}</h4>
                <p>{expert.skills}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
