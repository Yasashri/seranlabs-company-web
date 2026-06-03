import { useState } from 'react';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import cafeBloomImg from '../assets/ld.png';
import tutorProImg from '../assets/qp.png';
import salonGlowImg from '../assets/med.png';

export default function Projects() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const projectsList = [
    {
      title: 'Ldorado Tours',
      url: 'Website live',
      description: 'Website supporting Ldorado Tours to let tourists around the world to book their private tours.',
      image: cafeBloomImg,
      link: 'https://ldoradotours.com'
    },
    {
      title: 'QuickPair',
      url: 'Website live',
      description: 'Website for finding the perfect dinner date secure and fast.',
      image: tutorProImg,
      link: 'https://quickpair.ca'
    },
    {
      title: 'MedGlobe',
      url: 'Website live in dev',
      description: 'Landing page for MedGlobe Pvt Ltd.',
      image: salonGlowImg,
      link: 'https://medglobe-test.yasashrimedagedara.com/'
    }
  ];

  // Calculate pagination details
  const totalPages = Math.ceil(projectsList.length / itemsPerPage);
  const indexOfLastProject = currentPage * itemsPerPage;
  const indexOfFirstProject = indexOfLastProject - itemsPerPage;
  const currentProjects = projectsList.slice(indexOfFirstProject, indexOfLastProject);

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
      // Smooth scroll back to top of projects section
      document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
      // Smooth scroll back to top of projects section
      document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePageClick = (page) => {
    setCurrentPage(page);
    // Smooth scroll back to top of projects section
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="projects-header">
          <span className="section-subtitle">Our Work</span>
          <h2 className="section-title">Projects We're <span>Proud Of</span></h2>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {currentProjects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>
              <div className="project-info">
                <div className="project-header-row">
                  <h4>{project.title}</h4>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="card-link" aria-label={`Visit ${project.title}`}>
                    <ExternalLink size={18} />
                  </a>
                </div>
                <span className="project-url">{project.url}</span>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="pagination-container">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="pag-btn prev-btn"
              aria-label="Previous Page"
            >
              <ChevronLeft size={16} />
              <span className="btn-text">Previous</span>
            </button>

            {/* Desktop page number buttons */}
            <div className="page-numbers-desktop">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageClick(page)}
                  className={`page-num-btn ${currentPage === page ? 'active' : ''}`}
                >
                  {page}
                </button>
              ))}
            </div>

            {/* Mobile page indicator (1 / 2 format) */}
            <div className="page-indicator-mobile">
              <span>{currentPage} / {totalPages}</span>
            </div>

            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="pag-btn next-btn"
              aria-label="Next Page"
            >
              <span className="btn-text">Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
