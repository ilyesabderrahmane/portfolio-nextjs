"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  title: string;
}

export default function SectionHeader({ label, title }: SectionHeaderProps) {
  return (
    <div className="mb-14">
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.15em] uppercase text-[#4f8ef7] mb-3"
      >
        <span className="w-8 h-px bg-[#4f8ef7]" />
        {label}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-serif text-[clamp(2rem,4vw,2.8rem)] leading-[1.1] tracking-tight"
        dangerouslySetInnerHTML={{ __html: title }}
      />
    </div>
  );
}
