import './Navigation.css'

export default function Navigation({ setActiveSection }) {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(id)
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">{'<'}</span>
          <span className="logo-text">Developer</span>
          <span className="logo-icon">{'>'}</span>
        </div>
        <ul className="nav-menu">
          <li>
            <button className="nav-link" onClick={() => scrollToSection('home')}>
              Home
            </button>
          </li>
          <li>
            <button className="nav-link" onClick={() => scrollToSection('about')}>
              About
            </button>
          </li>
          <li>
            <button className="nav-link" onClick={() => scrollToSection('projects')}>
              Projects
            </button>
          </li>
          <li>
            <button className="nav-link" onClick={() => scrollToSection('skills')}>
              Skills
            </button>
          </li>
          <li>
            <button className="nav-link" onClick={() => scrollToSection('contact')}>
              Contact
            </button>
          </li>
        </ul>
        <button className="nav-btn btn btn-primary">Download CV</button>
      </div>
    </nav>
  )
}
