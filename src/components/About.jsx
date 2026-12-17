"use client";
import { useEffect } from "react";
import { profile, skillGroups, strengths } from "@/data/portfolio";

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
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
}

export default function About() {
  useReveal();

  return (
    <section id="about" className="relative px-6 md:px-16 lg:px-24 py-28 md:py-36">
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-14 md:mb-20">
          <p className="section-label mb-5">01 — About Me</p>
          <h2 className="font-black tracking-tighter leading-[0.95] text-white text-4xl md:text-6xl max-w-3xl">
            Developer by craft, <span className="font-serif-display italic font-medium text-[#ff6b1a]">organiser</span> by nature.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 reveal">
            <p className="text-base md:text-lg text-white/70 leading-relaxed">{profile.summary}</p>

            <div className="mt-8 glass rounded-2xl p-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/35 mb-4">Personal Info</p>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/40">Name</dt>
                  <dd className="text-white/85 font-medium text-right">{profile.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/40">Location</dt>
                  <dd className="text-white/85 font-medium text-right">{profile.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/40">Email</dt>
                  <dd className="text-right">
                    <a href={`mailto:${profile.email}`} className="text-[#ff6b1a] hover:underline break-all">
                      {profile.email}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/40">Phone</dt>
                  <dd className="text-white/85 font-medium text-right">{profile.phone}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/40">Status</dt>
                  <dd className="text-white/85 font-medium text-right">Open to opportunities</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/35 mb-4">Core Strengths</p>
              <div className="flex flex-wrap gap-2">
                {strengths.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 rounded-full border border-white/10 text-[11px] text-white/60 hover:border-[#ff6b1a]/60 hover:text-white transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 reveal">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {skillGroups.map((group, i) => (
                <div
                  key={group.title}
                  className={`glass rounded-2xl p-6 card-hover ${
                    i === 2 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-bold text-white tracking-tight text-lg">{group.title}</h3>
                    <span className="font-mono text-[10px] text-white/25">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.06] text-xs text-white/70 hover:bg-[#ff6b1a]/15 hover:border-[#ff6b1a]/40 hover:text-white transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 glass rounded-2xl p-6 card-hover">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#ff6b1a] mb-4">What I Do</p>
              <div className="grid sm:grid-cols-3 gap-5 text-sm">
                <div>
                  <p className="font-semibold text-white mb-1">Frontend Engineering</p>
                  <p className="text-white/45 leading-relaxed text-[13px]">
                    React apps with reusable components, clean state and responsive Tailwind layouts.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Automation</p>
                  <p className="text-white/45 leading-relaxed text-[13px]">
                    CRM funnels, lead systems and AI-assisted workflows that save time.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Project Management</p>
                  <p className="text-white/45 leading-relaxed text-[13px]">
                    Clear requirements, structured tasks and on-time delivery across teams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
