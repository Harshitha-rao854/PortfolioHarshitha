import "./Certificate.css";

export default function Certificate() {
  const certificates = [
    "React Development",
    "Data Analytics",
    "Frontend Web Development",
    
  ];

  return (
    <section className="certificate" id="certificates">

      <h1>Certificates</h1>

      <div className="certificate-grid">

        {certificates.map((certificate, index) => (

          <div className="certificate-card" key={index}>
            🏆 {certificate}
          </div>

        ))}

      </div>

    </section>
  );
}