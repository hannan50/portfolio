import { profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/[0.07] px-6 md:px-16 lg:px-24 py-14">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-12">
          <div>
            <p className="text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-4 font-medium">
              Frontend Engineer · Web Developer
            </p>
            <h2 className="font-black tracking-tighter leading-[0.85] text-white text-5xl md:text-7xl">
              Hannan Shah
            </h2>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <nav className="flex flex-wrap gap-7 text-[11px] uppercase tracking-[0.3em] font-medium">
              <a href="#about" className="text-white/40 hover:text-[#ff6b1a] transition-colors">About</a>
              <a href="#projects" className="text-white/40 hover:text-[#ff6b1a] transition-colors">Projects</a>
              <a href="#contact" className="text-white/40 hover:text-[#ff6b1a] transition-colors">Contact</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#ff6b1a] transition-colors">
                GitHub ↗
              </a>
            </nav>
            <a href={`mailto:${profile.email}`} className="font-serif-display italic text-sm text-white/40 hover:text-white transition-colors">
              {profile.email}
            </a>
          </div>
        </div>

        <div className="w-full h-px bg-white/[0.07] mb-7" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <p className="text-[10px] text-white/25 tracking-[0.25em] uppercase">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="text-[10px] text-white/25 tracking-[0.25em] uppercase">
            Built with Next.js · Docker · GitHub Pages
          </p>
        </div>
      </div>
    </footer>
  );
}
