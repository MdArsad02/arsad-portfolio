
import './Projects.css'

function Projects() {
  const projects = [
    {
      title: 'Listify - Online Marketplace',
      description:
        'A full-stack marketplace where buyers can explore products and sellers can manage listings. Includes wishlist, messaging and an admin dashboard.',
      technologies: ['Java', 'Spring Boot', 'React', 'MySQL'],
      github: 'https://github.com/MdArsad02/Listify'
    },
    {
      title: 'Employee Management System',
      description:
        'A full-stack application to manage employee records, update salaries, delete employees and manage employee attendance through an admin dashboard.',
      technologies: ['Java', 'Spring Boot', 'React', 'MySQL'],
      github: '#'
    }
  ]

  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <p className="section-subtitle">MY RECENT WORK</p>
          <h2>My Projects</h2>
          <p>Some applications I have built using modern technologies.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-number">
                0{index + 1}
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects
