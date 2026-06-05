import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm a <span className="highlight">Full Stack Developer</span>
          </h1>
          <p className="hero-subtitle">
            I craft beautiful, scalable web applications with modern technologies. 
            Specializing in React, Node.js, and cloud solutions.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary btn-lg"
              onClick={() => {
                const element = document.getElementById('projects')
                element?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              View My Work
            </button>
            <button 
              className="btn btn-secondary btn-lg"
              onClick={() => {
                const element = document.getElementById('contact')
                element?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Get In Touch
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">5+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat">
              <span className="stat-number">2+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-box">
            <div className="code-block">
              <div className="code-line">{'<div className="developer">'}</div>
              <div className="code-line indent-1">{'Full Stack Developer'}</div>
              <div className="code-line">{'</div>'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
