
const learningAreas = [
  {
    number: "01",
    title: "AFC Learning Resources",
    description:
      "Understand Automatic Fare Collection fundamentals, system architecture, components and operational concepts.",
    tags: ["AFC Basics", "Fundamentals"],
  },
  {
    number: "02",
    title: "Technical Guides & Tutorials",
    description:
      "Learn how AFC equipment, software, interfaces and technologies work through practical explanations and tutorials.",
    tags: ["Guides", "Tutorials"],
  },
  {
    number: "03",
    title: "Industry Knowledge Sharing",
    description:
      "Learn from the practical experiences, technical insights and professional knowledge shared by the global AFC community.",
    tags: ["Experience", "Knowledge"],
  },
  {
    number: "04",
    title: "Standards & Specifications",
    description:
      "Explore AFC-related standards, technical specifications, protocols, interoperability and industry requirements.",
    tags: ["Standards", "Protocols"],
  },
  {
    number: "05",
    title: "Case Studies & Project Insights",
    description:
      "Understand real-world AFC implementations, project challenges, integration approaches and lessons learned.",
    tags: ["Case Studies", "Projects"],
  },
  {
    number: "06",
    title: "Professional Development",
    description:
      "Expand technical knowledge through learning sessions, webinars, discussions and professional development content.",
    tags: ["Learning", "Webinars"],
  },
  {
    number: "07",
    title: "AFC System Understanding",
    description:
      "Explore AG, TVM, TOM, CCU, SCU, validators, networking, fare media and complete AFC system operations.",
    tags: ["Equipment", "Systems"],
  },
  {
    number: "08",
    title: "Research & Technical Articles",
    description:
      "Read and share technical articles, research papers, technology comparisons and industry observations.",
    tags: ["Research", "Articles"],
  },
];

export default function ServicesPage() {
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
            AFC HUB · LEARNING & RESOURCES
          </p>

          <h1 style={{
            fontSize: "clamp(36px, 6vw, 58px)",
            lineHeight: 1.12,
            maxWidth: "800px",
            margin: "20px 0"
          }}>
            Learn. Share. Grow Together.
          </h1>

          <p style={{
            color: "#d1e5e6",
            fontSize: "17px",
            lineHeight: 1.8,
            maxWidth: "730px"
          }}>
            A knowledge-sharing and learning space for everyone
            interested in Automatic Fare Collection. Explore
            technical resources, learn from industry experience
            and expand your AFC knowledge.
          </p>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "14px",
            marginTop: "30px"
          }}>
            <a href="/knowledge" style={{
              background: "#4dd1c2",
              color: "#073b46",
              padding: "14px 23px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold"
            }}>
              Explore Knowledge →
            </a>

            <a href="/community" style={{
              border: "1px solid #8bb9bd",
              color: "white",
              padding: "14px 23px",
              borderRadius: "8px",
              textDecoration: "none"
            }}>
              Join the Community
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
            LEARNING CATEGORIES
          </p>

          <h2 style={{ fontSize: "32px", marginBottom: "12px" }}>
            Explore. Understand. Learn.
          </h2>

          <p style={{
            color: "#647a80",
            lineHeight: 1.8,
            maxWidth: "760px"
          }}>
            Discover learning materials and technical knowledge
            covering different aspects of Automatic Fare Collection
            and intelligent transport systems.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            marginTop: "30px"
          }}>
            {learningAreas.map((area) => (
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
                  {area.number} / LEARNING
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
            KNOWLEDGE BELONGS TO EVERYONE
          </p>

          <h2 style={{ fontSize: "30px" }}>
            Have Knowledge or Experience to Share?
          </h2>

          <p style={{
            color: "#647a80",
            lineHeight: 1.8,
            maxWidth: "780px"
          }}>
            AFC professionals, engineers, operators, students,
            researchers, vendors and manufacturers are welcome
            to contribute technical knowledge, tutorials,
            articles and practical experiences.
          </p>

          <div style={{
            background: "#edf7f6",
            borderRadius: "10px",
            padding: "18px",
            marginTop: "22px"
          }}>
            <strong style={{ color: "#087e77" }}>
              Learning resources and knowledge contributions
            </strong>
            <p style={{
              color: "#647a80",
              fontSize: "14px",
              lineHeight: 1.7,
              marginBottom: 0
            }}>
              Dedicated facilities for publishing and discovering
              learning content will be developed in future phases.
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
