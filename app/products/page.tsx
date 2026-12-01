
const productCategories = [
  {
    number: "01",
    title: "AFC Gates & Validators",
    description:
      "Explore flap gates, swing gates, tripod gates, QR scanners, smart card readers and access control equipment.",
    tags: ["AG", "QR Readers", "Card Readers"],
  },
  {
    number: "02",
    title: "Ticketing Machines",
    description:
      "Discover ticket vending machines, ticket office machines, add-value machines and self-service kiosks.",
    tags: ["TVM", "TOM", "AVM"],
  },
  {
    number: "03",
    title: "Fare Media & Payments",
    description:
      "Explore NCMC, EMV, contactless smart cards, QR tickets, mobile ticketing and digital payment solutions.",
    tags: ["NCMC", "EMV", "QR"],
  },
  {
    number: "04",
    title: "AFC Software & Platforms",
    description:
      "Discover central computer systems, station systems, ticketing applications, APIs and management platforms.",
    tags: ["CCU", "SCU", "APIs"],
  },
  {
    number: "05",
    title: "Networking & Infrastructure",
    description:
      "Explore servers, storage, industrial switches, network equipment, cybersecurity and communication systems.",
    tags: ["Servers", "LAN", "Cybersecurity"],
  },
  {
    number: "06",
    title: "Emerging Technologies",
    description:
      "Discover UWB, BLE, biometrics, artificial intelligence, IoT and next-generation passenger solutions.",
    tags: ["UWB", "AI", "IoT"],
  },
];

export default function ProductsPage() {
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
            AFC HUB · PRODUCTS & SOLUTIONS
          </p>

          <h1 style={{
            fontSize: "clamp(36px, 6vw, 58px)",
            lineHeight: 1.12,
            maxWidth: "750px",
            margin: "20px 0"
          }}>
            Discover Technologies Powering AFC.
          </h1>

          <p style={{
            color: "#d1e5e6",
            fontSize: "17px",
            lineHeight: 1.8,
            maxWidth: "720px"
          }}>
            A global directory of Automatic Fare Collection products,
            equipment, software and technology solutions. Discover
            manufacturers, compare capabilities and explore innovation.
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

            <a href="/innovation" style={{
              border: "1px solid #8bb9bd",
              color: "white",
              padding: "14px 23px",
              borderRadius: "8px",
              textDecoration: "none"
            }}>
              Explore Innovations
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
            PRODUCT DIRECTORY
          </p>

          <h2 style={{ fontSize: "32px", marginBottom: "12px" }}>
            Explore AFC Product Categories
          </h2>

          <p style={{
            color: "#647a80",
            lineHeight: 1.8,
            maxWidth: "750px"
          }}>
            Find equipment and solutions used across metro rail,
            railway, bus transport and integrated mobility systems.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            marginTop: "30px"
          }}>
            {productCategories.map((category) => (
              <article key={category.number} style={{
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
                  {category.number} / CATEGORY
                </p>

                <h3 style={{
                  fontSize: "21px",
                  margin: "15px 0 10px"
                }}>
                  {category.title}
                </h3>

                <p style={{
                  color: "#647a80",
                  fontSize: "14px",
                  lineHeight: 1.8
                }}>
                  {category.description}
                </p>

                <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "18px"
                }}>
                  {category.tags.map((tag) => (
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
            FOR MANUFACTURERS & TECHNOLOGY PROVIDERS
          </p>

          <h2 style={{ fontSize: "30px" }}>
            Showcase Your AFC Products to the World.
          </h2>

          <p style={{
            color: "#647a80",
            lineHeight: 1.8,
            maxWidth: "750px"
          }}>
            Introduce your company, publish product information,
            share technical specifications, upload brochures and
            present new technologies to the global AFC industry.
          </p>

          <div style={{
            background: "#edf7f6",
            borderRadius: "10px",
            padding: "18px",
            marginTop: "22px"
          }}>
            <strong style={{ color: "#087e77" }}>
              Vendor registration and product listing — Coming Soon
            </strong>
            <p style={{
              color: "#647a80",
              fontSize: "14px",
              lineHeight: 1.7,
              marginBottom: 0
            }}>
              A dedicated facility for manufacturers, suppliers
              and technology providers will be introduced in a
              future development phase.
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
