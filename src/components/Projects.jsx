import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaCheck } from 'react-icons/fa';
import { portfolioData } from '../data/portfolio';
import ImageWithSkeleton from './ImageWithSkeleton';

const Projects = ({ selectedTag, setSelectedTag }) => {
  const allProjects = portfolioData.projects;
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Derive unique categories dynamically
  const categories = ['All', ...new Set(allProjects.map((p) => p.category))];

  // Dynamic filter: Skill tag takes precedence over Category tabs
  const filteredProjects = selectedTag
    ? allProjects.filter((p) =>
        p.tags.some((t) =>
          t.toLowerCase().includes(selectedTag.toLowerCase()) ||
          selectedTag.toLowerCase().includes(t.toLowerCase())
        )
      )
    : (activeCategory === 'All'
        ? allProjects
        : allProjects.filter((p) => p.category === activeCategory));

  const openModal = (proj) => {
    setSelectedProject(proj);
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.classList.remove('modal-open');
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">My recent creations</span>
          <h2 className="section-title">Featured Projects</h2>
          <div className="title-underline"></div>
        </div>

        {/* Filter Categories Tabs */}
        <div className="projects-filter-container">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category && !selectedTag ? 'active-filter-btn' : ''}`}
              onClick={() => {
                setSelectedTag(null); // Clear skill tag filter when tab is clicked
                setActiveCategory(category);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Active Filter Banner */}
        {selectedTag && (
          <div className="active-filter-banner anim-slide-up">
            <span>Filtering by skill: <span className="filter-banner-tag">{selectedTag}</span></span>
            <button 
              className="clear-filter-btn" 
              onClick={() => setSelectedTag(null)}
              aria-label="Clear filter"
            >
              <FaTimes size={12} />
            </button>
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid-2 projects-grid">
          {filteredProjects.map((project, idx) => (
            <div 
              key={idx} 
              className="glass-card project-card anim-fade"
              onClick={() => openModal(project)}
            >
              {/* Image Container with Hover Action overlay */}
              <div className="project-image-wrapper">
                <ImageWithSkeleton src={project.image} alt={project.title} className="project-image" />
                <div className="project-overlay">
                  <div className="overlay-ctas">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary overlay-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaGithub /> Source
                    </a>
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary overlay-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Card Content */}
              <div className="project-card-content">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                {/* Tech tags */}
                <div className="project-tech-list">
                  {project.tags.map((tag, tagIdx) => (
                    <span key={tagIdx} className="tech-badge">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-overlay-link">
                  Learn More &rarr;
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal Popup */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div 
            className="glass-card project-modal-card" 
            onClick={(e) => e.stopPropagation()}
          >
            <button className="project-modal-close-btn" onClick={closeModal} aria-label="Close modal">
              <FaTimes size={16} />
            </button>
            
            <span className="modal-proj-category">{selectedProject.category}</span>
            <h3 className="modal-proj-title">{selectedProject.title}</h3>
            
            <div className="modal-proj-tech-list">
              {selectedProject.tags.map((tag, tagIdx) => (
                <span key={tagIdx} className="tech-badge">
                  {tag}
                </span>
              ))}
            </div>

            <div className="modal-divider"></div>

            <h4 className="modal-section-title">Description</h4>
            <p className="modal-proj-desc">{selectedProject.description}</p>

            {selectedProject.features && selectedProject.features.length > 0 && (
              <>
                <h4 className="modal-section-title">Key Features</h4>
                <div className="modal-features-list">
                  {selectedProject.features.map((feature, fIdx) => (
                    <div key={fIdx} className="modal-feature-item">
                      <FaCheck className="feature-check-icon" size={12} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {selectedProject.challenges && (
              <>
                <div className="modal-divider"></div>
                <h4 className="modal-section-title">Technical Challenges & Solutions</h4>
                <div className="modal-challenge-box">
                  <p className="modal-challenge-text">{selectedProject.challenges}</p>
                </div>
              </>
            )}

            <div className="modal-ctas">
              <a
                href={selectedProject.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FaGithub /> View Source
              </a>
              <a
                href={selectedProject.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
