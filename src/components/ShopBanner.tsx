"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function ShopBanner() {
  return (
    <section className="bg-background">
      <div className="grid lg:grid-cols-2 items-stretch">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative min-h-[360px] lg:min-h-[440px]"
        >
          <Image
            src="/photos/lathe-detail.jpg"
            alt="CNC lathe tooling close-up during a precision rebuild"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-center px-8 py-16 lg:px-16"
        >
          <p className="text-sm font-bold uppercase tracking-widest">Precision, Guaranteed</p>
          <div className="mt-2 h-0.5 w-10 bg-accent" />
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
            Every rebuild is pressure-tested and dial-indicated before it leaves our bay —
            no machine goes back on the line until it meets factory tolerance.
          </p>
          <div className="mt-8 flex gap-10">
            <div>
              <div className="font-display text-3xl font-bold">99.2%</div>
              <div className="mt-1 text-xs text-muted-foreground">First-time repair success</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold">±0.005mm</div>
              <div className="mt-1 text-xs text-muted-foreground">Spindle alignment tolerance</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
