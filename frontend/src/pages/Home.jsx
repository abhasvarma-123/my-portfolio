
import '../App.css'
import { Link } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect, useState } from 'react'
function App() {
  const [isSending, setIsSending] = useState(false)
const [formResult, setFormResult] = useState("")

const handleSubmit = async (event) => {
  event.preventDefault()

  setIsSending(true)
  setFormResult("")

  const form = event.target
  const formData = new FormData(form)

  formData.append(
    "access_key",
    "5767f115-c9f8-4465-8349-fcf687443c79"
  )

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    })

    const data = await response.json()

    if (data.success) {
      setFormResult("Your message has been sent successfully!")
      form.reset()
    } else {
      setFormResult("Unable to send your message. Please try again.")
    }
  } catch (error) {
    setFormResult("Something went wrong. Please try again.")
  } finally {
    setIsSending(false)
  }
}
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
  })
}, [])
  return (
    <main className="portfolio" id="home">

      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>
      <div className="grid-pattern"></div>

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-symbol">P</span>
          <span>PORT<span>FOLIO</span></span>
          <small>PERSONAL SPACE</small>
        </a>

        <nav className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#portfolio">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-cta">
          Let's talk <span>↗</span>
        </a>
      </header>

      {/* Home / Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <div className="availability">
            <span className="pulse"></span>
            OPEN TO OPPORTUNITIES
          </div>

          <p className="hero-kicker">
            HELLO THERE, I'M
          </p>

          <h1>
            ABHA
            <br />
            <span className="outline-text">S VARMA</span>
            <span className="blue-period">.</span>
          </h1>

          <div className="role-line">
            <span className="role-line-bar"></span>
            <h2>
              Software <span>Developer</span>
            </h2>
          </div>

          <p className="hero-description">
            I transform ideas into beautiful digital
            experiences. Building modern, responsive
            applications with thoughtful design and
            powerful technology.
          </p>

          

          <div className="hero-actions">
            <a href="#portfolio" className="primary-button">
              Explore my work <span>↗</span>
            </a>

            <a href="#contact" className="text-button">
              Let's connect <span>→</span>
            </a>
          </div>

          <div className="social-row">
            <span>FIND ME ON</span>

            <a
              href="https://www.linkedin.com/in/abha-s-varma"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              in
            </a>

            <a
              href="https://github.com/abhasvarma-123"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              GH
            </a>

            <a href="mailto:abhasvarma@gmail.com" aria-label="Email">
              @
            </a>
          </div>

        </div>

        {/* Portrait Section */}
        <div className="hero-visual">

          

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="portrait-backdrop"></div>

          <div className="portrait-card">

            <img
              src="/profilepic.jpeg"
              alt="Abha S Varma - Software Developer"
              className="portrait"
            />

          </div>

         

        </div>

      </section>

      {/* About Section */}
      <section className="about-section" id="about" data-aos="fade-up">

        <div className="section-heading">
          <span className="section-label">
            GET TO KNOW ME
          </span>

          <h2>
            About <span>Me.</span>
          </h2>

          <p>
            A little introduction about who I am and what I do.
          </p>
        </div>

        <div className="about-content">

          <div className="about-left">

            <div className="about-number">01</div>

            <h3>
              Turning ideas into
              <br />
              <span>digital experiences.</span>
            </h3>

          </div>

          <div className="about-right">

            <p>
              Hello! I'm Abha S Varma, a Software Developer
              passionate about creating modern and meaningful
              digital experiences.
            </p>

            <p>
              I enjoy working with Python, Django, React.js
              and MySQL to build responsive applications.
              I love learning new technologies, solving problems
              and turning creative ideas into practical solutions.
            </p>

            <div className="about-tags">
              <span>Problem Solving</span>
              <span>Web Development</span>
              <span>Creative Thinking</span>
            </div>

          </div>

        </div>

      </section>

      
      {/* Skills Section */}
     <section className="skills-section" id="skills" data-aos="fade-up">

        <div className="section-heading">
          <span className="section-label">MY TECHNICAL EXPERTISE</span>
          <h2>Skills & <span>Technologies.</span></h2>
          <p>Technologies and tools I use to build and develop applications.</p>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-icon">⌨</div>
            <h3>Languages</h3>
            <div className="skill-tags">
              <span>Python</span>
              <span>Dart</span>
              <span>JavaScript</span>
              <span>C++</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">📱</div>
            <h3>Mobile Development</h3>
            <div className="skill-tags">
              <span>Flutter</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">⚙</div>
            <h3>Backend Development</h3>
            <div className="skill-tags">
              <span>Django</span>
              <span>REST APIs</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🌐</div>
            <h3>Web Development</h3>
            <div className="skill-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🗄</div>
            <h3>Databases</h3>
            <div className="skill-tags">
              <span>MySQL</span>
              <span>MongoDB</span>
              <span>Firestore</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🛠</div>
            <h3>Tools & Platforms</h3>
            <div className="skill-tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Postman</span>
            </div>
          </div>

        </div>
      </section>

      {/* Projects Section */}
     <section className="projects-section" id="portfolio" data-aos="fade-up">
        <div className="section-heading">
          <span className="section-label">MY RECENT WORK</span>

          <h2>
            Featured <span>Projects.</span>
          </h2>

          <p>
            A collection of projects that showcase my skills,
            creativity and passion for development.
          </p>
        </div>

        <div className="projects-grid">

          {/* Project 1 */}
          <Link
            to="/projects/car-sale-management"
            className="project-card"
          >
            <div className="project-image car-project-image">
              <span className="project-image-number">01</span>
              <span className="project-image-text">CAR SALE MANAGEMENT</span>
              <span className="project-view-icon">↗</span>
            </div>

            <div className="project-card-content">
              <div className="project-category">
                FULL STACK DEVELOPMENT
              </div>

              <h3>Car Sale Management System</h3>

              <p>
                A full-stack dealership platform featuring vehicle
                listings, inventory, purchases, loan applications
                and test-drive bookings.
              </p>

              <div className="project-card-tags">
                <span>Python</span>
                <span>Django</span>
                <span>MySQL</span>
              </div>

              <div className="project-card-footer">
                <span>View Project</span>
                <span className="project-arrow">↗</span>
              </div>
            </div>
          </Link>

          {/* Project 2 */}
          <Link
            to="/projects/heart-rate-estimation"
            className="project-card"
          >
            <div className="project-image heart-project-image">
              <span className="project-image-number">02</span>
              <span className="project-image-text">HEART RATE ESTIMATION</span>
              <span className="project-view-icon">↗</span>
            </div>

            <div className="project-card-content">
              <div className="project-category">
                MACHINE LEARNING · COMPUTER VISION
              </div>

              <h3>Heart Rate Estimation using rPPG</h3>

              <p>
                A contactless heart-rate estimation system using
                webcam facial video, with real-time monitoring
                and visualization.
              </p>

              <div className="project-card-tags">
                <span>Python</span>
                <span>Tkinter</span>
                <span>PyTorch</span>
              </div>

              <div className="project-card-footer">
                <span>View Project</span>
                <span className="project-arrow">↗</span>
              </div>
            </div>
          </Link>

        </div>

      </section>

      {/* Experience Section */}
     <section className="experience-section" id="experience" data-aos="fade-up">
        <div className="section-heading">
          <span className="section-label">MY PROFESSIONAL JOURNEY</span>

          <h2>
            Work <span>Experience.</span>
          </h2>

          <p>
            My journey of learning, building and growing as a developer.
          </p>
        </div>

        <div className="experience-timeline">

          {/* Experience 1 */}
          <div className="experience-card">

            <div className="experience-marker">
              <span></span>
            </div>

            <div className="experience-content">

              <div className="experience-top">
                <div>
                  <span className="experience-type">INTERNSHIP</span>
                  <h3>Flutter Developer Intern</h3>
                  <h4>Inciem Business Consultants Pvt. Ltd.</h4>
                </div>

                <span className="experience-date">
                  APR 2026 – JUN 2026
                </span>
              </div>

              <p className="experience-description">
                Worked on a Fleet Management System prototype,
                developing user interfaces and integrating APIs
                under the guidance of a senior developer.
              </p>

              <ul>
                <li>Developed 10+ UI screens using Flutter.</li>
                <li>Created reusable widgets and managed UI state.</li>
                <li>Integrated REST APIs for dynamic screen data.</li>
                <li>Worked independently on a live internal project.</li>
              </ul>

              <div className="experience-tags">
                <span>Flutter</span>
                <span>Dart</span>
                <span>REST API</span>
                <span>UI Development</span>
              </div>

            </div>
          </div>

          {/* Experience 2 */}
          <div className="experience-card">

            <div className="experience-marker">
              <span></span>
            </div>

            <div className="experience-content">

              <div className="experience-top">
                <div>
                  <span className="experience-type">INTERNSHIP</span>
                  <h3>Design and Development Intern</h3>
                  <h4>Ndimensionz</h4>
                </div>

                <span className="experience-date current">
                  ONGOING
                </span>
              </div>

              <p className="experience-description">
                Currently working in the Design and Development
                department, gaining practical experience in
                software development and professional workflows.
              </p>

              <div className="experience-tags">
                <span>Design</span>
                <span>Development</span>
              </div>

            </div>
          </div>

        </div>

      </section>

      {/* Contact Section */}
     <section className="contact-section" id="contact" data-aos="fade-up">
        <div className="section-heading">
          <span className="section-label">LET'S CONNECT</span>

          <h2>
            Get In <span>Touch.</span>
          </h2>

          <p>
            Have an opportunity or an interesting project?
            I'd love to hear from you.
          </p>
        </div>

        <div className="contact-container">

          {/* Contact Information */}
          <div className="contact-info">

            <h3>Let's work together.</h3>

            <p>
              I'm always open to discussing new projects,
              creative ideas and opportunities to grow.
            </p>

            <div className="contact-detail">
              <span className="contact-icon">@</span>
              <div>
                <small>EMAIL ME</small>
                <a href="mailto:abhasvarma@gmail.com">
                  abhasvarma@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">in</span>
              <div>
                <small>LINKEDIN</small>
                <a
                  href="https://www.linkedin.com/in/abha-s-varma"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">GH</span>
              <div>
                <small>GITHUB</small>
                <a
                  href="https://github.com/abhasvarma-123"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore my GitHub
                </a>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="contact-form-container">

            <h3>Send me a message</h3>

            <form onSubmit={handleSubmit}>

  <input
    type="checkbox"
    name="botcheck"
    style={{ display: "none" }}
    tabIndex="-1"
    autoComplete="off"
  />

  <div className="form-group">
    <label htmlFor="contact-name">Your Name</label>
    <input
      type="text"
      id="contact-name"
      name="name"
      placeholder="Enter your name"
      required
    />
  </div>

  <div className="form-group">
    <label htmlFor="contact-email">Your Email</label>
    <input
      type="email"
      id="contact-email"
      name="email"
      placeholder="Enter your email"
      required
    />
  </div>

  <div className="form-group">
    <label htmlFor="contact-subject">Subject</label>
    <input
      type="text"
      id="contact-subject"
      name="subject"
      placeholder="What is this about?"
      required
    />
  </div>

  <div className="form-group">
    <label htmlFor="contact-message">Message</label>
    <textarea
      id="contact-message"
      name="message"
      rows="5"
      placeholder="Write your message here..."
      required
    ></textarea>
  </div>

  <button
    type="submit"
    className="contact-submit"
    disabled={isSending}
  >
    {isSending ? "Sending..." : "Send Message ↗"}
  </button>

  {formResult && (
    <p className="form-result" role="status">
      {formResult}
    </p>
  )}

</form>

          </div>

        </div>

      </section>




      {/* Bottom visual signature */}
      <footer className="portfolio-footer">
  <p>© 2026 Abha S Varma. All Rights Reserved.</p>
</footer>

    </main>
  )
}

export default App
