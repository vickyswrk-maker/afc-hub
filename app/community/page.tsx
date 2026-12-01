
export default function CommunityPage() {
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
        AFC GLOBAL COMMUNITY
      </p>

      <h1 style={{ fontSize: "42px" }}>
        Connect. Discuss. Collaborate.
      </h1>

      <p style={{
        maxWidth: "750px",
        lineHeight: 1.8,
        color: "#637780"
      }}>
        Connect with people working across the Automatic Fare Collection
        industry. Exchange knowledge, discuss technical challenges,
        share project experiences and build professional connections.
      </p>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        gap: "20px",
        marginTop: "45px"
      }}>
        {[
          ["Technical Discussions", "Discuss AFC architecture, equipment, integrations, ticketing and system operations."],
          ["Ask the Community", "Ask questions and learn from the experience of AFC professionals worldwide."],
          ["Project Experiences", "Share lessons, commissioning experiences and practical solutions from projects."],
          ["Professional Networking", "Connect with engineers, consultants, operators, researchers and industry experts."],
          ["Industry Opportunities", "Discover professional opportunities, collaborations and industry updates."],
          ["Events & Knowledge Sharing", "Share webinars, technical sessions, conferences and learning resources."]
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
        <h2>Be part of the AFC global community.</h2>
        <p style={{ color: "#637780", lineHeight: 1.7 }}>
          Share your experience, help others learn and contribute to the
          growth of the global AFC industry.
        </p>
        <p style={{ color: "#08a99e", fontWeight: "bold" }}>
          Community registration and discussions — Coming Soon
        </p>
      </section>
    </main>
  );
}



