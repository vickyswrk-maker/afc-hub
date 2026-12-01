export default function KnowledgePage() {
  const topics = [
    {
      number: "01",
      title: "AFC Fundamentals",
      description:
        "Understand AFC architecture, system components, fare collection processes and basic concepts.",
      tags: ["Architecture", "Equipment", "Fundamentals"]
    },
    {
      number: "02",
      title: "Ticketing Technologies",
      description:
        "Explore QR ticketing, EMV, NCMC, smart cards, mobile ticketing and emerging fare media.",
      tags: ["QR", "EMV", "NCMC"]
    },
    {
      number: "03",
      title: "System Integration",
      description:
        "Learn about system interfaces, communication networks, backend systems and integration.",
      tags: ["Interfaces", "Networking", "Integration"]
    },
    {
      number: "04",
      title: "Operations & Maintenance",
      description:
        "Explore equipment operations, preventive maintenance, fault analysis and field practices.",
      tags: ["O&M", "Maintenance", "Field Experience"]
    },
    {
      number: "05",
      title: "Testing & Commissioning",
      description:
        "Understand FAT, SAT, IAT, UAT, system validation and commissioning activities.",
      tags: ["FAT", "SAT", "Commissioning"]
    },
    {
      number: "06",
      title: "Industry Case Studies",
      description:
        "Discover project experiences, implementation approaches and lessons from AFC projects.",
      tags: ["Metro Projects", "Experience", "Case Studies"]
    },
    {
      number: "07",
      title: "Standards & Specifications",
      description:
        "Explore technical standards, specifications, protocols and industry reference material.",
      tags: ["Standards", "Protocols", "Specifications"]
    },
    {
      number: "08",
      title: "Emerging Technologies",
      description:
        "Discover innovations such as UWB, account-based ticketing, AI and touchless travel.",
      tags: ["Innovation", "AI", "Future AFC"]
    }
  ];

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f5f9f9",
      color: "#102e3a",
      fontFamily: "Arial, sans-serif",
      padding: "35px 8% 70px"
    }}>

      <a href="/" style={{
        color: "#08a99e",
        textDecoration: "none",
        fontWeight: "bold"
      }}>
        ← Back to AFC HUB
      </a>

      <section style={{
        padding: "65px 0 45px",
        maxWidth: "850px"
      }}>
        <p style={{
          color: "#08a99e",
          fontWeight: "bold",
          letterSpacing: "2px",
          fontSize: "13px"
        }}>
          AFC HUB · KNOWLEDGE CENTRE
        </p>

        <h1 style={{
          fontSize: "clamp(36px, 5vw, 54px)",
          lineHeight: 1.15,
          margin: "18px 0"
        }}>
          Knowledge That Connects the AFC World.
        </h1>

        <p style={{
          maxWidth: "740px",
          lineHeight: 1.9,
          color: "#637780",
          fontSize: "17px"
        }}>
          Explore Automatic Fare Collection technologies, technical
          concepts, project experiences and industry knowledge.
          Learn from the community and contribute your own experience
          to the global AFC ecosystem.
        </p>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginTop: "28px"
        }}>
          <a href="#knowledge-topics" style={{
            background: "#08a99e",
            color: "white",
            padding: "13px 22px",
            borderRadius: "7px",
            textDecoration: "none",
            fontWeight: "bold"
          }}>
            Explore Knowledge
          </a>

          <a href="/community" style={{
            background: "white",
            color: "#087f79",
            padding: "13px 22px",
            border: "1px solid #cfe3e1",
            borderRadius: "7px",
            textDecoration: "none",
            fontWeight: "bold"
          }}>
            Share Your Knowledge
          </a>
        </div>
      </section>

      <section id="knowledge-topics">
        <div style={{ marginBottom: "25px" }}>
          <p style={{
            color: "#08a99e",
            fontWeight: "bold",
            letterSpacing: "1.5px",
            fontSize: "12px"
          }}>
            EXPLORE THE AFC ECOSYSTEM
          </p>

          <h2 style={{
            fontSize: "29px",
            margin: "10px 0"
          }}>
            Knowledge Categories
          </h2>

          <p style={{
            color: "#637780",
            lineHeight: 1.7
          }}>
            Explore key areas of Automatic Fare Collection and
            urban transport technology.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "20px"
        }}>
          {topics.map((topic) => (
            <article key={topic.number} style={{
              background: "white",
              border: "1px solid #e2ebeb",
              borderRadius: "12px",
              padding: "25px",
              transition: "transform 0.2s"
            }}>
              <p style={{
                color: "#08a99e",
                fontWeight: "bold",
                fontSize: "13px",
                letterSpacing: "1px"
              }}>
                KNOWLEDGE AREA {topic.number}
              </p>

              <h3 style={{
                fontSize: "20px",
                margin: "15px 0 10px"
              }}>
                {topic.title}
              </h3>

              <p style={{
                color: "#637780",
                fontSize: "14px",
                lineHeight: 1.8,
                minHeight: "75px"
              }}>
                {topic.description}
              </p>

              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "7px",
                marginTop: "18px"
              }}>
                {topic.tags.map((tag) => (
                  <span key={tag} style={{
                    background: "#edf7f6",
                    color: "#087f79",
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
        marginTop: "55px",
        padding: "35px",
        background: "#103b46",
        borderRadius: "14px",
        color: "white"
      }}>
        <p style={{
          color: "#51d2c7",
          fontWeight: "bold",
          letterSpacing: "1.5px",
          fontSize: "12px"
        }}>
          KNOWLEDGE SHARING
        </p>

        <h2 style={{
          fontSize: "28px",
          margin: "12px 0"
        }}>
          Your Experience Can Help the AFC Community.
        </h2>

        <p style={{
          color: "#d0e1e2",
          lineHeight: 1.8,
          maxWidth: "700px"
        }}>
          Have technical knowledge, project experience, research,
          tutorials or an interesting AFC idea? Share it with
          professionals and learners around the world.
        </p>

        <a href="/community" style={{
          display: "inline-block",
          marginTop: "18px",
          background: "#51d2c7",
          color: "#103b46",
          padding: "13px 22px",
          borderRadius: "7px",
          textDecoration: "none",
          fontWeight: "bold"
        }}>
          Join the AFC Community →
        </a>
      </section>

      <footer style={{
        marginTop: "55px",
        paddingTop: "20px",
        borderTop: "1px solid #dce8e8",
        color: "#819399",
        fontSize: "13px"
      }}>
        AFC HUB · Connecting Knowledge Across the Global AFC Industry
      </footer>

    </main>
  );
}
