
export default function ServicesPage() {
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
        AFC PROFESSIONAL SERVICES
      </p>

      <h1 style={{ fontSize: "42px" }}>
        Expertise That Moves AFC Forward.
      </h1>

      <p style={{
        maxWidth: "750px",
        lineHeight: 1.8,
        color: "#637780"
      }}>
        Discover specialist services from AFC engineers, consultants,
        technology experts and organisations. Connect with professionals
        who can support your project at every stage.
      </p>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        gap: "20px",
        marginTop: "45px"
      }}>
        {[
          ["AFC Consultancy", "System advisory, technical reviews, specifications and project consultancy."],
          ["System Integration", "AFC integration, interface coordination and multi-vendor system support."],
          ["Testing & Commissioning", "FAT, SAT, IAT, UAT, trial operations and commissioning support."],
          ["Operations & Maintenance", "AFC operational support, maintenance planning, audits and performance improvement."],
          ["Project Management", "Project coordination, technical supervision, progress monitoring and delivery support."],
          ["Training & Knowledge", "Technical training, workshops, professional development and knowledge sessions."]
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

      <section style={{
        background: "white",
        border: "1px solid #e2ebeb",
        borderRadius: "14px",
        padding: "30px",
        marginTop: "45px"
      }}>
        <h2>Offer your professional services through AFC HUB.</h2>
        <p style={{ color: "#637780", lineHeight: 1.7 }}>
          Experts, independent consultants and specialist organisations
          can introduce their capabilities, experience and service offerings
          to the global AFC industry.
        </p>
        <p style={{ color: "#08a99e", fontWeight: "bold" }}>
          Professional service registration — Coming Soon
        </p>
      </section>
    </main>
  );
}


