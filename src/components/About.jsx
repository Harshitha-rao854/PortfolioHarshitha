import "./About.css";

export default function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        <div className="about-image">
          <img src="/profile.png" alt="Harshitha" />
        </div>

        <div className="about-content">

          <h4>ABOUT ME</h4>

          <h2>
            Frontend Developer 
            
          </h2>

          <p>
            Hello! I'm <strong>Harshitha</strong>, a passionate Frontend
            Developer who enjoys building beautiful, responsive, and
            user-friendly web applications. I specialize in creating
            interactive websites using React, JavaScript, HTML, CSS,
            and modern frontend technologies.
          </p>

          <p>
            I enjoy solving real-world problems through clean code and
            intuitive design. My goal is to create fast, accessible,
            and visually appealing digital experiences.
          </p>

          <div className="info">

            <div>
              <h5>Name</h5>
              <span>Harshitha</span>
            </div>

            <div>
              <h5>Email</h5>
              <span>20harshirao@email.com</span>
            </div>
            <div>
              <h5>Contact Number</h5>
              <span>8549034789</span>
            </div>

            <div>
              <h5>Location</h5>
              <span>India</span>
            </div>

           

          </div>

          <button>Download Resume</button>

        </div>

      </div>

    </section>
  );
}