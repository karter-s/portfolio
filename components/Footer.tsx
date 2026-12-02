export default function Footer() {
  return (
    <footer className="w-full py-10 bg-[#f8f4e9] text-xs font-mono text-[#6b7f7d]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span>© {new Date().getFullYear()} Karter Steinle. Evidence-First Technical Portfolio.</span>
        </div>
        <div className="flex items-center gap-4 text-[#6b7f7d]">
          <span>Next.js 16</span>
          <span>•</span>
          <span>TypeScript</span>
          <span>•</span>
          <span>Tailwind CSS</span>
          <span>•</span>
          <span>Cloudflare Workers</span>
        </div>
      </div>
    </footer>
  );
}
