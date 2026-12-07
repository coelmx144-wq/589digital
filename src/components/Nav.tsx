"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#why", label: "Why 589 Digital" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={ref}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#181818]/85 backdrop-blur-xl border-b border-[var(--border-subtle)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto max-w-[1280px] px-5 md:px-8 h-16 md:h-20 flex items-center justify-between"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 group"
          aria-label="589 Digital home"
        >
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-gold)] text-[var(--gold)] font-semibold tracking-tight transition-colors group-hover:bg-[var(--gold-soft)]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            589
          </span>
          <span
            className="text-[15px] font-semibold tracking-tight text-[var(--text-primary)]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Digital
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3.5 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-md hover:bg-white/[0.04]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-md border border-[var(--gold)] text-[var(--gold)] text-sm font-medium hover:bg-[var(--gold)] hover:text-[#181818] transition-colors"
          >
            Get a Free Consultation
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-primary)]"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-[var(--border-subtle)] bg-[#181818]/95 backdrop-blur-xl"
        >
          <ul className="px-5 py-4 space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-3 text-base text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-md hover:bg-white/[0.04]"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block text-center h-12 leading-[3rem] rounded-md border border-[var(--gold)] text-[var(--gold)] font-medium"
              >
                Get a Free Consultation
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
