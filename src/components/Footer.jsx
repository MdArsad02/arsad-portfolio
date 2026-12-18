
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-logo">
          ARSAD<span>.</span>
        </div>

        <p className="footer-text">
          Java Full Stack Developer | Building modern web applications.
        </p>

        <div className="footer-socials">
          <a
            href="https://github.com/MdArsad02"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/md-arsad-353160329"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:arsadsiddiqui3954@gmail.com">
            Email
          </a>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Md Arsad. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
