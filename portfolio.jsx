import React, { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :root {
    --ink: #0e0c0a;
    --cream: #f5f0e8;
    --warm: #e8e0d0;
    --gold: #c9a84c;
    --rust: #b85c38;
    --muted: #7a7060;
    --card-bg: #ffffff;
    --border: rgba(0,0,0,0.08);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--cream);
    color: var(--ink);
    font-family: 'DM Sans', sans-serif;
    font-weight: 300;
    overflow-x: hidden;
  }

  /* ── NAVBAR ── */
  .navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 22px 60px;
    background: rgba(245,240,232,0.88);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    transition: background 0.3s;
  }

  .nav-logo {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 900;
    letter-spacing: -0.5px;
    color: var(--ink);
    text-decoration: none;
  }

  .nav-logo span {
    color: var(--gold);
  }

  .navbar ul {
    display: flex;
    list-style: none;
    gap: 36px;
  }

  .navbar a {
    color: var(--muted);
    text-decoration: none;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    transition: color 0.2s;
    position: relative;
  }

  .navbar a::after {
    content: '';
    position: absolute;
    bottom: -3px;
    left: 0;
    width: 0;
    height: 1px;
    background: var(--gold);
    transition: width 0.3s;
  }

  .navbar a:hover { color: var(--ink); }
  .navbar a:hover::after { width: 100%; }

  /* ── HERO ── */
  .hero {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 120px 60px 80px;
    gap: 60px;
    position: relative;
    overflow: hidden;
  }

  .hero::before {
    content: '';
    position: absolute;
    top: -100px;
    right: -200px;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%);
    pointer-events: none;
  }

  .hero-text {
    animation: fadeUp 0.9s ease both;
  }

  .hero-eyebrow {
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .hero-eyebrow::before {
    content: '';
    display: block;
    width: 30px;
    height: 1px;
    background: var(--gold);
  }

  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(48px, 6vw, 78px);
    font-weight: 900;
    line-height: 1.05;
    letter-spacing: -1.5px;
    margin-bottom: 24px;
    color: var(--ink);
  }

  .hero h1 em {
    font-style: italic;
    color: var(--rust);
  }

  .hero-sub {
    font-size: 17px;
    color: var(--muted);
    line-height: 1.7;
    max-width: 420px;
    margin-bottom: 40px;
  }

  .hero-actions {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }

  .btn-primary {
    padding: 14px 32px;
    background: var(--ink);
    color: var(--cream);
    border: none;
    border-radius: 2px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
  }

  .btn-primary:hover { background: var(--rust); transform: translateY(-1px); }

  .btn-outline {
    padding: 14px 32px;
    background: transparent;
    color: var(--ink);
    border: 1px solid rgba(14,12,10,0.25);
    border-radius: 2px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s, transform 0.15s;
  }

  .btn-outline:hover { border-color: var(--ink); transform: translateY(-1px); }

  .hero-visual {
    position: relative;
    animation: fadeUp 0.9s 0.2s ease both;
  }

  .hero-frame {
    aspect-ratio: 4/5;
    background: var(--warm);
    border-radius: 4px;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }

  .hero-initials {
    font-family: 'Playfair Display', serif;
    font-size: 200px;
    font-weight: 900;
    color: rgba(201,168,76,0.15);
    line-height: 1;
    user-select: none;
    position: absolute;
    bottom: -20px;
  }

  .hero-badge {
    position: absolute;
    top: 30px;
    right: -20px;
    background: var(--ink);
    color: var(--cream);
    padding: 16px 20px;
    border-radius: 2px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-align: center;
    line-height: 1.5;
  }

  .hero-badge strong {
    display: block;
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.5px;
    color: var(--gold);
  }

  .scroll-hint {
    position: absolute;
    bottom: 40px;
    left: 60px;
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--muted);
    font-size: 11px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    animation: fadeUp 1s 0.5s ease both;
  }

  .scroll-line {
    width: 40px;
    height: 1px;
    background: var(--muted);
    position: relative;
    overflow: hidden;
  }

  .scroll-line::after {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 100%; height: 100%;
    background: var(--gold);
    animation: scrollLine 2s ease-in-out infinite;
  }

  @keyframes scrollLine {
    to { left: 100%; }
  }

  /* ── SECTION BASE ── */
  .section {
    padding: 100px 60px;
  }

  .section-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .section-label::before {
    content: '';
    display: block;
    width: 24px;
    height: 1px;
    background: var(--gold);
  }

  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 4vw, 52px);
    font-weight: 700;
    letter-spacing: -1px;
    line-height: 1.1;
    color: var(--ink);
    margin-bottom: 20px;
  }

  /* ── ABOUT ── */
  .about {
    background: var(--ink);
    color: var(--cream);
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }

  .about .section-label { color: var(--gold); }
  .about .section-label::before { background: var(--gold); }
  .about .section-title { color: var(--cream); }

  .about-body {
    font-size: 16px;
    line-height: 1.8;
    color: rgba(245,240,232,0.65);
    margin-bottom: 40px;
  }

  .about-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    border-top: 1px solid rgba(245,240,232,0.1);
    padding-top: 36px;
  }

  .stat-item {}

  .stat-number {
    font-family: 'Playfair Display', serif;
    font-size: 40px;
    font-weight: 700;
    color: var(--gold);
    letter-spacing: -1px;
  }

  .stat-label {
    font-size: 12px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(245,240,232,0.4);
    margin-top: 4px;
  }

  .skills-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .skill-pill {
    padding: 8px 18px;
    border: 1px solid rgba(201,168,76,0.3);
    border-radius: 100px;
    font-size: 13px;
    color: rgba(245,240,232,0.75);
    letter-spacing: 0.04em;
    transition: border-color 0.2s, color 0.2s;
  }

  .skill-pill:hover {
    border-color: var(--gold);
    color: var(--gold);
  }

  /* ── PROJECTS ── */
  .projects-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 50px;
  }

  .project-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .card {
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 32px;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.25s, box-shadow 0.25s;
  }

  .card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: var(--gold);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s;
  }

  .card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.1); }
  .card:hover::before { transform: scaleX(1); }

  .card-number {
    font-family: 'Playfair Display', serif;
    font-size: 48px;
    font-weight: 900;
    color: rgba(14,12,10,0.05);
    line-height: 1;
    margin-bottom: 16px;
  }

  .card h3 {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 700;
    color: var(--ink);
    margin-bottom: 10px;
    letter-spacing: -0.3px;
  }

  .card p {
    font-size: 14px;
    color: var(--muted);
    line-height: 1.7;
    margin-bottom: 24px;
  }

  .card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .tag {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--rust);
    padding: 4px 10px;
    background: rgba(184,92,56,0.08);
    border-radius: 2px;
  }

  .card-arrow {
    position: absolute;
    top: 28px; right: 28px;
    font-size: 20px;
    color: var(--border);
    transition: color 0.2s, transform 0.2s;
  }

  .card:hover .card-arrow { color: var(--gold); transform: translate(2px,-2px); }

  /* ── CONTACT ── */
  .contact {
    background: var(--warm);
  }

  .contact-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: start;
  }

  .contact-info p {
    font-size: 16px;
    color: var(--muted);
    line-height: 1.8;
    margin-bottom: 36px;
  }

  .contact-detail {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .contact-detail-item {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 14px;
    color: var(--muted);
  }

  .contact-icon {
    width: 36px;
    height: 36px;
    background: var(--ink);
    border-radius: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--gold);
    font-size: 14px;
    flex-shrink: 0;
  }

  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .form-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .form-field label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .form-field input,
  .form-field textarea {
    padding: 14px 16px;
    background: var(--cream);
    border: 1px solid rgba(0,0,0,0.12);
    border-radius: 2px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--ink);
    transition: border-color 0.2s;
    outline: none;
    resize: none;
  }

  .form-field input:focus,
  .form-field textarea:focus {
    border-color: var(--gold);
  }

  .form-field input::placeholder,
  .form-field textarea::placeholder {
    color: rgba(14,12,10,0.25);
  }

  /* ── FOOTER ── */
  .footer {
    background: var(--ink);
    color: rgba(245,240,232,0.4);
    padding: 30px 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    letter-spacing: 0.04em;
  }

  .footer-logo {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    font-weight: 900;
    color: var(--cream);
    text-decoration: none;
  }

  .footer-logo span { color: var(--gold); }

  .footer-links {
    display: flex;
    gap: 24px;
    list-style: none;
  }

  .footer-links a {
    color: rgba(245,240,232,0.4);
    text-decoration: none;
    font-size: 12px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    transition: color 0.2s;
  }

  .footer-links a:hover { color: var(--gold); }

  /* ── ANIMATIONS ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .reveal {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }

  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (max-width: 900px) {
    .navbar { padding: 18px 24px; }
    .hero { grid-template-columns: 1fr; padding: 100px 24px 60px; }
    .hero-visual { display: none; }
    .about { grid-template-columns: 1fr; padding: 60px 24px; }
    .section { padding: 70px 24px; }
    .project-grid { grid-template-columns: 1fr; }
    .contact-inner { grid-template-columns: 1fr; }
    .form-row { grid-template-columns: 1fr; }
    .footer { flex-direction: column; gap: 16px; text-align: center; padding: 24px; }
  }
`;

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

const projects = [
  { title: "Portfolio Website", desc: "Personal portfolio built with React, showcasing work with clean editorial design and smooth transitions.", tags: ["React", "CSS"] },
  { title: "Todo App", desc: "Task management app using React with drag-and-drop reordering, filters, and local persistence.", tags: ["React", "JS"] },
  { title: "Weather App", desc: "Live weather forecast app powered by a geolocation API with animated condition icons.", tags: ["API", "React"] },
];

const skills = ["React", "JavaScript", "TypeScript", "HTML & CSS", "Node.js", "Git", "Figma", "REST APIs", "Tailwind CSS", "Next.js"];

function App() {
  const aboutRef = useReveal();
  const projectsRef = useReveal();
  const contactRef = useReveal();

  return (
    <>
      <style>{styles}</style>

      {/* Navbar */}
      <nav className="navbar">
        <a href="#" className="nav-logo">My<span>Portfolio</span></a>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-eyebrow">Available for work</p>
          <h1>Frontend <em>Developer</em> & React Engineer</h1>
          <p className="hero-sub">I craft modern, performant web experiences that blend clean code with thoughtful design. Based anywhere, working everywhere.</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>Hire Me</button>
            <button className="btn-outline" onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })}>View Work</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-frame">
            <div className="hero-initials">YN</div>
          </div>
          <div className="hero-badge">
            <strong>3+</strong>
            Years of<br />Experience
          </div>
        </div>
        <div className="scroll-hint">
          <div className="scroll-line"></div>
          Scroll to explore
        </div>
      </section>

      {/* About */}
      <section id="about" className="section about" ref={aboutRef}>
        <div className="reveal" ref={useReveal()}>
          <p className="section-label">Who I am</p>
          <h2 className="section-title">Passionate about<br />building the web</h2>
          <p className="about-body">I am a frontend developer with a love for clean interfaces and well-architected code. I thrive at the intersection of design and engineering, turning ideas into pixel-perfect, accessible, and blazing-fast web applications.</p>
          <div className="about-stats">
            <div className="stat-item"><div className="stat-number">3+</div><div className="stat-label">Years exp.</div></div>
            <div className="stat-item"><div className="stat-number">20+</div><div className="stat-label">Projects</div></div>
            <div className="stat-item"><div className="stat-number">10+</div><div className="stat-label">Clients</div></div>
            <div className="stat-item"><div className="stat-number">∞</div><div className="stat-label">Curiosity</div></div>
          </div>
        </div>
        <div className="reveal" ref={useReveal()}>
          <p className="section-label">Skills</p>
          <h2 className="section-title" style={{ color: "var(--cream)", marginBottom: 30 }}>My toolkit</h2>
          <div className="skills-grid">
            {skills.map(s => <div key={s} className="skill-pill">{s}</div>)}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <div className="projects-header reveal" ref={useReveal()}>
          <div>
            <p className="section-label">Selected work</p>
            <h2 className="section-title">Recent projects</h2>
          </div>
          <a href="#contact" style={{ fontSize: 13, color: "var(--muted)", textDecoration: "none", letterSpacing: "0.08em" }}>View all work →</a>
        </div>
        <div className="project-grid">
          {projects.map((p, i) => {
            const ref = useReveal();
            return (
              <div className="card reveal" key={i} ref={ref} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="card-number">0{i + 1}</div>
                <span className="card-arrow">↗</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="card-tags">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact">
        <div className="contact-inner">
          <div className="reveal" ref={useReveal()}>
            <p className="section-label">Get in touch</p>
            <h2 className="section-title">Let's build something great together</h2>
            <p>Have a project in mind or just want to chat? I'm always open to new opportunities and collaborations. Drop me a message.</p>
            <div className="contact-detail">
              <div className="contact-detail-item"><div className="contact-icon">@</div> hello@yourname.dev</div>
              <div className="contact-detail-item"><div className="contact-icon">↗</div> linkedin.com/in/yourname</div>
              <div className="contact-detail-item"><div className="contact-icon">⌗</div> github.com/yourname</div>
            </div>
          </div>
          <div className="contact-form reveal" ref={useReveal()} style={{ transitionDelay: "0.15s" }}>
            <div className="form-row">
              <div className="form-field">
                <label>Name</label>
                <input type="text" placeholder="Your name" />
              </div>
              <div className="form-field">
                <label>Email</label>
                <input type="email" placeholder="you@example.com" />
              </div>
            </div>
            <div className="form-field">
              <label>Subject</label>
              <input type="text" placeholder="What's this about?" />
            </div>
            <div className="form-field">
              <label>Message</label>
              <textarea rows="5" placeholder="Tell me about your project..."></textarea>
            </div>
            <button className="btn-primary" style={{ alignSelf: "flex-start" }}>Send Message</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <a href="#" className="footer-logo">My<span>Portfolio</span></a>
        <p>© 2026 Your Name. All rights reserved.</p>
        <ul className="footer-links">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Work</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </footer>
    </>
  );
}

export default App;
