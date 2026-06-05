import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'Todo Application',
    description: 'A full-featured task management application with add, edit, delete, and filter functionality.',
    technologies: ['React', 'Vite', 'CSS3', 'JavaScript'],
    features: ['Task Management', 'Local Storage', 'Responsive Design', 'Real-time Updates'],
    link: '#',
    github: '#',
    image: '📝',
    status: 'Completed'
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with product catalog, shopping cart, and payment integration.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
    features: ['Product Management', 'User Authentication', 'Payment Processing', 'Order Tracking'],
    link: '#',
    github: '#',
    image: '🛒',
    status: 'In Progress'
  },
  {
    id: 3,
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for managing multiple social media accounts with real-time data visualization.',
    technologies: ['React', 'Express.js', 'PostgreSQL', 'Chart.js'],
    features: ['Analytics', 'Data Visualization', 'API Integration', 'User Dashboard'],
    link: '#',
    github: '#',
    image: '📊',
    status: 'Completed'
  },
  {
    id: 4,
    title: 'Chat Application',
    description: 'Real-time messaging application with user authentication, rooms, and message history.',
    technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    features: ['Real-time Messaging', 'User Rooms', 'Authentication', 'Message History'],
    link: '#',
    github: '#',
    image: '💬',
    status: 'Completed'
  },
  {
    id: 5,
    title: 'Blog CMS',
    description: 'Content management system for creating and managing blog posts with rich text editor.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redux'],
    features: ['CRUD Operations', 'Rich Text Editor', 'Comments System', 'Search'],
    link: '#',
    github: '#',
    image: '📚',
    status: 'In Progress'
  },
  {
    id: 6,
    title: 'Weather App',
    description: 'Weather application with real-time data, forecasts, and location-based services.',
    technologies: ['React', 'OpenWeather API', 'Geolocation API', 'Axios'],
    features: ['Real-time Weather', 'Forecast Data', 'Multiple Locations', 'Search'],
    link: '#',
    github: '#',
    image: '🌤️',
    status: 'Completed'
  }
]

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-title">
          <h2>My Projects</h2>
          <p>Showcase of my latest work and achievements</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">{project.image}</div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <span className={`project-status status-${project.status.toLowerCase().replace(' ', '-')}`}>
                    {project.status}
                  </span>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>

                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-links">
                  <a href={project.link} className="btn btn-secondary btn-sm">View Project</a>
                  <a href={project.github} className="btn btn-secondary btn-sm">GitHub</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
