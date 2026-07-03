import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Reveal } from "@/components/portfolio/Reveal";
import { RippleButton, RippleLink } from "@/components/portfolio/RippleButton";
import profileAsset from "@/assets/profile.jpg.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Harsha Vardhini — AI/ML Engineer & Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Medishetty Harsha Vardhini — B.E. CSE (AI/ML) student building AI-driven, full-stack products with creativity, code, and purpose.",
      },
      { property: "og:title", content: "Harsha Vardhini — AI/ML Engineer & Full Stack Developer" },
      { property: "og:description", content: "Building digital experiences with creativity, code, and purpose." },
    ],
  }),
});

const skills = [
  { group: "Languages", items: ["Python", "JavaScript", "Java", "SQL"] },
  { group: "Web Development", items: ["HTML", "CSS", "Express.js"] },
  { group: "Databases", items: ["PostgreSQL"] },
  { group: "AI / ML", items: ["Machine Learning", "Artificial Intelligence"] },
  { group: "Tools & Platforms", items: ["Git", "GitHub", "Google Colab"] },
];

const projects = [
  {
    title: "FSD50K Sound Event Recognition",
    desc: "Co-authored research on pre-augmentation techniques for class-imbalanced sound event recognition using the FSD50K dataset and ResNet-18, achieving a +3.7% mAP improvement over baseline.",
    tech: ["Python", "ResNet-18", "Audio ML", "Research"],
  },

  {
    title: "Oasis — The Event Companion",
    desc: "A modern event companion platform enabling users to explore events, manage schedules, and enhance event experiences through a RESTful backend and a clean, interactive front-end.",
    tech: ["TypeScript", "Express.js", "PostgreSQL"],
    github: "https://github.com/25harshavardhini/Oasis-The-Event-Companion",
  },
  {
    title: "Election Support Assistant",
    desc: "An AI-powered civic platform that helps users explore Indian election data through state-level summaries, historical dashboards, and natural-language querying.",
    tech: ["TypeScript", "AI/ML", "Data Visualisation"],
    github: "https://github.com/25harshavardhini/ElectionSupportAssistant",
  },
  {
    title: "GramConnect",
    desc: "A rural disaster-response platform built for Uttar Pradesh. Citizens report issues without logging in; AI verifies and prioritizes reports, auto-matches nearby volunteers, and gives NGOs/admins live tracking and coordination tools.",
    tech: ["TypeScript", "AI", "Community Platform"],
    github: "https://github.com/25harshavardhini/GramConnect-",
  },
  {
    title: "MedGard AI",
    desc: "An AI-powered medical assistance tool built end-to-end during a 2-hour hackathon, demonstrating rapid prototyping under pressure.",
    tech: ["Python", "AI/ML"],
    github: null,
  },
];

const experience = [
  { title: "AI Hackathon — MedGard AI", body: "Built a proof-of-concept medical AI platform end-to-end in 2 hours." },
  {
    title: "India–Germany Collaboration",
    body: "Completed an intercultural communication project, building global teamwork and cross-cultural collaboration skills.",
  },
  {
    title: "nasscom Prompt-to-Production",
    body: "Contributed to nasscom's AI scaffolding initiative, gaining production AI workflow experience.",
  },
  {
    title: "PRAKALP Science Fair",
    body: "Participated in inter-college science fair; received certificate for innovative project.",
  },
  {
    title: "Technology Advocacy",
    body: "Regularly shares AI project learnings and insights on LinkedIn to encourage peer learning.",
  },
];

const facts = [
  "🎓 B.E. CSE (AI/ML) Student",
  "💻 Full Stack Developer",
  "🤖 AI Enthusiast",
  "🌏 Cross-Cultural Collaborator (India–Germany)",
  "🚀 Future AI/ML Engineer",
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full glass-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ink-soft)]">
      <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
      {children}
    </div>
  );
}

function Portfolio() {
  const resumeUrl = resumeAsset.url;

  return (
    <div id="home" className="min-h-screen overflow-x-hidden text-[color:var(--ink)]">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-36 sm:pt-40 pb-20 sm:pb-28 px-4">
        <div className="mx-auto grid max-w-6xl grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div className="animate-fade-up">
            <span className="text-sm font-medium text-[color:var(--ink-soft)] font-[Inter]">👋 Hello, I'm</span>
            <h1 className="mt-3 font-[Sora] font-extrabold leading-[0.95] text-[clamp(2.4rem,6vw,4.5rem)]">
              MEDISHETTY
              <br />
              <span className="bg-gradient-to-r from-[color:var(--accent)] to-[#6BA9D8] bg-clip-text text-transparent">
                HARSHA VARDHINI
              </span>
            </h1>
            <p className="mt-5 text-lg sm:text-xl font-[Sora] font-semibold text-[color:var(--ink)]">
              Full Stack Developer & Aspiring AI Engineer
            </p>
            <p className="mt-3 max-w-lg text-base text-[color:var(--ink-soft)] leading-relaxed">
              Building digital experiences with creativity, code, and purpose.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <RippleLink href="#projects" variant="primary">
                View Projects
              </RippleLink>
              <RippleLink href={resumeUrl} download="Harsha-Vardhini-Resume.pdf" variant="ghost">
                ↓ Download CV
              </RippleLink>
              <RippleLink href="#contact" variant="outline">
                Contact Me
              </RippleLink>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end animate-fade-in">
            {/* floating gradient blobs */}
            <div
              aria-hidden
              className="absolute -top-8 -left-6 h-56 w-56 rounded-full bg-[color:var(--peach)] blur-3xl opacity-80 animate-blob"
            />
            <div
              aria-hidden
              className="absolute -bottom-10 -right-4 h-64 w-64 rounded-full bg-[color:var(--sky)] blur-3xl opacity-80 animate-blob"
              style={{ animationDelay: "-4s" }}
            />
            <div
              aria-hidden
              className="absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60 blur-2xl"
            />

            <div className="relative animate-float">
              <div className="glass rounded-[2rem] p-3 shadow-[var(--shadow-lift)]">
                <div className="overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-[color:var(--peach)] to-[color:var(--sky)]">
                  <img
                    src={profileAsset.url}
                    alt="Medishetty Harsha Vardhini"
                    className="h-[420px] w-[320px] sm:h-[480px] sm:w-[360px] object-cover"
                    loading="eager"
                  />
                </div>
              </div>
              {/* corner chips */}
              <div className="absolute -left-6 top-10 glass rounded-2xl px-3 py-2 text-xs font-semibold shadow-[var(--shadow-glass)] hidden sm:block">
                🤖 AI / ML
              </div>
              <div className="absolute -right-4 bottom-16 glass rounded-2xl px-3 py-2 text-xs font-semibold shadow-[var(--shadow-glass)] hidden sm:block">
                💻 Full Stack
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-4 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
          <Reveal>
            <SectionLabel>About</SectionLabel>
            <h2 className="mt-4 font-[Sora] font-bold text-3xl sm:text-4xl leading-tight">
              Curious builder at the intersection of{" "}
              <span className="italic text-[color:var(--accent-foreground)]">AI</span> and real people.
            </h2>
            <p className="mt-5 text-[color:var(--ink-soft)] leading-relaxed text-base sm:text-lg">
              I'm Harsha, a B.E. CSE (AI/ML) student passionate about building AI-driven applications and solving
              real-world problems. I've built and shipped independent projects spanning civic tech, rural community
              platforms, and healthcare AI, participated in hackathons and international collaborations, and I actively
              share what I learn to help other students grow. I'm eager to build scalable, impactful, cloud-ready
              solutions as a future AI/ML engineer.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass rounded-3xl p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ink-soft)]">
                Quick facts
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {facts.map((f) => (
                  <li key={f} className="cursor-default glass-peach rounded-full px-4 py-2 text-sm font-medium lift">
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white/50 p-3">
                  <div className="font-[Sora] text-2xl font-bold">4+</div>
                  <div className="text-[10px] uppercase tracking-wider text-[color:var(--ink-soft)]">Projects</div>
                </div>
                <div className="rounded-2xl bg-white/50 p-3">
                  <div className="font-[Sora] text-2xl font-bold">5+</div>
                  <div className="text-[10px] uppercase tracking-wider text-[color:var(--ink-soft)]">Milestones</div>
                </div>
                <div className="rounded-2xl bg-white/50 p-3">
                  <div className="font-[Sora] text-2xl font-bold">∞</div>
                  <div className="text-[10px] uppercase tracking-wider text-[color:var(--ink-soft)]">Curiosity</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <SectionLabel>Skills</SectionLabel>
            <h2 className="mt-4 font-[Sora] font-bold text-3xl sm:text-4xl">The tools in my studio</h2>
            <p className="mt-3 text-[color:var(--ink-soft)] max-w-xl mx-auto">
              A growing toolkit spanning full-stack web, data, and machine learning.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={i * 80}>
                <div className="glass rounded-3xl p-6 lift h-full">
                  <div className="flex items-center justify-between">
                    <h3 className="font-[Sora] font-semibold text-lg">{s.group}</h3>
                    <span className="text-xs font-mono text-[color:var(--ink-soft)]">0{i + 1}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span
                        key={item}
                        className="cursor-default rounded-full bg-white/70 border border-white px-3 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-[color:var(--sky)]/60"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={400}>
              <div className="rounded-3xl p-6 h-full bg-gradient-to-br from-[color:var(--peach)] to-[color:var(--sky)] border border-white/60 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ink-soft)]">
                    Certifications
                  </p>
                  <h3 className="mt-2 font-[Sora] font-semibold text-lg">Always learning</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  <li className="rounded-xl bg-white/60 px-3 py-2">🐍 Python Programming — MentiBy</li>
                  <li className="rounded-xl bg-white/60 px-3 py-2">🗄️ Database Management (DBMS) — MentiBy</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <SectionLabel>Projects</SectionLabel>
                <h2 className="mt-4 font-[Sora] font-bold text-3xl sm:text-4xl max-w-xl">
                  Independent work — from civic tech to healthcare AI.
                </h2>
              </div>
              <p className="text-sm text-[color:var(--ink-soft)] max-w-xs">
                Selected projects I've designed, built, and shipped end-to-end.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <article className="glass rounded-3xl p-6 sm:p-7 lift h-full flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-[Sora] font-bold text-xl sm:text-2xl leading-tight">{p.title}</h3>
                    <span className="shrink-0 grid h-10 w-10 place-items-center rounded-full bg-[color:var(--accent)] text-[color:var(--accent-foreground)] font-[Sora] font-bold text-sm">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-3 text-sm sm:text-base text-[color:var(--ink-soft)] leading-relaxed flex-grow">
                    {p.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/70 border border-white px-3 py-1 text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <SectionLabel>Experience</SectionLabel>
            <h2 className="mt-4 font-[Sora] font-bold text-3xl sm:text-4xl">A journey of learning by doing</h2>
          </Reveal>

          <div className="relative mt-14 mx-auto max-w-3xl">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[color:var(--accent)] to-transparent" />
            <div className="flex flex-col gap-10">
              {experience.map((e, i) => {
                const right = i % 2 === 1;
                return (
                  <Reveal key={e.title} delay={i * 80}>
                    <div className={`relative flex sm:items-center ${right ? "sm:flex-row-reverse" : ""}`}>
                      <div className="hidden sm:block sm:w-1/2" />
                      <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-10">
                        <div className="grid h-8 w-8 place-items-center rounded-full glass shadow-[var(--shadow-glow)]">
                          <div className="h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]" />
                        </div>
                      </div>
                      <div className={`pl-14 sm:pl-0 sm:w-1/2 ${right ? "sm:pr-10" : "sm:pl-10"}`}>
                        <div className="glass rounded-2xl p-5 lift">
                          <h3 className="font-[Sora] font-semibold text-base sm:text-lg">{e.title}</h3>
                          <p className="mt-2 text-sm text-[color:var(--ink-soft)] leading-relaxed">{e.body}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Education */}
          <Reveal delay={100}>
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { h: "B.E. — CSE (AI/ML)", s: "Currently pursuing", tag: "Now" },
                { h: "Intermediate", s: "SR Educational Academy, Hyderabad", tag: "97%" },
                { h: "SSC", s: "Vaishnavi High School, Hyderabad", tag: "9.8 CGPA" },
              ].map((ed) => (
                <div key={ed.h} className="glass rounded-3xl p-6 lift">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ink-soft)]">
                      Education
                    </p>
                    <span className="rounded-full bg-[color:var(--accent)] px-2.5 py-0.5 text-[10px] font-bold text-[color:var(--accent-foreground)]">
                      {ed.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-[Sora] font-semibold text-lg">{ed.h}</h3>
                  <p className="mt-1 text-sm text-[color:var(--ink-soft)]">{ed.s}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="glass rounded-[2rem] p-8 sm:p-12 text-center relative overflow-hidden">
              <div
                aria-hidden
                className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[color:var(--peach)] blur-3xl opacity-70 animate-blob"
              />
              <div
                aria-hidden
                className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[color:var(--sky)] blur-3xl opacity-70 animate-blob"
                style={{ animationDelay: "-3s" }}
              />

              <div className="relative">
                <SectionLabel>Contact</SectionLabel>
                <h2 className="mt-4 font-[Sora] font-bold text-3xl sm:text-4xl">Let's build something meaningful.</h2>
                <p className="mt-3 text-[color:var(--ink-soft)]">
                  I'm always open to collaborations, opportunities, and innovative ideas.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      label: "Email",
                      value: "harshavardhinimedishetty@gmail.com",
                      href: "mailto:harshavardhinimedishetty@gmail.com",
                      icon: "✉️",
                    },
                    {
                      label: "LinkedIn",
                      value: "in/harshavardhinimedishetty",
                      href: "https://linkedin.com/in/harshavardhinimedishetty",
                      icon: "💼",
                    },
                    {
                      label: "GitHub",
                      value: "25harshavardhini",
                      href: "https://github.com/25harshavardhini",
                      icon: "🐙",
                    },
                    {
                      label: "X (Twitter)",
                      value: "@vardhini_h59477",
                      href: "https://x.com/vardhini_h59477",
                      icon: "𝕏",
                    },
                  ].map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="cursor-pointer glass-soft rounded-2xl p-4 text-left flex items-center gap-3 lift"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-[color:var(--accent)] text-[color:var(--accent-foreground)] font-bold">
                        {c.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-[color:var(--ink-soft)]">
                          {c.label}
                        </div>
                        <div className="text-sm font-medium truncate">{c.value}</div>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-8">
                  <RippleLink href="mailto:harshavardhinimedishetty@gmail.com" variant="primary">
                    Say hello →
                  </RippleLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-4 pb-10 pt-4">
        <div className="mx-auto max-w-6xl glass-soft rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-[color:var(--ink-soft)]">
          <p>
            Designed & developed by{" "}
            <span className="font-semibold text-[color:var(--ink)]">Medishetty Harsha Vardhini</span>
          </p>
          <p className="italic">Building today for tomorrow.</p>
        </div>
      </footer>
    </div>
  );
}
