export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 border-b border-[#123f3e]/15">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-1">
          <span className="text-xs font-mono font-semibold tracking-wider text-[#8a6d2b] uppercase">
            ABOUT &amp; APPROACH
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#123f3e]">
            Operational Rigor &amp; Defensive Engineering
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Transition */}
          <div className="rounded-xl border border-[#123f3e]/20 bg-white/60 p-6 space-y-3">
            <span className="text-xs font-mono text-[#8a6d2b]">01 / BACKGROUND</span>
            <h3 className="text-base font-semibold text-[#123f3e]">
              Military Discipline to Systems Security
            </h3>
            <p className="text-xs sm:text-sm text-[#4a6b69] leading-relaxed">
              As an active-duty U.S. Army Sergeant, my baseline is grounded in standard operating procedures, accountability, and calm troubleshooting under pressure. I apply that same structured operational discipline to defensive cybersecurity.
            </p>
          </div>

          {/* Card 2: Core Focus */}
          <div className="rounded-xl border border-[#123f3e]/20 bg-white/60 p-6 space-y-3">
            <span className="text-xs font-mono text-[#8a6d2b]">02 / CORE FOCUS</span>
            <h3 className="text-base font-semibold text-[#123f3e]">
              Defensive Operations &amp; Assurance
            </h3>
            <p className="text-xs sm:text-sm text-[#4a6b69] leading-relaxed">
              Actively developing practical competency in security operations (SOC), telemetry analysis, boundary defense, and federal governance frameworks such as NIST SP 800-53 and the Risk Management Framework (RMF).
            </p>
          </div>

          {/* Card 3: Philosophy */}
          <div className="rounded-xl border border-[#123f3e]/20 bg-white/60 p-6 space-y-3">
            <span className="text-xs font-mono text-[#8a6d2b]">03 / PHILOSOPHY</span>
            <h3 className="text-base font-semibold text-[#123f3e]">
              Evidence-First Technical Work
            </h3>
            <p className="text-xs sm:text-sm text-[#4a6b69] leading-relaxed">
              I focus on work that can be defended with tangible evidence: verified configuration baselines, measurable risk reduction, and concrete architecture decisions rather than superficial checkboxes or assumed expertise.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
