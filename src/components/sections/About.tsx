import { Compass, Layers, Shield, Heart, Eye } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const values = [
  { icon: Compass, label: "Innovation" },
  { icon: Eye, label: "Attention to detail" },
  { icon: Layers, label: "Accessibility" },
  { icon: Heart, label: "Personalized service" },
  { icon: Shield, label: "Long-term relationships" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-block h-px w-10 bg-[var(--gold)]" />
                <span
                  className="text-xs uppercase tracking-[0.22em] text-[var(--gold)]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  About
                </span>
              </div>
              <h2
                className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05]"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                An independent studio
                <br />
                <span className="gold-text">built in Alaska.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <div className="space-y-5 text-lg text-[var(--text-secondary)] leading-relaxed">
                <p>
                  589 Digital is an Alaska-based digital solutions company
                  committed to helping businesses modernize through thoughtful
                  technology. We partner with founders, operators and teams who
                  want a real digital presence — not a placeholder.
                </p>
                <p>
                  Every project is approached as a craft: thoughtful design,
                  rigorous engineering, and a long view toward maintainability.
                  We&apos;re selective about what we take on so that what we
                  ship is the best version of itself.
                </p>
                <p>
                  Clients work directly with the same person from the first call
                  through launch and beyond. No middle layers, no anonymous
                  hand-offs — just clear, accountable work.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 pt-10 border-t border-[var(--border-subtle)]">
                <div
                  className="text-xs uppercase tracking-[0.22em] text-[var(--gold)] mb-5"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  Our Values
                </div>
                <div className="flex flex-wrap gap-3">
                  {values.map((v) => {
                    const Icon = v.icon;
                    return (
                      <div
                        key={v.label}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)]"
                      >
                        <Icon size={14} className="text-[var(--gold)]" aria-hidden="true" />
                        {v.label}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
