"use client";

import { useMemo, useState } from "react";
import projects from "@/data/projects.json";
import skills from "@/data/skills.json";

type Locale = "en" | "fr";

type Project = {
  id: string;
  title: string;
  domain: string;
  stack: string[];
  features: string[];
  outcome: string;
  notable: boolean;
};

const content = {
  en: {
    nav: ["About", "Skills", "Projects", "Journey", "Experience", "Contact"],
    role: "Full-Stack Developer",
    heroTitle:
      "I build practical full-stack web products that solve real business needs.",
    heroLead:
      "Trained by Mr. Wael Majdoub, I delivered 11 projects across healthcare, fitness, travel, hospitality, e-commerce, and restaurant domains.",
    stats: [
      { label: "Projects Built", value: "11" },
      { label: "Domains Covered", value: "6" },
      { label: "Core Stack", value: "React + Django + Express" },
    ],
    ctaPrimary: "Contact Me",
    ctaSecondary: "See Projects",
    sectionTitles: {
      about: "About Me",
      skills: "Skills",
      projects: "Major Projects",
      journey: "Formation Journey",
      timeline: "Learning Timeline",
      experience: "Experience",
      contact: "Contact",
      resume: "Resume Highlights",
    },
    aboutText:
      "I am a full-stack developer with a project-driven formation. My work combines reliable backend architecture, clear API contracts, and responsive frontend interfaces. I focus on clean implementation, maintainable structure, and production-ready behavior.",
    journeyText:
      "During my intensive training with Mr. Wael Majdoub, I practiced end-to-end delivery: schema design, migrations, API building, frontend integration, and final UX refinement. Each project strengthened both technical depth and execution discipline.",
    experienceTitle: "Full-Stack Developer Trainee",
    experienceText:
      "Built and delivered 11 full-stack applications with modern frontend and backend stacks, covering complete workflows from database design to polished user interfaces.",
    contactText:
      "Open to full-stack roles, internships, and freelance collaboration. I can help teams build dependable web applications with strong delivery pace.",
    timeline: [
      "Web foundations, Git workflow, and project structure",
      "Django models, serializers, DRF APIs, migrations, and admin",
      "Express.js routing, middleware, REST API patterns, and error handling",
      "PostgreSQL, SQLite, Prisma relations, queries, and migration strategy",
      "React components, hooks, Context API, and state management",
      "Next.js App Router, layouts, dynamic routes, and auth basics",
      "Final full-stack delivery across 11 domain-focused applications",
    ],
    resumeBullets: [
      "Built 11 full-stack projects across 6 business domains.",
      "Designed REST APIs with Django REST Framework and Express.js.",
      "Modeled relational databases using PostgreSQL, Django ORM, and Prisma.",
      "Built responsive interfaces with React, Next.js, TypeScript, and Tailwind CSS.",
      "Delivered complete features from backend schema to frontend experience.",
    ],
    skillCategoryLabels: {
      backend: "Backend",
      frontend: "Frontend",
      database: "Database",
      tools: "Tools",
      architecture: "Architecture",
    },
    notableTag: "Notable Project",
    outcomeLabel: "Outcome",
    stackLabel: "Stack",
  },
  fr: {
    nav: [
      "A propos",
      "Competences",
      "Projets",
      "Parcours",
      "Experience",
      "Contact",
    ],
    role: "Developpeur Full-Stack",
    heroTitle:
      "Je construis des produits web full-stack pratiques pour des besoins metier reels.",
    heroLead:
      "Forme par M. Wael Majdoub, j ai realise 11 projets dans la sante, le fitness, le voyage, l hotellerie, l e-commerce et la restauration.",
    stats: [
      { label: "Projets Realises", value: "11" },
      { label: "Domaines Couverts", value: "6" },
      { label: "Stack Principal", value: "React + Django + Express" },
    ],
    ctaPrimary: "Me Contacter",
    ctaSecondary: "Voir les Projets",
    sectionTitles: {
      about: "A propos de Moi",
      skills: "Competences",
      projects: "Projets Majeurs",
      journey: "Parcours de Formation",
      timeline: "Progression d Apprentissage",
      experience: "Experience",
      contact: "Contact",
      resume: "Points Forts CV",
    },
    aboutText:
      "Je suis developpeur full-stack avec une formation orientee projets. Mon travail combine une architecture backend solide, des APIs claires et des interfaces frontend responsives. Je privilegie le code maintenable et une execution orientee production.",
    journeyText:
      "Pendant la formation intensive avec M. Wael Majdoub, j ai pratique la livraison complete: conception de schemas, migrations, creation d APIs, integration frontend et finition UX. Chaque projet a renforce ma rigueur technique et ma capacite de livraison.",
    experienceTitle: "Developpeur Full-Stack en Formation",
    experienceText:
      "Creation et livraison de 11 applications full-stack avec des stacks modernes frontend et backend, de la base de donnees a l interface utilisateur finale.",
    contactText:
      "Ouvert aux postes full-stack, stages et collaborations freelance. Je peux aider les equipes a livrer des applications web fiables avec un bon rythme.",
    timeline: [
      "Fondamentaux web, workflow Git et structure de projet",
      "Django models, serializers, APIs DRF, migrations et admin",
      "Express.js routing, middleware, patterns REST et gestion des erreurs",
      "PostgreSQL, SQLite, relations Prisma, requetes et strategie de migration",
      "React components, hooks, Context API et gestion d etat",
      "Next.js App Router, layouts, routes dynamiques et bases auth",
      "Livraison full-stack finale sur 11 applications orientees metier",
    ],
    resumeBullets: [
      "Realisation de 11 projets full-stack sur 6 domaines metier.",
      "Conception d APIs REST avec Django REST Framework et Express.js.",
      "Modelisation relationnelle avec PostgreSQL, Django ORM et Prisma.",
      "Creation d interfaces responsives avec React, Next.js, TypeScript et Tailwind CSS.",
      "Livraison complete des fonctionnalites, du schema backend a l experience frontend.",
    ],
    skillCategoryLabels: {
      backend: "Backend",
      frontend: "Frontend",
      database: "Base de Donnees",
      tools: "Outils",
      architecture: "Architecture",
    },
    notableTag: "Projet Notable",
    outcomeLabel: "Resultat",
    stackLabel: "Stack",
  },
};

const skillEntries = Object.entries(skills) as Array<
  [keyof typeof skills, string[]]
>;
const sectionAnchors = [
  "about",
  "skills",
  "projects",
  "journey",
  "experience",
  "contact",
];

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const t = useMemo(() => content[locale], [locale]);
  const featuredProject = projects.find(
    (project) => project.notable,
  ) as Project;

  return (
    <div className="portfolio-bg min-h-screen text-[var(--ink)]">
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--paper)]/85 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-medium tracking-[0.18em] text-[var(--accent-2)]">
              MOHAMED AMINE TAALOUCH
            </p>
            <p className="font-display text-sm text-[var(--ink)]">{t.role}</p>
          </div>

          <nav className="hidden items-center gap-5 text-sm md:flex">
            {t.nav.map((label, index) => (
              <a
                key={label}
                className="hover:text-[var(--accent-1)]"
                href={`#${sectionAnchors[index]}`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-white p-1">
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                locale === "en"
                  ? "bg-[var(--ink)] text-white"
                  : "text-[var(--ink)]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("fr")}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                locale === "fr"
                  ? "bg-[var(--ink)] text-white"
                  : "text-[var(--ink)]"
              }`}
            >
              FR
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <section className="reveal-up grid gap-5 rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-6 shadow-sm lg:grid-cols-[1.35fr_1fr] lg:p-10">
          <div className="space-y-5">
            <p className="font-display text-sm uppercase tracking-[0.22em] text-[var(--accent-1)]">
              React | Next.js | TypeScript | Django | Express.js | Prisma
            </p>
            <h1 className="font-display text-3xl leading-tight text-[var(--ink)] sm:text-4xl lg:text-5xl">
              {t.heroTitle}
            </h1>
            <p className="max-w-2xl text-[15px] leading-7 text-[var(--muted)] sm:text-base">
              {t.heroLead}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                className="rounded-full bg-[var(--ink)] px-5 py-2 text-sm font-semibold text-white"
                href="#contact"
              >
                {t.ctaPrimary}
              </a>
              <a
                className="rounded-full border border-[var(--line)] px-5 py-2 text-sm font-semibold"
                href="#projects"
              >
                {t.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="grid gap-3">
            {t.stats.map((stat, index) => (
              <article
                key={stat.label}
                className="reveal-up rounded-xl border border-[var(--line)] bg-white p-4"
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                  {stat.label}
                </p>
                <p className="mt-2 font-display text-xl text-[var(--ink)]">
                  {stat.value}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="reveal-up section-card">
          <h2 className="section-title">{t.sectionTitles.about}</h2>
          <p className="section-text">{t.aboutText}</p>
        </section>

        <section id="skills" className="reveal-up section-card">
          <h2 className="section-title">{t.sectionTitles.skills}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {skillEntries.map(([key, values], index) => (
              <article
                key={key}
                className="reveal-up rounded-xl border border-[var(--line)] bg-white p-4"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <h3 className="font-display text-lg text-[var(--ink)]">
                  {t.skillCategoryLabels[key]}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                  {values.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-[var(--chip)] px-3 py-2"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="reveal-up section-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="section-title">{t.sectionTitles.projects}</h2>
            <p className="text-sm text-[var(--muted)]">11 projects delivered</p>
          </div>

          <article className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--ink)] p-5 text-white">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent-2)]">
              {t.notableTag}
            </p>
            <h3 className="mt-2 font-display text-2xl">
              {featuredProject.title}
            </h3>
            <p className="mt-3 text-sm text-slate-200">
              {featuredProject.features.join(" | ")}
            </p>
            <p className="mt-3 text-sm">
              <span className="font-semibold">{t.outcomeLabel}:</span>{" "}
              {featuredProject.outcome}
            </p>
          </article>

          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {(projects as Project[]).map((project, index) => (
              <article
                key={project.id}
                className="reveal-up rounded-xl border border-[var(--line)] bg-white p-4"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent-1)]">
                  {project.domain}
                </p>
                <h3 className="mt-2 font-display text-xl text-[var(--ink)]">
                  {project.title}
                </h3>
                <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  {t.stackLabel}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[var(--chip)] px-3 py-1 text-xs text-[var(--ink)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  {project.features.map((feature) => (
                    <li key={feature}>- {feature}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-[var(--ink)]">
                  <span className="font-semibold">{t.outcomeLabel}:</span>{" "}
                  {project.outcome}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="journey" className="reveal-up section-card">
          <h2 className="section-title">{t.sectionTitles.journey}</h2>
          <p className="section-text">{t.journeyText}</p>

          <h3 className="mt-8 font-display text-2xl text-[var(--ink)]">
            {t.sectionTitles.timeline}
          </h3>
          <div className="timeline-line mt-5 space-y-4 pl-4">
            {t.timeline.map((step) => (
              <article
                key={step}
                className="rounded-xl border border-[var(--line)] bg-white p-4"
              >
                <p className="text-sm text-[var(--muted)]">{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="reveal-up section-card">
          <h2 className="section-title">{t.sectionTitles.experience}</h2>
          <article className="rounded-xl border border-[var(--line)] bg-white p-4">
            <h3 className="font-display text-xl text-[var(--ink)]">
              {t.experienceTitle}
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Mr. Wael Majdoub - Project-based Full-Stack Formation
            </p>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              {t.experienceText}
            </p>
          </article>

          <h3 className="mt-8 font-display text-2xl text-[var(--ink)]">
            {t.sectionTitles.resume}
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {t.resumeBullets.map((bullet) => (
              <li
                key={bullet}
                className="rounded-xl border border-[var(--line)] bg-white p-4 text-sm text-[var(--muted)]"
              >
                {bullet}
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="reveal-up section-card">
          <h2 className="section-title">{t.sectionTitles.contact}</h2>
          <p className="section-text">{t.contactText}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              className="rounded-full bg-[var(--ink)] px-5 py-2 text-sm font-semibold text-white"
              href="mailto:amine@example.com"
            >
              Email
            </a>
            <a
              className="rounded-full border border-[var(--line)] px-5 py-2 text-sm font-semibold"
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="rounded-full border border-[var(--line)] px-5 py-2 text-sm font-semibold"
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
