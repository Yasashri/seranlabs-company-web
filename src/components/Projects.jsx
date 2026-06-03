import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import cafeBloomImg from "../assets/ld.png";
import tutorProImg from "../assets/qp.png";
import salonGlowImg from "../assets/med.png";
import yms from "../assets/ym.png";

export default function Projects() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const projectsList = [
    {
      title: "Ldorado Tours",
      url: "Website live",
      description:
        "Website supporting Ldorado Tours to let tourists around the world to book their private tours.",
      image: cafeBloomImg,
      link: "https://ldoradotours.com",
    },
    {
      title: "QuickPair",
      url: "Website live",
      description:
        "Website for finding the perfect dinner date secure and fast.",
      image: tutorProImg,
      link: "https://quickpair.ca",
    },
    {
      title: "MedGlobe",
      url: "Website live in dev",
      description: "Landing page for MedGlobe Pvt Ltd.",
      image: salonGlowImg,
      link: "https://medglobe-test.yasashrimedagedara.com/",
    },
    {
      title: "Portfolio",
      url: "Website live",
      description: "Portfolio + Personal website of Yasashri Medagedara.",
      image: yms,
      link: "https://yasashrimedagedara.com/",
    },
  ];

  // Calculate pagination details
  const totalPages = Math.ceil(projectsList.length / itemsPerPage);
  const indexOfLastProject = currentPage * itemsPerPage;
  const indexOfFirstProject = indexOfLastProject - itemsPerPage;
  const currentProjects = projectsList.slice(
    indexOfFirstProject,
    indexOfLastProject,
  );

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePageClick = (page) => {
    setCurrentPage(page);
  };

  const prevPageRef = useRef(currentPage);

  useEffect(() => {
    if (prevPageRef.current !== currentPage) {
      const timer = setTimeout(() => {
        const element = document.getElementById("projects");
        if (element) {
          const yOffset = -90; // Height of sticky navbar + safety margin
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({
            top: y,
            behavior: "smooth"
          });
        }
      }, 100);

      prevPageRef.current = currentPage;
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  return (
    <section id='projects' className='projects-section'>
      <div className='container'>
        {/* Section Header */}
        <motion.div 
          className='projects-header'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <span className='section-subtitle'>Our Work</span>
          <h2 className='section-title'>
            Projects We're <span>Proud Of</span>
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className='projects-grid'
        >
          <AnimatePresence mode="popLayout">
            {currentProjects.map((project, index) => (
              <motion.div 
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className='project-card'
              >
                <div className='project-image'>
                  <img src={project.image} alt={project.title} loading='lazy' />
                </div>
                <div className='project-info'>
                  <div className='project-header-row'>
                    <h4>{project.title}</h4>
                    <a
                      href={project.link}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='card-link'
                      aria-label={`Visit ${project.title}`}
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                  <span className='project-url'>{project.url}</span>
                  <p>{project.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className='pagination-container'>
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className='pag-btn prev-btn'
              aria-label='Previous Page'
            >
              <ChevronLeft size={16} />
              <span className='btn-text'>Previous</span>
            </button>

            {/* Desktop page number buttons */}
            <div className='page-numbers-desktop'>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => handlePageClick(page)}
                    className={`page-num-btn ${currentPage === page ? "active" : ""}`}
                  >
                    {page}
                  </button>
                ),
              )}
            </div>

            {/* Mobile page indicator (1 / 2 format) */}
            <div className='page-indicator-mobile'>
              <span>
                {currentPage} / {totalPages}
              </span>
            </div>

            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className='pag-btn next-btn'
              aria-label='Next Page'
            >
              <span className='btn-text'>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
