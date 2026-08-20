function Skills({ skillList }) {
  return (
    <section className="section skills-section" id="skills">

      <div className="section-heading">

        <p className="section-label">
          MY SKILLS
        </p>

        <h2>
          Technologies I <span>work with</span>
        </h2>

        <p>
          A collection of technologies and tools I am currently
          learning and using in my projects.
        </p>

      </div>

      <div className="skills-grid">

        {skillList.map((skill, index) => (
          <div className="skill-card" key={skill}>

            <span className="skill-number">
              0{index + 1}
            </span>

            <h3>
              {skill}
            </h3>

            <div className="skill-line"></div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;