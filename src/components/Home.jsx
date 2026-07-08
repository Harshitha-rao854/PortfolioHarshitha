import "./Home.css";

export default function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <img
          src="/profile.png"
          alt="Profile"
          className="profile"
        />

        <h1>Harshitha</h1>
        
        <p className="subtitle">Frontend Developer | React Developer | UI Designer</p>

        <p className="description">
          Passionate Frontend Developer creating responsive,
          simple and interactive websites using React and
          modern web technologies.
        </p>

        <div className="buttons">
          <button className="btn">Download Resume</button>
          <a href="#contact">
            <button className="btn outline">Contact Me</button>
          </a>
        </div>
      </div>
    </section>
  );
}