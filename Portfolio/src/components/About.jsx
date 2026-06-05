import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-title">
          <h2>About Me</h2>
          <p>Get to know me better</p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <h3>Who Am I?</h3>
            <p>
              I'm a passionate Full Stack Developer with a keen interest in building robust, scalable web applications. 
              With expertise in both frontend and backend technologies, I deliver complete solutions that solve real-world problems.
            </p>
            <p>
              I believe in writing clean, maintainable code and staying updated with the latest industry trends. 
              My approach combines technical excellence with a focus on user experience, ensuring every project 
              delivers value to both clients and end-users.
            </p>
            
            <div className="about-highlights">
              <div className="highlight-item">
                <h4>🎯 Problem Solver</h4>
                <p>I love tackling complex challenges and finding elegant solutions</p>
              </div>
              <div className="highlight-item">
                <h4>💻 Full Stack Expert</h4>
                <p>Comfortable working with modern frontend and backend technologies</p>
              </div>
              <div className="highlight-item">
                <h4>🚀 Performance Focused</h4>
                <p>Building fast, efficient applications that scale</p>
              </div>
              <div className="highlight-item">
                <h4>🤝 Team Player</h4>
                <p>Collaborative approach to development and continuous learning</p>
              </div>
            </div>
          </div>

          <div className="about-info">
            <div className="info-card">
              <h4>Experience</h4>
              <ul className="info-list">
                <li>
                  <span className="info-label">Full Stack Developer</span>
                  <span className="info-value">Fresher</span>
                </li>
                <li>
                  <span className="info-label">React Development</span>
                  <span className="info-value">Fresher</span>
                </li>
                <li>
                  <span className="info-label">Node.js Backend</span>
                  <span className="info-value">2+ Years</span>
                </li>
                <li>
                  <span className="info-label">Database Design</span>
                  <span className="info-value">2+ Years</span>
                </li>
              </ul>
            </div>

            <div className="info-card">
              <h4>Education</h4>
              <ul className="info-list">
                <li>
                  <span className="info-label">Web Development Bootcamp</span>
                  <span className="info-value">Completed</span>
                </li>
                <li>
                  <span className="info-label">Computer Science Background</span>
                  <span className="info-value">✓</span>
                </li>
                <li>
                  <span className="info-label">Continuous Learning</span>
                  <span className="info-value">Active</span>
                </li>
                <li>
                  <span className="info-label">Certifications</span>
                  <span className="info-value">In Progress</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
