function Header({ name, title, themeColor }) {
  return (
    <header
      className="header"
      style={{ "--theme-color": themeColor }}
    >

      <nav className="navbar">

        <div className="logo">
          JS
        </div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

      </nav>

      <div className="hero">

        <div className="hero-content">

          <p className="hero-label">
            COMPUTER ENGINEERING STUDENT
          </p>

          <h1>
            Hello, I'm <span>{name}</span>
          </h1>

          <h2>
            {title}
          </h2>

          <p className="hero-description">
            I build modern, responsive and user-focused web
            applications while continuously exploring new technologies.
          </p>

          <div className="hero-buttons">
            <a href="#about" className="primary-button">
              Explore My Portfolio
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

        </div>

        <div className="hero-card">

          <div className="profile-circle">
            JS
          </div>

          <h3>{name}</h3>

          <p>{title}</p>

          <div className="hero-line"></div>

          <span>Web Development</span>
          <span>React Development</span>
          <span>Backend Development</span>

        </div>

      </div>

    </header>
  );
}

export default Header;