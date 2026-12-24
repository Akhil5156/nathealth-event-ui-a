"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue
} from "framer-motion";

// Motion kit for /vnext. One easing everywhere (expo-out), small distances, nothing bounces.
// Lenis (app/layout.tsx) already smooths the wheel; everything here reads scroll through framer-motion.
export const EASE = [0.16, 1, 0.3, 1] as const;

/** Fade and rise 24px when it enters the viewport. */
export function Reveal({ children, delay = 0, className = "", as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "p" | "li" | "section" }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 1.1, delay, ease: EASE }}>
      {children}
    </M>
  );
}

/** Heading whose words rise out of a mask, one after another. `*word*` renders as the serif italic accent. */
export function Words({ text, as = "h2", className = "", delay = 0, now = false }: { text: string; as?: "h1" | "h2" | "h3"; className?: string; delay?: number; now?: boolean }) {
  const M = motion[as] as typeof motion.h2;
  const words = text.split(" ");
  const trigger = now ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } };
  return (
    <M className={className} aria-label={text.replaceAll("*", "")} initial="hide" {...trigger} transition={{ staggerChildren: 0.055, delayChildren: delay }}>
      {words.map((w, i) => {
        const em = w.startsWith("*") || w.endsWith("*");
        return (
          <span key={i} aria-hidden>
            <span className="nx-mask">
              <motion.span className={`nx-word${em ? " nx-em" : ""}`} variants={{ hide: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: 1.1, ease: EASE }}>
                {w.replaceAll("*", "")}
              </motion.span>
            </span>{" "}
          </span>
        );
      })}
    </M>
  );
}

function ScrubWord({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** A paragraph that fills in word by word as you scroll through it. */
export function Scrub({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");
  if (still) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => <ScrubWord key={i} word={w} progress={scrollYProgress} range={[i / words.length * 0.85, Math.min(1, i / words.length * 0.85 + 0.15)]} />)}
    </p>
  );
}

/** Image that drifts a little slower than the page and eases in from a soft clip. */
export function Parallax({ src, alt = "", className = "", strength = 8, eager = false }: { src: string; alt?: string; className?: string; strength?: number; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <motion.div ref={ref} className={`nx-par ${className}`} initial={{ clipPath: "inset(8% 8% 8% 8% round 18px)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 18px)", opacity: 1 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 1.3, ease: EASE }}>
      <motion.img src={src} alt={alt} loading={eager ? "eager" : "lazy"} style={still ? undefined : { y, scale: 1 + strength / 50 }} draggable={false} />
    </motion.div>
  );
}

/** Pulls its child a few pixels toward the pointer. Mouse only. */
export function Magnetic({ children, pull = 0.25 }: { children: React.ReactNode; pull?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * pull);
    y.set((e.clientY - (r.top + r.height / 2)) * pull);
  };
  const leave = () => { x.set(0); y.set(0); };
  return <motion.div ref={ref} className="nx-magnet" style={{ x, y }} onPointerMove={move} onPointerLeave={leave}>{children}</motion.div>;
}

/** Two-part pointer: a dot that follows tightly and a ring that trails. The ring grows over links and shows a label over media
 *  (`data-cursor="View"`). Hidden on touch screens. */
export function Cursor() {
  const [on, setOn] = useState(false);
  const [label, setLabel] = useState("");
  const [state, setState] = useState<"idle" | "link" | "media" | "down">("idle");
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 }), ry = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setOn(true);
    document.documentElement.classList.add("nx-has-cursor");
    const move = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const media = t?.closest<HTMLElement>("[data-cursor]");
      if (media) { setLabel(media.dataset.cursor ?? ""); setState("media"); return; }
      setLabel("");
      setState(t?.closest("a,button,summary,input,textarea,select,[role=tab]") ? "link" : "idle");
    };
    const down = () => setState((s) => (s === "idle" || s === "link" ? "down" : s));
    const up = () => setState("idle");
    const leave = () => { x.set(-100); y.set(-100); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("nx-has-cursor");
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down); window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!on) return null;
  return (
    <>
      <motion.div className="nx-cur-ring" data-state={state} style={{ x: rx, y: ry }} aria-hidden><span>{label}</span></motion.div>
      <motion.div className="nx-cur-dot" data-state={state} style={{ x, y }} aria-hidden />
    </>
  );
}

/** Thin progress line along the top edge. */
export function ProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div className="nx-progress" style={{ scaleX }} aria-hidden />;
}

/** A row of items that drifts sideways and speeds up (and can reverse) with the scroll speed. */
export function Drift({ children, speed = 40, dir = 1, className = "" }: { children: React.ReactNode; speed?: number; dir?: 1 | -1; className?: string }) {
  const x = useMotionValue(0);
  const track = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { stiffness: 60, damping: 30 });
  useAnimationFrame((_, delta) => {
    if (still || !track.current) return;
    const half = track.current.scrollWidth / 2;
    const boost = Math.max(-3, Math.min(3, v.get() / 600));
    let next = x.get() + dir * (speed + speed * boost * 2) * (delta / 1000) * -1;
    if (next <= -half) next += half;
    if (next > 0) next -= half;
    x.set(next);
  });
  return (
    <div className={`nx-drift ${className}`}>
      <motion.div ref={track} className="nx-drift-track" style={{ x }}>{children}{children}</motion.div>
    </div>
  );
}
