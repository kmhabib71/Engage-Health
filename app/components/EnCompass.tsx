"use client";
import { useEffect, useRef, useState } from "react";

const features = [
  {
    title: "1.4 Million HCP Records",
    body: "Every record built relationship by relationship — not scraped from a directory. Each provider is characterized by rare disease interest, clinical experience, research activity, and influence.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <ellipse cx="9" cy="5" rx="6" ry="2.5" stroke="#52b788" strokeWidth="1.4"/>
        <path d="M3 5V9C3 10.38 5.69 11.5 9 11.5C12.31 11.5 15 10.38 15 9V5" stroke="#52b788" strokeWidth="1.4"/>
        <path d="M3 9V13C3 14.38 5.69 15.5 9 15.5C12.31 15.5 15 14.38 15 13V9" stroke="#52b788" strokeWidth="1.4"/>
      </svg>
    ),
  },
  {
    title: "Rare Disease Characterization",
    body: "HCPs are tagged by specific rare disease interest, not just specialty. Find the 47 neurologists who actively see Batten disease patients — not the 200,000 neurologists in a generic database.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="6" stroke="#52b788" strokeWidth="1.4"/>
        <path d="M9 4V9L12 12" stroke="#52b788" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="9" cy="9" r="1.5" fill="#52b788"/>
      </svg>
    ),
  },
  {
    title: "Decades of Relationship Depth",
    body: "Many records include direct contact history, conference activity, and publication data. This is institutional knowledge accumulated over 25 years — not data you can buy or replicate quickly.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M4 13C4 10.24 6.24 8 9 8C11.76 8 14 10.24 14 13" stroke="#52b788" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="9" cy="5" r="2.5" stroke="#52b788" strokeWidth="1.4"/>
        <path d="M2 16H16" stroke="#52b788" strokeWidth="1.4" strokeLinecap="round" opacity="0.4"/>
      </svg>
    ),
  },
  {
    title: "Client Deliverable Intelligence",
    body: "EnCompass™ powers every KOL map, patient registry, and market landscape we deliver. It's the engine behind faster, more accurate, and more actionable outputs for every engagement.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3 13L6.5 8.5L9.5 10.5L13 5" stroke="#52b788" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="2" y="2" width="14" height="14" rx="2.5" stroke="#52b788" strokeWidth="1.4"/>
      </svg>
    ),
  },
];

export default function EnCompass() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="encompass" className="relative py-28 px-6 bg-[#0f2318] overflow-hidden">
      {/* Blobs */}
      <div className="blob-1 absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #52b788, transparent 70%)" }} />
      <div className="blob-2 absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-8 pointer-events-none"
        style={{ background: "radial-gradient(circle, #e9c46a, transparent 70%)" }} />

      <div className="relative max-w-6xl mx-auto">
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          style={{
            opacity: vis ? 1 : 0,
            transform: vis ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          {/* Left — text */}
          <div>
            <span className="pill bg-[#52b788]/15 text-[#52b788] border border-[#52b788]/25 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#52b788]" />
              Proprietary Data Asset
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-5">
              EnCompass™ —<br />
              <span className="shimmer-green">The HCP Intelligence</span>
              <br />Database.
            </h2>
            <p className="text-white/50 text-base leading-relaxed mb-8">
              EnCompass™ is the data asset that took 25 years to build and cannot be
              replicated. It characterizes 1.4 million healthcare providers by rare disease
              interest and experience — making every deliverable we produce faster, sharper,
              and more actionable than anything a generalist research firm can offer.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#52b788] text-[#0f1a0f] text-sm font-bold hover:bg-[#74c69d] transition-colors duration-200"
            >
              Learn How We Use It
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6H9.5M7 3.5L9.5 6L7 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Right — feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/[0.07] bg-white/[0.04] p-5 hover:bg-white/[0.07] transition-colors duration-200"
                style={{
                  opacity: vis ? 1 : 0,
                  transform: vis ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.6s ease ${0.2 + i * 0.1}s, transform 0.6s ease ${0.2 + i * 0.1}s`,
                }}
              >
                <div className="w-8 h-8 rounded-lg bg-[#52b788]/15 border border-[#52b788]/20 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h4 className="text-sm font-bold text-white mb-2 leading-snug">{f.title}</h4>
                <p className="text-xs text-white/40 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
