
import './About.css'

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-heading">
          <p className="section-subtitle">GET TO KNOW ME</p>
          <h2>About Me</h2>
        </div>

        <div className="about-content">

          <div className="about-text">
            <h3>I'm Md Arsad, a Java Full Stack Developer.</h3>

            <p>
              I am a Computer Science graduate with a strong interest
              in Java backend development and modern web technologies.
              I enjoy building practical applications and solving
              real-world problems through coding.
            </p>

            <p>
              I have hands-on experience with Core Java, OOP,
              JDBC, Spring Boot, React and MySQL. I am continuously
              improving my technical skills by developing projects
              and learning new technologies.
            </p>

            <a href="/resume.pdf" className="about-btn" download>
              Download Resume
            </a>
          </div>

          <div className="about-details">
            <div className="detail-card">
              <span>Education</span>
              <h4>B.Tech in Computer Science</h4>
              <p>Maulana Azad College of Engineering and Technology</p>
            </div>

            <div className="detail-card">
              <span>Specialization</span>
              <h4>Computer Science (AI & ML)</h4>
              <p>Bihar Engineering University</p>
            </div>

            <div className="detail-card">
              <span>CGPA</span>
              <h4>7.59 / 10</h4>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default About
