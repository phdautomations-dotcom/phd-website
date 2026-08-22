"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 10, suffix: "+", label: "Years of expertise" },
  { value: 1500, suffix: "+", label: "Machines serviced" },
  { value: 200, suffix: "+", label: "Happy clients" },
  { value: 25, suffix: "+", label: "Cities covered" },
];

const INDUSTRIES = ["Automotive", "Aerospace", "Die & Mould", "Defence", "Heavy Engineering", "Job Work"];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(to * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref} className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-ink">
      {value}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-accent font-bold">About</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
              Built by engineers, trusted by manufacturers.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              PHD Automations was founded with a single mission — give Indian manufacturers a partner
              that genuinely understands CNC, VMC and HMC machines. From critical spindle rebuilds
              to multi-machine AMC programmes, we combine deep technical know-how with reliable
              parts logistics so your shopfloor never waits.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {INDUSTRIES.map((industry) => (
                <span key={industry} className="rounded border border-border bg-secondary px-4 py-2 text-xs font-bold text-foreground/80">
                  {industry}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10">
            {STATS.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="border-l-2 border-accent pl-5"
              >
                <Counter to={stat.value} suffix={stat.suffix} />
                <p className="mt-2 text-sm text-muted-foreground font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
