"use client";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-white/10 bg-black/20 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <div>
          <h3 className="text-2xl font-bold text-cyan-300">
            AI Resume Analyzer
          </h3>

          <p className="mt-2 text-white/50">
            Built for the next generation of hiring.
          </p>
        </div>

        <div className="flex gap-8 text-white/60">
          <button className="hover:text-cyan-300 transition">Features</button>

          <button className="hover:text-cyan-300 transition">Pricing</button>

          <button className="hover:text-cyan-300 transition">Contact</button>
        </div>
      </div>
    </footer>
  );
}
