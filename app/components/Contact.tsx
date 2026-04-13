"use client";
import { useEffect, useRef, useState } from "react";

const useCases = [
  "Patient identification for a rare disease program",
  "KOL & HCP mapping in a specific disease area",
  "Clinical trial recruitment support",
  "Market sizing & landscape analysis",
  "Qualitative research (patients, caregivers, HCPs)",
  "Clinician education program",
];

export default function Contact() {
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
    <section id="contact" className="relative py-28 px-6 bg-[#1b4332] overflow-hidden">
      {/* Blobs */}
      <div className="blob-1 absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #52b788, transparent 70%)" }} />
      <div className="blob-2 absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #e9c46a, transparent 70%)" }} />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <div
        ref={ref}
        className="relative max-w-6xl mx-auto"
        style={{
          opacity: vis ? 1 : 0,
          transform: vis ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — copy */}
          <div>
            <span className="pill bg-[#52b788]/15 text-[#52b788] border border-[#52b788]/25 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#52b788]" />
              Work With Us
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-5">
              Ready to Move Your
              <br />
              <span className="shimmer-green">Rare Disease Program</span>
              <br />Forward?
            </h2>
            <p className="text-white/45 text-base leading-relaxed mb-8">
              Tell us about your program. We&apos;ll respond within one business day
              with a direct conversation — not a sales sequence.
            </p>

            {/* Use cases */}
            <div>
              <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">
                Common Starting Points
              </p>
              <ul className="space-y-2.5">
                {useCases.map((u, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-4 h-4 rounded-full bg-[#52b788]/20 border border-[#52b788]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4L3 5.5L6.5 2" stroke="#52b788" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-sm text-white/55">{u}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — contact card */}
          <div className="bg-[#f8f6f1] rounded-2xl p-8">
            <h3 className="text-lg font-bold text-[#0f1a0f] mb-2">Get in Touch</h3>
            <p className="text-sm text-[#0f1a0f]/50 mb-7">
              A senior member of our team will respond directly — no intake forms, no SDR handoffs.
            </p>

            {/* Contact options */}
            <div className="space-y-4 mb-8">
              <a
                href="mailto:info@engagehealth.com"
                className="flex items-center gap-4 p-4 rounded-xl border border-black/[0.06] bg-white hover:border-[#1b4332]/30 hover:bg-[#f0faf4] transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#d8f3dc] flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="2" y="4" width="14" height="10" rx="2" stroke="#1b4332" strokeWidth="1.4"/>
                    <path d="M2 6.5L9 10.5L16 6.5" stroke="#1b4332" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-[#0f1a0f]/40 mb-0.5 uppercase tracking-wide font-semibold">Email</div>
                  <div className="text-sm font-semibold text-[#0f1a0f] group-hover:text-[#1b4332] transition-colors">
                    info@engagehealth.com
                  </div>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="ml-auto text-[#0f1a0f]/20 group-hover:text-[#1b4332] transition-colors">
                  <path d="M3 7H11M8 4L11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>

              <a
                href="https://www.engagehealth.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-black/[0.06] bg-white hover:border-[#1b4332]/30 hover:bg-[#f0faf4] transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#d8f3dc] flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="6.5" stroke="#1b4332" strokeWidth="1.4"/>
                    <path d="M2.5 9H15.5M9 2.5C9 2.5 7 5.5 7 9C7 12.5 9 15.5 9 15.5M9 2.5C9 2.5 11 5.5 11 9C11 12.5 9 15.5 9 15.5" stroke="#1b4332" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-[#0f1a0f]/40 mb-0.5 uppercase tracking-wide font-semibold">Website</div>
                  <div className="text-sm font-semibold text-[#0f1a0f] group-hover:text-[#1b4332] transition-colors">
                    engagehealth.com
                  </div>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="ml-auto text-[#0f1a0f]/20 group-hover:text-[#1b4332] transition-colors">
                  <path d="M3 7H11M8 4L11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>

            {/* Trust footer */}
            <div className="pt-6 border-t border-black/[0.06]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#1b4332] flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1L12 3.5V7C12 10 9.5 12.7 7 13.5C4.5 12.7 2 10 2 7V3.5L7 1Z" stroke="#52b788" strokeWidth="1.3" fill="rgba(82,183,136,0.15)"/>
                    <path d="M4.5 7L6 8.5L9.5 5.5" stroke="#52b788" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="text-[11px] text-[#0f1a0f]/40 leading-relaxed">
                  Minnesota-based · Rare disease specialists since 1999 · Senior team, every engagement
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
