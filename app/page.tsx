"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen text-center overflow-hidden">
      {/* Aurora glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent blur-3xl" />

      {/* Animated Title */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-6xl md:text-7xl font-bold bg-gradient-to-b from-amber-300 to-orange-600 bg-clip-text text-transparent tracking-tight font-[var(--font-playfair)]"
      >
        Aurora OS
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1.2 }}
        className="mt-4 text-zinc-400 text-lg md:text-xl max-w-xl"
      >
        A living digital environment where design meets intelligence.
      </motion.p>

      {/* Button */}
      <motion.a
        href="#manifesto"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-10 inline-block bg-gradient-to-r from-amber-400 to-orange-600 text-black font-medium py-3 px-8 rounded-full shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all"
      >
        Explore Manifesto →
      </motion.a>
    </main>
  );
}