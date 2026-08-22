"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const REASONS = [
  { title: "OEM-grade spares", description: "Authentic and reconditioned parts with traceable warranty." },
  { title: "Quick turnaround", description: "Diagnostics within hours, not days. Most repairs in under a week." },
  { title: "Pan-India service", description: "On-site engineers across major manufacturing hubs." },
  { title: "Certified engineers", description: "Trained on Fanuc, Siemens, Mitsubishi, Heidenhain and more." },
];

export function WhyUs() {
  return (
    <section id="why" className="py-24 sm:py-32 bg-secondary/60">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.25em] text-accent font-bold">Why PHD</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Engineered for uptime.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl bg-background border border-border p-7"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold tracking-tight">{reason.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
