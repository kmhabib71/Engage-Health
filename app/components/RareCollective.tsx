"use client";
import { useEffect, useRef, useState } from "react";

const pillars = [
  {
    label: "Patient Community",
    desc: "Direct access to rare disease patients and caregivers across thousands of conditions — a trusted community built on advocacy, not advertising.",
    color: "#e9c46a",
  },
  {
    label: "Real-World Insights",
    desc: "Unfiltered patient voice on disease burden, treatment experience, unmet needs, and quality of life — the intelligence pharma companies need but struggle to collect.",
    color: "#52b788",
  },
  {
    label: "Research Pipeline",
    desc: "A direct channel into eligible patients for surveys, interviews, advisory panels, and clinical trial interest — without the friction of going through third parties.",
    color: "#a78bfa",
  },
  {
    label: "Advocacy Integration",
    desc: "Connection to patient advocacy organizations and disease foundations — creating trust bridges between biopharma companies and the communities they serve.",
    color: "#fb8500",
  },
];

export default function RareCollective() {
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
    <section id="rare-collective" className="relative py-28 px-6 bg-[#f8f6f1] overflow-hidden">
      {/* Warm background accent */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none blob-1"
        style={{ background: "radial-gradient(circle, #e9c46a, transparent 70%)" }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div
          ref={ref}
          style={{
            opacity: vis ? 1 : 0,
            transform: vis ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div>
              <span className="pill bg-[#fef3c7] text-[#92400e] border border-[#e9c46a]/40 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e9c46a]" />
                Patient Community
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f1a0f] tracking-tight leading-tight mb-5">
                Rare Collective™ —
                <br />
                <span className="shimmer-cream">Direct Access to</span>
                <br />the Patient.
              </h2>
              <p className="text-[#0f1a0f]/50 text-base leading-relaxed mb-6">
                Rare Collective™ is Engage Health&apos;s patient and caregiver community —
                built around trust, advocacy, and the shared experience of living with
                a rare disease. It gives our pharmaceutical clients something money alone
                cannot buy: authentic, direct access to the people their therapies are
                designed to help.
              </p>
              <p className="text-[#0f1a0f]/50 text-base leading-relaxed">
                Whether you need unfiltered patient voice for a label claim, advisory
                panel members, or a pipeline of eligible trial participants — Rare
                Collective™ is the access layer.
              </p>
            </div>

            {/* Right — pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((p, i) => (
                <div
                  key={i}
                  className="card-lift bg-white rounded-2xl p-6 border border-black/[0.06]"
                  style={{
                    opacity: vis ? 1 : 0,
                    transform: vis ? "translateY(0)" : "translateY(20px)",
                    transition: `opacity 0.6s ease ${0.15 + i * 0.1}s, transform 0.6s ease ${0.15 + i * 0.1}s`,
                  }}
                >
                  <div
                    className="w-2 h-8 rounded-full mb-4"
                    style={{ background: p.color }}
                  />
                  <h4 className="text-sm font-bold text-[#0f1a0f] mb-2">{p.label}</h4>
                  <p className="text-xs text-[#0f1a0f]/50 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom callout */}
          <div
            className="mt-12 rounded-2xl bg-[#1b4332] p-8 flex flex-col md:flex-row items-start md:items-center gap-6"
            style={{
              opacity: vis ? 1 : 0,
              transition: "opacity 0.7s ease 0.5s",
            }}
          >
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-[#52b788]/20 border border-[#52b788]/30 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M17 21V19C17 16.79 15.21 15 13 15H5C2.79 15 1 16.79 1 19V21" stroke="#52b788" strokeWidth="1.8" strokeLinecap="round"/>
                <circle cx="9" cy="7" r="4" stroke="#52b788" strokeWidth="1.8"/>
                <path d="M23 21V19C23 17.13 21.74 15.56 20 15.13" stroke="#52b788" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M16 3.13C17.74 3.56 19 5.13 19 7C19 8.87 17.74 10.44 16 10.87" stroke="#52b788" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold mb-1">
                Rare disease patients are not a demographic — they are a community.
              </p>
              <p className="text-white/45 text-sm leading-relaxed">
                Rare Collective™ gives your engagement team access that takes years to earn.
                We&apos;ve already earned it. Now we put it to work for your program.
              </p>
            </div>
            <a
              href="#contact"
              className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#52b788] text-[#0f1a0f] text-sm font-bold hover:bg-[#74c69d] transition-colors duration-200"
            >
              Get Access
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6H9.5M7 3.5L9.5 6L7 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
