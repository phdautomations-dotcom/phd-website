"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
const statement = "Your shopfloor needs machines that work. And people who understand them. We bring repairs, maintenance and spare parts together, so you can focus on what you make.";
function Word({ word, index, total, progress, disabled }: {
    word: string;
    index: number;
    total: number;
    progress: MotionValue<number>;
    disabled: boolean;
}) { const color = useTransform(progress, [index / total, Math.min((index + 4) / total, 1)], ["#a6b4aa", "#202825"]); return <motion.span style={disabled ? { color: "#202825" } : { color }}>{word} </motion.span>; }
export function About() { const ref = useRef<HTMLElement>(null); const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 85%"] }); const reduced = useReducedMotion(); const words = statement.split(" "); return <section id="about" className="word-story section-space" ref={ref}><div className="wrap"><p className="section-label">Why we do it</p><h2 className="story-statement">{words.map((word, i) => <Word key={i} word={word} index={i} total={words.length} progress={scrollYProgress} disabled={!!reduced}/>)}</h2><div className="story-notes"><div><h3>Machine knowledge</h3><p>Mechanical and control-system support for CNC, VMC and HMC machines.</p></div><div><h3>Parts and people</h3><p>Component sourcing and practical engineering support from one team.</p></div><div><h3>Service across India</h3><p>Supporting manufacturers in Delhi NCR and across India.</p></div></div></div></section>; }
