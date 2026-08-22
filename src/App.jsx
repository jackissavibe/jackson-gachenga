import { useState, useEffect, useRef } from "react";

const SKILLS = [
  "React",
  "Python",
  "Django",
  "Flask",
  "Java",
  "SQL",
  "MySQL",
  "Git",
  ,
];

const PROJECTS = [
  {
    emoji: "🛒",
    title: "MarketHub",
    desc: "A full-stack e-commerce marketplace where sellers list products and buyers can browse, add to cart, and checkout.",
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    emoji: "🏥",
    title: "AfyaBook",
    desc: "A healthtech platform for booking doctor appointments online. Patients manage their records and appointments while doctors manage their schedules.",
    stack: ["React", "Django", "PostgreSQL"],
  },
  {
    emoji: "📚",
    title: "EduConnect",
    desc: "An e-learning portal where instructors publish courses and students enroll, complete quizzes, and track their progress.",
    stack: ["React", "Spring Boot", "MySQL"],
  },
];

const CONTACTS = [
  {
    label: "Email",
    value: "jacksongachenga1@gmail.com",
    href: "mailto:jacksongachenga1@gmail.com",
    icon: "✉",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/jackson-gachenga-95757233b",
    href: "https://www.linkedin.com/in/jackson-gachenga-95757233b",
    icon: "in",
  },
  {
    label: "GitHub",
    value: "github.com/jackissavibe",
    href: "https://github.com/jackissavibe",
    icon: "⌘",
  },
];

function useFadeIn(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useFadeIn();

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(22px)",
        transition: `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function ArrowUpRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export default function App() {
  const [sent, setSent] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const blue = "#2563EB";
  const blueBg = "#EFF6FF";

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "#fff",
        color: "#111827",
        minHeight: "100vh",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #fff;
        }

        button,
        input,
        textarea {
          font: inherit;
        }

        a {
          -webkit-tap-highlight-color: transparent;
        }

        .page {
          width: min(100% - 32px, 960px);
          margin: 0 auto;
        }

        .nav {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #eee;
        }

        .nav-inner {
          width: min(100% - 32px, 960px);
          min-height: 72px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
        }

        .nav-btn {
          background: none;
          border: none;
          color: #555;
          cursor: pointer;
          font-size: 14px;
          padding: 8px 0;
          transition: color .2s ease;
        }

        .nav-btn:hover {
          color: #2563EB !important;
        }

        .menu-btn {
          display: none;
          background: #f8fafc;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 8px 10px;
          cursor: pointer;
          color: #111827;
        }

        .hero {
          padding: 96px 0 82px;
          max-width: 820px;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #2563EB;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 18px;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #2563EB;
          animation: blink 2s infinite;
        }

        .hero h1 {
          font-size: clamp(42px, 7vw, 72px);
          line-height: 1.04;
          letter-spacing: -0.045em;
          font-weight: 700;
          margin-bottom: 24px;
          max-width: 820px;
        }

        .hero h1 span {
          color: #2563EB;
        }

        .hero-copy {
          max-width: 680px;
          color: #5b6472;
          font-size: clamp(16px, 2vw, 19px);
          line-height: 1.8;
          margin-bottom: 30px;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .primary-btn,
        .secondary-btn,
        .resume-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          border-radius: 8px;
          padding: 0 18px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          transition: transform .2s ease, background .2s ease, border-color .2s ease;
        }

        .primary-btn {
          background: #111827;
          color: white;
          border: 1px solid #111827;
        }

        .primary-btn:hover {
          background: #2563EB;
          border-color: #2563EB;
          transform: translateY(-1px);
        }

        .secondary-btn {
          background: white;
          color: #111827;
          border: 1px solid #dfe3e8;
        }

        .secondary-btn:hover {
          border-color: #93C5FD;
          color: #2563EB;
          transform: translateY(-1px);
        }

        .section {
          padding: 76px 0;
          border-top: 1px solid #eee;
        }

        .section-title {
          font-size: 25px;
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
        }

        .section-intro {
          color: #5b6472;
          font-size: 15px;
          line-height: 1.8;
          max-width: 680px;
          margin-bottom: 28px;
        }

        .about-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(240px, .8fr);
          gap: 42px;
          align-items: start;
        }

        .skills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .skill {
          font-size: 13px;
          background: #f8fafc;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          padding: 7px 11px;
          color: #374151;
          transition: all .18s ease;
        }

        .skill:hover {
          background: #eff6ff;
          border-color: #93c5fd;
          color: #1d4ed8;
          transform: translateY(-1px);
        }

        .projects {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .card {
          height: 100%;
          border: 1px solid #e7e9ed;
          border-radius: 12px;
          padding: 22px;
          background: white;
          transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
        }

        .card:hover {
          border-color: #93C5FD;
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(15,23,42,.06);
        }

        .project-title {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .project-title span:last-child {
          font-weight: 700;
          font-size: 16px;
        }

        .project-desc {
          font-size: 14px;
          color: #5b6472;
          line-height: 1.7;
          margin-bottom: 18px;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 20px;
        }

        .tag {
          font-size: 11px;
          background: #eff6ff;
          border-radius: 5px;
          padding: 4px 8px;
          color: #1d4ed8;
          border: 1px solid #bfdbfe;
        }

        .project-links {
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .project-links a {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 13px;
          color: #4b5563;
          text-decoration: none;
        }

        .project-links a:hover {
          color: #2563EB;
        }

        .contact-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
          gap: 42px;
          align-items: start;
        }

        .contact-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .contact-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px;
          border: 1px solid #e7e9ed;
          border-radius: 9px;
          color: #111827;
          text-decoration: none;
          transition: all .2s ease;
        }

        .contact-link:hover {
          border-color: #93C5FD;
          background: #f8fbff;
          transform: translateY(-1px);
        }

        .contact-icon {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border-radius: 7px;
          background: #eff6ff;
          color: #1d4ed8;
          font-size: 12px;
          font-weight: 700;
          flex: 0 0 auto;
        }

        .contact-text {
          min-width: 0;
        }

        .contact-label {
          display: block;
          font-size: 11px;
          color: #8a929e;
          margin-bottom: 2px;
        }

        .contact-value {
          display: block;
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        .resume-card {
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          border-radius: 10px;
          padding: 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .resume-title {
          color: #1d4ed8;
          font-size: 14px;
          font-weight: 700;
        }

        .resume-meta {
          color: #3b82f6;
          font-size: 12px;
          margin-top: 3px;
        }

        .resume-btn {
          background: #2563EB;
          color: white;
          border: 1px solid #2563EB;
          white-space: nowrap;
        }

        .resume-btn:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .field label {
          display: block;
          color: #4b5563;
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 6px;
        }

        .field input,
        .field textarea {
          width: 100%;
          border: 1px solid #dfe3e8;
          border-radius: 8px;
          padding: 11px 13px;
          font-size: 14px;
          color: #111827;
          background: white;
          outline: none;
          resize: vertical;
          transition: border-color .2s ease, box-shadow .2s ease;
        }

        .field input:focus,
        .field textarea:focus {
          border-color: #93C5FD;
          box-shadow: 0 0 0 3px rgba(37,99,235,.08);
        }

        .submit-btn {
          align-self: flex-start;
          background: #111827;
          color: white;
          border: 1px solid #111827;
          border-radius: 8px;
          min-height: 44px;
          padding: 0 18px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background .2s ease, transform .2s ease;
        }

        .submit-btn:hover {
          background: #2563EB;
          border-color: #2563EB;
          transform: translateY(-1px);
        }

        .success {
          padding: 16px;
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 9px;
          font-size: 14px;
          color: #166534;
        }

        .footer {
          border-top: 1px solid #eee;
          padding: 24px 0 32px;
          text-align: center;
        }

        .footer p {
          font-size: 12px;
          color: #9ca3af;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: .35; }
        }

        @media (max-width: 800px) {
          .hero {
            padding: 76px 0 64px;
          }

          .projects {
            grid-template-columns: 1fr;
          }

          .about-grid,
          .contact-layout {
            grid-template-columns: 1fr;
            gap: 30px;
          }
        }

        @media (max-width: 640px) {
          .page,
          .nav-inner {
            width: min(100% - 24px, 960px);
          }

          .nav-inner {
            min-height: 64px;
          }

          .nav-links {
            display: none;
            position: absolute;
            top: 64px;
            left: 12px;
            right: 12px;
            padding: 10px;
            flex-direction: column;
            align-items: stretch;
            gap: 2px;
            background: rgba(255,255,255,.98);
            border: 1px solid #e5e7eb;
            border-radius: 10px;
            box-shadow: 0 12px 30px rgba(15,23,42,.08);
          }

          .nav-links.open {
            display: flex;
          }

          .nav-btn {
            text-align: left;
            padding: 11px 12px;
          }

          .menu-btn {
            display: block;
          }

          .hero {
            padding: 62px 0 54px;
          }

          .hero h1 {
            font-size: clamp(38px, 12vw, 54px);
          }

          .hero-copy {
            font-size: 15px;
            line-height: 1.75;
          }

          .hero-actions {
            display: grid;
            grid-template-columns: 1fr;
          }

          .primary-btn,
          .secondary-btn {
            width: 100%;
          }

          .section {
            padding: 58px 0;
          }

          .section-title {
            font-size: 23px;
          }

          .resume-card {
            align-items: flex-start;
            flex-direction: column;
          }

          .resume-btn {
            width: 100%;
          }

          .submit-btn {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          *,
          *::before,
          *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* Navigation */}
      <header className="nav">
        <nav className="nav-inner" aria-label="Main navigation">
          <button
            onClick={() => scrollTo("about")}
            style={{
              background: "none",
              border: "none",
              fontWeight: 700,
              fontSize: 16,
              cursor: "pointer",
              color: "#111827",
            }}
          >
            Jackson <span style={{ color: blue }}>Gachenga</span>
          </button>

          <button
            className="menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["About", "Projects", "Contact"].map((label) => (
              <button
                key={label}
                onClick={() => scrollTo(label.toLowerCase())}
                className="nav-btn"
              >
                {label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="page">
        {/* Hero */}
        <section className="hero" id="home">
          <p
            className="eyebrow"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(14px)",
              transition: "all .5s ease .1s",
            }}
          >
            <span className="status-dot" />
            Full-stack Web Developer · Nairobi, Kenya
          </p>

          <h1
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(18px)",
              transition: "all .55s ease .2s",
            }}
          >
            I design and build <span>modern web applications.</span>
          </h1>

          <p
            className="hero-copy"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(18px)",
              transition: "all .55s ease .3s",
            }}
          >
            I'm Jackson Gachenga, a Computer Science graduate from The
            Co-operative University of Kenya. I build reliable, scalable
            full-stack applications across modern frontend technologies,
            Python backends, and Java-based systems.
          </p>

          <div
            className="hero-actions"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(18px)",
              transition: "all .55s ease .4s",
            }}
          >
            <button className="primary-btn" onClick={() => scrollTo("projects")}>
              View my work <ArrowUpRight />
            </button>

            <a className="secondary-btn" href="/Jackson-gachenga.pdf" target="_blank" rel="noopener noreferrer">
              View resume <ArrowUpRight />
            </a>

            <button className="secondary-btn" onClick={() => scrollTo("contact")}>
              Get in touch
            </button>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <FadeIn>
            <div className="about-grid">
              <div>
                <h2 className="section-title">About me</h2>
                <p className="section-intro">
                  I enjoy turning ideas and real-world problems into practical
                  software. My work spans frontend interfaces, backend APIs,
                  databases, and system architecture, giving me an end-to-end
                  approach to building web products.
                </p>
                <p className="section-intro" style={{ marginBottom: 0 }}>
                  I'm currently open to full-time and remote opportunities where
                  I can contribute to a strong engineering team, solve meaningful
                  problems, and continue growing as a software developer.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: 14, marginBottom: 12, fontWeight: 700 }}>
                  Technologies
                </h3>
                <div className="skills">
                  {SKILLS.map((skill) => (
                    <span key={skill} className="skill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <FadeIn>
            <h2 className="section-title">Selected projects</h2>
            <p className="section-intro">
              A few examples of the kind of full-stack applications I build,
              from e-commerce and healthcare to education.
            </p>
          </FadeIn>

          <div className="projects">
            {PROJECTS.map((project, index) => (
              <FadeIn key={project.title} delay={index * 0.08}>
                <article className="card">
                  <div className="project-title">
                    <span style={{ fontSize: 21 }}>{project.emoji}</span>
                    <span>{project.title}</span>
                  </div>

                  <p className="project-desc">{project.desc}</p>

                  <div className="tags">
                    {project.stack.map((technology) => (
                      <span className="tag" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href="https://github.com/jackissavibe"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub <ArrowUpRight />
                    </a>
                    <a href="#contact" onClick={() => scrollTo("contact")}>
                      Discuss project <ArrowUpRight />
                    </a>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <FadeIn>
            <div className="contact-layout">
              <div>
                <h2 className="section-title">Let's work together</h2>
                <p className="section-intro">
                  I'm currently open to full-stack developer opportunities,
                  freelance projects, and interesting collaborations.
                </p>

                <div className="contact-list">
                  {CONTACTS.map((contact) => (
                    <a
                      key={contact.label}
                      className="contact-link"
                      href={contact.href}
                      target={contact.label === "Email" ? undefined : "_blank"}
                      rel={
                        contact.label === "Email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                    >
                      <span className="contact-icon">{contact.icon}</span>
                      <span className="contact-text">
                        <span className="contact-label">{contact.label}</span>
                        <span className="contact-value">{contact.value}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <div className="resume-card">
                  <div>
                    <div className="resume-title">My Resume</div>
                    <div className="resume-meta">
                      Full-stack developer · PDF
                    </div>
                  </div>

                  <a
                    className="resume-btn"
                    href="/Jackson-gachenga.pdf"
                    download="Jackson-Gachenga-Resume.pdf"
                  >
                    <DownloadIcon />
                    Download Resume
                  </a>
                </div>

                {sent ? (
                  <div className="success">
                    Thanks for reaching out! Your message has been submitted.
                  </div>
                ) : (
                  <form
                    className="form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      setSent(true);
                    }}
                  >
                    <div className="field">
                      <label htmlFor="name">Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        required
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="email">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        required
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="message">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        placeholder="Tell me about the opportunity..."
                        rows={5}
                        required
                      />
                    </div>

                    <button className="submit-btn" type="submit">
                      Send message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </FadeIn>
        </section>

        <footer className="footer">
          <p>© 2026 Jackson Gachenga · Built with React · Nairobi, Kenya</p>
        </footer>
      </main>
    </div>
  );
}
