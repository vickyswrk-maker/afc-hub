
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
  Search,
  Menu
} from "lucide-react";

const areas = [
  {
    icon: BookOpen,
    title: "AFC Knowledge",
    description: "Learn about AFC systems, standards, technologies, integration and operations."
  },
  {
    icon: Lightbulb,
    title: "Ideas & Innovation",
    description: "Share new concepts, practical ideas and hands-on industry experience."
  },
  {
    icon: Building2,
    title: "Products & Solutions",
    description: "Discover equipment, products and solutions from manufacturers and vendors."
  },
  {
    icon: Users,
    title: "Global Community",
    description: "Connect with AFC professionals, engineers, operators and industry experts."
  },
  {
    icon: Cpu,
    title: "Technology",
    description: "Explore smart ticketing, EMV, NCMC, QR, mobile ticketing, UWB and AI."
  },
  {
    icon: Radio,
    title: "Professional Services",
    description: "Find expertise for consulting, integration, testing, commissioning and support."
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
        <a className="brand" href="#">
          <span className="brand-icon"><TrainFront size={25} /></span>
          <span>AFC <strong>HUB</strong><small>THE GLOBAL AFC COMMUNITY</small></span>
        </a>

      
<nav className="navlinks">
  <a href="/">Home</a>
  <a href="/knowledge">Knowledge</a>
  <a href="/innovation">Innovation</a>
  <a href="/products">Products</a>
  <a href="/community">Community</a>
  <a href="/services">Services</a>
  <a href="/about">About</a>
</nav>


        <div className="nav-actions">
          <a className="login" href="#community">Sign in</a>
          <a className="join-button" href="#community">Join AFC HUB <ArrowRight size={16} /></a>
        </div>
        <button className="mobile-menu" aria-label="Menu"><Menu /></button>
      </header>

      <section className="hero" id="about">
        <div className="hero-content">
          <div className="eyebrow"><span className="live-dot" /> A GLOBAL PLATFORM FOR AFC PROFESSIONALS</div>
          <h1>Connecting the world of <span>Automatic Fare Collection.</span></h1>
          <p className="hero-description">
            One global destination to share knowledge, discover innovations,
            explore products and connect with the people shaping the future of AFC.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#explore">Explore AFC HUB <ArrowRight size={18} /></a>
            <a className="secondary-button" href="#community">Become a Contributor</a>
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
          <div className="float-card card-top"><Radio size={19} /><span>Smart Ticketing<small>Connected systems</small></span></div>
          <div className="float-card card-right"><Cpu size={19} /><span>Innovation<small>Next-generation AFC</small></span></div>
          <div className="float-card card-bottom"><Users size={19} /><span>Global Community<small>People & expertise</small></span></div>
        </div>
      </section>

      <section className="intro-strip">
        <div><strong>ONE INDUSTRY</strong><span>Many technologies and solutions</span></div>
        <div><strong>ONE COMMUNITY</strong><span>Professionals across the world</span></div>
        <div><strong>ONE PLATFORM</strong><span>Knowledge that moves the industry forward</span></div>
      </section>

      <section className="explore-section" id="explore">
        <div className="section-heading">
          <div className="eyebrow dark-eyebrow">EXPLORE THE PLATFORM</div>
          <h2>Everything AFC, <span>in one place.</span></h2>
          <p>From practical field experience to emerging technologies, explore the complete AFC ecosystem.</p>
        </div>

        <div className="area-grid">
          {areas.map((area) => {
            const Icon = area.icon;
            return (
              <article className="area-card" key={area.title}>
                <div className="area-icon"><Icon size={25} /></div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <a href="#community">Explore <ArrowRight size={15} /></a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="contribute-section" id="community">
        <div>
          <div className="eyebrow">YOUR EXPERIENCE MATTERS</div>
          <h2>Have an idea, experience or innovation to share?</h2>
          <p>Whether you are an engineer, operator, consultant, manufacturer, supplier or AFC enthusiast, your contribution can help the global industry grow.</p>
        </div>
        <a href="mailto:hello@afchub.com" className="primary-button">Get Involved <ArrowRight size={18} /></a>
      </section>

      <section className="services-section" id="services">
        <div className="services-icon"><Building2 size={30} /></div>
        <div>
          <div className="eyebrow dark-eyebrow">PROFESSIONAL SERVICES</div>
          <h2>Industry knowledge. Professional expertise.</h2>
          <p>AFC HUB will also connect organisations with professional services, technical expertise and specialist support across the AFC project lifecycle.</p>
        </div>
        <a className="outline-button" href="mailto:hello@afchub.com">Enquire <ArrowRight size={16} /></a>
      </section>

      <footer>
        <a className="brand footer-brand" href="#">
          <span className="brand-icon"><TrainFront size={23} /></span>
          <span>AFC <strong>HUB</strong><small>THE GLOBAL AFC COMMUNITY</small></span>
        </a>
        <p>Connecting knowledge, people and innovation across the AFC industry.</p>
        <span className="copyright">© 2026 AFC HUB. All rights reserved.</span>
      </footer>
    </main>
  );
}

