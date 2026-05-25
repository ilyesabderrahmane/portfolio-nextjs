"use client";

import { motion } from "framer-motion";
import { personal } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const contacts = [
  {
    icon: "✉️",
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
    bg: "rgba(79,142,247,0.1)",
  },
  {
    icon: "📱",
    label: "Téléphone",
    value: `+213 ${personal.phone.slice(1)}`,
    href: `tel:${personal.phone}`,
    bg: "rgba(6,214,160,0.1)",
  },
  {
    icon: "📍",
    label: "Localisation",
    value: personal.location,
    href: null,
    bg: "rgba(124,58,237,0.1)",
  },
  {
    icon: "🪪",
    label: "Permis · Statut",
    value: `Catégorie ${personal.permis} · Service militaire ${personal.military}`,
    href: null,
    bg: "rgba(245,200,66,0.1)",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#111318]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionHeader label="Contact" title="Travaillons<br/>ensemble" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contacts.map((c, i) => {
            const inner = (
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: c.bg }}
                >
                  {c.icon}
                </div>
                <div>
                  <div className="text-[0.68rem] font-mono uppercase tracking-widest text-[#5a6480] mb-0.5">
                    {c.label}
                  </div>
                  <div className="text-[#e8eaf0] text-[0.87rem]">{c.value}</div>
                </div>
              </div>
            );

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {c.href ? (
                  <a
                    href={c.href}
                    className="block bg-[#0a0c0f] border border-[#2a3045] rounded-2xl p-5 hover:border-[#4f8ef7] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="bg-[#0a0c0f] border border-[#2a3045] rounded-2xl p-5">
                    {inner}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* CTA email big */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <p className="text-[#5a6480] text-sm mb-4">
            Une opportunité ? Écrivez-moi directement
          </p>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#4f8ef7] to-[#7c3aed] text-white font-semibold px-10 py-4 rounded-xl text-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(79,142,247,0.35)]"
          >
            ✉️ &nbsp;{personal.email}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
