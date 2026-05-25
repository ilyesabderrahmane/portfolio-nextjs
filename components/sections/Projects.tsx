"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const tagColors: Record<string, string> = {
  accent:
    "bg-[rgba(79,142,247,0.1)] border-[rgba(79,142,247,0.2)] text-[#4f8ef7]",
  green:
    "bg-[rgba(6,214,160,0.1)] border-[rgba(6,214,160,0.2)] text-[#06d6a0]",
  purple:
    "bg-[rgba(124,58,237,0.1)] border-[rgba(124,58,237,0.2)] text-[#a78bfa]",
  gold: "bg-[rgba(245,200,66,0.1)] border-[rgba(245,200,66,0.2)] text-[#f5c842]",
};

const orgColors: Record<string, string> = {
  BDL: "bg-[rgba(6,214,160,0.1)] border-[rgba(6,214,160,0.2)] text-[#06d6a0]",
  "Université Alger 1":
    "bg-[rgba(124,58,237,0.1)] border-[rgba(124,58,237,0.2)] text-[#a78bfa]",
  Personnel:
    "bg-[rgba(245,200,66,0.1)] border-[rgba(245,200,66,0.2)] text-[#f5c842]",
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-6xl mx-auto">
      <SectionHeader label="Réalisations" title="Projets" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.07 }}
            className="group relative bg-[#111318] border border-[#2a3045] rounded-2xl p-6 overflow-hidden transition-all duration-300 hover:border-[rgba(79,142,247,0.3)] hover:-translate-y-1"
          >
            {/* Hover glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(79,142,247,0.08),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
              {/* Meta */}
              <div className="flex items-start justify-between mb-3">
                <span className="font-mono text-[0.67rem] text-[#5a6480] tracking-wider">
                  {p.period}
                </span>
                <span
                  className={`text-[0.67rem] border rounded px-2 py-0.5 ${orgColors[p.org] || tagColors.accent}`}
                >
                  {p.org}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-semibold text-[#e8eaf0] text-[0.95rem] mb-2 leading-snug">
                {p.title}
              </h3>

              {/* Description */}
              <p className="text-[#9aa3b8] text-[0.82rem] leading-relaxed mb-4">
                {p.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`border rounded px-2 py-0.5 text-[0.67rem] font-mono ${tagColors[p.color]}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
