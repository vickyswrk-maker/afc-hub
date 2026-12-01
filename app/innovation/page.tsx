
const innovationAreas = [
  {
    number: "01",
    title: "New Ideas",
    description:
      "Share original concepts and ideas that can improve Automatic Fare Collection systems.",
    tags: ["Concepts", "New Solutions"],
  },
  {
    number: "02",
    title: "Technology Innovations",
    description:
      "Explore AI, UWB, biometrics, contactless technology, cloud platforms and smart ticketing.",
    tags: ["AI", "UWB", "Contactless"],
  },
  {
    number: "03",
    title: "Field Experiences",
    description:
      "Share practical knowledge, implementation experiences and lessons from real AFC projects.",
    tags: ["Hands-on", "Project Experience"],
  },
  {
    number: "04",
    title: "Research & Development",
    description:
      "Showcase prototypes, experiments, proof-of-concept projects and technical research.",
    tags: ["R&D", "Prototypes"],
  },
  {
    number: "05",
    title: "Vendor Innovations",
    description:
      "Manufacturers and technology providers can introduce products, equipment and new capabilities.",
    tags: ["Products", "Manufacturers"],
  },
  {
    number: "06",
    title: "Future of AFC",
    description:
      "Explore next-generation fare collection, intelligent mobility and seamless passenger journeys.",
    tags: ["Future Technology", "Smart Mobility"],
  },
];

export default function InnovationPage() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#f4f8f8",
      color: "#12323b",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        maxWidth: "1180px",
        margin: "auto",
        padding: "30px 24px 80px"
      }}>
        <a href="/" style={{
          color: "#079e95",
          textDecoration: "none",
          fontWeight: "bold"
        }}>
          ← AFC HUB
        </a>

        <section style={{
          background: "#073b46",
          color: "white",
          borderRadius: "22px",
          padding: "65px 45px",
          marginTop: "28px"
        }}>
          <p style={{
            color: "#58d5c8",
            fontWeight: "bold",
            letterSpacing: "3px",
            fontSize: "13px"
          }}>
            AFC HUB · INNOVATION
          </p>

          <h1 style={{
            fontSize: "clamp(36px, 6vw, 58px)",
            lineHeight: 1.12,
            maxWidth: "750px",
            margin: "20px 0"
          }}>
            Ideas Today. Better AFC Tomorrow.
          </h1>

          <p style={{
            color: "#d1e5e6",
            fontSize: "17px",
            lineHeight: 1.8,
            maxWidth: "720px"
          }}>
            A global platform to discover, share and discuss innovations
            shaping the future of Automatic Fare Collection and smart mobility.
          </p>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "14px",
            marginTop: "30px"
          }}>
            <a href="/community" style={{
              background: "#4dd1c2",
              color: "#073b46",
              padding: "14px 23px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold"
            }}>
              Join the AFC Community →
            </a>

            <a href="/products" style={{
              border: "1px solid #8bb9bd",
              color: "white",
              padding: "14px 23px",
              borderRadius: "8px",
              textDecoration: "none"
            }}>
              Explore AFC Products
            </a>
          </div>
        </section>

        <section style={{ marginTop: "65px" }}>
          <p style={{
            color: "#079e95",
            fontWeight: "bold",
            letterSpacing: "2px",
            fontSize: "12px"
          }}>
            EXPLORE INNOVATION
          </p>

          <h2 style={{ fontSize: "32px", marginBottom: "12px" }}>
            What can you share?
          </h2>

          <p style={{
            color: "#647a80",
            lineHeight: 1.8,
            maxWidth: "720px"
          }}>
            Innovation can come from anywhere — an engineer, an operator,
            a researcher, a student, a manufacturer or a technology company.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            marginTop: "30px"
          }}>
            {innovationAreas.map((area) => (
              <article key={area.number} style={{
                background: "white",
                border: "1px solid #e0eaea",
                borderRadius: "14px",
                padding: "27px",
                minHeight: "205px"
              }}>
                <p style={{
                  color: "#079e95",
                  fontWeight: "bold",
                  fontSize: "13px"
                }}>
                  {area.number} / INNOVATION
                </p>

                <h3 style={{
                  fontSize: "21px",
                  margin: "15px 0 10px"
                }}>
                  {area.title}
                </h3>

                <p style={{
                  color: "#647a80",
                  fontSize: "14px",
                  lineHeight: 1.8
                }}>
                  {area.description}
                </p>

                <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "18px"
                }}>
                  {area.tags.map((tag) => (
                    <span key={tag} style={{
                      background: "#e9f7f5",
                      color: "#087e77",
                      borderRadius: "20px",
                      padding: "6px 10px",
                      fontSize: "11px",
                      fontWeight: "bold"
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section style={{
          marginTop: "65px",
          background: "white",
          border: "1px solid #e0eaea",
          borderRadius: "16px",
          padding: "35px"
        }}>
          <p style={{
            color: "#079e95",
            fontWeight: "bold",
            letterSpacing: "2px",
            fontSize: "12px"
          }}>
            CONTRIBUTE TO THE INDUSTRY
          </p>

          <h2 style={{ fontSize: "30px" }}>
            Have something innovative to share?
          </h2>

          <p style={{
            color: "#647a80",
            lineHeight: 1.8,
            maxWidth: "750px"
          }}>
            Whether you have a new AFC concept, practical project experience,
            a research proposal or a new product, your contribution can help
            the global AFC industry learn and grow.
          </p>

          <div style={{
            background: "#edf7f6",
            borderRadius: "10px",
            padding: "18px",
            marginTop: "22px"
          }}>
            <strong style={{ color: "#087e77" }}>
              Idea submission portal — Coming Soon
            </strong>
            <p style={{
              color: "#647a80",
              fontSize: "14px",
              lineHeight: 1.7,
              marginBottom: 0
            }}>
              A dedicated submission facility for individuals, professionals,
              vendors and manufacturers will be introduced in a future phase.
            </p>
          </div>
        </section>

        <footer style={{
          borderTop: "1px solid #dce7e7",
          marginTop: "65px",
          paddingTop: "25px",
          color: "#71858a",
          fontSize: "13px"
        }}>
          AFC HUB · Connecting the Global AFC Industry
        </footer>
      </div>
    </main>
  );
}
