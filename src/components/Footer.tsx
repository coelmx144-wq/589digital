import { Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[#121212]">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-gold)] text-[var(--gold)] font-semibold tracking-tight"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                589
              </span>
              <span
                className="text-[15px] font-semibold tracking-tight"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Digital
              </span>
            </div>
            <p
              className="mt-5 text-xl md:text-2xl text-[var(--text-primary)] leading-snug max-w-md"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Your vision. <span className="gold-text">Our expertise.</span>
            </p>
            <p className="mt-4 text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
              An Alaska-based digital solutions studio building websites,
              software and AI systems that help businesses modernize and grow.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3
              className="text-xs uppercase tracking-[0.18em] text-[var(--gold)] mb-4"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Studio
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <a href="#services" className="hover:text-[var(--text-primary)] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[var(--text-primary)] transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#why" className="hover:text-[var(--text-primary)] transition-colors">
                  Why 589 Digital
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[var(--text-primary)] transition-colors">
                  Process
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[var(--text-primary)] transition-colors">
                  About
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3
              className="text-xs uppercase tracking-[0.18em] text-[var(--gold)] mb-4"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Start a Project
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:hello@589digital.com"
                  className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <Mail size={15} aria-hidden="true" />
                  hello@589digital.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+19073986563"
                  className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <Phone size={15} aria-hidden="true" />
                  (907) 398-6563
                </a>
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center justify-center h-11 px-5 rounded-md border border-[var(--gold)] text-[var(--gold)] text-sm font-medium hover:bg-[var(--gold)] hover:text-[#181818] transition-colors"
            >
              Request a Consultation
            </a>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[var(--border-subtle)] flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} 589 Digital. Alaska, USA.
          </p>
          <p className="tracking-wide">
            Crafted with intention on the Kenai Peninsula.
          </p>
        </div>
      </div>
    </footer>
  );
}
