"use client";

import { motion } from "framer-motion";

const SERVICES = [
  { title: "CNC Repair", description: "Diagnostics, retrofits and breakdown repair for all CNC machines and controllers." },
  { title: "VMC Repair", description: "Spindle, ATC and axis repair for vertical machining centers with precision alignment." },
  { title: "HMC Repair", description: "Pallet changer, B-axis and rotary table service for horizontal machining centers." },
  { title: "AMC Contracts", description: "Annual maintenance plans with scheduled visits, priority response and reporting." },
  { title: "Installation & Commissioning", description: "Site prep, installation, geometry alignment and trial production handover." },
  { title: "Breakdown Support", description: "Pan-India rapid response with on-call certified engineers to minimise downtime." },
];

// Fused directly under the hero (bg-ink, no white gap) — this is the site's
// only dark zone, matching the reference. Everything from here down is white.
export function Services() {
  return (
    <section id="services" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold">Services</p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight">
          Everything your shopfloor needs.
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-white/10">
        {SERVICES.map((service, i) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            className="group relative p-8 sm:p-10 border-r border-b border-white/10 last:border-r-0 min-h-[200px] flex flex-col justify-end overflow-hidden"
          >
            <div className="absolute inset-x-0 bottom-0 h-1 bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            <h3 className="font-display text-2xl font-bold tracking-tight">{service.title}</h3>
            <p className="mt-3 text-sm text-white/50 leading-relaxed">{service.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
