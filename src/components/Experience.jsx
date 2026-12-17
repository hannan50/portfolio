"use client";
import { useEffect } from "react";
import { experience, education } from "@/data/portfolio";

export default function Experience() {
  useEffect(() => {
    const items = document.querySelectorAll("#experience .reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="experience" className="relative px-6 md:px-16 lg:px-24 py-24 md:py-32 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-14 md:mb-20">
          <p className="section-label mb-5">02 — Experience & Education</p>
          <h2 className="font-black tracking-tighter leading-[0.95] text-white text-4xl md:text-6xl">
            Where I&apos;ve <span className="text-outline">worked.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="space-y-0">
              {experience.map((job, i) => (
                <div
                  key={job.role}
                  className="reveal group relative pl-8 pb-12 border-l border-white/10 last:pb-0"
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-[#ff6b1a] shadow-[0_0_18px_rgba(255,107,26,0.7)]" />
                  <p className="font-mono text-[11px] tracking-widest text-[#ff6b1a] uppercase mb-2">
                    {job.period}
                  </p>
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">{job.role}</h3>
                  <p className="text-sm text-white/45 mt-1 mb-5">{job.company}</p>
                  <ul className="space-y-2.5">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm text-white/60 leading-relaxed">
                        <span className="text-[#ff6b1a] mt-[2px]">▸</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="reveal glass rounded-2xl p-7">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/35 mb-6">Education</p>
              <div className="space-y-7">
                {education.map((e) => (
                  <div key={e.title} className="relative pl-5 border-l border-white/10">
                    <span className="absolute -left-[3px] top-1.5 w-[5px] h-[5px] rounded-full bg-white/50" />
                    <p className="font-mono text-[10px] tracking-widest text-[#ff6b1a] mb-1.5">{e.period}</p>
                    <h4 className="font-semibold text-white leading-snug">{e.title}</h4>
                    <p className="text-sm text-white/40 mt-1">{e.place}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal mt-5 rounded-2xl p-7 bg-gradient-to-br from-[#ff6b1a]/15 to-transparent border border-[#ff6b1a]/25">
              <p className="font-serif-display italic text-xl md:text-2xl text-white leading-snug">
                &ldquo;Good interfaces are not only beautiful. They are clear, fast and
                correct on every screen.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
