"use client";

import { motion } from "framer-motion";

import { signInWithPopup } from "firebase/auth";

import { auth, googleProvider } from "@/lib/firebase";

import useAuthStore from "@/store/useAuthStore";

export default function AuthModal({ onClose }) {
  const { setUser } = useAuthStore();

  const handleGoogleLogin = async () => {
    try {
      console.log("Starting Google Login...");

      const result = await signInWithPopup(auth, googleProvider);

      console.log("Google Login Success:", result.user);

      setUser(result.user);

      onClose();
    } catch (error) {
      console.error("Google Login Error:", error);

      alert(error.message || "Google Login Failed");
    }
  };

  const handleEmailLogin = () => {
    alert("Email authentication will be enabled next.");
  };

  const handlePhoneLogin = () => {
    alert("Phone authentication will be enabled next.");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-xl">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        className="w-full max-w-md rounded-3xl border border-cyan-400/20 bg-[#081120] p-8"
      >
        <h2 className="mb-6 text-3xl font-bold text-white">Welcome Back</h2>

        <button
          onClick={handleGoogleLogin}
          className="mb-4 w-full rounded-2xl bg-white py-4 font-semibold text-black transition hover:opacity-90"
        >
          Continue with Google
        </button>

        <button
          onClick={handleEmailLogin}
          className="mb-4 w-full rounded-2xl border border-white/10 bg-white/5 py-4 text-white transition hover:bg-white/10"
        >
          Continue with Email
        </button>

        <button
          onClick={handlePhoneLogin}
          className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 text-white transition hover:bg-white/10"
        >
          Continue with Phone
        </button>

        <button
          onClick={onClose}
          className="mt-6 w-full text-sm text-white/50 hover:text-white"
        >
          Close
        </button>
      </motion.div>
    </div>
  );
}
