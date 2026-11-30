
export default function KnowledgePage() {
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
        AFC KNOWLEDGE HUB
      </p>

      <h1 style={{ fontSize: "42px" }}>
        Learn. Share. Grow.
      </h1>

      <p style={{
        maxWidth: "700px",
        lineHeight: 1.8,
        color: "#637780"
      }}>
        A global knowledge centre for Automatic Fare Collection
        professionals, engineers, operators, consultants and students.
      </p>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        gap: "20px",
        marginTop: "45px"
      }}>
        {[
          ["AFC Fundamentals", "Understand AFC architecture, components and system operations."],
          ["Ticketing Technologies", "Explore QR, EMV, NCMC, smart cards and mobile ticketing."],
          ["System Integration", "Learn about interfaces, communication, testing and integration."],
          ["Operations & Maintenance", "Share practical field experience and maintenance knowledge."],
          ["Testing & Commissioning", "Explore FAT, SAT, IAT, UAT and commissioning practices."],
          ["Industry Case Studies", "Learn from real-world metro and transport AFC projects."]
        ].map(([title, description]) => (
          <article key={title} style={{
            background: "white",
            border: "1px solid #e2ebeb",
            borderRadius: "12px",
            padding: "25px"
          }}>
            <h2 style={{ fontSize: "19px" }}>{title}</h2>
            <p style={{
              color: "#637780",
              fontSize: "14px",
              lineHeight: 1.7
            }}>
              {description}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}

