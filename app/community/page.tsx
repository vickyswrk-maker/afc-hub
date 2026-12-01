
export default function CommunityPage() {
  const sections = [
    {
      number: "01",
      title: "Share an Idea",
      description:
        "Present new AFC concepts, innovative solutions, future technologies and ideas that can improve fare collection systems.",
      tags: ["Innovation", "New Concepts", "Ideas"]
    },
    {
      number: "02",
      title: "Share Field Experience",
      description:
        "Share practical engineering knowledge, installation experiences, commissioning lessons and real project insights.",
      tags: ["Site Experience", "Engineering", "Projects"]
    },
    {
      number: "03",
      title: "Technical Discussions",
      description:
        "Discuss AFC architecture, equipment, system integration, ticketing technologies, operations and technical challenges.",
      tags: ["Discussion", "Questions", "Knowledge"]
    },
    {
      number: "04",
      title: "Vendor & Manufacturer Corner",
      description:
        "Introduce AFC products, explain equipment capabilities, showcase new technologies and share technical product information.",
      tags: ["Products", "Manufacturers", "Technology"]
    },
    {
      number: "05",
      title: "Research & Articles",
      description:
        "Publish technical articles, research, tutorials, industry observations and knowledge resources for the AFC community.",
      tags: ["Research", "Articles", "Learning"]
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

      {/* HERO SECTION */}
      <section style={{
        maxWidth: "850px",
        padding: "65px 0 50px"
      }}>
        <p style={{
          color: "#08a99e",
          fontWeight: "bold",
          letterSpacing: "2px",
          fontSize: "13px"
        }}>
          AFC HUB · GLOBAL COMMUNITY
        </p>

        <h1 style={{
          fontSize: "clamp(36px, 5vw, 54px)",
          lineHeight: 1.15,
          margin: "18px 0"
        }}>
          Connect. Share. Innovate. Together.
        </h1>

        <p style={{
          maxWidth: "750px",
          color: "#637780",
          fontSize: "17px",
          lineHeight: 1.9
        }}>
          A global meeting place for the Automatic Fare Collection
          industry. Connect with professionals, exchange practical
          experience, introduce innovations and contribute to the
          future of AFC.
        </p>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginTop: "28px"
        }}>
          <a href="#contribute" style={{
            background: "#08a99e",
            color: "white",
            padding: "14px 23px",
            borderRadius: "7px",
            textDecoration: "none",
            fontWeight: "bold"
          }}>
            Explore Contribution Areas
          </a>

          <a href="/knowledge" style={{
            background: "white",
            color: "#087f79",
            padding: "14px 23px",
            border: "1px solid #cfe3e1",
            borderRadius: "7px",
            textDecoration: "none",
            fontWeight: "bold"
          }}>
            Explore AFC Knowledge
          </a>
        </div>
      </section>

      {/* COMMUNITY AUDIENCE */}
      <section style={{
        background: "#103b46",
        color: "white",
        borderRadius: "14px",
        padding: "30px",
        marginBottom: "55px"
      }}>
        <p style={{
          color: "#51d2c7",
          fontSize: "12px",
          fontWeight: "bold",
          letterSpacing: "1.5px"
        }}>
          ONE GLOBAL AFC NETWORK
        </p>

        <h2 style={{
          fontSize: "25px",
          margin: "12px 0"
        }}>
          Everyone Has Something to Contribute.
        </h2>

        <p style={{
          color: "#d0e1e2",
          lineHeight: 1.8,
          margin: 0
        }}>
          AFC engineers · Metro operators · Consultants ·
          System integrators · Vendors · Manufacturers ·
          Researchers · Students · Technology enthusiasts
        </p>
      </section>

      {/* CONTRIBUTION AREAS */}
      <section id="contribute">
        <p style={{
          color: "#08a99e",
          fontWeight: "bold",
          letterSpacing: "1.5px",
          fontSize: "12px"
        }}>
          PARTICIPATE AND CONTRIBUTE
        </p>

        <h2 style={{
          fontSize: "30px",
          margin: "10px 0"
        }}>
          Explore Community Areas
        </h2>

        <p style={{
          color: "#637780",
          lineHeight: 1.8,
          maxWidth: "700px",
          marginBottom: "28px"
        }}>
          Choose an area where you can share your knowledge,
          experience, research or technology.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}>
          {sections.map((section) => (
            <article key={section.number} style={{
              background: "white",
              border: "1px solid #e2ebeb",
              borderRadius: "12px",
              padding: "25px"
            }}>
              <p style={{
                color: "#08a99e",
                fontSize: "13px",
                fontWeight: "bold",
                letterSpacing: "1px"
              }}>
                COMMUNITY AREA {section.number}
              </p>

              <h3 style={{
                fontSize: "20px",
                margin: "15px 0 10px"
              }}>
                {section.title}
              </h3>

              <p style={{
                color: "#637780",
                fontSize: "14px",
                lineHeight: 1.8,
                minHeight: "100px"
              }}>
                {section.description}
              </p>

              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "7px",
                marginTop: "15px"
              }}>
                {section.tags.map((tag) => (
                  <span key={tag} style={{
                    background: "#edf7f6",
                    color: "#087f79",
                    padding: "6px 10px",
                    borderRadius: "20px",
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

      {/* HOW COMMUNITY WORKS */}
      <section style={{
        marginTop: "55px"
      }}>
        <p style={{
          color: "#08a99e",
          fontWeight: "bold",
          letterSpacing: "1.5px",
          fontSize: "12px"
        }}>
          BUILT ON COLLABORATION
        </p>

        <h2 style={{
          fontSize: "29px",
          margin: "10px 0 25px"
        }}>
          How the Community Creates Value
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px"
        }}>
          {[
            ["01", "Share", "Contribute your ideas, experience and technical knowledge."],
            ["02", "Discover", "Explore knowledge, products and new approaches from others."],
            ["03", "Connect", "Build professional connections across the AFC industry."],
            ["04", "Grow", "Learn together and help advance the global AFC ecosystem."]
          ].map(([number, title, description]) => (
            <div key={number} style={{
              background: "white",
              border: "1px solid #e2ebeb",
              borderRadius: "10px",
              padding: "22px"
            }}>
              <p style={{
                color: "#08a99e",
                fontWeight: "bold"
              }}>
                {number}
              </p>

              <h3 style={{ margin: "8px 0" }}>{title}</h3>

              <p style={{
                color: "#637780",
                fontSize: "14px",
                lineHeight: 1.7
              }}>
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section style={{
        marginTop: "55px",
        background: "#e5f4f2",
        border: "1px solid #cfe7e3",
        borderRadius: "14px",
        padding: "35px"
      }}>
        <h2 style={{
          fontSize: "27px",
          marginTop: 0
        }}>
          The Future of AFC Is a Shared Journey.
        </h2>

        <p style={{
          color: "#526b73",
          lineHeight: 1.8,
          maxWidth: "720px"
        }}>
          Whether you are sharing your first idea, presenting an
          innovative product or contributing years of field
          experience, your knowledge can make a difference.
          Be part of the global AFC community.
        </p>

        <p style={{
          color: "#087f79",
          fontWeight: "bold",
          marginBottom: 0
        }}>
          Community contribution and publishing features —
          Coming Soon
        </p>
      </section>

      <footer style={{
        marginTop: "55px",
        paddingTop: "20px",
        borderTop: "1px solid #dce8e8",
        color: "#819399",
        fontSize: "13px"
      }}>
        AFC HUB · Connecting People and Knowledge Across the Global AFC Industry
      </footer>

    </main>
  );
}
