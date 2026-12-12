import ContactForm from "../components/ContactForm";

// prefix สำหรับไฟล์ใน public/ เมื่อ deploy ใต้ sub-path (เช่น GitHub Pages /RESUME)
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const asset = (file) => `${base}/assets/${file}`;

const projects = [
  {
    title: "POSN Camp 1",
    image: "476836866_1298582657914017_3977205665633875651_n.jpg",
    alt: "POSN",
    text: "I joined POSN Camp at Khon Kaen University, where I gained experience in coding, programming, and teamwork.",
    links: [{ label: "View", href: asset("POSN.pdf") }],
  },
  {
    title: "Activity Staff at FE Camp",
    image: "Fest2025.jpg",
    alt: "FE Camp",
    text: "I designed ice-breaking activities for high-school students joining the mock engineering exam event.",
    links: [],
  },
  {
    title: "Public Relations Staff — CEDT Sandbox Hackathon 2025",
    image: "sandbox.jpg",
    alt: "CEDT Sandbox",
    text: "I interviewed participants and improved my soft skills and communication abilities through this event.",
    links: [
      {
        label: "View",
        href: "https://drive.google.com/file/d/11SjIvJUDU68u1oxlKg3VbCS4WCHruwx2/view",
      },
    ],
  },
  {
    title: "Activity Staff — CP-Link",
    image: "CPlink.jpeg",
    alt: "CP Link",
    text: "I helped design activities that encouraged participants to engage with speakers confidently.",
    links: [{ label: "View", href: asset("CertiCplink.jpg") }],
  },
  {
    title: "CP CUP 2025",
    image: "cpcup.jpg",
    alt: "CP Cup",
    text: "I gained experience in business, technology, and using AI to improve business models while participating online.",
    links: [
      { label: "View", href: asset("cpcupproof.pdf") },
      { label: "Project", href: asset("Ingrent.pdf") },
    ],
  },
];

const skills = ["Python", "C++", "HTML", "CSS", "JavaScript", "Microsoft Excel"];

const navItems = [
  ["about", "About"],
  ["education", "Education"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="logo">
            Lattapol <span>Premprasopchok</span>
          </a>
          <nav className="nav">
            {navItems.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="hero">
          <div className="container hero-inner">
            <div className="hero-text">
              <p className="eyebrow">Computer Engineering · Chulalongkorn University</p>
              <h1>Lattapol Premprasopchok</h1>
              <p>Hello! I&apos;m a first-year Computer Engineering student.</p>
              <div className="cta">
                <a href="#projects" className="btn btn-accent">
                  View my projects
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Contact
                </a>
              </div>
            </div>
            <div className="hero-image">
              <img src={asset("Nisit.jpg")} alt="Profile picture" />
            </div>
          </div>
        </section>

        <section id="about" className="container section">
          <h2>About</h2>
          <p>
            I am a Computer Engineering student interested in statistics, data visualisation,
            machine learning, and problem-solving. I am familiar with Microsoft Excel and Python
            and eager to apply analytical skills to real-world business challenges. I am
            committed to continuous learning and data-driven growth.
          </p>
        </section>

        <section id="education" className="container section">
          <h2>Education</h2>
          <ul className="timeline">
            <li>
              <strong>Chulalongkorn University</strong>
              <span>Faculty of Engineering, Computer Engineering (Digital and Technology)</span>
            </li>
            <li>
              <strong>Don Bosco Witthaya School</strong>
              <span>2022–2024</span>
            </li>
          </ul>
        </section>

        <section id="projects" className="container section">
          <h2>Projects</h2>
          <div className="projects-grid">
            {projects.map((p) => (
              <article key={p.title} className="project-card">
                <img src={asset(p.image)} alt={p.alt} />
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  {p.links.length > 0 && (
                    <div className="project-links">
                      {p.links.map((l) => (
                        <a key={l.label} href={l.href} target="_blank" rel="noopener">
                          {l.label} →
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="container section">
          <h2>Skills</h2>
          <div className="skills-list">
            {skills.map((s) => (
              <span key={s} className="skill">
                {s}
              </span>
            ))}
          </div>
        </section>

        <section id="contact" className="container section">
          <h2>Contact</h2>
          <p>If you want to contact me:</p>
          <ul className="contact-list">
            <li>
              Email: <a href="mailto:cdzaa9850@gmail.com">cdzaa9850@gmail.com</a>
            </li>
            <li>
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/lattapol-premprasopchok-a01366369/"
                target="_blank"
                rel="noopener"
              >
                linkedin.com/in/lattapol-premprasopchok-a01366369
              </a>
            </li>
            <li>
              GitHub:{" "}
              <a href="https://github.com/thisisrealcd/RESUME" target="_blank" rel="noopener">
                github.com/thisisrealcd/RESUME
              </a>
            </li>
          </ul>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Lattapol Premprasopchok • All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
