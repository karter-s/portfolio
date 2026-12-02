import Image from "next/image";
import Link from "next/link";

export default function FeaturedProjectCard() {
  return (
    <section id="featured-work" className="py-16 sm:py-24 border-b border-[#123f3e]/15">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-mono font-semibold tracking-wider text-[#8a6d2b] uppercase">
              FEATURED WORK
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#123f3e]">
              Production Engineering
            </h2>
          </div>
          <span className="text-xs font-mono text-[#6b7f7d]">01 / 01 DEPLOYED</span>
        </div>

        {/* Large Image-Led Featured Project Card */}
        <div className="group rounded-2xl border border-[#123f3e]/20 bg-white/40 p-6 sm:p-8 hover:border-[#123f3e]/30/80 transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[#123f3e]/20 bg-[#f8f4e9]/80 relative aspect-[16/10] shadow-xl">
              <Link href="/projects/ratingscope" className="block relative w-full h-full">
                <Image
                  src="/projects/ratingscope-preview.png"
                  alt="RatingScope - Production VA Claim Intelligence Platform"
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
              </Link>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded border border-[#b9903f]/40 bg-[#b9903f]/10 px-2.5 py-0.5 text-xs font-mono text-[#8a6d2b]">
                    Production Application
                  </span>
                  <span className="inline-flex items-center rounded border border-[#123f3e]/20 bg-white px-2 py-0.5 text-xs font-mono text-[#4a6b69]">
                    Next.js / TypeScript
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#123f3e] group-hover:text-[#8a6d2b] transition-colors">
                  <Link href="/projects/ratingscope">
                    RatingScope — Production Security &amp; Privacy Engineering
                  </Link>
                </h3>
                <p className="text-sm text-[#4a6b69] leading-relaxed">
                  Deterministic educational web application analyzing veteran service medical criteria under 38 CFR. Architected with strict client-side state isolation, hardened browser headers, automated regression checks, and resilient AI guardrails.
                </p>
              </div>

              {/* 4 Strongest Verified Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs font-mono">
                <div className="rounded border border-[#123f3e]/20/60 bg-[#f8f4e9]/60 p-3 space-y-1">
                  <span className="text-[#8a6d2b] font-semibold block">01 / PRIVACY-BY-DESIGN</span>
                  <span className="text-[#4a6b69] leading-snug block">
                    Cookieless client-side architecture; no persistent database storage for user health inputs.
                  </span>
                </div>

                <div className="rounded border border-[#123f3e]/20/60 bg-[#f8f4e9]/60 p-3 space-y-1">
                  <span className="text-[#8a6d2b] font-semibold block">02 / RUNTIME HARDENING</span>
                  <span className="text-[#4a6b69] leading-snug block">
                    Strict CSP (<code className="text-[#2a5a58]">default-src &apos;self&apos;</code>), 2-year HSTS preload, Permissions-Policy, automated CI checks.
                  </span>
                </div>

                <div className="rounded border border-[#123f3e]/20/60 bg-[#f8f4e9]/60 p-3 space-y-1">
                  <span className="text-[#8a6d2b] font-semibold block">03 / AI GUARDRAILS</span>
                  <span className="text-[#4a6b69] leading-snug block">
                    Pre-transit PII regex filter (redacting SSNs/VA files), deterministic tool routing, and fail-closed rate limits.
                  </span>
                </div>

                <div className="rounded border border-[#123f3e]/20/60 bg-[#f8f4e9]/60 p-3 space-y-1">
                  <span className="text-[#8a6d2b] font-semibold block">04 / CODEBASE AUDITS</span>
                  <span className="text-[#4a6b69] leading-snug block">
                    In-memory static JSON routing eliminating filesystem traversal risks; IDOR assessment on 122-bit UUIDs.
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/projects/ratingscope"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#123f3e] px-4 py-2 text-xs sm:text-sm font-semibold text-[#f8f4e9] hover:bg-[#b9903f] hover:text-[#f8f4e9] transition-colors"
                >
                  <span>View Case Study</span>
                  <span aria-hidden="true">→</span>
                </Link>

                <a
                  href="https://ratingscope.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#123f3e]/20 bg-white/80 px-4 py-2 text-xs sm:text-sm font-semibold text-[#2a5a58] hover:border-[#123f3e]/30 hover:bg-[#123f3e] hover:text-[#123f3e] transition-colors"
                >
                  <span>Live Site: ratingscope.app</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <span className="text-xs font-mono text-[#6b7f7d] ml-auto sm:ml-0">
                  Private Repository
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
