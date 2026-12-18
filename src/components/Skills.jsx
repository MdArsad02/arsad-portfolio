
import './Skills.css'

function Skills() {
  const skills = [
    'Core Java',
    'OOP Concepts',
    'JDBC',
    'Spring',
    'Spring Boot',
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'MySQL'
  ]

  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        <div className="skills-heading">
          <p className="section-subtitle">MY TECHNICAL EXPERTISE</p>
          <h2>My Skills</h2>
          <p>Technologies and tools I use to build web applications.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <span>{skill}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills
