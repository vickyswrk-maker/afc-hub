
export default function AboutPage() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#f5f9f9",
      color: "#102e3a",
      fontFamily: "Arial, sans-serif",
      padding: "60px 8%"
    }}>
      <a href="/" style={{ color: "#08a99e" }}>
        ← Back to AFC HUB
      </a>

      <p style={{
        color: "#08a99e",
        fontWeight: "bold",
        letterSpacing: "2px",
        marginTop: "50px"
      }}>
        ABOUT AFC HUB
      </p>

      <h1 style={{ fontSize: "42px" }}>
        Bringing the Global AFC Industry Together.
      </h1>

      <p style={{
        maxWidth: "800px",
        lineHeight: 1.9,
        color: "#637780"
      }}>
        AFC HUB is a global knowledge and professional platform dedicated
        to the Automatic Fare Collection industry. It brings together
        engineers, consultants, operators, manufacturers, technology
        providers, researchers and students to exchange knowledge,
        showcase innovation and build industry connections.
      </p>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        gap: "20px",
        marginTop: "45px"
      }}>
        {[
          ["Our Vision", "To build a connected global AFC ecosystem where knowledge, technology and experience move the industry forward."],
          ["Our Mission", "To make AFC knowledge accessible, encourage collaboration and create opportunities for professionals and organisations."],
          ["Our Community", "To connect people across metro rail, public transport, ticketing, payments and related technology industries."],
          ["Our Approach", "An open platform for knowledge sharing, innovation, product discovery and professional services."]
        ].map(([title, description]) => (
          <article key={title} style={{
            background: "white",
            border: "1px solid #e2ebeb",
            borderRadius: "12px",
            padding: "25px"
          }}>
            <h2 style={{ fontSize: "20px" }}>{title}</h2>
            <p style={{
              color: "#637780",
              fontSize: "14px",
              lineHeight: 1.8
            }}>
              {description}
            </p>
          </article>
        ))}
      </section>

      <section style={{
        background: "white",
        border: "1px solid #e2ebeb",
        borderRadius: "14px",
        padding: "30px",
        marginTop: "40px"
      }}>
        <h2>Who can participate?</h2>
        <ul style={{
          color: "#637780",
          lineHeight: 2
        }}>
          <li>AFC and metro rail professionals</li>
          <li>System integrators and consultants</li>
          <li>Equipment manufacturers and technology providers</li>
          <li>Transport operators and project organisations</li>
          <li>Researchers, students and technology innovators</li>
        </ul>
      </section>

      <section style={{
        background: "white",
        border: "1px solid #e2ebeb",
        borderRadius: "14px",
        padding: "30px",
        marginTop: "25px"
      }}>
        <h2>Our platform model</h2>
        <p style={{ color: "#637780", lineHeight: 1.8 }}>
          AFC HUB follows a free knowledge-sharing model supported by
          paid professional services and future industry opportunities.
          Our goal is to create value for both individuals and organisations.
        </p>
      </section>
    </main>
  );
}


