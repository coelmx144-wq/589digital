import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function Cta() {
  return (
    <section className="relative py-20 md:py-28 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-gold)] bg-gradient-to-br from-[#1f1f1f] via-[#1a1a1a] to-[#0f0f0f] p-10 md:p-16">
            <div
              className="absolute inset-0 gold-glow opacity-70 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-8">
                <h3
                  className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  Ready to build something{" "}
                  <span className="gold-text">worth forwarding?</span>
                </h3>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)] text-lg leading-relaxed">
                  Most projects start with a 20-minute call. We&apos;ll talk
                  through your goals and tell you honestly whether we&apos;re
                  the right fit.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-2 h-14 px-7 rounded-md bg-[var(--gold)] hover:bg-[var(--gold-hover)] text-[#181818] font-semibold transition-colors shadow-[0_18px_40px_-20px_rgba(201,169,110,0.6)]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  Get a Free Consultation
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
