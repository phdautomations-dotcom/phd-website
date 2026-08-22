"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative bg-ink text-white overflow-hidden min-h-[640px] flex items-center">
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 h-[600px] w-[900px] rounded-full bg-accent/25 blur-[160px]" />

      <div className="absolute inset-y-0 right-0 w-full sm:w-3/5 lg:w-1/2">
        <Image
          src="/photos/vmc-row.jpg"
          alt="Fadal VMC machines undergoing servicing"
          fill
          sizes="60vw"
          className="object-cover opacity-70"
          style={{ maskImage: "linear-gradient(to right, transparent, black 30%)", WebkitMaskImage: "linear-gradient(to right, transparent, black 30%)" }}
          priority
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pt-20 w-full">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs uppercase tracking-[0.3em] text-white/50 font-semibold"
        >
          CNC · VMC · HMC · Spare Parts
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06 }}
          className="mt-4 font-display font-bold tracking-tight leading-[1.05] text-5xl sm:text-6xl lg:text-7xl max-w-2xl"
        >
          Precision Repair, <span className="text-accent">Zero Downtime.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="mt-5 text-base text-white/60 max-w-md"
        >
          Certified engineers, OEM-grade spare parts and rapid breakdown response
          for CNC, VMC and HMC machines — across India.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="mt-8"
        >
          <a href="#contact" className="inline-flex items-center gap-2 rounded border border-accent px-6 py-3 text-sm font-semibold text-accent hover:bg-accent hover:text-accent-foreground transition-colors">
            Request Service <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="hidden lg:flex absolute top-24 right-6 items-center gap-3 max-w-[240px]"
      >
        <div className="h-14 w-14 shrink-0 rounded overflow-hidden border border-white/15 relative">
          <Image src="/photos/lathe-detail.jpg" alt="Precision tooling detail" fill sizes="56px" className="object-cover" />
        </div>
        <p className="text-xs text-white/60 leading-snug">
          <span className="text-white font-semibold">1500+ machines</span> serviced across automotive, aerospace &amp; heavy engineering
        </p>
      </motion.div>
    </section>
  );
}
