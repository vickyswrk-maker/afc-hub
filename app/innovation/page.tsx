
export default function InnovationPage() {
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
        AFC INNOVATION HUB
      </p>

      <h1 style={{ fontSize: "42px" }}>
        Ideas. Innovation. The Future.
      </h1>

      <p style={{
        maxWidth: "750px",
        lineHeight: 1.8,
        color: "#637780"
      }}>
        A global space for AFC professionals, engineers, researchers,
        vendors and manufacturers to introduce new ideas, share practical
        experiences and explore the future of fare collection.
      </p>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        gap: "20px",
        marginTop: "45px"
      }}>
        {[
          ["New Ideas", "Share concepts and fresh ideas that could improve AFC systems."],
          ["Technology Innovations", "Explore emerging technologies, automation, AI, UWB and contactless solutions."],
          ["Field Experiences", "Share practical lessons, challenges and solutions from real AFC projects."],
          ["Research & Development", "Present prototypes, experiments, research and proof-of-concept projects."],
          ["Vendor Innovations", "Introduce new products, equipment, technologies and technical capabilities."],
          ["Future of AFC", "Discuss next-generation ticketing, passenger journeys and intelligent transport."]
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
        background: "#ffffff",
        border: "1px solid #e2ebeb",
        borderRadius: "14px",
        padding: "30px",
        marginTop: "45px"
      }}>
        <h2>Have an idea to share?</h2>
        <p style={{ color: "#637780", lineHeight: 1.7 }}>
          AFC HUB welcomes ideas from professionals, students, technology
          innovators, vendors and manufacturers worldwide.
        </p>
        <p style={{ color: "#08a99e", fontWeight: "bold" }}>
          Idea submission facility — Coming Soon
        </p>
      </section>
    </main>
  );
}
