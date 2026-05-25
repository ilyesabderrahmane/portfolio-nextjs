"use client";

import { motion } from "framer-motion";
import { experiences, education } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

interface TimelineItem {
  period: string;
  company?: string;
  school?: string;
  role?: string;
  degree?: string;
  location?: string;
  current?: boolean;
  bullets: string[];
}

function TimelineEntry({
  item,
  index,
  color = "blue",
}: {
  item: TimelineItem;
  index: number;
  color?: "blue" | "purple";
}) {
  const accentColor = color === "blue" ? "#4f8ef7" : "#a78bfa";
  const name = item.company || item.school || "";
  const role = item.role || item.degree || "";

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 mb-10 group"
    >
      {/* Dot */}
      <div
        className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full border-2 transition-all duration-300 group-hover:scale-125"
        style={{
          borderColor: accentColor,
          background: "#0a0c0f",
          boxShadow: `0 0 0 0 ${accentColor}40`,
        }}
      />

      <div
        className="text-[0.7rem] font-mono tracking-widest mb-1.5 flex items-center gap-2"
        style={{ color: accentColor }}
      >
        {item.period}
        {item.current && (
          <span
            className="text-[0.6rem] px-2 py-0.5 rounded"
            style={{
              background: "rgba(79,142,247,0.15)",
              color: "#a78bfa",
            }}
          >
            Actuel
          </span>
        )}
      </div>

      <div className="font-semibold text-[#e8eaf0] text-[0.95rem] mb-0.5">
        {name}
      </div>

      <div className="text-[#9aa3b8] text-[0.85rem] mb-2">
        {role}
        {item.location && (
          <span className="text-[#5a6480] ml-2 text-xs">· {item.location}</span>
        )}
      </div>

      {item.bullets.length > 0 && (
        <ul className="space-y-1">
          {item.bullets.map((b, i) => (
            <li key={i} className="text-[#5a6480] text-[0.83rem] flex gap-2">
              <span style={{ color: "#06d6a0" }}>▸</span>
              {b}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-[#111318]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionHeader label="Parcours" title="Expérience &<br/>Formation" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Experience */}
          <div>
            <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#06d6a0] mb-8">
              Expérience Pro
            </h3>
            <div
              className="relative"
              style={{
                paddingLeft: "2px",
                borderLeft: "1px solid",
                borderImage:
                  "linear-gradient(to bottom, #4f8ef7, #7c3aed, transparent) 1",
              }}
            >
              {experiences.map((exp, i) => (
                <TimelineEntry
                  key={i}
                  item={exp}
                  index={i}
                  color="blue"
                />
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#a78bfa] mb-8">
              Formation
            </h3>
            <div
              className="relative"
              style={{
                paddingLeft: "2px",
                borderLeft: "1px solid",
                borderImage:
                  "linear-gradient(to bottom, #a78bfa, #7c3aed, transparent) 1",
              }}
            >
              {education.map((edu, i) => (
                <TimelineEntry
                  key={i}
                  item={edu}
                  index={i}
                  color="purple"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
