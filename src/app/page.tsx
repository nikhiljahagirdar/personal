"use client";

import { useMemo, useState } from "react";

const projects = [
  { name: "Fleet & Mobility SaaS", type: "SaaS Platforms", number: "01", description: "A multi-tenant vehicle operations platform spanning fleet inventory, bookings, branch workflows, maintenance, billing and operational analytics.", stack: ["Next.js", "Node.js", "PostgreSQL", "Drizzle"], href: "https://github.com/nikhiljahagirdar/autodiary", label: "Explore project" },
  { name: "AI Appointment Setter", type: "AI & Automation", number: "02", description: "A voice-first appointment platform combining conversational AI, speech services, tenant workspaces and real-time booking workflows.", stack: ["Next.js", "NestJS", "Google Cloud", "PostgreSQL"], href: "https://github.com/nikhiljahagirdar/ai-appointment-setter", label: "Explore project" },
  { name: "Stripe Solo", type: "SaaS Platforms", number: "03", description: "A management experience for working across Stripe accounts, bringing subscription operations, billing visibility and synchronization into one workflow.", stack: ["React", "Node.js", "Stripe API", "TypeScript"], href: "https://github.com/nikhiljahagirdar/stripe-solo-ui", label: "Explore project" },
  { name: "Document AI & RAG", type: "AI & Automation", number: "04", description: "Document-centric AI workflows for ingestion, retrieval and question answering, designed around reliable APIs and structured application experiences.", stack: ["Python", "FastAPI", "LLMs", "Vector Search"], href: "https://github.com/nikhiljahagirdar/document-llm-first-ui", label: "Explore project" },
  { name: "Cloud-native Architecture", type: "Architecture", number: "05", description: "Reusable architecture patterns for secure APIs, distributed services, event-driven processing, containerized delivery and cloud operations.", stack: ["Azure", "Docker", "Kubernetes", "Terraform"], href: "https://github.com/nikhiljahagirdar/cloudara", label: "Explore project" },
  { name: "Zorynthiq", type: "Architecture", number: "06", description: "An evolving engineering initiative exploring modern platform architecture and product delivery patterns.", stack: ["TypeScript", "Cloud", "Platform Engineering"], href: "https://github.com/nikhiljahagirdar/Zorynthiq", label: "Explore project" },
];

const skills = [
  ["Frontend", "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  ["Backend", "Node.js", "NestJS", "Express", "Python", "FastAPI", ".NET / C#"],
  ["Architecture", "Microservices", "Event-driven systems", "Distributed systems", "REST / GraphQL", "Multi-tenant SaaS"],
  ["Cloud & DevOps", "Azure", "AWS", "Docker", "Kubernetes", "Terraform", "CI/CD"],
  ["Data & Messaging", "PostgreSQL", "SQL Server", "MongoDB", "Redis", "Kafka", "RabbitMQ"],
  ["AI Engineering", "LLM applications", "RAG", "Tool calling", "LangChain", "LangGraph", "Document AI"],
];

const career = [
  { role: "Independent Solution Architect & Full Stack Engineer", company: "Freelance / Product Engineering", date: "Oct 2024 — Jun 2026", detail: "Designed and delivered SaaS, AI-enabled and cloud-native application workstreams across architecture, APIs, data models and deployment." },
  { role: "Solution Architect", company: "D4 Insight", date: "May 2024 — Oct 2024", detail: "Led solution design, secure API integration, PostgreSQL data architecture, containerization and CI/CD delivery practices." },
  { role: "Solution Architect", company: "HCL Tech", date: "Mar 2023 — Jul 2023", detail: "Worked across Azure application architecture, infrastructure as code, asynchronous processing and enterprise API integration." },
  { role: "Technical Architect & Engineering Lead", company: "Enterprise product teams", date: "Earlier career", detail: "Built and led enterprise software across full-stack engineering, integration, document management, cloud modernization and delivery." },
];

const filters = ["All", "SaaS Platforms", "AI & Automation", "Architecture"];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = useMemo(() => activeFilter === "All" ? projects : projects.filter((p) => p.type === activeFilter), [activeFilter]);

  function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
    window.location.href = "mailto:contactus@nikhiljahagirdar.com?subject=" + subject + "&body=" + body;
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">NJ</span><span>NIKHIL JAHAGIRDAR<span className="brand-sub">ENGINEERING PORTFOLIO</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "CLOSE" : "MENU"} <span>{menuOpen ? "×" : "☰"}</span></button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#work" onClick={closeMenu}>Work</a><a href="#about" onClick={closeMenu}>About</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-resume" href="/Nikhil-Jahagirdar-Resume.txt" download>Download résumé ↗</a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> OPEN TO SELECT OPPORTUNITIES <span className="eyebrow-line" /></div>
          <h1>I architect<br />and build <span className="gradient-text">software<br className="desktop-break" /> that scales.</span></h1>
          <p className="hero-lede">I’m Nikhil — an Enterprise Solution Architect and Full Stack Engineer shaping cloud-native platforms, intelligent products and dependable digital experiences.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore selected work <span>↘</span></a><a className="button button-quiet" href="mailto:contactus@nikhiljahagirdar.com">Let’s talk <span>↗</span></a></div>
          <div className="hero-meta"><span>BASED IN BENGALURU, INDIA</span><span className="meta-separator">/</span><span>AVAILABLE FOR REMOTE & GLOBAL WORK</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract architectural digital artwork">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core"><span>NJ</span><i>ENGINEERING<br />IN MOTION</i></div>
          <div className="art-coordinate coord-top">12°58' N / 77°35' E</div><div className="art-coordinate coord-bottom">SYSTEMS · PRODUCT · IMPACT</div>
          <div className="art-cross cross-one" /><div className="art-cross cross-two" />
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <span className="scroll-arrow">↓</span></span><span className="hero-index">01 — 05</span></div>
      </section>

      <section className="proof-strip"><div><strong>20+</strong><span>YEARS IN SOFTWARE ENGINEERING</span></div><div><strong>Full cycle</strong><span>ARCHITECTURE TO PRODUCTION</span></div><div><strong>AI + Cloud</strong><span>MODERN PRODUCT ENGINEERING</span></div><div><strong>Global</strong><span>ENTERPRISE & STARTUP EXPERIENCE</span></div></section>

      <section className="work-section section-wrap" id="work">
        <div className="section-heading"><div><div className="eyebrow">01 / SELECTED WORK</div><h2>Ideas turned into<br /><span className="muted-heading">working systems.</span></h2></div><p>A selection of product concepts and engineering initiatives across SaaS, AI and cloud architecture. Open a project to explore its code.</p></div>
        <div className="filter-row" role="group" aria-label="Filter projects">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter-chip filter-active" : "filter-chip"} onClick={() => setActiveFilter(filter)}>{filter}<span>{filter === "All" ? projects.length.toString().padStart(2,"0") : projects.filter(p => p.type === filter).length.toString().padStart(2,"0")}</span></button>)}</div>
        <div className="project-grid">{visibleProjects.map((project) => <article className="project-card" key={project.number}>
          <div className="project-top"><span className="project-number">{project.number} / 06</span><span className="project-type">{project.type}</span></div>
          <div className={"project-visual visual-" + project.number}><div className="visual-grid" /><div className="visual-symbol">{project.number === "01" ? "↗" : project.number === "02" ? "◉" : project.number === "03" ? "⌁" : project.number === "04" ? "▤" : project.number === "05" ? "⌘" : "◇"}</div><span className="visual-caption">N / J — LAB NOTES</span></div>
          <div className="project-content"><h3>{project.name}</h3><p>{project.description}</p><div className="stack-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div><a className="project-link" href={project.href} target="_blank" rel="noreferrer">{project.label} <span>↗</span></a></div>
        </article>)}</div>
      </section>

      <section className="about-section" id="about"><div className="section-wrap about-layout">
        <div className="about-title"><div className="eyebrow">02 / THE APPROACH</div><h2>Engineering<br />with <span className="gradient-text">intent.</span></h2><p className="about-statement">Good software is more than code. It is clear thinking, sound architecture and thoughtful execution — built around the people who use it.</p><a className="text-link" href="mailto:contactus@nikhiljahagirdar.com">Start a conversation ↗</a></div>
        <div className="about-detail"><div className="about-note"><span className="note-index">A.</span><div><h3>Think in systems</h3><p>Translate complex requirements into pragmatic architecture, clear boundaries, secure integrations and systems that can evolve.</p></div></div><div className="about-note"><span className="note-index">B.</span><div><h3>Build end to end</h3><p>Stay hands-on across interfaces, APIs, data models, cloud infrastructure, automation and production readiness.</p></div></div><div className="about-note"><span className="note-index">C.</span><div><h3>Make technology useful</h3><p>Apply AI, automation and modern platforms where they solve real problems — not just because they are new.</p></div></div></div>
      </div></section>

      <section className="skills-section section-wrap"><div className="section-heading compact-heading"><div><div className="eyebrow">03 / TOOLKIT</div><h2>Tools I use to<br /><span className="muted-heading">make things real.</span></h2></div><p>A broad engineering toolkit, selected to fit the problem — from product interfaces to distributed cloud systems.</p></div><div className="skills-grid">{skills.map(([category, ...items], index) => <div className="skill-group" key={category}><span className="skill-index">0{index + 1}</span><h3>{category}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></section>

      <section className="experience-section" id="experience"><div className="section-wrap"><div className="section-heading"><div><div className="eyebrow">04 / EXPERIENCE</div><h2>Experience that<br /><span className="muted-heading">connects the dots.</span></h2></div><p>More than two decades building software — combining hands-on engineering with architecture, delivery leadership and product thinking.</p></div><div className="timeline">{career.map((item, index) => <div className="timeline-item" key={item.company}><span className="timeline-index">0{index + 1}</span><div className="timeline-main"><h3>{item.role}</h3><span className="timeline-company">{item.company}</span><p>{item.detail}</p></div><span className="timeline-date">{item.date}</span></div>)}</div></div></section>

      <section className="contact-section section-wrap" id="contact"><div className="contact-card"><div className="contact-copy"><div className="eyebrow">05 / GET IN TOUCH</div><h2>Have a challenge<br />worth <span className="gradient-text">solving?</span></h2><p>Whether you’re building a product, modernizing a platform or exploring an architecture challenge, I’d be glad to hear from you.</p><div className="contact-details"><a href="mailto:contactus@nikhiljahagirdar.com">contactus@nikhiljahagirdar.com ↗</a><a href="tel:+919900579940">+91 99005 79940</a><span>Bengaluru, India · Open to remote</span></div><div className="contact-social"><a href="https://github.com/nikhiljahagirdar" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="/Nikhil-Jahagirdar-Resume.txt" download>DOWNLOAD RÉSUMÉ ↓</a></div></div>
        <form className="contact-form" onSubmit={sendMessage}><div className="form-intro">SEND A MESSAGE <span>— I’LL GET BACK TO YOU</span></div><label>Your name<input name="name" placeholder="How should I address you?" required /></label><label>Email address<input name="email" type="email" placeholder="you@company.com" required /></label><label>What would you like to discuss?<textarea name="message" rows={4} placeholder="Tell me a little about your project or opportunity..." required /></label><button className="button button-primary form-submit" type="submit">Compose email <span>↗</span></button><p className="form-note">This opens your email app with the message pre-filled. No data is stored on this site.</p></form>
      </div></section>

      <footer className="site-footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">NJ</span><span>NIKHIL JAHAGIRDAR<span className="brand-sub">ENGINEERING PORTFOLIO</span></span></a><span>DESIGNED WITH CLARITY. BUILT WITH PURPOSE.</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} NIKHIL JAHAGIRDAR</span></footer>
    </main>
  );
}
