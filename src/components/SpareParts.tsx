"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PARTS = [
  "Spindles & Cartridges",
  "Servo Drives",
  "Servo & Spindle Motors",
  "ATC & Tool Changers",
  "Ball Screws & LM Guides",
  "Encoders & Sensors",
  "Control Boards & PCBs",
  "Hydraulic & Pneumatic",
  "Coolant & Lubrication",
];

export function SpareParts() {
  return (
    <section id="parts" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 max-w-5xl">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-accent font-bold">Spare Parts</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
              OEM-grade spares, ready to ship.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Genuine and reconditioned components sourced from trusted OEMs, tested and warrantied
            across India.
          </p>
        </div>

        <div className="mt-14 grid gap-px sm:grid-cols-2 lg:grid-cols-3 border border-border bg-border">
          {PARTS.map((part, i) => (
            <motion.div
              key={part}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="group bg-background p-6 flex items-center justify-between hover:bg-secondary transition-colors"
            >
              <span className="font-semibold text-sm">{part}</span>
              <span className="text-xs font-bold text-accent flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Enquire <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
