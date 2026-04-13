export default function Footer() {
  return (
    <footer className="bg-[#0f2318] border-t border-white/[0.06] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#1b4332] border border-[#52b788]/30 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 2C5 2 3 5 3 8C3 11 5 14 8 14" stroke="#52b788" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M8 2C11 2 13 5 13 8C13 11 11 14 8 14" stroke="#d8f3dc" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 1.5"/>
              <circle cx="8" cy="8" r="2" fill="#52b788"/>
            </svg>
          </div>
          <span className="text-sm font-bold text-white">Engage Health</span>
        </div>

        <p className="text-xs text-white/20 text-center">
          © 2024 Engage Health, Inc. · Minnesota · Rare Disease Research & Market Development · engagehealth.com
        </p>

        <div className="flex items-center gap-5 text-xs text-white/25">
          <a href="mailto:info@engagehealth.com" className="hover:text-white/60 transition-colors">
            info@engagehealth.com
          </a>
          <a href="https://www.engagehealth.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/60 transition-colors">
            engagehealth.com
          </a>
        </div>
      </div>
    </footer>
  );
}
