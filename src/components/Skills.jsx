import "./Skills.css";

export default function Skills() {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React JS",
    "Bootstrap",
    "Tailwind CSS",
    "Git & GitHub",
    "Responsive Web Design",
    "REST API",
    "VS Code",
    "Data Analytics"
  ];

  return (
    <section className="skills" id="skills">
      <h1>My Skills</h1>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}