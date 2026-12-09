"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check,
  ChevronRight, Download, ExternalLink, Github, GraduationCap, Mail,
  MapPin, Menu, Moon, Phone, Sun, X, Code2, Layers3, Sparkles,
  ShieldCheck, Cloud, Database, Award, Printer
} from "lucide-react";
import { cvData } from "@/lib/cvData";

const projects = [
  { id: "01", title: "Fleet & Mobility SaaS", group: "SaaS Platforms", text: "A multi-tenant fleet operations product covering vehicles, bookings, maintenance, billing and business insights.", stack: ["Next.js", "Node.js", "PostgreSQL", "Drizzle"], url: "https://github.com/nikhiljahagirdar/autodiary", icon: Layers3, accent: "from-blue-100 to-indigo-50 dark:from-blue-950 dark:to-indigo-950" },
  { id: "02", title: "AI Appointment Setter", group: "AI & Automation", text: "A voice-first appointment experience combining conversational AI, speech services and tenant-aware booking workflows.", stack: ["Next.js", "NestJS", "Google Cloud", "PostgreSQL"], url: "https://github.com/nikhiljahagirdar/ai-appointment-setter", icon: Sparkles, accent: "from-violet-100 to-fuchsia-50 dark:from-violet-950 dark:to-fuchsia-950" },
  { id: "03", title: "Stripe Solo", group: "SaaS Platforms", text: "A product interface for Stripe account operations, subscription management, billing visibility and data synchronization.", stack: ["React", "Node.js", "Stripe API", "TypeScript"], url: "https://github.com/nikhiljahagirdar/stripe-solo-ui", icon: Database, accent: "from-cyan-100 to-sky-50 dark:from-cyan-950 dark:to-sky-950" },
  { id: "04", title: "Document AI & RAG", group: "AI & Automation", text: "Document-focused AI workflows for ingestion, retrieval and question answering, built around practical product experiences.", stack: ["Python", "FastAPI", "LLMs", "Vector Search"], url: "https://github.com/nikhiljahagirdar/document-llm-first-ui", icon: Code2, accent: "from-amber-100 to-orange-50 dark:from-amber-950 dark:to-orange-950" },
  { id: "05", title: "Cloudara", group: "Architecture", text: "An engineering initiative exploring cloud architecture, reusable platform patterns and modern product delivery.", stack: ["Cloud", "TypeScript", "Platform Engineering"], url: "https://github.com/nikhiljahagirdar/cloudara", icon: Cloud, accent: "from-emerald-100 to-teal-50 dark:from-emerald-950 dark:to-teal-950" },
  { id: "06", title: "Zorynthiq", group: "Architecture", text: "An evolving engineering initiative focused on contemporary application architecture and platform capabilities.", stack: ["TypeScript", "Cloud", "Architecture"], url: "https://github.com/nikhiljahagirdar/Zorynthiq", icon: ShieldCheck, accent: "from-rose-100 to-pink-50 dark:from-rose-950 dark:to-pink-950" }
];

const filters = ["All", "SaaS Platforms", "AI & Automation", "Architecture"] as const;
const cvTabs = [
  { id: "profile", label: "Profile", icon: BriefcaseBusiness },
  { id: "experience", label: "Experience", icon: Layers3 },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "certifications", label: "Certifications", icon: Award }
] as const;
type CvTab = typeof cvTabs[number]["id"];

const skillGroups = [
  { title: "Cloud & Infrastructure", icon: Cloud, items: cvData.technicalSkills.cloud },
  { title: "Backend Engineering", icon: Code2, items: cvData.technicalSkills.backend },
  { title: "Frontend Engineering", icon: Layers3, items: cvData.technicalSkills.frontend },
  { title: "Databases & Storage", icon: Database, items: cvData.technicalSkills.databases },
  { title: "AI & Automation", icon: Sparkles, items: cvData.technicalSkills.aiAndAutomation },
  { title: "Security & DevSecOps", icon: ShieldCheck, items: [...cvData.technicalSkills.security, ...cvData.technicalSkills.devops] },
  { title: "Analytics & Revenue Systems", icon: BriefcaseBusiness, items: cvData.technicalSkills.analytics }
];

function SectionLabel({ children, number }: { children: React.ReactNode; number: string }) {
  return <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300"><span>{number}</span><span className="h-px w-8 bg-blue-300 dark:bg-blue-700" /><span>{children}</span></div>;
}

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [activeCvTab, setActiveCvTab] = useState<CvTab>("profile");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = useMemo(() => filter === "All" ? projects : projects.filter((p) => p.group === filter), [filter]);

  function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent("Name: " + name + "\\nEmail: " + email + "\\n\\n" + message);
    window.location.href = "mailto:contactus@nikhiljahagirdar.com?subject=" + subject + "&body=" + body;
  }

  const closeMenu = () => setMenuOpen(false);
  const handlePrint = () => window.print();

  return (
    <div className={darkMode ? "dark" : ""}>
      <main className="min-h-screen overflow-x-hidden bg-[#fbfaf7] font-sans text-slate-900 transition-colors duration-300 dark:bg-[#0b1020] dark:text-slate-100">
        <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#fbfaf7]/90 backdrop-blur-xl dark:border-slate-800 dark:bg-[#0b1020]/90 print:hidden">
          <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
            <a href="#home" onClick={closeMenu} className="group flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-slate-950 text-sm font-bold tracking-tight text-white shadow-sm dark:bg-blue-500 dark:text-slate-950">NJ</span>
              <span className="leading-tight"><span className="block text-sm font-bold tracking-[0.08em]">NIKHIL JAHAGIRDAR</span><span className="mt-1 block text-[9px] font-semibold tracking-[0.2em] text-slate-500 dark:text-slate-400">SOLUTION ARCHITECT</span></span>
            </a>
            <nav className={(menuOpen ? "absolute left-0 right-0 top-[76px] flex flex-col border-b border-slate-200 bg-[#fbfaf7] p-5 shadow-lg dark:border-slate-800 dark:bg-[#0b1020] " : "hidden ") + "items-stretch gap-5 text-sm font-medium text-slate-600 dark:text-slate-300 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none dark:md:bg-transparent"}>
              <a href="#work" onClick={closeMenu} className="transition hover:text-blue-700 dark:hover:text-blue-300">Work</a>
              <a href="#about" onClick={closeMenu} className="transition hover:text-blue-700 dark:hover:text-blue-300">Approach</a>
              <a href="#resume" onClick={closeMenu} className="transition hover:text-blue-700 dark:hover:text-blue-300">CV</a>
              <a href="#contact" onClick={closeMenu} className="transition hover:text-blue-700 dark:hover:text-blue-300">Contact</a>
              <a href="#resume" onClick={closeMenu} className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-800 dark:bg-blue-500 dark:text-slate-950 dark:hover:bg-blue-400">View CV <ArrowUpRight size={14} /></a>
            </nav>
            <div className="flex items-center gap-2">
              <button onClick={() => setDarkMode(!darkMode)} aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"} className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:border-blue-500 print:hidden">{darkMode ? <Sun size={17} /> : <Moon size={17} />}</button>
              <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} className="grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200 md:hidden print:hidden">{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
            </div>
          </div>
        </header>

        <section id="home" className="relative isolate overflow-hidden border-b border-slate-200 dark:border-slate-800 print:hidden">
          <div className="pointer-events-none absolute -right-32 -top-40 -z-10 size-[580px] rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-900/20" />
          <div className="pointer-events-none absolute -bottom-48 left-1/4 -z-10 size-[440px] rounded-full bg-violet-100/70 blur-3xl dark:bg-indigo-950/40" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-20 sm:px-8 md:pb-28 md:pt-28 lg:grid-cols-[1.1fr_.9fr] lg:px-12">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"><span className="size-1.5 rounded-full bg-emerald-500" /> Enterprise architecture · Product engineering</div>
              <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-[-0.065em] text-slate-950 sm:text-6xl lg:text-[76px] dark:text-white">I architect and build <span className="text-blue-700 dark:text-blue-400">software that scales.</span></h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">I’m Nikhil — an Enterprise Solution Architect and Full Stack Engineer shaping cloud-native platforms, SaaS products and intelligent digital experiences.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#work" className="inline-flex h-12 items-center gap-3 rounded-xl bg-blue-700 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-900/10 transition hover:-translate-y-0.5 hover:bg-blue-800 dark:bg-blue-500 dark:text-slate-950 dark:hover:bg-blue-400">Explore selected work <ArrowDownRight size={17} /></a>
                <a href="mailto:contactus@nikhiljahagirdar.com" className="inline-flex h-12 items-center gap-3 rounded-xl border border-slate-300 bg-white/70 px-5 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-blue-500">Let’s talk <ArrowUpRight size={16} /></a>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200 pt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:border-slate-800 dark:text-slate-400"><span className="inline-flex items-center gap-2"><MapPin size={13} /> India</span><span>18+ years in engineering</span><span>Remote & global opportunities</span></div>
            </div>
            <div className="relative mx-auto flex aspect-square w-full max-w-[470px] items-center justify-center">
              <div className="absolute inset-[8%] rounded-full border border-blue-200 dark:border-blue-900" />
              <div className="absolute inset-[17%] rounded-full border border-dashed border-slate-300 dark:border-slate-700" />
              <div className="absolute inset-[27%] rounded-full bg-gradient-to-br from-blue-100 via-white to-violet-100 shadow-[0_25px_90px_-35px_rgba(37,99,235,0.35)] dark:from-blue-950 dark:via-slate-900 dark:to-violet-950" />
              <div className="relative flex size-44 flex-col items-center justify-center rounded-full border border-white/80 bg-white/80 shadow-2xl shadow-blue-900/10 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 sm:size-52"><span className="text-6xl font-extrabold tracking-[-0.09em] text-slate-900 dark:text-white">NJ</span><span className="mt-3 text-[9px] font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">Design · Build · Evolve</span></div>
              <div className="absolute right-[4%] top-[18%] rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900"><span className="block text-[9px] font-bold uppercase tracking-widest text-slate-400">Focus</span><span className="mt-1 block text-xs font-semibold text-slate-800 dark:text-slate-100">Architecture + AI</span></div>
              <div className="absolute bottom-[15%] left-[1%] rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900"><span className="block text-[9px] font-bold uppercase tracking-widest text-slate-400">Experience</span><span className="mt-1 block text-xs font-semibold text-slate-800 dark:text-slate-100">18+ years</span></div>
              <span className="absolute left-[14%] top-[17%] size-3 rounded-full bg-blue-500 ring-8 ring-blue-500/10" /><span className="absolute bottom-[20%] right-[12%] size-2.5 rounded-full bg-violet-500 ring-8 ring-violet-500/10" />
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60 print:hidden">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 px-5 py-8 sm:px-8 md:grid-cols-4 lg:px-12">
            {[["18+","Years of experience"],["End-to-end","Architecture to delivery"],["AI + Cloud","Modern product engineering"],["Global","Enterprise & product work"]].map(([value,label]) => <div key={label}><div className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{value}</div><div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-500 dark:text-slate-400">{label}</div></div>)}
          </div>
        </section>

        <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28 lg:px-12 print:hidden">
          <SectionLabel number="01">Selected work</SectionLabel>
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"><h2 className="text-4xl font-bold leading-tight tracking-[-0.055em] text-slate-950 sm:text-5xl dark:text-white">Ideas turned into<br/><span className="text-slate-400 dark:text-slate-500">working systems.</span></h2><p className="max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">A selection of product builds and engineering initiatives across SaaS, AI and cloud architecture. Explore the code and repositories.</p></div>
          <div className="mb-7 flex flex-wrap gap-2">{filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={filter === item ? "rounded-full bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white dark:bg-blue-500 dark:text-slate-950" : "rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500"}>{item}<span className="ml-2 opacity-60">{item === "All" ? projects.length : projects.filter(p => p.group === item).length}</span></button>)}</div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{visibleProjects.map((p) => { const Icon = p.icon; return <article key={p.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-900">
            <div className={"relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br " + p.accent}><div className="absolute inset-0 bg-[linear-gradient(rgba(100,116,139,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(100,116,139,.18)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" /><div className="grid size-20 place-items-center rounded-2xl border border-white/70 bg-white/70 text-slate-800 shadow-lg backdrop-blur transition group-hover:scale-105 dark:border-white/10 dark:bg-slate-900/70 dark:text-white"><Icon size={34} strokeWidth={1.5} /></div><span className="absolute left-5 top-4 text-[10px] font-bold tracking-[0.15em] text-slate-500/80">{p.id} / 06</span><span className="absolute bottom-4 right-5 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500/80">{p.group}</span></div>
            <div className="p-6"><h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">{p.title}</h3><p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600 dark:text-slate-300">{p.text}</p><div className="mt-5 flex flex-wrap gap-2">{p.stack.map(t => <span key={t} className="rounded-md bg-slate-100 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{t}</span>)}</div><a href={p.url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-bold text-blue-700 transition group-hover:gap-3 dark:border-slate-800 dark:text-blue-300">Explore repository <ExternalLink size={13}/></a></div>
          </article>; })}</div>
        </section>

        <section id="about" className="border-y border-slate-200 bg-[#f1f4f9] dark:border-slate-800 dark:bg-slate-900/60 print:hidden">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-24 lg:px-12">
            <div><SectionLabel number="02">The approach</SectionLabel><h2 className="text-4xl font-bold leading-tight tracking-[-0.055em] text-slate-950 sm:text-5xl dark:text-white">Engineering<br/>with <span className="text-blue-700 dark:text-blue-400">intent.</span></h2><p className="mt-7 max-w-lg text-base leading-8 text-slate-600 dark:text-slate-300">Good software is more than code. It is clear thinking, sound architecture and thoughtful execution — built around the people who use it.</p><a href="mailto:contactus@nikhiljahagirdar.com" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:gap-3 dark:text-blue-300">Start a conversation <ArrowRight size={16}/></a></div>
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950">
              {[["01","Think in systems","Translate complex requirements into pragmatic architecture, clear boundaries, secure integrations and systems that can evolve."],["02","Build end to end","Stay hands-on across interfaces, APIs, data models, cloud infrastructure, automation and production readiness."],["03","Make technology useful","Apply AI and automation where they solve real problems — not just because they are new."]].map(([n,title,body]) => <div key={n} className="flex gap-5 py-7"><span className="pt-1 text-xs font-bold text-blue-700 dark:text-blue-300">{n}</span><div><h3 className="font-bold text-slate-900 dark:text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{body}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12 print:hidden">
          <SectionLabel number="03">Technical toolkit</SectionLabel><div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"><h2 className="text-4xl font-bold tracking-[-0.055em] text-slate-950 sm:text-5xl dark:text-white">Tools I use to<br/><span className="text-slate-400 dark:text-slate-500">make things real.</span></h2><p className="max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">A broad engineering toolkit selected to fit the problem — from product interfaces to distributed cloud systems.</p></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skillGroups.map((group) => { const Icon = group.icon; return <div key={group.title} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"><Icon size={18}/></span><h3 className="font-bold text-slate-900 dark:text-white">{group.title}</h3></div><div className="mt-5 flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item}</span>)}</div></div>; })}</div>
        </section>

        <section id="resume" className="scroll-mt-20 border-y border-slate-200 bg-[#f1f4f9] py-20 dark:border-slate-800 dark:bg-slate-900/50 md:py-28 print:bg-white print:py-0">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end print:hidden"><div><SectionLabel number="04">Curriculum vitae</SectionLabel><h2 className="text-4xl font-bold tracking-[-0.055em] text-slate-950 sm:text-5xl dark:text-white">The experience<br/><span className="text-slate-400 dark:text-slate-500">behind the work.</span></h2><p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">Explore the CV by section. The print option creates a clean, complete CV layout that you can save as a PDF.</p></div><button onClick={handlePrint} className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 dark:bg-blue-500 dark:text-slate-950 dark:hover:bg-blue-400"><Download size={16}/> Download CV / Save as PDF</button></div>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950 print:hidden">
              <div className="border-b border-slate-200 bg-white px-5 pt-5 dark:border-slate-800 dark:bg-slate-950 sm:px-7"><div className="flex flex-wrap gap-2" role="tablist" aria-label="CV sections">{cvTabs.map((tab) => { const Icon = tab.icon; return <button key={tab.id} role="tab" aria-selected={activeCvTab === tab.id} onClick={() => setActiveCvTab(tab.id)} className={activeCvTab === tab.id ? "inline-flex items-center gap-2 rounded-t-xl border border-b-0 border-slate-200 bg-[#f1f4f9] px-4 py-3 text-xs font-bold text-blue-800 dark:border-slate-700 dark:bg-slate-900 dark:text-blue-300" : "inline-flex items-center gap-2 rounded-t-xl border border-transparent px-4 py-3 text-xs font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white"}><Icon size={15}/>{tab.label}</button>; })}</div></div>
              <div className="min-h-[360px] p-6 sm:p-9">
                {activeCvTab === "profile" && <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Professional profile</p><h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{cvData.headline}</h3><p className="mt-5 text-sm leading-8 text-slate-600 dark:text-slate-300">{cvData.profileSummary}</p><h4 className="mt-8 text-sm font-bold text-slate-900 dark:text-white">Core competencies</h4><div className="mt-3 flex flex-wrap gap-2">{cvData.coreCompetencies.map((item) => <span key={item} className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-800 dark:bg-blue-950/60 dark:text-blue-200">{item}</span>)}</div></div><aside className="rounded-2xl bg-[#f1f4f9] p-6 dark:bg-slate-900"><h4 className="font-bold text-slate-900 dark:text-white">Contact details</h4><div className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-300"><p className="flex gap-3"><Mail size={16} className="shrink-0 text-blue-700 dark:text-blue-300"/>{cvData.personalInformation.email}</p><p className="flex gap-3"><Phone size={16} className="shrink-0 text-blue-700 dark:text-blue-300"/>{cvData.personalInformation.phone}</p><p className="flex gap-3"><MapPin size={16} className="shrink-0 text-blue-700 dark:text-blue-300"/>{cvData.personalInformation.location}</p><p className="flex gap-3"><Github size={16} className="shrink-0 text-blue-700 dark:text-blue-300"/>github.com/nikhiljahagirdar</p></div><div className="mt-7 border-t border-slate-200 pt-5 dark:border-slate-700"><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Career highlights</p><p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">18+ years</p><p className="text-xs text-slate-500">Software engineering & architecture</p></div></aside></div>}
                {activeCvTab === "experience" && <div><p className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Professional experience</p><div className="space-y-0">{cvData.workExperience.map((job, index) => <div key={job.company + job.duration} className="grid gap-2 border-b border-slate-100 py-5 first:pt-0 last:border-0 dark:border-slate-800 md:grid-cols-[1fr_auto]"><div><h3 className="font-bold text-slate-900 dark:text-white">{job.role}</h3><p className="mt-1 text-sm font-semibold text-blue-700 dark:text-blue-300">{job.company}{"location" in job && job.location ? " · " + job.location : ""}</p>{"responsibilities" in job && job.responsibilities && <ul className="mt-3 space-y-1.5">{job.responsibilities.map((r) => <li key={r} className="flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-400"><Check size={14} className="mt-1 shrink-0 text-emerald-600"/>{r}</li>)}</ul>}</div><span className="text-xs font-semibold text-slate-500 md:pt-1">{job.duration}</span></div>)}</div></div>}
                {activeCvTab === "skills" && <div><p className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Technical expertise</p><div className="grid gap-5 sm:grid-cols-2">{skillGroups.map((group) => <div key={group.title} className="rounded-xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-bold text-slate-900 dark:text-white">{group.title}</h3><div className="mt-3 flex flex-wrap gap-2">{group.items.map(item => <span key={item} className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item}</span>)}</div></div>)}</div></div>}
                {activeCvTab === "education" && <div><p className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Education</p><div className="grid gap-4 md:grid-cols-2">{cvData.education.map((item) => <div key={item.institution} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800"><span className="text-xs font-bold text-blue-700 dark:text-blue-300">{item.year}</span><h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{item.degree}</h3><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.institution}</p></div>)}</div></div>}
                {activeCvTab === "certifications" && <div><p className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Professional certifications</p><div className="grid gap-4 md:grid-cols-2">{cvData.certifications.map((item) => <div key={item} className="flex gap-4 rounded-2xl border border-slate-200 p-6 dark:border-slate-800"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300"><Award size={20}/></span><div><h3 className="font-bold text-slate-900 dark:text-white">{item.split(" - ")[0]}</h3><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.split(" - ").slice(1).join(" - ")}</p></div></div>)}</div></div>}
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"><span>CV · Nikhil Jahagirdar</span><span className="inline-flex items-center gap-1">Section {cvTabs.findIndex(t => t.id === activeCvTab) + 1} of {cvTabs.length}<ChevronRight size={13}/></span></div>
            </div>
            <div className="hidden print:block">
              <div className="border-b-2 border-slate-900 pb-5"><h1 className="text-3xl font-extrabold text-slate-950">{cvData.personalInformation.fullName}</h1><p className="mt-2 text-sm font-semibold text-slate-700">{cvData.headline}</p><p className="mt-2 text-xs text-slate-600">{cvData.personalInformation.email} · {cvData.personalInformation.phone} · {cvData.personalInformation.location} · github.com/nikhiljahagirdar</p></div>
              <section className="mt-6"><h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">Professional Summary</h2><p className="mt-2 text-xs leading-5 text-slate-700">{cvData.profileSummary}</p><h3 className="mt-4 text-xs font-bold uppercase text-slate-900">Core Competencies</h3><p className="mt-1 text-xs leading-5 text-slate-700">{cvData.coreCompetencies.join(" · ")}</p></section>
              <section className="mt-6"><h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">Professional Experience</h2>{cvData.workExperience.map(job => <div key={job.company + job.duration} className="mt-3 break-inside-avoid"><div className="flex justify-between gap-4"><h3 className="text-xs font-bold text-slate-900">{job.role} — {job.company}{"location" in job && job.location ? ", " + job.location : ""}</h3><span className="shrink-0 text-[10px] text-slate-600">{job.duration}</span></div>{"responsibilities" in job && job.responsibilities && <ul className="mt-1 list-disc pl-4 text-[10px] leading-4 text-slate-700">{job.responsibilities.map(r => <li key={r}>{r}</li>)}</ul>}</div>)}</section>
              <section className="mt-6 break-inside-avoid"><h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">Technical Skills</h2>{skillGroups.map(group => <p key={group.title} className="mt-2 text-[10px] leading-4 text-slate-700"><strong>{group.title}: </strong>{group.items.join(", ")}</p>)}</section>
              <section className="mt-6 break-inside-avoid"><h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">Education</h2>{cvData.education.map(item => <p key={item.institution} className="mt-2 text-xs text-slate-700"><strong>{item.degree}</strong> — {item.institution}, {item.year}</p>)}</section>
              <section className="mt-6 break-inside-avoid"><h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">Certifications</h2>{cvData.certifications.map(item => <p key={item} className="mt-2 text-xs text-slate-700">{item}</p>)}</section>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12 print:hidden">
          <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[1fr_.85fr]">
            <div className="bg-slate-950 p-8 text-white sm:p-12 dark:bg-blue-950"><SectionLabel number="05">Get in touch</SectionLabel><h2 className="mt-6 text-4xl font-bold leading-tight tracking-[-0.055em] sm:text-5xl">Have a challenge<br/>worth <span className="text-blue-300">solving?</span></h2><p className="mt-6 max-w-md text-sm leading-7 text-slate-300">Whether you’re building a product, modernizing a platform or exploring an architecture challenge, I’d be glad to hear from you.</p><div className="mt-9 space-y-4 text-sm text-slate-200"><a className="flex items-center gap-3 hover:text-blue-300" href="mailto:contactus@nikhiljahagirdar.com"><Mail size={16}/>contactus@nikhiljahagirdar.com</a><a className="flex items-center gap-3 hover:text-blue-300" href="tel:+919900579940"><Phone size={16}/>+91 99005 79940</a><p className="flex items-center gap-3 text-slate-400"><MapPin size={16}/>India · Open to remote and global work</p></div><a href="https://github.com/nikhiljahagirdar" target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-300 hover:text-white"><Github size={16}/> GitHub profile <ArrowUpRight size={14}/></a></div>
            <form onSubmit={sendMessage} className="p-8 sm:p-12"><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Send a message</p><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Your email application will open with your message pre-filled.</p><label className="mt-7 block text-xs font-semibold text-slate-700 dark:text-slate-300">Your name<input name="name" required placeholder="How should I address you?" className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-blue-500"/></label><label className="mt-5 block text-xs font-semibold text-slate-700 dark:text-slate-300">Email address<input name="email" type="email" required placeholder="you@company.com" className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-blue-500"/></label><label className="mt-5 block text-xs font-semibold text-slate-700 dark:text-slate-300">Message<textarea name="message" required rows={4} placeholder="Tell me about your project or opportunity..." className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-blue-500"/></label><button type="submit" className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-700 text-sm font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-500 dark:text-slate-950 dark:hover:bg-blue-400">Compose email <ArrowUpRight size={16}/></button><p className="mt-3 text-center text-[11px] text-slate-400">No form data is stored on this website.</p></form>
          </div>
        </section>

        <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 print:hidden"><div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-xs text-slate-500 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12"><a href="#home" className="font-bold tracking-[0.12em] text-slate-900 dark:text-white">NIKHIL JAHAGIRDAR <span className="font-normal text-slate-400">/ PORTFOLIO</span></a><span>DESIGNED WITH CLARITY · BUILT WITH PURPOSE</span><a href="#home" className="font-semibold hover:text-blue-700 dark:hover:text-blue-300">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} NIKHIL JAHAGIRDAR</span></div></footer>
      </main>
    </div>
  );
}
