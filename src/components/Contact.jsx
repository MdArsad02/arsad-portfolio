
import './Contact.css'

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault()

    const name = e.target.name.value
    const email = e.target.email.value
    const message = e.target.message.value

    const subject = encodeURIComponent(
      `Portfolio Contact from ${name}`
    )

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )

    window.location.href =
      `mailto:arsadsiddiqui3954@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        {/* Heading */}

        <div className="contact-heading">
          <p className="section-subtitle">GET IN TOUCH</p>

          <h2>Contact Me</h2>

          <p>
            Have an opportunity or project in mind?
            Feel free to connect with me.
          </p>
        </div>

        <div className="contact-content">

          {/* Contact Information */}

          <div className="contact-info">

            <div className="contact-card">
              <h3>Email</h3>
              <a href="mailto:arsadsiddiqui3954@gmail.com">
                arsadsiddiqui3954@gmail.com
              </a>
            </div>

            <div className="contact-card">
              <h3>Phone</h3>
              <a href="tel:+919608283954">
                +91 9608283954
              </a>
            </div>

            <div className="contact-card">
              <h3>GitHub</h3>
              <a
                href="https://github.com/MdArsad02"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/MdArsad02
              </a>
            </div>

            <div className="contact-card">
              <h3>LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/md-arsad-353160329"
                target="_blank"
                rel="noopener noreferrer"
              >
                View LinkedIn Profile
              </a>
            </div>

          </div>

          {/* Contact Form */}

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
            />

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>
      </div>
    </section>
  )
}

export default Contact
