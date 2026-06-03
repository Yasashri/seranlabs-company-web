import React from 'react';
import { Code, PenTool, Bot } from 'lucide-react';

export default function Experts() {
  const expertSkills = [
    {
      role: 'Full-Stack Developer',
      skills: 'React, Laravel, APIs, databases',
      icon: <Code size={24} />
    },
    {
      role: 'UI/UX Specialist',
      skills: 'Responsive design, branding, user flow',
      icon: <PenTool size={24} />
    },
    {
      role: 'AI & Automation',
      skills: 'Smart features, chatbots, workflow tools',
      icon: <Bot size={24} />
    }
  ];

  return (
    <section className="experts-section">
      <div className="container">
        {/* Section Header */}
        <div className="experts-header">
          <span className="section-subtitle">Our Experts</span>
          <h2 className="section-title">The Minds Behind Your Success</h2>
        </div>

        {/* Experts Grid */}
        <div className="experts-grid">
          {expertSkills.map((expert, index) => (
            <div key={index} className="expert-card">
              <div className="expert-icon">{expert.icon}</div>
              <div className="expert-details">
                <h4>{expert.role}</h4>
                <p>{expert.skills}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
