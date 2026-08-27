"use client";

import DropZone from "./DropZone";

import { motion } from "framer-motion";

export default function UploadSection() {
  return (
    <section className="relative z-10 mx-auto mt-32 max-w-6xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl"
      >
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-5xl font-bold text-white">
            Upload Your Resume
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-white/60">
            Get instant ATS analysis, AI-powered feedback, recruiter insights,
            and resume optimization.
          </p>
        </div>

        <DropZone />
      </motion.div>
    </section>
  );
}
