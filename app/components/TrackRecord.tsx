"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "25+", label: "Years of Operation", detail: "Continuously serving rare disease biopharma since 1999" },
  { value: "1.4M", label: "HCP Records", detail: "Built relationship by relationship in EnCompass™" },
  { value: "7,000+", label: "Rare Disorders Covered", detail: "Across our global patient and HCP network" },
  { value: "100%", label: "Rare Disease Focus", detail: "Never a generalist. Always a specialist." },
];

const whyPoints = [
  {
    title: "Small Team. Senior Judgment.",
    body: "Engage Health is a senior-heavy team of approximately ten people. Every engagement is touched by people who have spent careers in rare disease — not assigned to juniors or offshore analysts.",
  },
  {
    title: "We Know the Full Lifecycle.",
    body: "From preclinical through Phase IV, we've supported engagements at every stage. We understand how a patient registry built in Phase I becomes a competitive asset in Phase III.",
  },
  {
    title: "We've Built the Trust You Can't Buy.",
    body: "Patient communities and rare disease advocacy organizations are protective of their members. Our relationships with these communities are decades deep. You benefit from that trust immediately.",
  },
  {
    title: "Minnesota-Based. Global Reach.",
    body: "Headquartered in Minnesota with a network spanning global rare disease centers of excellence, patient advocacy organizations, and KOLs across North America, Europe, and beyond.",
  },
];

const lifecycle = [
  { phase: "Preclinical", tasks: ["Disease burden", "Patient ID", "KOL landscaping"] },
  { phase: "Phase I", tasks: ["HCP network", "Site identification", "Patient registry"] },
  { phase: "Phase II", tasks: ["Trial recruitment", "Patient advocacy", "Clinician education"] },
  { phase: "Phase III", tasks: ["Market development", "KOL engagement", "Payer research"] },
  { phase: "Phase IV", tasks: ["Patient follow-up", "RWE support", "Community insight"] },
];

export default function TrackRecord() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVis, setStatsVis] = useState(false);
  const whyRef = useRef<HTMLDivElement>(null);
  const [whyVis, setWhyVis] = useState(false);
  const lcRef = useRef<HTMLDivElement>(null);
  const [lcVis, setLcVis] = useState(false);

  useEffect(() => {
    const pairs: [React.RefObject<HTMLDivElement | null>, React.Dispatch<React.SetStateAction<boolean>>][] = [
      [statsRef, setStatsVis],
      [whyRef, setWhyVis],
      [lcRef, setLcVis],
    ];
    const observers = pairs.map(([ref, setter]) => {
      const el = ref.current;
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) { setter(true); obs.disconnect(); } },
        { threshold: 0.2 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <section id="track-record" className="relative py-28 px-6 bg-[#f8f6f1]">
      <hr className="rule-fade max-w-6xl mx-auto mb-24" />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="mb-16">
          <span className="pill bg-[#d8f3dc] text-[#1b4332] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2d6a4f]" />
            Our Track Record
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f1a0f] tracking-tight leading-tight">
            Why Biopharma Trusts Us
            <br />
            <span className="text-[#0f1a0f]/30">When It Matters Most.</span>
          </h2>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
          style={{
            opacity: statsVis ? 1 : 0,
            transform: statsVis ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="card-lift bg-[#1b4332] rounded-2xl p-6 text-center"
              style={{
                opacity: statsVis ? 1 : 0,
                transform: statsVis ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
              }}
            >
              <div className="text-3xl md:text-4xl font-extrabold text-[#52b788] mb-2 tabular-nums">
                {s.value}
              </div>
              <div className="text-xs font-bold text-white/90 mb-1">{s.label}</div>
              <div className="text-[11px] text-white/35 leading-relaxed">{s.detail}</div>
            </div>
          ))}
        </div>

        {/* Lifecycle strip */}
        <div
          ref={lcRef}
          className="bg-white rounded-2xl border border-black/[0.06] overflow-hidden mb-16"
          style={{
            opacity: lcVis ? 1 : 0,
            transform: lcVis ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <div className="px-6 py-4 border-b border-black/[0.05]">
            <p className="text-xs font-semibold text-[#0f1a0f]/40 uppercase tracking-widest">
              Where We Operate — Full Drug Development Lifecycle
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-black/[0.05]">
            {lifecycle.map((l, i) => (
              <div key={i} className="p-5 hover:bg-[#f0faf4] transition-colors duration-200">
                <div className="text-xs font-bold text-[#1b4332] mb-3 uppercase tracking-wide">
                  {l.phase}
                </div>
                <ul className="space-y-1.5">
                  {l.tasks.map((t) => (
                    <li key={t} className="flex items-start gap-1.5">
                      <div className="w-1 h-1 rounded-full bg-[#52b788] mt-1.5 flex-shrink-0" />
                      <span className="text-[11px] text-[#0f1a0f]/55 leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Why us points */}
        <div
          ref={whyRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          style={{
            opacity: whyVis ? 1 : 0,
            transform: whyVis ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {whyPoints.map((w, i) => (
            <div
              key={i}
              className="flex gap-4"
              style={{
                opacity: whyVis ? 1 : 0,
                transform: whyVis ? "translateY(0)" : "translateY(16px)",
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
              }}
            >
              <div className="w-1.5 flex-shrink-0 rounded-full bg-gradient-to-b from-[#52b788] to-[#1b4332] mt-1" style={{ minHeight: "48px" }} />
              <div>
                <h4 className="text-sm font-bold text-[#0f1a0f] mb-1.5">{w.title}</h4>
                <p className="text-sm text-[#0f1a0f]/50 leading-relaxed">{w.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
