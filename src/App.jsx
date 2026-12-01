import { useState } from "react";
import profilePic from "../profile pic.png";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Github,
  Linkedin, 
  Menu,
  MoveUpRight,
  Server,
  X,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Commerce, without the complexity.",
    category: "E-COMMERCE API · LARAVEL",
    description:
      "A robust commerce backend designed to keep orders, products, and payments moving in sync.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
    className: "project-image-commerce",
    tags: ["Laravel", "REST API", "MySQL"],
  },
  {
    number: "02",
    name: "One API. A clearer picture.",
    category: "ANALYTICS PLATFORM · PHP",
    description:
      "A clean data layer that brings key business metrics together in one dependable place.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
    className: "project-image-analytics",
    tags: ["PHP", "API Design", "PostgreSQL"],
  },
  {
    number: "03",
    name: "A smoother way to get there.",
    category: "BOOKING PLATFORM · LARAVEL",
    description:
      "A thoughtfully structured booking system built for a seamless path from search to confirmation.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
    className: "project-image-booking",
    tags: ["Laravel", "Integrations", "Redis"],
  },
];

const services = [
  {
    icon: Server,
    number: "01",
    title: "Backend development",
    description:
      "Reliable application foundations built around your product, your users, and the way your team works.",
    details: ["PHP", "Laravel", "Database design"],
  },
  {
    icon: Braces,
    number: "02",
    title: "API engineering",
    description:
      "Well-structured APIs that make integrations feel effortless and leave room for what comes next.",
    details: ["REST APIs", "Integrations", "Documentation"],
  },
  {
    icon: Code2,
    number: "03",
    title: "Web applications",
    description:
      "Thoughtful, maintainable web applications made to perform consistently as your business grows.",
    details: ["Architecture", "Performance", "Maintenance"],
  },
];

const process = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "We get clear on your goals, users, and constraints before choosing a technical direction.",
  },
  {
    number: "02",
    title: "Build with intention",
    description:
      "I turn the plan into clean, dependable software—with useful updates along the way.",
  },
  {
    number: "03",
    title: "Launch & improve",
    description:
      "After launch, I help your application stay healthy, adapt, and keep moving forward.",
  },
];

function SectionLabel({ children, light = false }) {
  return (
    <span className={`section-label ${light ? "section-label-light" : ""}`}>
      <span className="label-dot" />
      {children}
    </span>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      className="social-link"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      {children}
      <ArrowUpRight size={13} strokeWidth={1.7} />
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const isContactPage = window.location.pathname.replace(/\/+$/, "") === "/contact";

  if (isContactPage) {
    return <ContactPage />;
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          <span className="wordmark-mark">RH</span>
          <span className="wordmark-name">
            RAPHAEL
            <br />
            HALLIDAY<span className="wordmark-period">.</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`main-nav ${menuOpen ? "main-nav-open" : ""}`}>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#services" onClick={closeMenu}>
            What I do
          </a>
          <a href="#work" onClick={closeMenu}>
            Selected work
          </a>
          <a href="#process" onClick={closeMenu}>
            Process
          </a>
          <a className="nav-contact" href="/contact" onClick={closeMenu}>
            Let’s talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="availability">
                <span className="availability-dot" />
                OPEN TO THE RIGHT OPPORTUNITY
              </div>
              <p className="hero-name">
                RAPHAEL HALLIDAY<span>.</span>
              </p>
              <h1>
                Engineering
                <br />
                the logic behind
                <br />
                digital <span className="accent-word">experiences.</span>
              </h1>
              <p className="hero-description">
                Focused on backend development, API engineering and building
                reliable web applications.
              </p>
              <p className="hero-role">
                BACKEND DEVELOPER <span>·</span> PHP &amp; LARAVEL{" "} 
                <span>·</span> REST API DEVELOPER
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  Explore my work <ArrowDownRight size={16} />
                </a>
                <a className="button button-quiet" href="/contact">
                  Get in touch <ArrowUpRight size={15} />
                </a>
              </div>
              <div className="hero-socials">
                <SocialLink
                  href="https://github.com/raphaelhalliday4-star"
                  label="GitHub profile"
                >
                  <Github size={15} />
                  GitHub
                </SocialLink>
                <SocialLink
                  href="https://www.linkedin.com/in/raphael-halliday4/"
                  label="LinkedIn profile"
                >
                  <Linkedin size={15} />
                  LinkedIn
                </SocialLink>
              </div>
            </div>

            <div className="hero-visual" aria-label="Portrait placeholder">
              <div className="hero-orbit hero-orbit-one" />
              <div className="hero-orbit hero-orbit-two" />
              <div className="hero-image-frame">
                <img
                  src={profilePic}
                  alt="Raphael Halliday"
                />
                <div className="portrait-grain" />
              </div>
              <div className="hero-image-caption">
                <span>RAPHAEL HALLIDAY</span>
                <span>BACKEND DEVELOPER</span>
              </div>
              <div className="hero-code-card">
                <span className="code-card-icon">
                  <Code2 size={16} />
                </span>
                <span>
                  <strong>Built to be dependable.</strong>
                  <small>Clean logic. Thoughtful systems.</small>
                </span>
                <span className="code-card-check">
                  <Check size={14} />
                </span>
              </div>
              <span className="hero-coordinate">06° 31&apos; 12.0&quot; N</span>
              <span className="hero-visual-index">RH — 001</span>
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </a>
          <div className="hero-side-note">BUILT WITH CARE · BUILT TO LAST</div>
        </section>

        <section className="intro-section" id="about">
          <div className="intro-top">
            <SectionLabel>THE PERSON BEHIND THE SYSTEMS</SectionLabel>
            <span className="intro-index">01 / A LITTLE ABOUT ME</span>
          </div>
          <div className="intro-content">
            <h2>  
              Good software feels effortless.
              <br />
              <span>Getting there takes thought.</span>
            </h2>
            <div className="intro-detail">
              <p className="intro-statement">
                Engineering the logic behind digital experiences.
              </p>
              <p className="intro-description">
                I’m Raphael Halliday, a backend developer who cares about what
                makes an application work beautifully beneath the surface.
                From thoughtful API design to reliable Laravel applications, I
                build systems that are clear to work with and ready to grow.
              </p>
              <a className="text-link" href="/contact">
                A little more about working together
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
          <div className="intro-bottom">
            <span>PHP <i>·</i> LARAVEL <i>·</i> REST APIS</span>
            <span>THOUGHTFUL BY DESIGN. RELIABLE BY DEFAULT.</span>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <div>
              <SectionLabel>WHAT I BRING TO THE TABLE</SectionLabel>
              <h2>
                Solid systems.
                <br />
                <span>Made for real life.</span>
              </h2>
            </div>
            <p>
              From the first architecture decision to the final API response,
              I bring care to the details that make software dependable.
            </p>
          </div>
          <div className="service-list">
            {services.map(({ icon: Icon, number, title, description, details }) => (
              <article className="service-row" key={number}>
                <span className="service-number">{number}</span>
                <span className="service-icon">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <div className="service-main">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <div className="service-tags">
                  {details.map((detail) => (
                    <span key={detail}>{detail}</span>
                  ))}
                </div>
                <MoveUpRight className="service-arrow" size={18} />
              </article>
            ))}
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="work-heading">
            <div>
              <SectionLabel light>SELECTED WORK</SectionLabel>
              <h2>
                Built with purpose.
                <br />
                <span>Made to work.</span>
              </h2>
            </div>
            <p>
              A glimpse at the kind of reliable, thoughtful digital products I
              love building.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-image ${project.className}`}>
                  <img src={project.image} alt="" loading="lazy" />
                  <span className="project-count">{project.number}</span>
                  <span className="project-open" aria-hidden="true">
                    <ArrowUpRight size={19} />
                  </span>
                  <div className="project-image-label">
                    <Code2 size={14} />
                    <span>BUILT FOR WHAT&apos;S NEXT</span>
                  </div>
                </div>
                <div className="project-meta">
                  <span>{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="work-note">
            <span className="availability-dot" />
            PROJECT CONCEPTS — MORE WORK COMING SOON
          </div>
        </section>

        <section className="process-section" id="process">
          <div className="process-heading">
            <SectionLabel>A GOOD PROCESS MAKES GOOD WORK</SectionLabel>
            <h2>
              Clear thinking.
              <br />
              <span>Good work.</span>
            </h2>
          </div>
          <div className="process-grid">
            {process.map((step) => (
              <article className="process-card" key={step.number}>
                <span className="process-number">{step.number}</span>
                <div className="process-marker">
                  <span />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <div className="process-bottom">
            <span>COLLABORATIVE FROM THE FIRST CONVERSATION</span>
            <span>01 — 03</span>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-orb" />
          <div className="contact-content">
            <SectionLabel light>HAVE SOMETHING GOOD IN MIND?</SectionLabel>
            <h2>
              Let&apos;s make
              <br />
              <span>it work.</span>
            </h2>
            <p>
              Have an idea, a tricky backend problem, or a role you think I’d
              be right for? I’d love to hear about it.
            </p>
            <a className="button button-primary contact-button" href="/contact">
              Get in touch <ArrowUpRight size={16} />
            </a>
            <div className="contact-socials">
              <SocialLink
                href="https://github.com/raphaelhalliday4-star"
                label="GitHub profile"
              >
                <Github size={15} />
                GitHub
              </SocialLink>
              <SocialLink
                href="https://www.linkedin.com/in/raphael-halliday4/"
                label="LinkedIn profile"
              >
                <Linkedin size={15} />
                LinkedIn
              </SocialLink>
            </div>
          </div>
          <div className="contact-signoff">RAPHAEL HALLIDAY<span>.</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home">
          <span>RAPHAEL HALLIDAY<span className="wordmark-period">.</span></span>
          <small>Engineering the logic behind digital experiences.</small>
        </a>
        <div className="footer-nav">
          <a href="#about">About</a>
          <a href="#services">What I do</a>
          <a href="#work">Selected work</a>
          <a href="/contact">Get in touch</a>
        </div>
        <span className="footer-copyright">&copy; 2026 RAPHAEL HALLIDAY</span>
        <a className="back-to-top" href="#home" aria-label="Back to top">
          <ArrowUpRight size={16} />
        </a>
      </footer>
    </div>
  );
}

function ContactPage() {
  const [previewed, setPreviewed] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setPreviewed(true);
  }

  return (
    <div className="contact-page">
      <header className="contact-page-header">
        <a className="wordmark" href="/">
          <span className="wordmark-mark">RH</span>
          <span className="wordmark-name">
            RAPHAEL
            <br />
            HALLIDAY<span className="wordmark-period">.</span>
          </span>
        </a>
        <a className="contact-back-link" href="/">
          <ArrowRight size={14} /> Back to portfolio
        </a>
      </header>

      <main className="contact-page-main">
        <section className="contact-page-intro">
          <SectionLabel light>LET&apos;S START A CONVERSATION</SectionLabel>
          <h1>
            Tell me what
            <br />
            you&apos;re <span>building.</span>
          </h1>
          <p>
            Have a project in mind, need a reliable API, or just want to talk
            through an idea? Leave a note and let&apos;s start there.
          </p>
          <div className="contact-page-aside">
            <span className="contact-page-aside-line" />
            <span>
              BACKEND DEVELOPMENT
              <br />
              API ENGINEERING
              <br />
              RELIABLE WEB APPLICATIONS
            </span>
          </div>
          <div className="contact-page-socials">
            <SocialLink
              href="https://github.com/raphaelhalliday4-star"
              label="GitHub profile"
            >
              <Github size={15} />
              GitHub
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/raphael-halliday4/"
              label="LinkedIn profile"
            >
              <Linkedin size={15} />
              LinkedIn
            </SocialLink>
          </div>
        </section>

        <section className="contact-form-card">
          <div className="contact-form-heading">
            <span>01 — YOUR MESSAGE</span>
            <span className="form-status">
              <i /> FORM PREVIEW
            </span>
          </div>
          <form onSubmit={handleSubmit} onChange={() => setPreviewed(false)}>
            <div className="contact-field-row">
              <label className="contact-field">
                <span>Your name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="What should I call you?"
                  autoComplete="name"
                  required
                />
              </label>
              <label className="contact-field">
                <span>Your email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>
            </div>
            <label className="contact-field">
              <span>What&apos;s this about?</span>
              <select name="subject" defaultValue="" required>
                <option value="" disabled>
                  Choose a topic
                </option>
                <option value="project">A project</option>
                <option value="opportunity">A work opportunity</option>
                <option value="conversation">Just saying hello</option>
                <option value="other">Something else</option>
              </select>
            </label>
            <label className="contact-field">
              <span>Your message</span>
              <textarea
                name="message"
                placeholder="A little context goes a long way..."
                rows="5"
                required
              />
            </label>
            <div className="contact-form-bottom">
              <p>
                Demo form only. Nothing is sent or stored when you submit.
              </p>
              <button className="button button-primary" type="submit">
                Preview message <ArrowUpRight size={15} />
              </button>
            </div>
            {previewed && (
              <p className="form-feedback" role="status">
                Preview complete — this demo form isn&apos;t connected to email,
                so your message has not been sent.
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="contact-page-footer">
        <a className="footer-brand" href="/">
          <span>
            RAPHAEL HALLIDAY<span className="wordmark-period">.</span>
          </span>
          <small>Engineering the logic behind digital experiences.</small>
        </a>
        <span className="footer-copyright">© 2026 RAPHAEL HALLIDAY</span>
      </footer>
    </div>
  );
}

export default App;
