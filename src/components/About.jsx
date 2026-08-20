function About({ name, description }) {
  return (
    <section className="section about-section" id="about">

      <div className="section-heading">

        <p className="section-label">
          ABOUT ME
        </p>

        <h2>
          A little about <span>myself</span>
        </h2>

      </div>

      <div className="about-content">

        <div className="about-text">

          <p className="about-intro">
            I'm <strong>{name}</strong>, a student who enjoys
            creating meaningful and practical software solutions.
          </p>

          <p>
            {description}
          </p>

          <p>
            My current interests include frontend development,
            backend technologies, databases and modern JavaScript
            frameworks. I believe that the best way to learn
            technology is by building real projects.
          </p>

        </div>

        <div className="about-info">

          <div className="info-card">
            <h3>Education</h3>
            <p>Computer Engineering</p>
          </div>

          <div className="info-card">
            <h3>Focus</h3>
            <p>Web Development</p>
          </div>

          <div className="info-card">
            <h3>Learning</h3>
            <p>Full Stack Development</p>
          </div>

          <div className="info-card">
            <h3>Location</h3>
            <p>India</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;