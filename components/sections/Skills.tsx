"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const tagColors = {
  blue: "bg-[rgba(79,142,247,0.1)] border-[rgba(79,142,247,0.2)] text-[#4f8ef7]",
  purple: "bg-[rgba(124,58,237,0.1)] border-[rgba(124,58,237,0.2)] text-[#a78bfa]",
  green: "bg-[rgba(6,214,160,0.1)] border-[rgba(6,214,160,0.2)] text-[#06d6a0]",
  gold: "bg-[rgba(245,200,66,0.1)] border-[rgba(245,200,66,0.2)] text-[#f5c842]",
};

function LangBar({ name, level, pct }: { name: string; level: string; pct: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1.5 text-sm">
        <span className="text-[#e8eaf0]">{name}</span>
        <span className="text-[#06d6a0] text-xs">{level}</span>
      </div>
      <div className="h-1 bg-[#181c24] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${pct}%` : 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="h-full rounded-full bg-gradient-to-r from-[#4f8ef7] to-[#7c3aed]"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 max-w-6xl mx-auto">
      <SectionHeader label="Expertise" title="Compétences &<br/>Technologies" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative bg-[#111318] border border-[#2a3045] rounded-2xl p-7 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(79,142,247,0.3)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
          >
            {/* Top bar animation */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#4f8ef7] to-[#7c3aed] scale-x-0 origin-left transition-transform duration-400 group-hover:scale-x-100" />

            {/* Icon */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
              style={{ background: skill.color }}
            >
              {skill.icon}
            </div>

            <h3 className="font-semibold text-[#e8eaf0] mb-2">{skill.title}</h3>
            <p className="text-[#9aa3b8] text-sm leading-relaxed mb-4">{skill.desc}</p>

            {/* Language bars */}
            {skill.langs && (
              <div className="mt-4">
                {skill.langs.map((l) => (
                  <LangBar key={l.name} {...l} />
                ))}
              </div>
            )}

            {/* Tags */}
            {skill.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`border rounded-md px-2.5 py-0.5 text-[0.7rem] font-mono ${tagColors[skill.tagColor]}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
