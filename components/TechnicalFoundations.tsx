export default function TechnicalFoundations() {
  return (
    <section id="foundations" className="py-16 sm:py-20 border-b border-[#123f3e]/15">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-1">
          <span className="text-xs font-mono font-semibold tracking-wider text-[#8a6d2b] uppercase">
            FOUNDATIONS &amp; COMPETENCIES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#123f3e]">
            Technical Foundations
          </h2>
          <p className="text-xs sm:text-sm text-[#4a6b69] max-w-xl">
            Core systems knowledge, operational discipline, and security standards applied across technical projects.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
          {/* Card 1: Operating Systems */}
          <div className="rounded-xl border border-[#123f3e]/20 bg-white/60 p-5 space-y-3">
            <span className="text-[#8a6d2b] font-semibold block">SYSTEMS &amp; SHELL</span>
            <ul className="space-y-1.5 text-[#2a5a58]">
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>Linux (Debian / Ubuntu)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>Bash / Shell scripting</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>CLI administration</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>Git / GitHub workflow</span>
              </li>
            </ul>
          </div>

          {/* Card 2: Networking & Web */}
          <div className="rounded-xl border border-[#123f3e]/20 bg-white/60 p-5 space-y-3">
            <span className="text-[#8a6d2b] font-semibold block">NETWORKING &amp; WEB</span>
            <ul className="space-y-1.5 text-[#2a5a58]">
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>TCP/IP &amp; DNS protocols</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>HTTP/HTTPS architecture</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>Content Security Policy (CSP)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>HSTS &amp; TLS configuration</span>
              </li>
            </ul>
          </div>

          {/* Card 3: Governance & Assurance */}
          <div className="rounded-xl border border-[#123f3e]/20 bg-white/60 p-5 space-y-3">
            <span className="text-[#8a6d2b] font-semibold block">SECURITY &amp; RMF</span>
            <ul className="space-y-1.5 text-[#2a5a58]">
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>NIST SP 800-53 controls</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>Risk Management Framework</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>Principle of Least Privilege</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>Continuous monitoring</span>
              </li>
            </ul>
          </div>

          {/* Card 4: Operations & Leadership */}
          <div className="rounded-xl border border-[#123f3e]/20 bg-white/60 p-5 space-y-3">
            <span className="text-[#8a6d2b] font-semibold block">OPERATIONS &amp; OPSEC</span>
            <ul className="space-y-1.5 text-[#2a5a58]">
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>U.S. Army Sergeant (E-5)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>Standard Operating Procedures</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>OPSEC &amp; physical security</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#b9903f]">▹</span>
                <span>Technical maintenance checks</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
