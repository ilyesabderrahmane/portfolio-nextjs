"use client";

import { motion } from "framer-motion";
import { personal, stats } from "@/lib/data";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: "easeOut" },
});

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-12 pt-28 pb-20"
    >
      {/* Gradient BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_50%,rgba(79,142,247,0.08)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_80%_20%,rgba(124,58,237,0.06)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_100%,rgba(6,214,160,0.04)_0%,transparent_60%)]" />
      </div>

      {/* Animated grid */}
      <div
        className="absolute inset-0 pointer-events-none animate-[gridMove_20s_linear_infinite]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,142,247,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(79,142,247,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div {...fadeUp(0)} className="flex justify-center mb-7">
          <div className="inline-flex items-center gap-2 bg-[rgba(79,142,247,0.1)] border border-[rgba(79,142,247,0.25)] rounded-full px-4 py-1.5 text-[#4f8ef7] text-xs font-mono tracking-widest">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#06d6a0]"
              style={{
                boxShadow: "0 0 6px #06d6a0",
                animation: "pulseDot 2s ease infinite",
              }}
            />
            Disponible pour opportunités
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.1)}
          className="font-serif text-[clamp(3rem,7vw,6rem)] leading-[1.05] tracking-tight mb-3"
        >
          <span className="text-gradient">
            {personal.firstName}
            <br />
            {personal.lastName}
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p
          {...fadeUp(0.2)}
          className="text-[#9aa3b8] text-[clamp(1rem,2vw,1.25rem)] font-light mb-6"
        >
          <span className="text-[#4f8ef7] font-semibold">{personal.title}</span>
          {" · "}
          {personal.subtitle}
        </motion.p>

        {/* Description */}
        <motion.p
          {...fadeUp(0.3)}
          className="max-w-xl mx-auto text-[#9aa3b8] text-sm leading-relaxed mb-10"
        >
          {personal.profile}
        </motion.p>

        {/* Buttons */}
        <motion.div
          {...fadeUp(0.4)}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <a
            href="#projects"
            className="bg-gradient-to-r from-[#4f8ef7] to-[#7c3aed] text-white font-semibold px-8 py-3.5 rounded-lg text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(79,142,247,0.4)]"
          >
            Voir mes projets
          </a>
          <a
            href="#contact"
            className="border border-[#2a3045] text-[#e8eaf0] font-medium px-8 py-3.5 rounded-lg text-sm hover:border-[#4f8ef7] hover:bg-[rgba(79,142,247,0.05)] transition-all duration-200"
          >
            Me contacter
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.5)}
          className="mt-16 pt-10 border-t border-[#2a3045] flex justify-center gap-12 md:gap-16 flex-wrap"
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-serif text-3xl text-gradient">
                {s.value}
              </div>
              <div className="text-[#5a6480] text-[0.7rem] uppercase tracking-widest mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
