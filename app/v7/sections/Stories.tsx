"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play, Video } from "lucide-react";
import { ImgReveal } from "../../v5/V5Page";
import { art, photo, recordings, sponsorVideos } from "../data";
import { SecTitle, ThemeBtn } from "../shared";
import "./b.css";

const cards = [
  ...sponsorVideos.map((s) => ({ video: s.video, img: photo(s.slug), name: s.name, text: `${s.role}, ${s.org}`, badge: s.sponsor, wide: false })),
  ...recordings.map((r) => ({ video: r.video, img: r.img, name: r.title, text: "12th Annual Arogya Bharat Summit", badge: "Session Recording", wide: true }))
];
const N = cards.length;

// index-2 "Testimonial Section2" with the sponsors' videos in place of quotes. The track is a native scroll-snap strip (swipe works as is);
// autoplay and the arrows animate scrollLeft. The cards are rendered twice, so the loop never runs out: past the first set it jumps back one set.
export function Stories({ sub = "Sponsor Stories", title = "What Our 12th Summit Sponsors Said" }: { sub?: string; title?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const run = useRef<ReturnType<typeof animate> | null>(null);
  const [playing, setPlaying] = useState<number | null>(null);
  const [hold, setHold] = useState({ pointer: false, focus: false });
  const [tick, setTick] = useState(0); // restarts the autoplay delay after every slide
  const inView = useInView(track, { amount: 0.3 });
  const still = useReducedMotion();

  const x = (i: number) => { const c = track.current!.children; return (c[i] as HTMLElement).offsetLeft - (c[0] as HTMLElement).offsetLeft; };
  const stop = () => { run.current?.stop(); run.current = null; track.current!.style.scrollSnapType = ""; };
  const slideTo = (i: number, duration: number) => {
    const el = track.current!;
    stop();
    el.style.scrollSnapType = "none"; // snapping would fight the animation
    run.current = animate(el.scrollLeft, Math.min(x(i), el.scrollWidth - el.clientWidth), {
      duration: still ? 0 : duration, ease: "easeInOut", onUpdate: (v) => { el.scrollLeft = v; }, onComplete: () => { stop(); setTick((t) => t + 1); }
    });
  };
  const go = (dir: 1 | -1, duration: number) => {
    const el = track.current!;
    setPlaying(null);
    stop();
    let i = 0;
    for (let k = 1; k < 2 * N; k++) if (Math.abs(x(k) - el.scrollLeft) < Math.abs(x(i) - el.scrollLeft)) i = k;
    const jump = i >= N ? -N : i + dir < 0 ? N : 0;
    if (jump) { el.scrollLeft += Math.sign(jump) * x(N); i += jump; }
    slideTo(i + dir, duration);
  };
  const play = (i: number) => {
    const el = track.current!, card = el.children[i] as HTMLElement;
    const cut = x(i) < el.scrollLeft - 1 || x(i) + card.offsetWidth > el.scrollLeft + el.clientWidth + 1;
    setPlaying(i);
    if (run.current || cut) slideTo(i, 0.4);
  };
  // a video swiped out of sight stops
  const onScroll = () => {
    if (playing === null || run.current) return;
    const el = track.current!, w = (el.children[playing] as HTMLElement).offsetWidth;
    if (x(playing) + w <= el.scrollLeft + 1 || x(playing) >= el.scrollLeft + el.clientWidth - 1) setPlaying(null);
  };

  const auto = inView && !still && playing === null && !hold.pointer && !hold.focus;
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => go(1, 2), 2000);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- go only reads refs and `still`
  }, [auto, tick]);
  useEffect(() => () => run.current?.stop(), []);

  return (
    <section className="ez-stories" id="stories">
      <div className="ez-stories-thumb"><ImgReveal from="left" src={art("podium")} alt="" /></div>
      <div className="ez-stories-content">
        <SecTitle light sub={sub} title={title} />
        <div className="ez-stories-slider" role="group" aria-roledescription="carousel" aria-label="Sponsor videos"
          onPointerEnter={() => setHold((h) => ({ ...h, pointer: true }))} onPointerLeave={() => setHold((h) => ({ ...h, pointer: false }))}
          onFocus={(e) => setHold((h) => ({ ...h, focus: e.target.matches(":focus-visible") }))} onBlur={() => setHold((h) => ({ ...h, focus: false }))}>
          <div className="ez-stories-track" ref={track} onScroll={onScroll} onWheel={stop} onPointerDown={(e) => { if (e.pointerType !== "mouse") stop(); }}>
            {[...cards, ...cards].map((c, i) => (
              <article key={i} className={`ez-story${c.wide ? " wide" : ""}`} aria-hidden={i >= N || undefined}>
                <div className="ez-story-top"><Video size={40} strokeWidth={1.5} aria-hidden /><span>{c.badge}</span></div>
                <div className="ez-story-media">
                  {playing === i
                    ? <iframe src={`https://www.youtube-nocookie.com/embed/${c.video}?autoplay=1&rel=0&playsinline=1`} title={`${c.name}: video`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                    : <button type="button" aria-label={`Play video: ${c.name}`} tabIndex={i >= N ? -1 : undefined} onClick={() => play(i)}><img src={c.img} alt="" loading="lazy" /><span><Play size={22} fill="currentColor" /></span></button>}
                </div>
                <div className="ez-story-info"><h4>{c.name}</h4><p>{c.text}</p></div>
              </article>
            ))}
          </div>
          <div className="ez-stories-bottom">
            <div>
              <button type="button" aria-label="Previous video" onClick={() => go(-1, 0.8)}><ArrowLeft size={20} /></button>
              <button type="button" aria-label="Next video" onClick={() => go(1, 0.8)}><ArrowRight size={20} /></button>
            </div>
            <ThemeBtn href="https://www.youtube.com/@nathealthindia">Watch On YouTube</ThemeBtn>
          </div>
        </div>
      </div>
    </section>
  );
}
