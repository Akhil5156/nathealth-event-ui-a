import { useEffect } from "react";

// The template's ScrollSmoother: wheel scrolling eases into place instead of stopping dead. Mouse and trackpad only;
// touch, keyboard, scrollbar, overlays and visitors who prefer reduced motion keep native scrolling.
export function useSmoothWheel() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const root = document.documentElement;
    let target = 0, at = 0, last = 0, raf = 0;
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      at += (target - at) * (1 - Math.exp(-5 * dt));
      if (Math.abs(target - at) < 0.5) at = target;
      window.scrollTo({ top: at, behavior: "instant" });
      raf = at === target ? 0 : requestAnimationFrame(frame);
    };
    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (root.style.overflow === "hidden" || document.body.style.overflow === "hidden" || (e.target as Element).closest?.("dialog, .ez-offcanvas-wrap, .ez-search, textarea")) return;
      e.preventDefault();
      if (!raf) { at = target = window.scrollY; last = performance.now(); }
      const px = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1;
      target = Math.max(0, Math.min(root.scrollHeight - innerHeight, target + e.deltaY * px));
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerdown", stop); // a click or a scrollbar drag takes over at once
    window.addEventListener("keydown", stop);
    return () => { stop(); window.removeEventListener("wheel", onWheel); window.removeEventListener("pointerdown", stop); window.removeEventListener("keydown", stop); };
  }, []);
}
