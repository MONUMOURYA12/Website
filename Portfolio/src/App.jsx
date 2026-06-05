import { useEffect, useState } from 'react'
import './App.css'

const links = {
  github: 'https://github.com/MONUMOURYA12',
  linkedin: 'https://www.linkedin.com/in/monu-pratap-mourya-9a7342258/',
  email: 'mailto:monupratapm@gmail.com',
  phone: 'tel:+919794122423',
}

const skills = ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Java', 'C', 'MySQL', 'REST APIs', 'Full-Stack Development', 'Git & GitHub', 'Postman']

const projects = [
  {
    number: '01',
    title: 'Patient Monitoring System',
    description: 'Real-time IoT health monitoring system that collects patient vitals through ESP32 sensors and displays alerts and live status data on a React dashboard.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'ESP32', 'MQTT'],
    accent: 'coral',
    image: '/project-patient-monitoring.png',
    link: 'https://github.com/MONUMOURYA12/IoT-Based-Patient-Monitoring-Device',
  },
  {
    number: '02',
    title: 'E-Commerce Website',
    description: 'Full-stack commerce platform with product listings, cart and order management, secure JWT authentication, and a scalable Express backend.',
    tags: ['React.js', 'Express.js', 'MongoDB', 'JWT', 'Bootstrap'],
    accent: 'violet',
    image: '/project-ecommerce.png',
    link: links.github,
  },
  {
    number: '03',
    title: 'RankerAchiever',
    description: 'Student performance platform for tracking scores, rankings, and achievements through responsive analytics dashboards and RESTful APIs.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    accent: 'lime',
    image: '/project-ranker.png',
    link: links.github,
  },
]

const Arrow = () => <span aria-hidden="true">{'->'}</span>

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.12 },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="logo" href="#top" onClick={closeMenu}>MP<span>.</span></a>
        <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav className={menuOpen ? 'nav-open' : ''}>
          <a href="#about" onClick={closeMenu}>About</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#work" onClick={closeMenu}>Work</a><a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-resume" href="/monu-pratap-mourya-resume.pdf" target="_blank" rel="noreferrer">Resume <Arrow /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div>
            <p className="eyebrow"><span /> Hello, I&apos;m Monu</p>
            <h1>Full-stack<span className="outline-text"> developer</span><b>.</b></h1>
            <p className="hero-intro">Full-stack developer building responsive, scalable web applications with modern frontend and backend technologies.</p>
            <div className="hero-actions"><a className="button dark" href="#work">See my work <Arrow /></a><a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-backdrop" />
            <img src="/monu-portfolio-portrait.png" alt="Monu Pratap Mourya" />
            <span className="photo-tag tag-code">Full Stack</span><span className="photo-tag tag-iot">Web Developer</span>
          </div>
        </section>

        <div className="ticker"><div><span>Full-stack developer</span><b>*</b><span>Frontend developer</span><b>*</b><span>Backend developer</span><b>*</b><span>Problem solver</span></div></div>

        <section className="section about reveal" id="about">
          <div><p className="eyebrow"><span /> About me</p><h2>Code with purpose.<br /><em>Build for impact.</em></h2></div>
          <div className="about-copy">
            <p className="lead">I&apos;m Monu Pratap Mourya, a full-stack developer focused on building useful and reliable web applications.</p>
            <p>I create responsive full-stack products with React, Next.js, Node.js, Express, and MongoDB. I care about performance, maintainable code, and making complex systems easy to use.</p>
            <div className="social-row"><a className="text-link" href={links.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a><a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div>
          </div>
        </section>

        <section className="skills reveal" aria-label="Skills"><div>{skills.map((skill, index) => <p style={{ '--delay': `${index * 45}ms` }} key={skill}><span>{String(index + 1).padStart(2, '0')}</span>{skill}</p>)}</div></section>

        <section className="section experience reveal" id="experience">
          <div className="experience-heading"><p className="eyebrow"><span /> Experience</p><h2>Where I&apos;ve<br /><em>contributed.</em></h2></div>
          <article className="experience-card">
            <div><span className="date">Sept 2025 - Jan 2026</span><h3>Frontend Developer Intern</h3><a href="#" aria-label="SaS Innovation Pvt Ltd">SaS Innovation Pvt Ltd, India</a></div>
            <ul><li>Developed responsive, user-friendly interfaces with HTML, CSS, JavaScript, and React.js.</li><li>Built reusable UI components and integrated REST APIs for real-time data.</li><li>Collaborated with backend developers and designers on scalable, maintainable features.</li><li>Optimized performance, cross-browser compatibility, and mobile responsiveness.</li></ul>
          </article>
        </section>

        <section className="section work reveal" id="work">
          <div className="work-heading"><div><p className="eyebrow"><span /> Resume projects</p><h2>Things I&apos;ve<br /><em>built.</em></h2></div><p>Full-stack applications shaped by practical problems, clean interfaces, and reliable data flow.</p></div>
          <div className="project-grid">
            {projects.map((project, index) => <a className={`project ${project.accent}`} style={{ '--delay': `${index * 120}ms` }} href={project.link} target="_blank" rel="noreferrer" key={project.number}>
              <div className="project-art"><img src={project.image} alt={`${project.title} interface preview`} /><span>{project.number}</span><b><Arrow /></b><div className="project-shine" /></div>
              <h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </a>)}
          </div>
        </section>

        <section className="section education reveal">
          <div><p className="eyebrow"><span /> Education & leadership</p><h2>Learning and<br /><em>leading.</em></h2></div>
          <div className="education-list">
            <article><span>2022 - 2026</span><h3>B.Tech, Electronics Engineering</h3><p>Dr. Ambedkar Institute of Technology for Divyangjan, Kanpur | CGPA: 7.6</p></article>
            <article><span>Leadership</span><h3>President, Shankhanad College Fest</h3><p>Led event planning and execution. Also served as a Training & Placement Cell member and GDSE student coordinator.</p></article>
          </div>
        </section>

        <section className="contact reveal" id="contact">
          <p className="eyebrow light"><span /> Get in touch</p><h2>Have an idea?<br /><em>Let&apos;s build it.</em></h2>
          <p>I&apos;m open to full-stack, frontend, and backend development opportunities.</p>
          <div className="contact-links"><a href={links.email}>monupratapm@gmail.com <Arrow /></a><a href={links.phone}>+91 97941 22423 <Arrow /></a><a href={links.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div>
        </section>
      </main>
      <footer><a className="logo" href="#top">MP<span>.</span></a><p>Designed &amp; built by Monu Pratap Mourya</p><a href="#top">Back to top &uarr;</a></footer>
    </div>
  )
}

export default App
