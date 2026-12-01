const services = [
  {
    number: "01",
    title: "AFC Consultancy",
    description:
      "Technical advisory, system requirements, design reviews, specifications and AFC project consultancy.",
    tags: ["Technical Advisory", "System Review"],
  },
  {
    number: "02",
    title: "System Integration",
    description:
      "AFC system integration, interface coordination, multi-vendor management and subsystem integration.",
    tags: ["Integration", "Interfaces"],
  },
  {
    number: "03",
    title: "Testing & Commissioning",
    description:
      "FAT, SAT, IAT, UAT, integrated testing, trial operations and commissioning support.",
    tags: ["FAT", "SAT", "IAT", "UAT"],
  },
  {
    number: "04",
    title: "Operations & Maintenance",
    description:
      "Operational readiness, maintenance planning, system audits, reliability improvement and O&M support.",
    tags: ["O&M", "Reliability"],
  },
  {
    number: "05",
    title: "Project Management",
    description:
      "Technical supervision, project coordination, progress reviews, delivery monitoring and implementation support.",
    tags: ["Coordination", "Supervision"],
  },
  {
    number: "06",
    title: "Training & Knowledge",
    description:
      "AFC technical training, workshops, knowledge-sharing sessions and professional development.",
    tags: ["Training", "Workshops"],
  },
  {
    number: "07",
    title: "Ticketing & Payment Consultancy",
    description:
      "NCMC, EMV, QR ticketing, mobile ticketing, fare media and digital payment integration advisory.",
    tags: ["NCMC", "EMV", "QR"],
  },
  {
    number: "08",
    title: "Technical Documentation & Audits",
    description:
      "Technical document reviews, compliance assessments, test procedures, system audits and project evaluations.",
    tags: ["Documentation", "Audits"],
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
            AFC HUB · PROFESSIONAL SERVICES
          </p>

          <h1 style={{
            fontSize: "clamp(36px, 6vw, 58px)",
            lineHeight: 1.12,
            maxWidth: "800px",
            margin: "20px 0"
          }}>
            Expertise That Moves AFC Forward.
          </h1>

          <p style={{
            color: "#d1e5e6",
            fontSize: "17px",
            lineHeight: 1.8,
            maxWidth: "730px"
          }}>
            Connect with experienced AFC professionals, independent
            consultants and specialist organisations for technical
            advisory, project support and system implementation.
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
              Connect with Professionals →
            </a>

            <a href="/knowledge" style={{
              border: "1px solid #8bb9bd",
              color: "white",
              padding: "14px 23px",
              borderRadius: "8px",
              textDecoration: "none"
            }}>
              Explore AFC Knowledge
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
            OUR SERVICE AREAS
          </p>

          <h2 style={{ fontSize: "32px", marginBottom: "12px" }}>
            Professional AFC Services
          </h2>

          <p style={{
            color: "#647a80",
            lineHeight: 1.8,
            maxWidth: "760px"
          }}>
            Support for metro rail, railway, bus transport and
            integrated mobility projects across the complete
            AFC system lifecycle.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            marginTop: "30px"
          }}>
            {services.map((service) => (
              <article key={service.number} style={{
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
                  {service.number} / SERVICE
                </p>

                <h3 style={{
                  fontSize: "21px",
                  margin: "15px 0 10px"
                }}>
                  {service.title}
                </h3>

                <p style={{
                  color: "#647a80",
                  fontSize: "14px",
                  lineHeight: 1.8
                }}>
                  {service.description}
                </p>

                <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "18px"
                }}>
                  {service.tags.map((tag) => (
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
            FOR AFC PROFESSIONALS & CONSULTANTS
          </p>

          <h2 style={{ fontSize: "30px" }}>
            Share Your Expertise. Build Professional Connections.
          </h2>

          <p style={{
            color: "#647a80",
            lineHeight: 1.8,
            maxWidth: "780px"
          }}>
            Independent experts, consultants and specialist
            organisations can introduce their experience,
            technical capabilities and professional service
            offerings to the global AFC industry.
          </p>

          <div style={{
            background: "#edf7f6",
            borderRadius: "10px",
            padding: "18px",
            marginTop: "22px"
          }}>
            <strong style={{ color: "#087e77" }}>
              Professional registration and service listing — Coming Soon
            </strong>
            <p style={{
              color: "#647a80",
              fontSize: "14px",
              lineHeight: 1.7,
              marginBottom: 0
            }}>
              A dedicated registration and service enquiry facility
              will be introduced in a future development phase.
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
