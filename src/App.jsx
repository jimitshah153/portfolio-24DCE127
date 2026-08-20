import "./App.css";

import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Footer from "./components/Footer";

function App() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB"
  ];

  const experiences = [
    {
      year: "2025 - Present",
      title: "Computer Engineering Student",
      company: "CHARUSAT University",
      description:
        "Developing strong foundations in programming, web development, databases, and modern software technologies."
    },
    {
      year: "2025",
      title: "Frontend Development",
      company: "Personal Projects",
      description:
        "Built responsive web interfaces using HTML, CSS, JavaScript and React with a focus on clean and reusable components."
    },
    {
      year: "2025",
      title: "Full Stack Projects",
      company: "Academic Projects",
      description:
        "Worked with Node.js, Express and MongoDB to understand backend development, REST APIs and database integration."
    }
  ];

  return (
    <div className="app">

      <Header
        name="Jimit Shah"
        title="Computer Engineering Student"
        themeColor="#6c63ff"
      />

      <main>

        <About
          name="Jimit Shah"
          description="I am a Computer Engineering student passionate about web development, software engineering and building modern digital experiences. I enjoy learning new technologies and transforming ideas into practical applications."
        />

        <Skills skillList={skills} />

        <Experience experiences={experiences} />

      </main>

      <Footer
        email="jimit@example.com"
        year="2026"
      />

    </div>
  );
}

export default App;