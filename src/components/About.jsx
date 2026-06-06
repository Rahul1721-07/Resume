import { portfolioData } from '../data/portfolio';

const About = () => {
  const { bio, location, email, phone } = portfolioData.personal;
  const stats = portfolioData.stats;

  return (
    <section id="about" className="about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Get to know me</span>
          <h2 className="section-title">About Me</h2>
          <div className="title-underline"></div>
        </div>

        <div className="grid-2 about-grid">
          {/* Bio Column */}
          <div className="about-bio-container">
            <h3 className="about-subtitle">Who am I?</h3>
            <p className="about-text">{bio}</p>
            <p className="about-text">
              My approach focuses on writing clean, modular, and maintainable code. I enjoy solving complex logic puzzles, optimizing web loading speeds, and designing fluid systems that make users' lives simpler.
            </p>

            {/* Quick Details List */}
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Location:</span>
                <span className="detail-value">{location}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">
                  <a href={`mailto:${email}`} className="detail-link">{email}</a>
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{phone}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Availability:</span>
                <span className="detail-value availability-badge">Available for projects</span>
              </div>
            </div>
          </div>

          {/* Stats Grid Column */}
          <div className="about-stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="glass-card stat-card">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
