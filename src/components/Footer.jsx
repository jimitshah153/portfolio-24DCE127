function Footer({ email, year }) {
  return (
    <footer className="footer" id="contact">

      <div className="footer-content">

        <div className="footer-main">

          <p className="section-label">
            GET IN TOUCH
          </p>

          <h2>
            Let's build something <span>great.</span>
          </h2>

          <p>
            I'm always interested in learning, collaborating and
            working on meaningful projects.
          </p>

          <a
            href={`mailto:${email}`}
            className="email-link"
          >
            {email}
          </a>

        </div>

        <div className="footer-side">

          <div className="footer-logo">
            JS
          </div>

          <p>
            Jimit Shah
          </p>

          <span>
            Computer Engineering Student
          </span>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {year} Jimit Shah. All rights reserved.
        </p>

        <p>
          Built with React
        </p>

      </div>

    </footer>
  );
}

export default Footer;s