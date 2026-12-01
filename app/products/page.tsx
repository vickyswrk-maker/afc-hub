
export default function ProductsPage() {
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
        AFC PRODUCTS & SOLUTIONS
      </p>

      <h1 style={{ fontSize: "42px" }}>
        Discover AFC Technologies.
      </h1>

      <p style={{
        maxWidth: "750px",
        lineHeight: 1.8,
        color: "#637780"
      }}>
        Explore products, equipment and solutions from AFC manufacturers,
        technology providers and industry suppliers around the world.
        Discover what is available and connect with the companies behind it.
      </p>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        gap: "20px",
        marginTop: "45px"
      }}>
        {[
          ["AFC Gates & Validators", "Flap gates, tripod gates, swing gates, QR scanners and smart card readers."],
          ["Ticket Vending Systems", "TVMs, add-value machines, ticket office equipment and self-service kiosks."],
          ["Fare Media & Payment", "NCMC cards, EMV, QR tickets, mobile ticketing and payment technologies."],
          ["AFC Software & Platforms", "Central computer systems, station systems, ticketing applications and APIs."],
          ["Networking & Infrastructure", "Industrial switches, servers, storage, communication and cybersecurity solutions."],
          ["Emerging Technologies", "UWB, BLE, biometrics, AI, IoT and next-generation passenger solutions."]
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
        <h2>Are you an AFC manufacturer or technology provider?</h2>
        <p style={{ color: "#637780", lineHeight: 1.7 }}>
          Introduce your company, showcase your products, share technical
          specifications and connect with the global AFC industry.
        </p>
        <p style={{ color: "#08a99e", fontWeight: "bold" }}>
          Vendor product listing — Coming Soon
        </p>
      </section>
    </main>
  );
}

