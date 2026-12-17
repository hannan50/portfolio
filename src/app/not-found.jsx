export default function NotFound() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="section-label mb-5">Error 404</p>
      <h1 className="hero-title font-black text-white">Page not found</h1>
      <p className="mt-6 text-white/50 max-w-md">
        The page you are looking for does not exist. Go back to the portfolio home.
      </p>
      <a
        href={`${base}/`}
        className="mt-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ff6b1a] text-black text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
      >
        Back to home
      </a>
    </main>
  );
}
