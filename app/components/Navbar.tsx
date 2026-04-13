"use client";
import { useState, useEffect } from "react";

const links = [
  { label: "What We Do", href: "#services" },
  { label: "EnCompass™", href: "#encompass" },
  { label: "Rare Collective™", href: "#rare-collective" },
  { label: "Our Track Record", href: "#track-record" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#f8f6f1]/95 backdrop-blur-xl shadow-sm border-b border-black/[0.06] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-500 ${scrolled ? "bg-[#1b4332]" : "bg-white/10 border border-white/20"}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2C5 2 3 5 3 8C3 11 5 14 8 14" stroke="#52b788" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M8 2C11 2 13 5 13 8C13 11 11 14 8 14" stroke="#d8f3dc" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 1.5"/>
              <circle cx="8" cy="8" r="2" fill="#52b788"/>
            </svg>
          </div>
          <div>
            <span className={`text-sm font-bold tracking-tight leading-none block transition-colors duration-500 ${scrolled ? "text-[#1b4332]" : "text-white"}`}>
              Engage Health
            </span>
            <span className={`text-[10px] tracking-widest uppercase leading-none transition-colors duration-500 ${scrolled ? "text-[#1b4332]/50" : "text-white/50"}`}>
              Rare Disease
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-[#0f1a0f]/55 hover:text-[#1b4332]"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className={`hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
            scrolled
              ? "bg-[#1b4332] text-white hover:bg-[#2d6a4f]"
              : "bg-white/15 text-white border border-white/30 hover:bg-white/25"
          }`}
        >
          Work With Us
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 6H9.5M7 3.5L9.5 6L7 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-5 h-0.5 mb-1.5 transition-colors duration-300 ${scrolled ? "bg-[#1b4332]" : "bg-white"}`} />
          <div className={`w-5 h-0.5 mb-1.5 transition-colors duration-300 ${scrolled ? "bg-[#1b4332]" : "bg-white"}`} />
          <div className={`w-3 h-0.5 transition-colors duration-300 ${scrolled ? "bg-[#1b4332]" : "bg-white"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#f8f6f1] border-t border-black/[0.06] px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-[#0f1a0f]/70 hover:text-[#1b4332]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#1b4332] text-white text-sm font-semibold"
          >
            Work With Us
          </a>
        </div>
      )}
    </nav>
  );
}
