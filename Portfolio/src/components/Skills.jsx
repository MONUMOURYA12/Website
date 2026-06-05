import './Skills.css'

const skillCategories = [
  {
    name: 'Frontend',
    skills: ['React', 'JavaScript/ES6+', 'HTML5', 'CSS3', 'Responsive Design', 'Redux', 'React Hooks']
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Authentication', 'Middleware', 'Error Handling']
  },
  {
    name: 'Databases',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase', 'Database Design', 'Optimization']
  },
  {
    name: 'Tools & Deployment',
    skills: ['Git', 'GitHub', 'Vite', 'Webpack', 'Docker', 'Heroku', 'Vercel', 'AWS']
  },
  {
    name: 'Other Skills',
    skills: ['Socket.io', 'REST APIs', 'Payment Integration', 'Testing', 'Agile', 'Problem Solving']
  },
  {
    name: 'Soft Skills',
    skills: ['Communication', 'Team Collaboration', 'Time Management', 'Quick Learner', 'Attention to Detail']
  }
]

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-title">
          <h2>Skills & Expertise</h2>
          <p>Technologies and competencies I work with</p>
        </div>

        <div className="skills-container">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3>{category.name}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="skill-item">
                    <span className="skill-badge">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="proficiency-section">
          <h3>Proficiency Level</h3>
          <div className="proficiency-grid">
            <div className="proficiency-item">
              <div className="proficiency-name">React</div>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '95%' }}></div>
              </div>
              <span className="proficiency-level">95%</span>
            </div>
            <div className="proficiency-item">
              <div className="proficiency-name">Node.js</div>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '90%' }}></div>
              </div>
              <span className="proficiency-level">90%</span>
            </div>
            <div className="proficiency-item">
              <div className="proficiency-name">JavaScript</div>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '95%' }}></div>
              </div>
              <span className="proficiency-level">95%</span>
            </div>
            <div className="proficiency-item">
              <div className="proficiency-name">MongoDB</div>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '85%' }}></div>
              </div>
              <span className="proficiency-level">85%</span>
            </div>
            <div className="proficiency-item">
              <div className="proficiency-name">CSS/HTML</div>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '90%' }}></div>
              </div>
              <span className="proficiency-level">90%</span>
            </div>
            <div className="proficiency-item">
              <div className="proficiency-name">PostgreSQL</div>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '80%' }}></div>
              </div>
              <span className="proficiency-level">80%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
