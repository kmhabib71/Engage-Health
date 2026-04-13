"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const fn = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      hero.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    hero.addEventListener("mousemove", fn);
    return () => hero.removeEventListener("mousemove", fn);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-36"
      style={{ "--mx": "50%", "--my": "40%" } as React.CSSProperties}
    >
      {/* Warm cream/forest background */}
      <div className="absolute inset-0 bg-[#1b4332]" />

      {/* Texture overlay — subtle noise */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Radial glow blobs */}
      <div
        className="blob-1 absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #52b788 0%, transparent 70%)" }}
      />
      <div
        className="blob-2 absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, #e9c46a 0%, transparent 70%)" }}
      />

      {/* Mouse spotlight */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          background: `radial-gradient(500px circle at var(--mx) var(--my), rgba(82,183,136,0.25), transparent 70%)`,
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
        }}
      />

      {/* ── Premium SVG Graphics ── */}

      {/* Right side: floating molecular network */}
      <svg
        className="absolute right-0 top-0 h-full w-[45%] pointer-events-none opacity-20"
        viewBox="0 0 500 800"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
      >
        {/* Connection lines */}
        <line x1="380" y1="120" x2="280" y2="220" stroke="#52b788" strokeWidth="0.8" strokeDasharray="4 4">
          <animate attributeName="stroke-opacity" values="0.3;0.8;0.3" dur="4s" repeatCount="indefinite"/>
        </line>
        <line x1="280" y1="220" x2="420" y2="320" stroke="#52b788" strokeWidth="0.8" strokeDasharray="4 4">
          <animate attributeName="stroke-opacity" values="0.5;1;0.5" dur="5s" repeatCount="indefinite"/>
        </line>
        <line x1="420" y1="320" x2="310" y2="430" stroke="#52b788" strokeWidth="0.8" strokeDasharray="4 4">
          <animate attributeName="stroke-opacity" values="0.2;0.7;0.2" dur="3.5s" repeatCount="indefinite"/>
        </line>
        <line x1="310" y1="430" x2="450" y2="520" stroke="#52b788" strokeWidth="0.8" strokeDasharray="4 4">
          <animate attributeName="stroke-opacity" values="0.4;0.9;0.4" dur="4.5s" repeatCount="indefinite"/>
        </line>
        <line x1="280" y1="220" x2="180" y2="350" stroke="#d8f3dc" strokeWidth="0.6" strokeDasharray="3 6">
          <animate attributeName="stroke-opacity" values="0.2;0.6;0.2" dur="6s" repeatCount="indefinite"/>
        </line>
        <line x1="420" y1="320" x2="470" y2="200" stroke="#d8f3dc" strokeWidth="0.6" strokeDasharray="3 6">
          <animate attributeName="stroke-opacity" values="0.3;0.7;0.3" dur="5.5s" repeatCount="indefinite"/>
        </line>
        <line x1="310" y1="430" x2="200" y2="540" stroke="#d8f3dc" strokeWidth="0.6" strokeDasharray="3 6">
          <animate attributeName="stroke-opacity" values="0.2;0.5;0.2" dur="7s" repeatCount="indefinite"/>
        </line>
        <line x1="380" y1="120" x2="470" y2="200" stroke="#52b788" strokeWidth="0.5" strokeDasharray="2 5">
          <animate attributeName="stroke-opacity" values="0.1;0.4;0.1" dur="8s" repeatCount="indefinite"/>
        </line>
        <line x1="450" y1="520" x2="350" y2="620" stroke="#52b788" strokeWidth="0.6" strokeDasharray="4 4">
          <animate attributeName="stroke-opacity" values="0.3;0.6;0.3" dur="5s" repeatCount="indefinite"/>
        </line>
        <line x1="200" y1="540" x2="350" y2="620" stroke="#d8f3dc" strokeWidth="0.5" strokeDasharray="3 6">
          <animate attributeName="stroke-opacity" values="0.2;0.5;0.2" dur="6.5s" repeatCount="indefinite"/>
        </line>

        {/* Nodes — larger hub nodes */}
        <circle cx="380" cy="120" r="7" fill="#52b788" opacity="0.9">
          <animate attributeName="r" values="7;9;7" dur="4s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.9;1;0.9" dur="4s" repeatCount="indefinite"/>
        </circle>
        <circle cx="380" cy="120" r="14" fill="none" stroke="#52b788" strokeWidth="1" opacity="0.3">
          <animate attributeName="r" values="14;20;14" dur="4s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.3;0;0.3" dur="4s" repeatCount="indefinite"/>
        </circle>

        <circle cx="280" cy="220" r="10" fill="#52b788" opacity="0.85">
          <animate attributeName="r" values="10;13;10" dur="5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="280" cy="220" r="18" fill="none" stroke="#52b788" strokeWidth="1" opacity="0.2">
          <animate attributeName="r" values="18;25;18" dur="5s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.2;0;0.2" dur="5s" repeatCount="indefinite"/>
        </circle>

        <circle cx="420" cy="320" r="12" fill="#2d6a4f" opacity="0.9">
          <animate attributeName="r" values="12;15;12" dur="6s" repeatCount="indefinite"/>
        </circle>
        <circle cx="420" cy="320" r="22" fill="none" stroke="#52b788" strokeWidth="1" opacity="0.25">
          <animate attributeName="r" values="22;30;22" dur="6s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.25;0;0.25" dur="6s" repeatCount="indefinite"/>
        </circle>

        <circle cx="310" cy="430" r="8" fill="#52b788" opacity="0.8">
          <animate attributeName="r" values="8;11;8" dur="4.5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="450" cy="520" r="6" fill="#74c69d" opacity="0.7">
          <animate attributeName="r" values="6;8;6" dur="3.5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="470" cy="200" r="5" fill="#d8f3dc" opacity="0.6">
          <animate attributeName="r" values="5;7;5" dur="5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="180" cy="350" r="5" fill="#d8f3dc" opacity="0.5">
          <animate attributeName="r" values="5;7;5" dur="6s" repeatCount="indefinite"/>
        </circle>
        <circle cx="200" cy="540" r="4" fill="#52b788" opacity="0.5">
          <animate attributeName="r" values="4;6;4" dur="4s" repeatCount="indefinite"/>
        </circle>
        <circle cx="350" cy="620" r="7" fill="#2d6a4f" opacity="0.7">
          <animate attributeName="r" values="7;9;7" dur="5.5s" repeatCount="indefinite"/>
        </circle>

        {/* Moving data particle along lines */}
        <circle r="3" fill="#74c69d" opacity="0.9">
          <animateMotion dur="8s" repeatCount="indefinite" path="M380,120 L280,220 L420,320 L310,430 L450,520 L350,620"/>
        </circle>
        <circle r="2" fill="#d8f3dc" opacity="0.7">
          <animateMotion dur="12s" repeatCount="indefinite" begin="4s" path="M470,200 L420,320 L180,350 L200,540 L350,620"/>
        </circle>
      </svg>

      {/* Left side: abstract arc / DNA helix suggestion */}
      <svg
        className="absolute left-[-40px] top-[15%] h-[70%] w-[220px] pointer-events-none opacity-10"
        viewBox="0 0 200 600"
        fill="none"
      >
        {/* Helix left strand */}
        <path d="M60 0 C 100 50, 20 100, 60 150 C 100 200, 20 250, 60 300 C 100 350, 20 400, 60 450 C 100 500, 20 550, 60 600"
          stroke="#52b788" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="stroke-dashoffset" from="0" to="-100" dur="6s" repeatCount="indefinite"/>
        </path>
        {/* Helix right strand */}
        <path d="M140 0 C 100 50, 180 100, 140 150 C 100 200, 180 250, 140 300 C 100 350, 180 400, 140 450 C 100 500, 180 550, 140 600"
          stroke="#d8f3dc" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="stroke-dashoffset" from="0" to="-100" dur="6s" repeatCount="indefinite"/>
        </path>
        {/* Cross rungs */}
        {[75, 150, 225, 300, 375, 450, 525].map((y, i) => (
          <line key={i} x1="60" y1={y} x2="140" y2={y} stroke="#52b788" strokeWidth="1" opacity="0.6"/>
        ))}
        {/* Rung dots */}
        {[75, 150, 225, 300, 375, 450, 525].map((y, i) => (
          <circle key={i} cx="100" cy={y} r="3" fill="#52b788" opacity="0.8"/>
        ))}
      </svg>

      {/* Bottom-right: abstract concentric arcs (data / signal) */}
      <svg
        className="absolute bottom-16 right-8 pointer-events-none opacity-15"
        width="200"
        height="200"
        viewBox="0 0 200 200"
        fill="none"
      >
        {[40, 65, 90, 115, 140].map((r, i) => (
          <circle
            key={i}
            cx="200"
            cy="200"
            r={r}
            stroke="#52b788"
            strokeWidth="0.8"
            strokeDasharray="6 6"
            opacity={0.8 - i * 0.12}
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to={i % 2 === 0 ? "-24" : "24"}
              dur={`${4 + i}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
        <circle cx="200" cy="200" r="8" fill="#52b788" opacity="0.9"/>
        <circle cx="200" cy="200" r="16" fill="none" stroke="#52b788" strokeWidth="1" opacity="0.4">
          <animate attributeName="r" values="16;22;16" dur="3s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite"/>
        </circle>
      </svg>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div
          className="animate-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 border border-[#52b788]/30 bg-[#52b788]/10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#52b788] animate-pulse" />
          <span className="text-[#d8f3dc] text-xs font-semibold tracking-widest uppercase">
            25 Years · Rare Disease Research & Market Development
          </span>
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up text-5xl md:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6"
        >
          We Connect Patients,
          <br />
          Researchers &
          <br />
          <span className="shimmer-green">Therapies.</span>
        </h1>

        {/* Sub */}
        <p
          className="animate-fade-up text-lg md:text-xl text-white/55 max-w-2xl mx-auto leading-relaxed mb-10"
          style={{ animationDelay: "0.15s", opacity: 0 }}
        >
          Engage Health is the rare disease consultancy that pharmaceutical and biotech companies
          trust when the stakes are highest — from preclinical discovery through Phase IV.
          We find the patients, engage the clinicians, and build the networks that move
          therapies forward.
        </p>

        {/* CTAs */}
        <div
          className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#52b788] text-[#0f1a0f] text-sm font-bold hover:bg-[#74c69d] transition-colors duration-200 group"
          >
            Start a Conversation
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform">
              <path d="M3 7H11M8 4L11 7L8 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 text-white/70 text-sm font-medium hover:border-white/40 hover:text-white transition-all duration-200"
          >
            See What We Do
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-25 z-10">
        <div className="w-px h-8 bg-gradient-to-b from-white/60 to-transparent" />
        <span className="text-[10px] text-white/50 tracking-widest uppercase">Scroll</span>
      </div>
    </section>
  );
}
