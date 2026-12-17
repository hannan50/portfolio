"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const inputClass =
  "w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#ff6b1a]/60 transition-colors";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const items = document.querySelectorAll("#contact .reveal");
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

  const submit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please enter your name and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative px-6 md:px-16 lg:px-24 py-24 md:py-32 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-12 md:mb-16">
          <p className="section-label mb-5">04 — Contact</p>
          <h2 className="font-black tracking-tighter leading-[0.92] text-white text-4xl md:text-6xl max-w-4xl">
            Have a project in mind?{" "}
            <span className="font-serif-display italic font-medium text-[#ff6b1a]">Let&apos;s talk.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 reveal">
            <p className="text-white/55 leading-relaxed mb-9 max-w-md">
              I&apos;m open to frontend engineering roles, freelance projects and
              automation work. Send a message and I&apos;ll reply as soon as I can.
            </p>

            <div className="space-y-5">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-5 p-5 rounded-2xl glass card-hover"
              >
                <span className="w-11 h-11 rounded-xl bg-[#ff6b1a]/15 border border-[#ff6b1a]/30 flex items-center justify-center text-[#ff6b1a] text-lg">
                  ✉
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-white/35 mb-1">Email</span>
                  <span className="text-white group-hover:text-[#ff6b1a] transition-colors text-sm md:text-base break-all">
                    {profile.email}
                  </span>
                </span>
              </a>

              <a
                href={`tel:${profile.phoneRaw}`}
                className="group flex items-center gap-5 p-5 rounded-2xl glass card-hover"
              >
                <span className="w-11 h-11 rounded-xl bg-[#ff6b1a]/15 border border-[#ff6b1a]/30 flex items-center justify-center text-[#ff6b1a] text-lg">
                  ☎
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-white/35 mb-1">Phone</span>
                  <span className="text-white group-hover:text-[#ff6b1a] transition-colors text-sm md:text-base">
                    {profile.phone}
                  </span>
                </span>
              </a>

              <div className="flex items-center gap-5 p-5 rounded-2xl glass">
                <span className="w-11 h-11 rounded-xl bg-[#ff6b1a]/15 border border-[#ff6b1a]/30 flex items-center justify-center text-[#ff6b1a] text-lg">
                  ⌖
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-white/35 mb-1">Location</span>
                  <span className="text-white text-sm md:text-base">{profile.location}</span>
                </span>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 p-5 rounded-2xl glass card-hover"
              >
                <span className="w-11 h-11 rounded-xl bg-[#ff6b1a]/15 border border-[#ff6b1a]/30 flex items-center justify-center text-[#ff6b1a] text-lg">
                  ◆
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-white/35 mb-1">GitHub</span>
                  <span className="text-white group-hover:text-[#ff6b1a] transition-colors text-sm md:text-base">
                    github.com/hannan50 ↗
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 reveal">
            <form onSubmit={submit} className="glass rounded-3xl p-7 md:p-9" noValidate>
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="name" className="block text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className={inputClass}
                    placeholder="e.g. Ali Khan"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={inputClass}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <label htmlFor="message" className="block text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                className={`${inputClass} resize-none`}
                placeholder="Tell me about your project, role or idea..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              {error && (
                <p role="alert" className="mt-4 text-sm text-red-400">
                  {error}
                </p>
              )}
              {sent && !error && (
                <p className="mt-4 text-sm text-emerald-400">
                  Your email app is opening with the message ready to send. If nothing opens, email me directly at {profile.email}.
                </p>
              )}

              <button
                type="submit"
                className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#ff6b1a] text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
              >
                Send Message ↗
              </button>
              <p className="mt-3 text-[11px] text-white/30">
                The form opens your email app with the message filled in.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
