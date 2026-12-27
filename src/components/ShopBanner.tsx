"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;
const smooth = (value: number) => { const p = clamp(value); return p * p * (3 - 2 * p); };

// An ellipse and a rounded rectangle share the same four cubic corners.
// Skew every control point equally to match the italic gear opening exactly.
function aperturePath(cx: number, cy: number, halfWidth: number, halfHeight: number, rx: number, ry: number, skew: number) {
  const x = cx - halfWidth, y = cy - halfHeight;
  const w = halfWidth * 2, h = halfHeight * 2, k = .55228475;
  const point = (px: number, py: number) => `${(px + skew * (py - cy)).toFixed(2)} ${py.toFixed(2)}`;
  return `path("M ${point(x + rx, y)} L ${point(x + w - rx, y)} C ${point(x + w - rx + k * rx, y)} ${point(x + w, y + ry - k * ry)} ${point(x + w, y + ry)} L ${point(x + w, y + h - ry)} C ${point(x + w, y + h - ry + k * ry)} ${point(x + w - rx + k * rx, y + h)} ${point(x + w - rx, y + h)} L ${point(x + rx, y + h)} C ${point(x + rx - k * rx, y + h)} ${point(x, y + h - ry + k * ry)} ${point(x, y + h - ry)} L ${point(x, y + ry)} C ${point(x, y + ry - k * ry)} ${point(x + rx - k * rx, y)} ${point(x + rx, y)} Z")`;
}

export function ShopBanner() {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const progress = useMotionValue(0);
  const stageWidth = useMotionValue(1200);
  const stageHeight = useMotionValue(700);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!ref.current || !stage.current) return;
      const bounds = ref.current.getBoundingClientRect();
      stageWidth.set(stage.current.clientWidth);
      stageHeight.set(stage.current.clientHeight);
      progress.set(clamp(-bounds.top / Math.max(1, bounds.height - stage.current.clientHeight)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    if (stage.current) observer.observe(stage.current);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [progress, stageWidth, stageHeight]);

  const logoScale = useTransform(progress, [0, .1, .5, .7], [1, 1, 9, 13]);
  const logoOpacity = useTransform(progress, [.36, .52], [1, 0]);
  const captionOpacity = useTransform(progress, [.82, .96], [0, 1]);
  const hintOpacity = useTransform(progress, [.08, .22], [1, 0]);
  const clipPath = useTransform(() => {
    const p = progress.get(), w = stageWidth.get(), h = stageHeight.get();
    const unit = w * .96 / 2172;
    const zoom = logoScale.get();
    // Source logo: alpha-measured gear opening at (1111.2, 374.5).
    const openingX = w * .02 + 1111.2 * unit;
    const openingY = h * .5 + 12.5 * unit;
    const openingZoom = p <= .5 ? zoom : 9;
    const expansion = smooth((p - .5) / .4);
    const hw = mix(26.25 * unit * openingZoom, w * .48, expansion);
    const hh = mix(33 * unit * openingZoom, h * (w <= 600 ? .35 : .46), expansion);
    const square = smooth((p - .69) / .25);
    return aperturePath(mix(openingX, w / 2, expansion), mix(openingY, h / 2, expansion), hw, hh, mix(hw, 22, square), mix(hh, 22, square), mix(-.24, 0, smooth((p - .48) / .25)));
  });

  return (
    <section ref={ref} id="inside-phd" className={`logo-reveal${reduced ? " logo-reveal-static" : ""}`} aria-label="Inside PHD Automations: from our name to the work behind it">
      <div ref={stage} className="logo-reveal-stage">
        <motion.div className="logo-reveal-intro" style={reduced ? {} : { opacity: hintOpacity }}>
          <p>Behind our name. Hands-on engineering.</p>
          <span>Scroll to step inside <ArrowDown size={15} /></span>
        </motion.div>
        <motion.div className="logo-reveal-wordmark" aria-hidden="true" style={reduced ? {} : { scale: logoScale, opacity: logoOpacity }}>
          <Image src="/phd-automations-gear.png" alt="" width={2172} height={724} sizes="96vw" />
        </motion.div>
        <motion.div className="logo-reveal-window" style={reduced ? {} : { clipPath }}>
          <div className="logo-reveal-photo">
            <Image src="/photos/phd-service-team.webp" alt="Illustration of electrical and mechanical engineers working together on a CNC machine repair" fill sizes="100vw" />
          </div>
          <motion.div className="logo-reveal-caption" style={reduced ? {} : { opacity: captionOpacity }}>
            <div><p>Electrical &amp; mechanical machine repair</p><h2>The people behind<br />your next production run.</h2></div>
            <a href="#contact">Meet your service partner <ArrowUpRight size={20} /></a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
