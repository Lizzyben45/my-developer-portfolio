
"use client";

import { useState } from "react";

const skills = [
  "Python",
  "AI Application Development",
  "AI API Integration",
  "Agentic Development",
  "Git & GitHub",
  "Programming Logic",
  "Data Structures & Algorithms",
  "Problem Solving",
  "Machine Learning",
  "AI Agents",
];

const projects = [
  {
    number: "01",
    title: "CampusFlow 2",
    status: "Completed",
    description:
      "A Python-based support ticket management system that allows users to create, manage, save, and load support tickets. It also integrates AI-powered troubleshooting suggestions.",
    technologies: ["Python", "OpenRouter API", "JSON"],
    github: "https://github.com/Lizzyben45/campus_flow2",
    githubLabel: "View Project on GitHub",
  },
  {
    number: "02",
    title: "The Lost Lighthouse",
    status: "Completed",
    description:
      "A text-based adventure game where players explore different locations, manage energy, collect items, and make decisions to progress through the game.",
    technologies: ["Python", "OOP", "Unit Testing"],
    github: "https://github.com/Lizzyben45/mystery_island",
    githubLabel: "View Project on GitHub",
  },
  {
    number: "03",
    title: "Programming Challenges",
    status: "Learning & Practising",
    description:
      "A collection of programming exercises focused on strengthening problem-solving skills and understanding data structures and algorithms.",
    technologies: [
      "Python",
      "Data Structures",
      "Algorithms",
    ],
    github: "https://github.com/Lizzyben45",
    githubLabel: "View GitHub Profile",
  },
  {
    number: "04",
    title: "Lizzyben Arbitrage System",
    status: "In Progress",
    description:
      "An ongoing project exploring market price differences through a Python backend API and an interactive dashboard. The project is helping me develop practical skills in backend development and frontend integration.",
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "React",
      "Tailwind CSS",
    ],
    github: "https://github.com/Lizzyben45",
    githubLabel: "View GitHub Profile",
  },
];

const experience = [
  {
    role: "Talent Nation Fellow",
    organization: "Talent Nation",
    description:
      "Participating in a technical fellowship focused on developing practical capabilities in AI, software development, and agentic coding.",
    responsibilities: [
      "Building technical skills through practical programming tasks.",
      "Developing problem-solving and analytical thinking abilities.",
      "Exploring AI-powered development and software engineering concepts.",
      "Collaborating on technical learning activities and projects.",
    ],
  },
];

const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0b1120] text-slate-100">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#0b1120]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a
            href="#home"
            className="text-xl font-bold tracking-wide text-white"
            onClick={() => setMenuOpen(false)}
          >
            Lizzy<span className="text-emerald-400">.</span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/Aladi_Elizabeth_Odeh_AI_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-emerald-400 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300 sm:px-4 sm:text-sm"
            >
              Download CV
            </a>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={
                menuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-white transition hover:border-emerald-400 hover:text-emerald-400 md:hidden"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION MENU */}
        {menuOpen && (
          <nav className="border-t border-slate-800 bg-[#0b1120] px-5 py-4 md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {navigationLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-slate-300 transition hover:text-emerald-400"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:grid-cols-2 md:py-32"
      >
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Aspiring AI Engineer & Software Developer
          </p>

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Building practical solutions with{" "}
            <span className="text-emerald-400">technology.</span>
          </h1>

          <p className="mt-6 max-w-xl leading-8 text-slate-400">
            I am an emerging AI Engineer and Software Developer interested
            in building intelligent applications, exploring AI systems,
            and solving real-world problems through technology.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Explore My Projects
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-400"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="flex h-72 w-72 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/5 sm:h-96 sm:w-96">
            <div className="flex h-60 w-60 items-center justify-center rounded-full border border-emerald-400/40 bg-[#111b2e] sm:h-80 sm:w-80">
              <span className="text-7xl font-bold text-emerald-400 sm:text-8xl">
                L
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="border-y border-slate-800 bg-[#0e1728] px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
            About Me
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            A curious mind, building towards the future.
          </h2>

          <div className="mt-8 space-y-5 leading-8 text-slate-400">
            <p>
              I am an aspiring AI Engineer and Software Developer with
              a background in Law and a growing passion for technology.
              My interest lies in understanding how software and
              artificial intelligence can be used to solve practical
              problems.
            </p>

            <p>
              Through personal projects and technical learning, I have
              been developing my skills in Python, application
              development, AI API integration, and software engineering.
            </p>

            <p>
              I am particularly interested in Agentic AI, Machine
              Learning, and building intelligent systems. I enjoy
              learning, experimenting with new technologies, and
              improving through hands-on projects.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="mx-auto max-w-7xl px-5 py-24 sm:px-8"
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
          Technical Skills
        </p>

        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Tools and Technologies
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Technologies and concepts I have been learning and applying
          through my development journey.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-slate-800 bg-[#111b2e] p-5 text-center text-sm font-medium text-slate-300 transition hover:border-emerald-400/60 hover:text-emerald-400"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section
        id="experience"
        className="border-y border-slate-800 bg-[#0e1728] px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Experience
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            My Learning Journey
          </h2>

          <div className="mt-10 space-y-8">
            {experience.map((item) => (
              <div
                key={item.role}
                className="rounded-2xl border border-slate-800 bg-[#111b2e] p-7"
              >
                <h3 className="text-xl font-bold text-white">
                  {item.role}
                </h3>

                <p className="mt-2 text-sm font-medium text-emerald-400">
                  {item.organization}
                </p>

                <p className="mt-5 leading-7 text-slate-400">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {item.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="flex gap-3 text-sm leading-6 text-slate-400"
                    >
                      <span className="text-emerald-400">▹</span>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="mx-auto max-w-7xl px-5 py-24 sm:px-8"
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
          Portfolio
        </p>

        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Projects I Have Built
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          A selection of projects through which I have been developing
          my programming, problem-solving, and software development skills.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="flex flex-col rounded-2xl border border-slate-800 bg-[#111b2e] p-7 transition hover:-translate-y-1 hover:border-emerald-400/50"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-emerald-400">
                  PROJECT {project.number}
                </span>

                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400">
                  {project.status}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-bold text-white">
                {project.title}
              </h3>

              <p className="mt-4 flex-1 leading-7 text-slate-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-emerald-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"
              >
                {project.githubLabel} ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section
        id="education"
        className="border-y border-slate-800 bg-[#0e1728] px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Education
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Academic Background
          </h2>

          <div className="mt-10 rounded-2xl border border-slate-800 bg-[#111b2e] p-7">
            <h3 className="text-xl font-bold text-white">
              Bachelor of Laws (LL.B.)
            </h3>

            <p className="mt-3 text-emerald-400">
              Benue State University
            </p>

            <p className="mt-2 text-sm text-slate-400">
              2025
            </p>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL STRENGTHS */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
          Beyond Technical Skills
        </p>

        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Professional Strengths
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Analytical and Critical Thinking",
            "Research and Problem Solving",
            "Collaborative Development",
            "Adaptability and Continuous Learning",
            "Technical Communication",
            "Independent Project Development",
          ].map((strength) => (
            <div
              key={strength}
              className="rounded-xl border border-slate-800 bg-[#111b2e] p-6 text-slate-300"
            >
              {strength}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="border-t border-slate-800 bg-[#0e1728] px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s Connect
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
            I am open to opportunities to learn, collaborate, and
            contribute to meaningful projects in AI and software
            development. Feel free to reach out.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:odehaladi2001@gmail.com"
              className="rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Send Me an Email
            </a>

            <a
              href="https://www.linkedin.com/in/aladi-odeh-28b660308"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-400"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/Lizzyben45"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-400"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-5 py-8 text-center text-sm text-slate-500">
        <p>
          © 2026 Aladi Elizabeth Odeh. All rights reserved.
        </p>

        <p className="mt-2">
          Built with Next.js, React, and Tailwind CSS.
        </p>
      </footer>
    </main>
  );
}
