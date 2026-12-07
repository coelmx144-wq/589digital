import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

type Project = {
  title: string;
  industry: string;
  services: string[];
  overview: string;
  features: string[];
  status: "Live" | "Concept";
  link?: string;
  previewLink?: string;
};

const liveProjects: Project[] = [
  {
    title: "Optimized Organization",
    industry: "Personal Productivity SaaS",
    services: ["Web Application", "Custom Software", "Database Design"],
    overview:
      "A calm, pressure-free productivity platform for everyday life — parents, students, creatives and entrepreneurs. Cross-device sync via managed Postgres.",
    features: [
      "Daily check-ins",
      "Cross-device sync",
      "Six categories",
      "Pressure-free design",
    ],
    status: "Live",
    link: "https://optimized-organization.vercel.app",
    previewLink: "https://optimized-organization.vercel.app",
  },
];

const conceptProjects: Project[] = [
  {
    title: "Kenai Auto",
    industry: "Auto Body · Local Business",
    services: ["Sales Demo", "Web Redesign Concept"],
    overview:
      "Premium redesign concept for a long-standing Kenai Peninsula auto body shop. Built as part of a sales pitch kit to demonstrate the difference a modern website makes.",
    features: ["Collision repair focus", "Google reviews social proof", "Mobile-first", "Lead capture"],
    status: "Concept",
    link: "https://local-biz-demos-034210.netlify.app/preview/kenai-auto/",
  },
  {
    title: "Renewal Skincare Studio",
    industry: "Wellness · Service Business",
    services: ["Web Redesign Concept"],
    overview:
      "Concept redesign exploring a calm, premium aesthetic for an appointment-based skincare studio. Not commissioned — built as a portfolio study.",
    features: ["Booking integration", "Service catalog", "Mobile-first", "Premium feel"],
    status: "Concept",
  },
];

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-32 border-t border-[var(--border-subtle)] bg-[#131313]"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-block h-px w-10 bg-[var(--gold)]" />
            <span
              className="text-xs uppercase tracking-[0.22em] text-[var(--gold)]"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Portfolio
            </span>
          </div>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl leading-[1.05]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Selected work —{" "}
            <span className="gold-text">real, not staged.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[var(--text-secondary)] text-lg leading-relaxed">
            Live projects we&apos;ve shipped alongside clearly-labeled concept
            designs that show what we&apos;d build for similar businesses.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-6 flex items-center gap-5 text-xs text-[var(--text-muted)]">
            <span className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
              Live
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--gold)]" />
              Concept
            </span>
          </div>
        </Reveal>

        <div className="mt-12 space-y-12">
          <div>
            <Reveal>
              <h3
                className="text-sm uppercase tracking-[0.22em] text-[var(--text-muted)] mb-5"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Live Projects
              </h3>
            </Reveal>
            <div className="grid grid-cols-1 gap-5">
              {liveProjects.map((p, i) => (
                <Reveal key={p.title} delay={i * 100}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <h3
                className="text-sm uppercase tracking-[0.22em] text-[var(--text-muted)] mb-5"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Concept Designs
              </h3>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {conceptProjects.map((p, i) => (
                <Reveal key={p.title} delay={i * 100}>
                  <ProjectCard project={p} compact />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, compact }: { project: Project; compact?: boolean }) {
  const isLive = project.status === "Live";

  return (
    <div
      className={`group relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden hover:border-[var(--border-medium)] transition-colors`}
    >
      <div className={`relative ${compact ? "aspect-[16/9]" : "aspect-[16/8]"} bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f]`}>
        <div className="absolute inset-0 gold-glow opacity-40" aria-hidden="true" />
        <ProjectPreview project={project} compact={compact} />
        <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#181818]/85 border border-[var(--border-subtle)] backdrop-blur-md">
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              isLive ? "bg-emerald-400" : "bg-[var(--gold)]"
            }`}
          />
          <span
            className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {project.status}
          </span>
        </div>
      </div>

      <div className="p-6 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              className="text-xl md:text-2xl font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              {project.title}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[var(--gold)]">
              {project.industry}
            </p>
          </div>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--gold)] hover:border-[var(--gold)] transition-colors"
              aria-label={`Open ${project.title}`}
            >
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
          {project.overview}
        </p>

        {!compact && (
          <div className="mt-5 grid grid-cols-2 gap-2">
            {project.features.map((f) => (
              <div
                key={f}
                className="text-xs text-[var(--text-muted)] flex items-center gap-2"
              >
                <span className="inline-block h-1 w-1 rounded-full bg-[var(--gold)]" />
                {f}
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.services.map((s) => (
            <span
              key={s}
              className="px-2.5 py-1 text-xs rounded-md bg-[#262626] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
            >
              {s}
            </span>
          ))}
        </div>

        {project.previewLink && isLive && (
          <a
            href={project.previewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-hover)] transition-colors"
          >
            <ExternalLink size={14} aria-hidden="true" />
            Visit live site
          </a>
        )}
      </div>
    </div>
  );
}

function ProjectPreview({ project, compact }: { project: Project; compact?: boolean }) {
  if (project.title === "Optimized Organization") {
    return (
      <div className="absolute inset-0 flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-3xl rounded-lg border border-[var(--border-medium)] bg-[#0a0a0a] overflow-hidden">
          <div className="h-7 bg-[#161616] border-b border-[var(--border-subtle)] flex items-center px-3 gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3a3a3a]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#3a3a3a]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#3a3a3a]" />
          </div>
          <div className={`grid ${compact ? "grid-cols-3 gap-1 p-2" : "grid-cols-3 gap-2 p-3"}`}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded border border-[var(--border-subtle)] bg-[#161616] aspect-[3/4]"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="text-center px-6">
        <div
          className={`${compact ? "text-2xl md:text-3xl" : "text-3xl md:text-5xl"} font-semibold tracking-tight text-[var(--text-primary)]`}
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          {project.title}
        </div>
        <div className="mt-2 text-xs uppercase tracking-[0.22em] text-[var(--gold)]">
          {project.industry}
        </div>
      </div>
    </div>
  );
}
