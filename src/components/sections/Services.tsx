import {
  Code2,
  Layers,
  Sparkles,
  MapPin,
  LifeBuoy,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
};

const services: Service[] = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Custom, high-performance websites engineered around your business, your customers and your goals.",
    bullets: ["Marketing sites", "E-commerce", "Web applications", "Headless CMS"],
  },
  {
    icon: Layers,
    title: "Custom Software",
    description:
      "Tailored applications, business management systems, dashboards and digital tools designed to simplify operations.",
    bullets: ["Internal tools", "Customer portals", "Workflow automation", "API integrations"],
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    description:
      "Intelligent automation and AI-powered solutions that reduce repetitive tasks and improve business efficiency.",
    bullets: ["Process automation", "AI assistants", "Data pipelines", "Smart dashboards"],
  },
  {
    icon: MapPin,
    title: "Local SEO",
    description:
      "Search engine optimization designed to improve local visibility and help customers discover your business.",
    bullets: ["Google Business Profile", "Local citations", "On-page SEO", "Review strategy"],
  },
  {
    icon: LifeBuoy,
    title: "Maintenance & Support",
    description:
      "Reliable ongoing website maintenance, updates, troubleshooting and personalized technical support.",
    bullets: ["Security updates", "Performance tuning", "Content edits", "Priority response"],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-block h-px w-10 bg-[var(--gold)]" />
            <span
              className="text-xs uppercase tracking-[0.22em] text-[var(--gold)]"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Services
            </span>
          </div>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl leading-[1.05]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Solutions built for{" "}
            <span className="gold-text">serious operators.</span>
          </h2>
          <p className="mt-5 max-w-xl text-[var(--text-secondary)] text-lg leading-relaxed">
            Five core capabilities, integrated end-to-end. Pick what you need
            today, grow into the rest over time.
          </p>
        </Reveal>

        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <ServiceCard service={s} featured={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, featured }: { service: Service; featured?: boolean }) {
  const Icon = service.icon;
  return (
    <div
      className={`group relative h-full rounded-xl border p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 ${
        featured
          ? "border-[var(--border-gold)] bg-gradient-to-br from-[#1f1f1f] to-[#181818]"
          : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-medium)]"
      }`}
    >
      <div
        className={`inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
          featured
            ? "bg-[var(--gold-soft)] text-[var(--gold)]"
            : "bg-[#262626] text-[var(--text-primary)] group-hover:bg-[var(--gold-soft)] group-hover:text-[var(--gold)]"
        }`}
      >
        <Icon size={20} aria-hidden="true" strokeWidth={1.6} />
      </div>

      <h3
        className="mt-6 text-xl md:text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
        style={{ fontFamily: "var(--font-space-grotesk)" }}
      >
        {service.title}
      </h3>

      <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
        {service.description}
      </p>

      <ul className="mt-6 space-y-1.5">
        {service.bullets.map((b) => (
          <li
            key={b}
            className="text-sm text-[var(--text-muted)] flex items-center gap-2"
          >
            <span className="inline-block h-1 w-1 rounded-full bg-[var(--gold)]" />
            {b}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-hover)] transition-colors"
      >
        Inquire about this
        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    </div>
  );
}
