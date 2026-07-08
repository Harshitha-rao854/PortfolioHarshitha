import "./Project.css";

export default function Project() {
  const projects = [
    {
      title: "Chatbot",
      desc: "An AI-powered chatbot that responds to user queries using web technologies and API."
    },
    {
      title: "TicketApp",
      desc: "A ticket booking and management application with user-friendly interface."
    },
    {
      title: "IssueTracker",
      desc: "A web application to create, track, and manage project issues with status updates."
    },
  ];

  return (
    <section className="projects" id="projects">

      <h1>Projects</h1>

      <div className="project-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>
            <h2>{project.title}</h2>
            <p>{project.desc}</p>

            <button>View Project</button>
          </div>

        ))}

      </div>

    </section>
  );
}