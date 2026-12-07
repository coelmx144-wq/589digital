import { Reveal } from "@/components/ui/Reveal";

const stages = [
  {
    number: "01",
    title: "Discover",
    body: "Understand your business, your customers, your goals and the constraints you actually operate under. No assumptions.",
    points: ["Stakeholder interviews", "Audit existing assets", "Define success criteria"],
  },
  {
    number: "02",
    title: "Design",
    body: "Develop a customized digital experience around your brand — typography, layout, motion and information architecture.",
    points: ["Wireframes & flow", "Visual design system", "Content strategy"],
  },
  {
    number: "03",
    title: "Develop",
    body: "Build, optimize and thoroughly test. Real code, real performance budgets, real accessibility checks.",
    points: ["Production build", "QA across devices", "Performance & a11y pass"],
  },
  {
    number: "04",
    title: "Launch & Support",
    body: "Deploy the finished product, monitor launch, and stay on for ongoing support, updates and improvements.",
    points: ["Deployment", "Post-launch monitoring", "Ongoing partnership"],
  },
];

export function Process() {
  return (
    <section
      id="process"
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
              Our Process
            </span>
          </div>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl leading-[1.05]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            A clear path{" "}
            <span className="gold-text">from idea to launch.</span>
          </h2>
        </Reveal>

        <div className="mt-14 md:mt-20 relative">
          <div
            className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/40 to-transparent"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {stages.map((s, i) => (
              <Reveal key={s.number} delay={i * 100}>
                <div className="group relative h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 hover:border-[var(--border-gold)] transition-colors">
                  <div
                    className="text-5xl font-semibold tracking-tight gold-text"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {s.number}
                  </div>
                  <h3
                    className="mt-4 text-xl font-semibold tracking-tight"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {s.body}
                  </p>
                  <ul className="mt-5 space-y-1.5">
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="text-xs text-[var(--text-muted)] flex items-center gap-2"
                      >
                        <span className="inline-block h-1 w-1 rounded-full bg-[var(--gold)]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
