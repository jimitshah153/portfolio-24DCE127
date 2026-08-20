function Experience({ experiences }) {
  return (
    <section
      className="section experience-section"
      id="experience"
    >

      <div className="section-heading">

        <p className="section-label">
          EXPERIENCE
        </p>

        <h2>
          My learning <span>journey</span>
        </h2>

        <p>
          My academic and personal development journey through
          technology and software development.
        </p>

      </div>

      <div className="timeline">

        {experiences.map((experience, index) => (
          <div className="timeline-item" key={index}>

            <div className="timeline-marker"></div>

            <div className="timeline-content">

              <span className="timeline-year">
                {experience.year}
              </span>

              <h3>
                {experience.title}
              </h3>

              <h4>
                {experience.company}
              </h4>

              <p>
                {experience.description}
              </p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Experience;