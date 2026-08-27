"use client";

import { motion } from "framer-motion";

const lines = [
  "Parsing resume...",
  "Extracting skills...",
  "Analyzing ATS compatibility...",
  "Matching recruiter keywords...",
  "Generating AI suggestions...",
  "AI confidence score: 94%",
];

export default function AIAnalysisTerminal() {
  return (
    <section className="mx-auto mt-32 max-w-6xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-[32px] border border-cyan-400/20 bg-black/40 backdrop-blur-2xl"
      >
        <div className="border-b border-white/10 px-6 py-4 text-sm text-white/60">
          AI Resume Analysis Terminal
        </div>

        <div className="space-y-4 p-8 font-mono text-cyan-300">
          {lines.map((line, index) => (
            <motion.div
              key={line}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                delay: index * 0.3,
              }}
              viewport={{ once: true }}
            >
              {">"} {line}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
