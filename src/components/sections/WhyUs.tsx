import {
  MapPin,
  MessageCircle,
  Wrench,
  Smartphone,
  Cpu,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const differentiators = [
  {
    icon: MapPin,
    title: "Alaska-based, personalized service",
    body: "No offshore hand-offs. You work directly with the same person throughout the entire project.",
  },
  {
    icon: MessageCircle,
    title: "Direct communication",
    body: "Real conversations — calls, texts, video — not ticket queues or chatbot loops.",
  },
  {
    icon: Wrench,
    title: "Custom-built solutions",
    body: "Every project engineered around your business. No bloated templates, no cookie-cutter layouts.",
  },
  {
    icon: Smartphone,
    title: "Mobile-first development",
    body: "Designed for the device most of your customers actually use, then scaled up to desktop.",
  },
  {
    icon: Cpu,
    title: "Modern technology",
    body: "Current frameworks, typed codebases, fast static delivery — no legacy baggage.",
  },
  {
    icon: HeartHandshake,
    title: "Long-term technical support",
    body: "We don&apos;t disappear after launch. Updates, fixes, improvements — we&apos;re here when you need us.",
  },
  {
    icon: Sparkles,
    title: "Tailored to your business",
    body: "No two projects ship the same way. Each solution is shaped around the actual operation it serves.",
  },
];

export function WhyUs() {
  return (
    <section
      id="why"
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
              Why 589 Digital
            </span>
          </div>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl leading-[1.05]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Built like a craft studio,
            <br />
            <span className="gold-text">not a factory.</span>
          </h2>
        </Reveal>

        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {differentiators.map((d, i) => {
            const Icon = d.icon;
            return (
              <Reveal key={d.title} delay={i * 60}>
                <div className="group h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 hover:border-[var(--border-gold)] transition-colors">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--gold-soft)] text-[var(--gold)]">
                    <Icon size={18} aria-hidden="true" strokeWidth={1.6} />
                  </div>
                  <h3
                    className="mt-5 text-lg font-semibold tracking-tight text-[var(--text-primary)]"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {d.title}
                  </h3>
                  <p
                    className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: d.body }}
                  />
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={300}>
          <div className="mt-16 md:mt-20 rounded-2xl border border-[var(--border-gold)] bg-gradient-to-br from-[#1f1f1f] to-[#181818] p-8 md:p-12">
            <p
              className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight leading-snug max-w-3xl"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              You work directly with someone who{" "}
              <span className="gold-text">understands your business</span> — not
              a sales rep, not a project manager, not a junior. The same person
              who scopes the work is the person who builds it.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
