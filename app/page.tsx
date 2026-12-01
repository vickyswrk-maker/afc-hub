import {
  ArrowRight,
  Globe2,
  Lightbulb,
  BookOpen,
  Users,
  Building2,
  Radio,
  Cpu,
  TrainFront,
  Menu,
  Mail,
  LogIn,
  Handshake
} from "lucide-react";

const areas = [
  {
    icon: BookOpen,
    title: "AFC Knowledge",
    description: "Learn about AFC systems, standards, technologies, integration and operations.",
    link: "/knowledge"
  },
  {
    icon: Lightbulb,
    title: "Ideas & Innovation",
    description: "Share new concepts, practical ideas and hands-on industry experience.",
    link: "/innovation"
  },
  {
    icon: Building2,
    title: "Products & Solutions",
    description: "Discover equipment, products and technologies from manufacturers and vendors.",
    link: "/products"
  },
  {
    icon: Users,
    title: "Global Community",
    description: "Connect with AFC professionals, engineers, operators and industry experts.",
    link: "/community"
  },
  {
    icon: Cpu,
    title: "AFC Technology",
    description: "Explore smart ticketing, EMV, NCMC, QR, mobile ticketing, UWB and AI.",
    link: "/knowledge"
  },
  {
    icon: Radio,
    title: "Learning & Resources",
    description: "Explore technical guides, tutorials, research and industry learning resources.",
    link: "/services"
  }
];

export default function Home() {
  return (
    <main>
      <div className="topbar">
        <span><Globe2 size={15} /> Connecting the global AFC industry</span>
        <span>Knowledge · Innovation · Collaboration</span>
      </div>

      <header className="navbar">
        <a className="brand" href="/">
          <span className="brand-icon"><TrainFront size={25} /></span>
          <span>AFC <strong>HUB</strong><small>THE GLOBAL AFC COMMUNITY</small></span>
        </a>

        <nav className="navlinks">
          <a href="/">Home</a>
          <a href="/knowledge">Knowledge</a>
          <a href="/innovation">Innovation</a>
          <a href="/products">Products</a>
          <a href="/community">Community</a>
          <a href="/services">Learning & Resources</a>
          <a href="/about">About</a>
        </nav>

        <div className="nav-actions">
          <a className="login" href="/signin">
            <LogIn size={15} /> Sign In
          </a>
          <a className="join-button" href="/join">
            Join Community <ArrowRight size={16} />
          </a>
        </div>

        <button className="mobile-menu" aria-label="Menu">
          <Menu />
        </button>
      </header>

      <section className="hero" id="about">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="live-dot" /> A GLOBAL PLATFORM FOR AFC PROFESSIONALS
          </div>

          <h1>
            Connecting the world of <span>Automatic Fare Collection.</span>
          </h1>

          <p className="hero-description">
            One global destination to share knowledge, discover innovations,
            explore products and connect with the people shaping the future of AFC.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#explore">
              Explore AFC HUB <ArrowRight size={18} />
            </a>
            <a className="secondary-button" href="/involve">
              Get Involved
            </a>
          </div>

          <div className="hero-note">
            <Globe2 size={17} /> Built for the worldwide AFC ecosystem
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="visual-center">
            <TrainFront size={58} strokeWidth={1.3} />
            <strong>AFC</strong>
            <small>CONNECTED WORLD</small>
          </div>

          <div className="float-card card-top">
            <Radio size={19} />
            <span>Smart Ticketing<small>Connected systems</small></span>
          </div>

          <div className="float-card card-right">
            <Cpu size={19} />
            <span>Innovation<small>Next-generation AFC</small></span>
          </div>

          <div className="float-card card-bottom">
            <Users size={19} />
            <span>Global Community<small>People & expertise</small></span>
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <div>
          <strong>ONE INDUSTRY</strong>
          <span>Many technologies and solutions</span>
        </div>
        <div>
          <strong>ONE COMMUNITY</strong>
          <span>Professionals across the world</span>
        </div>
        <div>
          <strong>ONE PLATFORM</strong>
          <span>Knowledge that moves the industry forward</span>
        </div>
      </section>

      <section className="explore-section" id="explore">
        <div className="section-heading">
          <div className="eyebrow dark-eyebrow">EXPLORE THE PLATFORM</div>
          <h2>Everything AFC, <span>in one place.</span></h2>
          <p>
            From practical field experience to emerging technologies,
            explore the complete AFC ecosystem.
          </p>
        </div>

        <div className="area-grid">
          {areas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="area-card" key={area.title}>
                <div className="area-icon"><Icon size={25} /></div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <a href={area.link}>
                  Explore <ArrowRight size={15} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="contribute-section" id="community">
        <div>
          <div className="eyebrow">YOUR EXPERIENCE MATTERS</div>
          <h2>Have an idea, experience or innovation to share?</h2>
          <p>
            Whether you are an engineer, operator, consultant, manufacturer,
            supplier or AFC enthusiast, your contribution can help the
            global industry grow.
          </p>
        </div>

        <a href="/involve" className="primary-button">
          Get Involved <ArrowRight size={18} />
        </a>
      </section>

      <section className="services-section" id="connect">
        <div className="services-icon"><Handshake size={30} /></div>

        <div>
          <div className="eyebrow dark-eyebrow">CONNECT WITH AFC HUB</div>
          <h2>Knowledge grows when we share it.</h2>
          <p>
            Join the global AFC community, exchange knowledge,
            introduce your products and contribute your experience.
          </p>
        </div>

        <a className="outline-button" href="/community">
          Join Community <ArrowRight size={16} />
        </a>
      </section>

      <section style={{
        padding: "35px 8%",
        background: "#e8f5f3",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "20px"
      }}>
        <div>
          <h2 style={{ margin: "0 0 8px", color: "#102e3a" }}>
            Have a question or enquiry?
          </h2>
          <p style={{ margin: 0, color: "#637780" }}>
            Contact the AFC HUB team.
          </p>
        </div>

        <a href="mailto:hello@afchub.com" className="outline-button">
          <Mail size={16} /> Enquire
        </a>
      </section>

      <footer>
        <a className="brand footer-brand" href="/">
          <span className="brand-icon"><TrainFront size={23} /></span>
          <span>AFC <strong>HUB</strong><small>THE GLOBAL AFC COMMUNITY</small></span>
        </a>

        <p>
          Connecting knowledge, people and innovation across the AFC industry.
        </p>

        <span className="copyright">
          © 2026 AFC HUB. All rights reserved. | Website Version 2.0
        </span>
      </footer>
    </main>
  );
}
