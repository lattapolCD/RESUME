import ContactForm from "../components/ContactForm";

// prefix สำหรับไฟล์ใน public/ เมื่อ deploy ใต้ sub-path (เช่น GitHub Pages /RESUME)
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const asset = (file) => `${base}/assets/${file}`;

const projects = [
  {
    title: "POSN Computer Olympiad Camp 1 — Khon Kaen University",
    image: "476836866_1298582657914017_3977205665633875651_n.jpg",
    alt: "POSN",
    text: "Selected for the first-round POSN Computer Olympiad camp, completing intensive training in algorithms, competitive programming, and problem-solving alongside top students from the region.",
    links: [{ label: "View", href: asset("POSN.pdf") }],
  },
  {
    title: "Activity Staff — FE Camp",
    image: "Fest2025.jpg",
    alt: "FE Camp",
    text: "Designed and facilitated ice-breaking activities for high-school participants in a mock engineering entrance exam, helping them build confidence and connect quickly with peers and staff.",
    links: [],
  },
  {
    title: "Public Relations Staff — CEDT Sandbox Hackathon 2025",
    image: "sandbox.jpg",
    alt: "CEDT Sandbox",
    text: "Interviewed hackathon teams and produced public-relations content that showcased their ideas, strengthening my communication, storytelling, and stakeholder-engagement skills.",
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
    text: "Co-designed interactive sessions that encouraged participants to network and engage confidently with industry speakers.",
    links: [{ label: "View", href: asset("CertiCplink.jpg") }],
  },
  {
    title: "CP CUP 2025",
    image: "cpcup.jpg",
    alt: "CP Cup",
    text: "Proposed \"AirTouch\" by Team Ingrent Box — an AI shopping assistant for retail super apps that turns customer preferences into personalized product recommendations, recipe-based shopping lists, and one-tap checkout.",
    links: [
      { label: "View", href: asset("cpcupproof.pdf") },
      { label: "Project", href: asset("Ingrent.pdf") },
    ],
  },
  {
    title: "Generation AI Hackathon by Jobthai — Team ยืดดดดด เปล่า",
    image: "generation_AI_circled.jpg",
    imagePosition: "center 85%", // ให้วงแดงชื่อทีมอยู่ในกรอบการ์ด
    alt: "Generation AI",
    text: "Shortlisted in the top 15 of 127 teams. Built a web application that uses generative AI to assess users' skills and deliver personalized guidance for improvement.",
    links: [
      { label: "Project", href: "https://canva.link/kga5iws5zleyrhp" },
    ],
  },
  {
    title: "Chula LegalTech 2026 — Team ที่ 1 (ในใจ)",
    image: "ChulaLegalTech_circled.jpg",
    imagePosition: "center 30%",
    alt: "ChulaLegalTech",
    text: "Selected as one of 12 qualified teams. Developed a child-safety solution that detects signs of online sexual exploitation and alerts parents early, combining technology with legal protection for minors.",
    links: [
      { label: "Project", href: "https://canva.link/4eyyitrzvnpmzs8" },
    ],
  },
    {
    title: "Cu-bizthania 2026 — Team MatchHaz นายแน่มาก",
    image: "bizthania.jpg",
    imagePosition: "center 30%",
    alt: "Cu-bizthania",
    text: "Co-developed MatchHaz, an AI-assisted marketplace that helps factories choose licensed hazardous-waste processors with confidence. It verifies waste codes from lab results, compares quotes alongside risk, and keeps a source-backed evidence trail for every batch. The business model is designed to stay neutral, in a Thai market worth 15–30 billion baht a year.",
    links: [
      { label: "View", href: asset("MatchHaz นายแน่มาก.pdf") },
      { label: "Project", href: "https://canva.link/hnadp8vwlloq0gt" },
    ]
  },
];

const skills = ["Python", "C++", "HTML", "CSS", "JavaScript", "Microsoft Excel","SQL","Data Science","Data Visualization"];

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
              <p>Hello! I&apos;m a second-year Computer Engineering student.</p>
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
                <img
                  src={asset(p.image)}
                  alt={p.alt}
                  style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
                />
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
              <a href="https://github.com/lattapolCD" target="_blank" rel="noopener">
                github.com/lattapolCD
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
