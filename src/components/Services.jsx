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

  return (
    <section id='services' className='services-section'>
      <div className='container'>
        {/* Section Header */}
        <div className='services-header'>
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
        </div>

        {/* Services Grid */}
        <div className='services-grid'>
          {servicesList.map((service, index) => (
            <div key={index} className='service-card'>
              <div className='card-icon'>{service.icon}</div>
              <h4>{service.title}</h4>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
