"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="mx-auto mt-32 max-w-7xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-[40px] border border-cyan-400/10 bg-gradient-to-br from-cyan-400/10 to-purple-500/10 p-16 text-center backdrop-blur-2xl"
      >
        <h2 className="text-5xl font-bold text-white">
          Ready to Land More Interviews?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
          Join the next generation of AI-powered job seekers and optimize your
          resume for modern recruiters.
        </p>

        <div className="mt-10">
          <button className="rounded-2xl bg-cyan-400 px-8 py-4 text-lg font-semibold text-black transition hover:scale-105">
            Start Free Analysis
          </button>
        </div>
      </motion.div>
    </section>
  );
}
