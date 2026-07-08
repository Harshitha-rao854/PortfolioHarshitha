
import "./Education.css";

export default function Education() {
  return (
    <section className="education" id="education">
      <h1>Education</h1>

      <div className="timeline">

        <div className="card">
          <h2>Master of Computer Application</h2>
          <h3>BMS institute of Technology and Management</h3>
          <p>2025 - 2027</p>
          <span>CGPA : 9.15</span>
        </div>

        <div className="card">
          <h2>B.Sc</h2>
          <h3>SDM College, Ujire</h3>
          <p>2022 - 2025</p>
          <span>CGPA : 9.27</span>
        </div>

        <div className="card">
          <h2>PUC</h2>
          <h3>Sri Ramakunjeshwara PU college,Ramakunja</h3>
          <p>2020 - 2022</p>
          <span>88%</span>
        </div>

      </div>
    </section>
  );
}