"use client";
import { useEffect, useState } from "react";
import { projects, profile } from "@/data/portfolio";

export default function Projects() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const items = document.querySelectorAll("#projects .reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  const openDemo = (project) => {
    if (project.demoUrl) {
      window.open(project.demoUrl, "_blank", "noopener,noreferrer");
    } else {
      setActive(project);
    }
  };

  return (
    <section id="projects" className="relative px-6 md:px-16 lg:px-24 py-24 md:py-32 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-12 md:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="section-label mb-5">03 — Selected Work</p>
            <h2 className="font-black tracking-tighter leading-[0.95] text-white text-4xl md:text-6xl">
              Projects I&apos;ve <span className="font-serif-display italic font-medium text-[#ff6b1a]">built.</span>
            </h2>
          </div>
          <p className="text-sm text-white/45 max-w-sm leading-relaxed">
            Five real-world projects from my work as a frontend engineer and project
            manager. Press <span className="text-white/80">Demo</span> to open the live site or
            view the project walkthrough.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <article
              key={p.num}
              className={`reveal group relative glass rounded-3xl p-7 md:p-8 card-hover flex flex-col overflow-hidden ${
                i === 0 ? "md:col-span-2" : ""
              }`}
              style={{ transitionDelay: `${(i % 2) * 80}ms` }}
            >
              {/* big ghost number */}
              <span
                className="pointer-events-none absolute -right-3 -top-6 font-black text-[7rem] md:text-[9rem] leading-none text-white/[0.035] group-hover:text-[#ff6b1a]/10 transition-colors duration-500 select-none"
                aria-hidden="true"
              >
                {p.num}
              </span>

              <div className="relative flex items-center gap-3 mb-5">
                <span className="font-mono text-[11px] text-[#ff6b1a] tracking-widest">{p.num}</span>
                <span className="w-6 h-px bg-white/20" />
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                  {p.category} · {p.year}
                </span>
              </div>

              <h3
                className={`font-bold tracking-tight text-white leading-tight mb-3 ${
                  i === 0 ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"
                }`}
              >
                {p.title}
              </h3>

              <p className={`text-white/55 leading-relaxed mb-6 ${i === 0 ? "max-w-2xl text-[15px]" : "text-sm"}`}>
                {p.summary}
              </p>

              <div className="flex flex-wrap gap-2 mb-7">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.07] text-[11px] text-white/65"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-white/[0.07] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openDemo(p)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff6b1a] text-black text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
                >
                  {p.demoUrl ? "Demo ↗" : "Demo ▸"}
                </button>
                {p.demoUrl ? (
                  <a
                    href={p.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-white/35 hover:text-white/70 transition-colors tracking-wide"
                  >
                    {p.demoUrl.replace("https://", "")}
                  </a>
                ) : (
                  <span className="text-[11px] text-white/35 tracking-wide">{p.demoNote}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Demo walkthrough modal for private projects */}
      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} demo details`}
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#101010] border border-white/10 p-7 md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/40 transition-colors"
            >
              ✕
            </button>
            <p className="section-label mb-4">Project {active.num} · {active.category}</p>
            <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white mb-4">
              {active.title}
            </h3>
            <p className="text-white/60 leading-relaxed mb-6">{active.summary}</p>

            <p className="text-[10px] uppercase tracking-[0.3em] text-white/35 mb-3">Highlights</p>
            <ul className="space-y-2.5 mb-7">
              {active.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm text-white/65 leading-relaxed">
                  <span className="text-[#ff6b1a]">▸</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mb-8">
              {active.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.07] text-[11px] text-white/65"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="rounded-2xl border border-[#ff6b1a]/25 bg-[#ff6b1a]/[0.07] p-5 text-sm text-white/60 leading-relaxed mb-7">
              {active.demoNote}. This project was built for a client or internal team,
              so the source is private. Request a live walkthrough and I will show the
              screens and features in a short call.
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(
                  "Demo request: " + active.title
                )}&body=${encodeURIComponent(
                  "Hi Hannan,\n\nI would like to see a live walkthrough of " + active.title + ".\n\nThanks,"
                )}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ff6b1a] text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
              >
                Request Walkthrough
              </a>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-white/70 text-xs font-semibold uppercase tracking-[0.2em] hover:border-white/40 hover:text-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
