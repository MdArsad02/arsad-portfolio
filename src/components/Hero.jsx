
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <div className="hero-content">

          <p className="hero-greeting">
            HELLO, I'M
          </p>

          <h1>
            Md Arsad
          </h1>

          <h2>
            Java Full Stack Developer
          </h2>

          <p className="hero-description">
            I am a Computer Science graduate passionate
            about building modern, scalable and user-friendly
            web applications using Java, Spring Boot,
            React and MySQL.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View Projects
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

        </div>

        <div className="hero-image">
          <img
            src="/images/profile.png"
            alt="Md Arsad - Java Full Stack Developer"
            className="profile-photo"
          />
        </div>

      </div>
    </section>
  )
}

export default Hero
