"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile, stats, BASE_PATH } from "@/data/portfolio";

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-label", { y: 20, opacity: 0, duration: 0.7, delay: 0.2 })
        .from(".hero-line", { y: 90, opacity: 0, stagger: 0.12, duration: 1.1 }, "-=0.3")
        .from(".hero-letter", { y: 100, opacity: 0, rotateX: -40, stagger: 0.035, duration: 1 }, "-=0.7")
        .from(".hero-sub", { y: 30, opacity: 0, duration: 0.9 }, "-=0.5")
        .from(".hero-cta", { y: 20, opacity: 0, stagger: 0.1, duration: 0.6 }, "-=0.5")
        .from(".hero-stat", { y: 20, opacity: 0, stagger: 0.08, duration: 0.6 }, "-=0.4");
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-28 pb-16 overflow-hidden"
    >
      {/* background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45"
        style={{ backgroundImage: `url(${BASE_PATH}/hero-bg.svg)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/75 to-[#080808]/30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#080808] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl">
        <p className="hero-label text-[10px] md:text-xs text-[#ff6b1a] tracking-[0.3em] uppercase font-bold mb-7">
          Frontend Engineer · Web Developer · Project Manager
        </p>

        <h1 className="font-black hero-title mb-10 flex flex-col text-white">
          <span className="hero-line block ghost z-0 text-[0.55em] leading-none mb-2 tracking-tight">
            Hey, I&apos;m
          </span>
          <span className="hero-line block">
            {"Syed Hannan".split("").map((ch, i) => (
              <span key={i} className="hero-letter inline-block">
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </span>
          <span className="hero-line block text-[#ff6b1a]">
            {"Shah.".split("").map((ch, i) => (
              <span key={i} className="hero-letter inline-block">
                {ch}
              </span>
            ))}
          </span>
        </h1>

        <div className="hero-sub max-w-2xl">
          <p className="text-base md:text-lg text-white/70 font-medium leading-relaxed">
            I build <span className="text-white">clean, responsive, production-ready</span> web
            interfaces with React, JavaScript and Tailwind CSS — and I know how to
            take a project from requirement to launch.
          </p>
          <p className="mt-4 text-sm md:text-[15px] text-white/40 leading-relaxed max-w-xl">
            Based in {profile.location}. Currently pursuing a BS in Computer Science
            with real industry experience in frontend engineering, CRM systems and
            AI-assisted workflows.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="hero-cta inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#ff6b1a] text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
          >
            View Projects
            <span aria-hidden="true">↘</span>
          </a>
          <a
            href="#contact"
            className="hero-cta inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 text-white text-xs font-semibold uppercase tracking-[0.2em] hover:border-[#ff6b1a] hover:text-[#ff6b1a] transition-colors"
          >
            Get In Touch
          </a>
        </div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl border-t border-white/10 pt-8">
          {stats.map((s) => (
            <div key={s.label} className="hero-stat">
              <p className="font-black text-2xl md:text-3xl tracking-tight text-white">{s.value}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-white/30 tracking-[0.5em] uppercase hidden md:block">
        Scroll ↓
      </p>
    </section>
  );
}
