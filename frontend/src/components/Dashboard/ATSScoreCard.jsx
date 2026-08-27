"use client";

import { motion } from "framer-motion";
import useAnalysisStore from "@/store/useAnalysisStore";

export default function ATSScoreCard() {
  const { analysisResult } = useAnalysisStore();

  if (!analysisResult) return null;

  const score = analysisResult.ats_score || 0;

  const rating =
    score >= 90
      ? "Excellent"
      : score >= 75
        ? "Good"
        : score >= 60
          ? "Average"
          : "Needs Improvement";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/50">ATS Compatibility Score</p>

          <h2 className="mt-3 text-6xl font-bold text-cyan-300">{score}%</h2>
        </div>

        <div className="rounded-2xl bg-cyan-400/10 px-5 py-3 text-cyan-300">
          {rating}
        </div>
      </div>

      <div className="mt-8 h-4 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{
            width: `${score}%`,
          }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="h-full rounded-full bg-cyan-400"
        />
      </div>
    </motion.div>
  );
}
