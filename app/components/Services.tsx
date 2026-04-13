"use client";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    title: "Patient Identification & Registry Development",
    body: "We locate and characterize patient populations across rare and ultra-rare diseases — conditions where patients are fragmented across geographies, misdiagnosed, and hard to find. Our proprietary HCP network and data infrastructure surface real patient communities faster than any other approach.",
    tags: ["Patient Finding", "Registry Build", "Ultra-Rare"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="8" r="4" stroke="#2d6a4f" strokeWidth="1.5"/>
        <path d="M4 19C4 15.69 7.13 13 11 13C14.87 13 18 15.69 18 19" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="7" r="2.5" fill="#52b788" opacity="0.6"/>
        <circle cx="6" cy="7" r="2.5" fill="#52b788" opacity="0.6"/>
      </svg>
    ),
  },
  {
    title: "KOL & HCP Identification",
    body: "We map the key opinion leaders and specialist physicians who shape rare disease treatment decisions globally. Built relationship by relationship over 25 years, our EnCompass™ database characterizes 1.4 million HCPs by disease area, influence, and research activity.",
    tags: ["KOL Mapping", "Specialist Networks", "Global"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="3" fill="#52b788" opacity="0.7"/>
        <circle cx="4" cy="7" r="2" stroke="#2d6a4f" strokeWidth="1.5"/>
        <circle cx="18" cy="7" r="2" stroke="#2d6a4f" strokeWidth="1.5"/>
        <circle cx="4" cy="15" r="2" stroke="#2d6a4f" strokeWidth="1.5"/>
        <circle cx="18" cy="15" r="2" stroke="#2d6a4f" strokeWidth="1.5"/>
        <path d="M6 7.5L9 10M13 10L16 7.5M6 14.5L9 12M13 12L16 14.5" stroke="#2d6a4f" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Clinical Trial Recruitment",
    body: "Patient recruitment for rare disease trials requires deep community access — not ad spend. We leverage our patient networks and HCP relationships to identify, educate, and connect eligible patients with trials. We understand the trust dynamics that generic CROs miss.",
    tags: ["Trial Recruitment", "Phase I–IV", "Patient Trust"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="4" y="3" width="14" height="16" rx="2.5" stroke="#2d6a4f" strokeWidth="1.5"/>
        <path d="M8 8H14M8 11H14M8 14H11" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="4" fill="#52b788" stroke="#f8f6f1" strokeWidth="1.5"/>
        <path d="M14.5 16L15.5 17L17.5 15" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Qualitative & Quantitative Research",
    body: "We conduct patient and caregiver interviews, clinician focus groups, ethnographic studies, and mixed-methods research — then synthesize findings into decision-ready insights. Our senior team does not hand off the analysis. We deliver the interpretation.",
    tags: ["Qualitative", "Mixed Methods", "Insight Synthesis"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4 16L8 10L12 13L16 6" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="2" y="2" width="18" height="18" rx="3" stroke="#2d6a4f" strokeWidth="1.5"/>
        <circle cx="8" cy="10" r="1.5" fill="#52b788"/>
        <circle cx="12" cy="13" r="1.5" fill="#52b788"/>
        <circle cx="16" cy="6" r="1.5" fill="#52b788"/>
      </svg>
    ),
  },
  {
    title: "Market Development & Landscaping",
    body: "From market sizing and disease burden analysis to competitive landscaping and launch readiness — we give biopharma clients the strategic intelligence they need to make high-stakes decisions with confidence in rare and ultra-rare disease markets.",
    tags: ["Market Sizing", "Landscape Analysis", "Launch Strategy"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="8" stroke="#2d6a4f" strokeWidth="1.5"/>
        <path d="M3 11H19M11 3C11 3 8 7 8 11C8 15 11 19 11 19M11 3C11 3 14 7 14 11C14 15 11 19 11 19" stroke="#2d6a4f" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M4.5 7H17.5M4.5 15H17.5" stroke="#2d6a4f" strokeWidth="1" opacity="0.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Clinician Education & Advocacy",
    body: "Rare diseases are chronically under-recognized at the point of care. We design and execute targeted clinician education programs that build awareness, improve diagnostic rates, and ultimately reduce the years-long diagnostic odyssey that rare disease patients suffer.",
    tags: ["Medical Education", "Advocacy", "Diagnostics"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 3L19 7V11C19 15.4 15.5 19.5 11 21C6.5 19.5 3 15.4 3 11V7L11 3Z" stroke="#2d6a4f" strokeWidth="1.5" fill="rgba(82,183,136,0.08)"/>
        <path d="M8 11L10 13L14 9" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

function ServiceCard({ svc, index }: { svc: typeof services[0]; index: number }) {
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
    <div
      ref={ref}
      className="card-lift bg-white rounded-2xl p-7 border border-black/[0.06]"
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${index * 0.1}s, transform 0.65s ease ${index * 0.1}s`,
      }}
    >
      <div className="w-11 h-11 rounded-xl bg-[#d8f3dc] flex items-center justify-center mb-5">
        {svc.icon}
      </div>
      <h3 className="text-base font-bold text-[#0f1a0f] leading-snug mb-3">{svc.title}</h3>
      <p className="text-sm text-[#0f1a0f]/55 leading-relaxed mb-5">{svc.body}</p>
      <div className="flex flex-wrap gap-1.5">
        {svc.tags.map((t) => (
          <span
            key={t}
            className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#d8f3dc] text-[#1b4332] tracking-wide"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  const titleRef = useRef<HTMLDivElement>(null);
  const [titleVis, setTitleVis] = useState(false);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTitleVis(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" className="relative py-28 px-6 bg-[#f8f6f1]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          ref={titleRef}
          style={{
            opacity: titleVis ? 1 : 0,
            transform: titleVis ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
          className="mb-16"
        >
          <span className="pill bg-[#d8f3dc] text-[#1b4332] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2d6a4f]" />
            What We Do
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f1a0f] tracking-tight leading-tight mb-4">
            Full Drug Development Lifecycle.
            <br />
            <span className="text-[#0f1a0f]/35">Rare Disease, Start to Finish.</span>
          </h2>
          <p className="text-[#0f1a0f]/50 text-base max-w-xl leading-relaxed">
            From preclinical discovery through Phase IV post-marketing, we give biopharma
            companies the patient intelligence, clinical networks, and market insight
            to move faster and with more confidence.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <ServiceCard key={i} svc={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
