"use client";

import { motion } from "framer-motion";

import Link from "next/link";

import Image from "next/image";

import { useState } from "react";

import { signOut } from "firebase/auth";

import AuthModal from "@/components/Auth/AuthModal";

import useAuthStore from "@/store/useAuthStore";

import { auth } from "@/lib/firebase";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { user, setUser } = useAuthStore();

  const handleLogout = async () => {
    try {
      await signOut(auth);

      setUser(null);

      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  };

  const photo =
    user?.photoURL ||
    `https://ui-avatars.com/api/?name=${
      user?.displayName || "User"
    }&background=0D8ABC&color=fff`;

  return (
    <>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 z-50 w-full px-8 py-5"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
          <div className="text-xl font-bold tracking-wide text-cyan-300">
            AI Resume Analyzer
          </div>

          <div className="hidden gap-8 text-sm text-white/70 md:flex">
            <button className="transition hover:text-cyan-300">Features</button>

            <button className="transition hover:text-cyan-300">Pricing</button>

            <Link href="/dashboard" className="transition hover:text-cyan-300">
              Dashboard
            </Link>
          </div>

          {user ? (
            <div className="flex items-center gap-4">
              <Image
                src={photo}
                alt={user.displayName || "User"}
                width={40}
                height={40}
                className="rounded-full border border-cyan-400/30 object-cover"
              />

              <div className="flex flex-col">
                <span className="text-sm font-medium text-white">
                  {user.displayName}
                </span>

                <span className="max-w-[180px] truncate text-xs text-white/50">
                  {user.email}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/10"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setOpen(true)}
              className="rounded-xl bg-cyan-400 px-5 py-2 font-medium text-black transition hover:scale-105"
            >
              Sign In
            </button>
          )}
        </div>
      </motion.nav>

      {open && <AuthModal onClose={() => setOpen(false)} />}
    </>
  );
}
