import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-24 md:pt-32 pb-24 md:pb-36"
    >
      <div className="absolute inset-0 gold-glow pointer-events-none" aria-hidden="true" />

      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border-gold)] bg-[var(--gold-soft)] text-[var(--gold)] text-xs uppercase tracking-[0.18em]">
            <Sparkles size={12} aria-hidden="true" />
            <span style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Alaska · Digital Studio
            </span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1
            className="mt-7 max-w-4xl text-[2.5rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.02] tracking-tight font-semibold"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Your vision.
            <br />
            <span className="gold-text">Our expertise.</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-7 md:mt-8 max-w-2xl text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed">
            We build powerful digital experiences that help businesses grow,
            operate smarter and stand out in an increasingly digital world.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 h-14 px-7 rounded-md bg-[var(--gold)] hover:bg-[var(--gold-hover)] text-[#181818] font-semibold transition-colors shadow-[0_18px_40px_-20px_rgba(201,169,110,0.6)]"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Start Your Project
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 h-14 px-7 rounded-md border border-[var(--border-medium)] bg-transparent text-[var(--text-primary)] hover:border-[var(--gold)] hover:text-[var(--gold)] font-medium transition-colors"
            >
              Explore Our Work
            </a>
          </div>
        </Reveal>

        <Reveal delay={340}>
          <div className="mt-20 md:mt-28 relative">
            <DeviceMockup />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DeviceMockup() {
  return (
    <div className="relative mx-auto max-w-5xl">
      {/* Desktop */}
      <div
        className="relative mx-auto rounded-xl overflow-hidden border border-[var(--border-medium)] bg-[#0f0f0f] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8)]"
        style={{ aspectRatio: "16/10" }}
      >
        <div className="h-9 bg-[#1a1a1a] border-b border-[var(--border-subtle)] flex items-center px-4 gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3a]" />
          <div className="ml-6 h-5 flex-1 max-w-md rounded-md bg-[#232323]" />
        </div>
        <div className="relative h-[calc(100%-2.25rem)] bg-gradient-to-br from-[#181818] via-[#1a1a1a] to-[#0f0f0f] p-8 md:p-12 flex items-center">
          <div className="absolute inset-0 gold-glow opacity-50" aria-hidden="true" />
          <div className="relative max-w-md">
            <div
              className="text-[10px] uppercase tracking-[0.22em] text-[var(--gold)] mb-3"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Modern Web · AI · Software
            </div>
            <div
              className="text-2xl md:text-3xl text-[var(--text-primary)] leading-tight font-semibold"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Premium digital experiences,
              <br />
              <span className="gold-text">engineered with intention.</span>
            </div>
            <div className="mt-5 h-9 w-32 rounded-md bg-[var(--gold)]/15 border border-[var(--gold)]/40" />
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div
        className="hidden md:block absolute -right-2 lg:-right-6 bottom-[-3rem] w-[180px] lg:w-[210px] rounded-[28px] overflow-hidden border-[6px] border-[#0a0a0a] bg-[#0f0f0f] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
        style={{ aspectRatio: "9/19" }}
      >
        <div className="h-full bg-gradient-to-br from-[#181818] to-[#0a0a0a] p-5 flex flex-col">
          <div className="flex items-center gap-1.5 text-[var(--gold)] text-[10px] uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            <span className="inline-block h-5 w-5 rounded border border-[var(--gold)]/50 flex items-center justify-center font-semibold">5</span>
            89 Digital
          </div>
          <div className="mt-auto">
            <div className="text-base text-[var(--text-primary)] font-semibold leading-tight" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Your vision.
              <br />
              <span className="gold-text">Our expertise.</span>
            </div>
            <div className="mt-3 h-7 w-24 rounded-md bg-[var(--gold)]/15 border border-[var(--gold)]/40" />
          </div>
        </div>
      </div>
    </div>
  );
}
