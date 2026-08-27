"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

import OrbScene from "@/scenes/OrbScene";

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [4, -4]);
  const rotateY = useTransform(mouseX, [-300, 300], [-4, 4]);

  const smoothRotateX = useSpring(rotateX, {
    stiffness: 120,
    damping: 22,
  });

  const smoothRotateY = useSpring(rotateY, {
    stiffness: 120,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <section className="relative z-10 flex min-h-screen items-center px-6 pt-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1fr]">
        {/* LEFT SIDE */}

        <motion.div
          onMouseMove={handleMouseMove}
          style={{
            rotateX: smoothRotateX,
            rotateY: smoothRotateY,
            transformStyle: "preserve-3d",
          }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-20"
        >
          <div className="hero-glass max-w-[520px]">
            <motion.p style={{ translateZ: 40 }} className="hero-badge">
              AI POWERED RESUME ANALYZER
            </motion.p>

            <motion.h1 style={{ translateZ: 100 }} className="hero-title">
              Land More
              <br />
              Interviews
              <br />
              With AI
            </motion.h1>

            <motion.p style={{ translateZ: 60 }} className="hero-description">
              Advanced ATS optimization, AI-powered resume analysis,
              recruiter-grade scoring, and intelligent career insights — all
              inside a futuristic immersive experience.
            </motion.p>

            {/* BUTTONS */}

            <motion.div
              style={{ translateZ: 80 }}
              className="mt-6 flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.96 }}
                className="primary-btn"
              >
                Upload Resume
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.96 }}
                className="secondary-btn"
              >
                View Dashboard
              </motion.button>
            </motion.div>

            {/* STATS */}

            <motion.div
              style={{ translateZ: 100 }}
              className="mt-5 grid grid-cols-3 gap-3"
            >
              {[
                ["ATS Score", "98%"],
                ["AI Analysis", "Smart"],
                ["Resume Rank", "A+"],
              ].map(([title, value], i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="stats-card"
                >
                  <p className="stats-title">{title}</p>

                  <h3 className="stats-value">{value}</h3>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}

        <div className="relative flex items-center justify-center lg:translate-y-8 lg:-translate-x-8">
          <OrbScene />
        </div>
      </div>
    </section>
  );
}
