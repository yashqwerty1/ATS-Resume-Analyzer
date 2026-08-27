"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "ATS Optimization",
    desc: "Improve resume compatibility with modern ATS systems.",
  },
  {
    title: "AI Suggestions",
    desc: "Get intelligent recruiter-grade resume recommendations.",
  },
  {
    title: "Smart Matching",
    desc: "Match your resume with top industry roles instantly.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="mx-auto mt-32 max-w-7xl px-6">
      <div className="mb-16 text-center">
        <h2 className="mb-4 text-5xl font-bold text-white">
          Powerful AI Features
        </h2>

        <p className="text-white/60">
          Everything needed to land more interviews.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <h3 className="mb-4 text-2xl font-semibold text-cyan-300">
              {feature.title}
            </h3>

            <p className="leading-relaxed text-white/60">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
