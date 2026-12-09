"use client";
import { useMemo, useState } from "react";

const projects = [
  { id: "01", title: "Fleet & Mobility SaaS", group: "SaaS Platforms", text: "A multi-tenant fleet operations product covering vehicles, bookings, maintenance, billing and business insights.", stack: ["Next.js", "Node.js", "PostgreSQL", "Drizzle"], url: "https://github.com/nikhiljahagirdar/autodiary" },
  { id: "02", title: "AI Appointment Setter", group: "AI & Automation", text: "A voice-first appointment experience combining conversational AI, speech services and tenant-aware booking workflows.", stack: ["Next.js", "NestJS", "Google Cloud", "PostgreSQL"], url: "https://github.com/nikhiljahagirdar/ai-appointment-setter" },
  { id: "03", title: "Stripe Solo", group: "SaaS Platforms", text: "A product interface for Stripe account operations, subscription management, billing visibility and data synchronization.", stack: ["React", "Node.js", "Stripe API", "TypeScript"], url: "https://github.com/nikhiljahagirdar/stripe-solo-ui" },
  { id: "04", title: "Document AI & RAG", group: "AI & Automation", text: "Document-focused AI workflows for ingestion, retrieval and question answering, built around practical product experiences.", stack: ["Python", "FastAPI", "LLMs", "Vector Search"], url: "https://github.com/nikhiljahagirdar/document-llm-first-ui" },
  { id: "05", title: "Cloudara", group: "Architecture", text: "An engineering initiative exploring cloud architecture, reusable platform patterns and modern product delivery.", stack: ["Cloud", "TypeScript", "Platform Engineering"], url: "https://github.com/nikhiljahagirdar/cloudara" },
  { id: "06", title: "Zorynthiq", group: "Architecture", text: "An evolving engineering initiative focused on contemporary application architecture and platform capabilities.", stack: ["TypeScript", "Cloud", "Architecture"], url: "https://github.com/nikhiljahagirdar/Zorynthiq" }
];
const skills = [
  ["Frontend", "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  ["Backend", "Node.js", "NestJS", "Fastify", "Express", ".NET", "C#", "Spring Boot", "Python"],
  ["Architecture", "Microservices", "API-first design", "Distributed systems", "Event-driven systems", "Multi-tenant SaaS"],
  ["Cloud & DevOps", "Azure", "AWS", "Docker", "Kubernetes", "CI/CD", "Infrastructure automation"],
  ["Data", "PostgreSQL", "SQL Server", "Oracle", "MongoDB", "Cassandra", "Redis"],
  ["AI & Automation", "Generative AI", "LLM integrations", "AI chatbots", "RAG", "Automation workflows"]
];
const career = [
  ["Solution Architect", "Emirates NBD (ENBD)", "2023 – 2025", "Designed enterprise banking architecture, an API-first microservices strategy and secure cloud-native platform capabilities."],
  ["Technical Lead", "HCL Technologies", "Feb 2023 – Jun 2023", "Contributed technical leadership and solution design for enterprise application initiatives."],
  ["Technical Lead", "Dubai Technologies / Camion", "Aug 2022 – Nov 2022", "Provided technical leadership and full-stack engineering for business application solutions."],
  ["Solution Architect", "Exponent Technology Solutions", "Feb 2021 – Jan 2022", "Designed and delivered enterprise application and integration solutions."],
  ["Solution Architect", "FAB / Virtusa", "Nov 2020 – Feb 2021", "Contributed solution architecture for financial services technology."],
  ["Solution Architect", "GEMS Education", "Jul 2020 – Nov 2020", "Delivered application architecture and integration across education systems."],
  ["Senior Solution Architect", "Emirates Airlines (via AIQU)", "Feb 2020 – May 2020", "Worked on enterprise application delivery and solution architecture."],
  ["Lead Product Engineer", "Candela Labs", "Oct 2017 – Jun 2018", "Led product engineering and architecture for enterprise software."],
  ["Technical Architect", "HCL Technologies", "Jan 2015 – Apr 2017", "Designed enterprise software architecture and technical solutions."],
  ["Tech Lead", "Iron Mountain", "Mar 2012 – Jul 2014", "Led engineering for enterprise document and information management software."]
];
const filters = ["All", "SaaS Platforms", "AI & Automation", "Architecture"];

export default function HomePage() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = useMemo(() => filter === "All" ? projects : projects.filter((p) => p.group === filter), [filter]);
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
  return <main>
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-icon">NJ</span><span>NIKHIL JAHAGIRDAR<small>ENGINEERING PORTFOLIO</small></span></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">{menuOpen ? "CLOSE ×" : "MENU ☰"}</button>
      <nav className={menuOpen ? "navigation nav-open" : "navigation"}>
        <a href="#work" onClick={closeMenu}>Work</a><a href="#about" onClick={closeMenu}>Approach</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-download" href="/Nikhil-Jahagirdar-Resume.txt" download>Download résumé ↗</a>
      </nav>
    </header>

    <section className="hero wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><i /> ENTERPRISE ARCHITECTURE · PRODUCT ENGINEERING</div>
        <h1>I architect and build <span>software that scales.</span></h1>
        <p className="hero-lede">I’m Nikhil — an Enterprise Solution Architect and Full Stack Engineer shaping cloud-native platforms, SaaS products and intelligent digital experiences.</p>
        <div className="hero-actions"><a className="button primary" href="#work">Explore selected work <b>↘</b></a><a className="button secondary" href="mailto:contactus@nikhiljahagirdar.com">Let’s talk <b>↗</b></a></div>
        <div className="hero-meta"><span>BASED IN INDIA</span><span>OPEN TO REMOTE & GLOBAL WORK</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract orbital engineering illustration"><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" /><div className="orb-core"><strong>NJ</strong><small>DESIGN · BUILD · EVOLVE</small></div><span className="art-label label-a">SYSTEMS / PRODUCT / IMPACT</span><span className="art-label label-b">18+ YEARS IN ENGINEERING</span><i className="spark spark-a" /><i className="spark spark-b" /></div>
      <div className="hero-foot"><span>SCROLL TO EXPLORE ↓</span><span>01 — 05</span></div>
    </section>

    <section className="proof"><div><strong>18+ years</strong><small>SOFTWARE ENGINEERING</small></div><div><strong>Full cycle</strong><small>ARCHITECTURE TO DELIVERY</small></div><div><strong>AI + Cloud</strong><small>MODERN PRODUCT ENGINEERING</small></div><div><strong>Global</strong><small>ENTERPRISE & PRODUCT WORK</small></div></section>

    <section className="section wrap" id="work">
      <div className="section-heading"><div><div className="eyebrow">01 / SELECTED WORK</div><h2>Ideas turned into<br/><span>working systems.</span></h2></div><p>A selection of product builds and engineering initiatives across SaaS, AI and cloud architecture. Explore the code and repositories.</p></div>
      <div className="filters" role="group" aria-label="Filter projects">{filters.map((item) => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}<small>{item === "All" ? projects.length : projects.filter(p => p.group === item).length}</small></button>)}</div>
      <div className="project-grid">{visibleProjects.map((p) => <article className="project" key={p.id}>
        <div className="project-meta"><span>{p.id} / 06</span><span>{p.group}</span></div><div className={"project-art p" + p.id}><div className="art-grid" /><span>{["↗","◉","⌁","▤","⌘","◇"][Number(p.id)-1]}</span><small>N / J — LAB NOTES</small></div>
        <div className="project-body"><h3>{p.title}</h3><p>{p.text}</p><div className="tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div><a href={p.url} target="_blank" rel="noreferrer" className="project-link">View GitHub repository <b>↗</b></a></div>
      </article>)}</div>
    </section>

    <section className="about-band" id="about"><div className="wrap about-grid">
      <div><div className="eyebrow">02 / THE APPROACH</div><h2>Engineering<br/>with <span>intent.</span></h2><p className="about-lede">Good software is more than code. It is clear thinking, sound architecture and thoughtful execution — built around the people who use it.</p><a className="text-link" href="mailto:contactus@nikhiljahagirdar.com">Start a conversation ↗</a></div>
      <div className="principles"><div><b>A.</b><section><h3>Think in systems</h3><p>Translate complex requirements into pragmatic architecture, clear boundaries, secure integrations and systems that can evolve.</p></section></div><div><b>B.</b><section><h3>Build end to end</h3><p>Stay hands-on across interfaces, APIs, data models, cloud infrastructure, automation and production readiness.</p></section></div><div><b>C.</b><section><h3>Make technology useful</h3><p>Apply AI and automation where they solve real problems — not just because they are new.</p></section></div></div>
    </div></section>

    <section className="section wrap"><div className="section-heading"><div><div className="eyebrow">03 / TOOLKIT</div><h2>Tools I use to<br/><span>make things real.</span></h2></div><p>A versatile engineering toolkit, selected to fit the problem — from product interfaces to distributed cloud systems.</p></div><div className="skills-grid">{skills.map(([name, ...items], i) => <div className="skill" key={name}><small>0{i+1}</small><h3>{name}</h3><div className="tags">{items.map(s => <span key={s}>{s}</span>)}</div></div>)}</div></section>

    <section className="experience-band" id="experience"><div className="wrap"><div className="section-heading"><div><div className="eyebrow">04 / EXPERIENCE</div><h2>Experience that<br/><span>connects the dots.</span></h2></div><p>18+ years across enterprise software, architecture, engineering leadership and modern product delivery.</p></div><div className="timeline">{career.map(([role, company, date, detail], i) => <div className="timeline-row" key={company + date}><small>0{i+1}</small><div><h3>{role}</h3><b>{company}</b><p>{detail}</p></div><time>{date}</time></div>)}</div><p className="earlier">Earlier career: UST Global, Ignis Technology Solutions, Quadwave Consulting, Misys, ScribeTech India, ACS, AXA Business Services, Zenith Software and Convergent Communications.</p></div></section>

    <section className="section wrap contact-section" id="contact"><div className="contact-card"><div className="contact-copy"><div className="eyebrow">05 / GET IN TOUCH</div><h2>Have a challenge<br/>worth <span>solving?</span></h2><p>Whether you’re building a product, modernizing a platform or exploring an architecture challenge, I’d be glad to hear from you.</p><div className="contact-details"><a href="mailto:contactus@nikhiljahagirdar.com">contactus@nikhiljahagirdar.com ↗</a><a href="tel:+919900579940">+91 99005 79940</a><span>India · Open to remote and global work</span></div><div className="social-links"><a href="https://github.com/nikhiljahagirdar" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="/Nikhil-Jahagirdar-Resume.txt" download>DOWNLOAD RÉSUMÉ ↓</a></div></div>
      <form className="contact-form" onSubmit={sendMessage}><div className="form-title">SEND A MESSAGE <span>— OPENS YOUR EMAIL APP</span></div><label>Your name<input name="name" placeholder="How should I address you?" required/></label><label>Email address<input name="email" type="email" placeholder="you@company.com" required/></label><label>What would you like to discuss?<textarea name="message" rows={4} placeholder="Tell me about your project or opportunity..." required/></label><button className="button primary submit" type="submit">Compose email <b>↗</b></button><small className="form-note">Your email app opens with the message pre-filled. This site does not store submitted data.</small></form>
    </div></section>

    <footer className="wrap footer"><a className="brand" href="#home"><span className="brand-icon">NJ</span><span>NIKHIL JAHAGIRDAR<small>ENGINEERING PORTFOLIO</small></span></a><span>DESIGNED WITH CLARITY. BUILT WITH PURPOSE.</span><a href="#home">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} NIKHIL JAHAGIRDAR</small></footer>
  </main>;
}
