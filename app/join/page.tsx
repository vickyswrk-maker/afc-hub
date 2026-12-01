import {
  TrainFront,
  ArrowLeft,
  Users,
  Globe2,
  Mail,
  User,
  Building2,
  ArrowRight
} from "lucide-react";

export default function JoinPage() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#f5f9f9",
      color: "#102e3a",
      fontFamily: "Arial, sans-serif",
      padding: "35px 8% 60px"
    }}>

      <a href="/" style={{
        color: "#08a99e",
        textDecoration: "none",
        fontWeight: "bold"
      }}>
        <ArrowLeft size={16} style={{ verticalAlign: "middle" }} />
        {" "}Back to AFC HUB
      </a>

      <section style={{
        maxWidth: "760px",
        margin: "55px auto 0",
        textAlign: "center"
      }}>
        <div style={{
          width: "65px",
          height: "65px",
          background: "#dff3f0",
          borderRadius: "16px",
          display: "grid",
          placeItems: "center",
          margin: "0 auto 20px",
          color: "#087f79"
        }}>
          <Users size={32} />
        </div>

        <p style={{
          color: "#08a99e",
          fontWeight: "bold",
          letterSpacing: "2px",
          fontSize: "13px"
        }}>
          AFC HUB · GLOBAL COMMUNITY
        </p>

        <h1 style={{
          fontSize: "clamp(34px, 5vw, 48px)",
          margin: "15px 0"
        }}>
          Become Part of the AFC World.
        </h1>

        <p style={{
          color: "#637780",
          lineHeight: 1.8,
          fontSize: "16px"
        }}>
          Connect with professionals, share your knowledge,
          discover innovations and contribute to the global
          Automatic Fare Collection community.
        </p>
      </section>

      <section style={{
        maxWidth: "720px",
        background: "white",
        border: "1px solid #e2ebeb",
        borderRadius: "16px",
        padding: "32px",
        margin: "40px auto"
      }}>
        <h2 style={{ fontSize: "25px", marginTop: 0 }}>
          Community Registration
        </h2>

        <p style={{
          color: "#637780",
          fontSize: "14px",
          lineHeight: 1.7
        }}>
          Tell us a little about yourself and your connection
          with the AFC industry.
        </p>

        <form onSubmit={(event) => event.preventDefault()}>

          <label style={labelStyle}>Full Name *</label>
          <input required type="text" placeholder="Enter your full name" style={inputStyle} />

          <label style={labelStyle}>Email Address *</label>
          <input required type="email" placeholder="Enter your email address" style={inputStyle} />

          <label style={labelStyle}>Country *</label>
          <input required type="text" placeholder="Enter your country" style={inputStyle} />

          <label style={labelStyle}>Professional Role *</label>
          <select required defaultValue="" style={inputStyle}>
            <option value="" disabled>Select your role</option>
            <option>AFC Engineer</option>
            <option>Metro / Transport Operator</option>
            <option>Consultant</option>
            <option>System Integrator</option>
            <option>Manufacturer</option>
            <option>Vendor / Supplier</option>
            <option>Researcher / Academic</option>
            <option>Student</option>
            <option>Other</option>
          </select>

          <label style={labelStyle}>Organisation</label>
          <input type="text" placeholder="Company, organisation or institution (optional)" style={inputStyle} />

          <label style={labelStyle}>Areas of Interest</label>
          <select defaultValue="" style={inputStyle}>
            <option value="" disabled>Select your main interest</option>
            <option>AFC Knowledge & Learning</option>
            <option>Ideas & Innovation</option>
            <option>Technical Discussions</option>
            <option>Products & Technologies</option>
            <option>Field Experience</option>
            <option>Research & Articles</option>
            <option>Multiple Areas</option>
          </select>

          <label style={{
            display: "flex",
            gap: "10px",
            alignItems: "flex-start",
            color: "#637780",
            fontSize: "13px",
            lineHeight: 1.6,
            margin: "24px 0"
          }}>
            <input type="checkbox" required style={{ marginTop: "3px" }} />
            I agree to participate respectfully and share
            information that I am authorised to disclose.
          </label>

          <button type="submit" style={{
            width: "100%",
            background: "#08a99e",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "16px",
            fontSize: "15px",
            fontWeight: "bold",
            cursor: "pointer"
          }}>
            Submit Registration <ArrowRight size={17} style={{ verticalAlign: "middle" }} />
          </button>

          <p style={{
            color: "#819399",
            fontSize: "12px",
            textAlign: "center",
            marginTop: "15px"
          }}>
            Registration submission will be enabled after
            the community database is connected.
          </p>
        </form>
      </section>

      <section style={{
        maxWidth: "720px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "15px"
      }}>
        <div style={infoStyle}>
          <Globe2 color="#08a99e" />
          <strong>Global Network</strong>
          <span>Connect across countries and continents.</span>
        </div>

        <div style={infoStyle}>
          <Mail color="#08a99e" />
          <strong>Knowledge Sharing</strong>
          <span>Learn and exchange industry experience.</span>
        </div>

        <div style={infoStyle}>
          <Building2 color="#08a99e" />
          <strong>Industry Collaboration</strong>
          <span>Discover people, products and ideas.</span>
        </div>
      </section>

      <footer style={{
        maxWidth: "720px",
        margin: "50px auto 0",
        paddingTop: "20px",
        borderTop: "1px solid #dce8e8",
        color: "#819399",
        fontSize: "13px",
        textAlign: "center"
      }}>
        AFC HUB · Connecting the Global AFC Industry
        <br />
        Website Version 1.0 | Join Community
      </footer>
    </main>
  );
}

const labelStyle = {
  display: "block",
  fontWeight: "bold" as const,
  fontSize: "13px",
  marginTop: "20px",
  marginBottom: "8px"
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box" as const,
  padding: "13px",
  border: "1px solid #dce8e8",
  borderRadius: "7px",
  fontSize: "14px",
  background: "white",
  color: "#102e3a"
};

const infoStyle = {
  background: "white",
  border: "1px solid #e2ebeb",
  borderRadius: "10px",
  padding: "20px",
  display: "flex",
  flexDirection: "column" as const,
  gap: "10px",
  fontSize: "14px"
};

