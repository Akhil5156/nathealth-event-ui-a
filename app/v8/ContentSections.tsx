"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Mic, Phone, Play, Target, Users, Video, X } from "lucide-react";
import { Counter, ImgReveal, Wow } from "../v5/V5Page";
import { SUMMIT } from "../v7/data";
import { SecTitle, ThemeBtn } from "../v7/shared";
import { speakers12, type Speaker } from "./speakers";
import { voices } from "./voices";
import "../v7/sections/b.css";

// Content NATHEALTH sent on 2026-12-29, set in the first version's own design (Evenza sections, same classes as /v7 and the old landing page).
// Copy is the user's, word for word. Speakers: the 12th summit's, from NATHEALTH's shared Drive folder (see speakers.ts). Leader's Voice: the Drive
// "Member Videos" folder (voices.ts). See docs/context/nathealth-v8.md.


// "About NATHEALTH": the template's About section (AboutNat) with NATHEALTH's own text.
export function AboutUs() {
  return (
    <section className="ez-section" id="about">
      <div className="ez-container ez-about">
        <div className="ez-about-images">
          <Wow delay={0.3}>
            <div className="ez-about-image1"><ImgReveal src="/images/summit-2026/award-group.webp" alt="An award presentation at the 12th Annual Summit, 2026" from="left" /></div>
            <div className="ez-about-counters">
              <Mic size={52} strokeWidth={1.25} aria-hidden />
              <h2><Counter to={SUMMIT.edition - 1} /></h2>
              <p>Annual Summits<br />Held</p>
            </div>
          </Wow>
          <Wow delay={0.5}>
            <div className="ez-about-image2"><img src="/images/summit-2025/audience.webp" alt="Delegates applauding at the 11th Annual Summit, 2025" loading="lazy" /></div>
            <div className="ez-about-image3"><img src="/images/summit-2026/panel-group.webp" alt="A panel group photograph at the 12th Annual Summit, 2026" loading="lazy" /></div>
          </Wow>
        </div>
        <div className="ez-about-content">
          <SecTitle sub="About Us" title="A Credible And Unified Voice of the Healthcare Ecosystem" />
          <Wow delay={0.3}><p className="ez-about-text">Established in 2012, with an objective to bring together healthcare stakeholders in India and work along with policy makers to create an environment that will power the next wave of healthcare for all. NATHEALTH is the genesis of this movement. It is the forum that will facilitate the shift in mindset, delivery and decision making. Our goal is to build a better and a healthier future.</p></Wow>
          <Wow delay={0.5} className="ez-icon-items-area">
            <div className="ez-icon-items"><span className="ez-chip"><Target size={44} strokeWidth={1.5} /></span><h4>Improving access and quality of care</h4></div>
            <div className="ez-icon-items"><span className="ez-chip"><Users size={44} strokeWidth={1.5} /></span><h4>Working with policy makers</h4></div>
          </Wow>
          <Wow delay={0.7}><p className="ez-about-text-2">NATHEALTH unifies industry actors, own key issues, forge partnerships and engage with Government to shape industry policies. Our focus is on building thought leadership for our members, enable meaningful engagement, create visibility for regional priorities and foster collaboration. We provide quality platforms to smaller and medium healthcare providers to become part of the federation&rsquo;s vision and mission.</p></Wow>
          <Wow delay={0.9} className="ez-about-bottom">
            <ThemeBtn href="/v7/about">About Us</ThemeBtn>
            <div className="ez-client-phn">
              <span className="ez-client-avatar"><span className="ez-phone-icon"><Phone size={22} fill="currentColor" /></span></span>
              <span><p>Call Us:</p><strong>000000000</strong></span>
            </div>
          </Wow>
        </div>
      </div>
    </section>
  );
}

// "About Annual Arogya Bharat Summit": the theme, then the four paragraphs and the closing line.
export function AboutSummit() {
  return (
    <section className="ez-section v8-summit" id="summit">
      <div className="ez-container">
        <SecTitle center sub="About Annual Arogya Bharat Summit" title="One World. Better Health. Shared Future" />
        <Wow delay={0.3}><p className="v8-summit-theme">Connecting Innovation, Investment and Partnerships for Global Health.</p></Wow>
        <div className="v8-summit-text">
          <Wow delay={0.2}><p>The 13th NATHEALTH Annual Arogya Bharat Summit 2027 will convene policymakers, government representatives, regulators, healthcare leaders, investors and industry stakeholders to deliberate on the priorities shaping the future of healthcare in India and its growing role in global health.</p></Wow>
          <Wow delay={0.3}><p>At a pivotal time for India&rsquo;s healthcare sector, the Summit will provide a platform to translate policy priorities into meaningful action, bringing together perspectives from across the healthcare ecosystem to explore opportunities for innovation, investment and stronger partnerships.</p></Wow>
          <Wow delay={0.4}><p>Through focused deliberations and cross-sector collaboration, the Summit aims to generate actionable recommendations, strengthen institutional partnerships and create momentum towards addressing critical implementation challenges.</p></Wow>
          <Wow delay={0.5}><p>As NATHEALTH&rsquo;s flagship annual platform, the Arogya Bharat Summit brings together the country&rsquo;s leading public and private healthcare decision-makers to shape conversations, build consensus and catalyse coordinated action towards a stronger healthcare ecosystem and India&rsquo;s vision of Viksit Bharat 2047.</p></Wow>
        </div>
        <Wow delay={0.3}><p className="v8-summit-close">A platform where India&rsquo;s healthcare leaders come together to shape priorities, forge partnerships and translate shared ambition into action.</p></Wow>
      </div>
    </section>
  );
}

function SpeakerCard({ p, delay }: { p: Speaker; delay: number }) {
  return (
    <Wow delay={delay} className="v8-spk">
      <div className="v8-spk-thumb">
        <img src={p.photo} alt={`${p.name}, ${p.role}`} loading="lazy" />
      </div>
      <h3>{p.name}</h3>
      <p>{p.role}</p>
    </Wow>
  );
}

// Speakers section: ten of the 12th summit's speakers, the ones with the clearest photographs (user, 2026-12-30), two rows of five. The 13th summit's
// line-up is not announced. The other speakers stay in speakers.ts, hidden, to add when wanted.
const SHOWN = ["Dr. Sangita Reddy", "Dr. Rajeev Singh Raghuvanshi", "Dr. Vinod Kotwal", "Debjani Ghosh", "Parijat Ghosh", "Dr. Rajiv Yeravdekar", "Dr. Rishubh Gupta", "Gautam Khanna", "Mandeep Singh Kumar", "Aryaman Tandon"];
export function Speakers12() {
  const list = SHOWN.map((n) => speakers12.find((x) => x.name === n)!);
  return (
    <section className="ez-section v8-speakers" id="speakers">
      <div className="ez-container">
        <SecTitle center sub="Summit Speakers" title="Speakers of the 13th Annual Arogya Bharat Summit" />
        <Wow delay={0.3}><p className="v8-agenda-note">The full speaker line-up will be announced soon.</p></Wow>
        <div className="v8-spk-grid">
          {list.map((p, i) => <SpeakerCard key={p.name} p={p} delay={0.08 * (i % 5)} />)}
        </div>
      </div>
    </section>
  );
}

const N = voices.length;

// The template's testimonial carousel (/v7 Stories) with the Leader's Voice videos. Same scroll-snap track, arrows and loop; each video plays
// in the Drive viewer, and the card is a gradient tile with a play button because the folder has no stills; a click opens the video in a pop-up.
// A video opens in a pop-up over the page (user, 2026-12-29), not inside its card. The videos are in NATHEALTH's Drive folder; Drive's own player runs them.
function VoiceModal({ name, role, id, onClose }: { name: string; role?: string; id: string; onClose: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.documentElement.style.overflow = ""; };
  }, [onClose]);
  return (
    <motion.div className="v8-modal" role="dialog" aria-modal aria-label={`${name}: video`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} data-lenis-prevent>
      <motion.div className="v8-modal-box v8-vbox" initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} onClick={(e) => e.stopPropagation()}>
        <iframe src={`https://drive.google.com/file/d/${id}/preview`} title={`${name}: video`} allow="autoplay; fullscreen" allowFullScreen />
        <span className="v8-vname">{name}<em>{role ?? <>Leader&rsquo;s Voice</>}</em></span>
        <button type="button" className="v8-modal-close" aria-label="Close video" onClick={onClose}><X size={22} /></button>
      </motion.div>
    </motion.div>
  );
}

// stills (the default, chosen by the user on 2026-12-29): cards show a frame of each video, a portrait of the speaker. `stills={false}` gives the earlier
// gradient tiles with a play button (kept in case they are wanted back); `label` adds a small badge, used when the two were compared.
export function LeadersVoice({ stills = true, id = "stories", label }: { stills?: boolean; id?: string; label?: string } = {}) {
  const track = useRef<HTMLDivElement>(null);
  const run = useRef<ReturnType<typeof animate> | null>(null);
  const [open, setOpen] = useState<number | null>(null); // the video in the pop-up
  const [hold, setHold] = useState({ pointer: false, focus: false });
  const [tick, setTick] = useState(0);
  const inView = useInView(track, { amount: 0.3 });
  const still = useReducedMotion();

  const x = (i: number) => { const c = track.current!.children; return (c[i] as HTMLElement).offsetLeft - (c[0] as HTMLElement).offsetLeft; };
  const stop = () => { run.current?.stop(); run.current = null; track.current!.style.scrollSnapType = ""; };
  const slideTo = (i: number, duration: number) => {
    const el = track.current!;
    stop();
    el.style.scrollSnapType = "none";
    run.current = animate(el.scrollLeft, Math.min(x(i), el.scrollWidth - el.clientWidth), {
      duration: still ? 0 : duration, ease: "easeInOut", onUpdate: (v) => { el.scrollLeft = v; }, onComplete: () => { stop(); setTick((t) => t + 1); }
    });
  };
  const go = (dir: 1 | -1, duration: number) => {
    const el = track.current!;
    stop();
    let i = 0;
    for (let k = 1; k < 2 * N; k++) if (Math.abs(x(k) - el.scrollLeft) < Math.abs(x(i) - el.scrollLeft)) i = k;
    const jump = i >= N ? -N : i + dir < 0 ? N : 0;
    if (jump) { el.scrollLeft += Math.sign(jump) * x(N); i += jump; }
    slideTo(i + dir, duration);
  };
  const auto = inView && !still && open === null && !hold.pointer && !hold.focus;
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => go(1, 2), 2600);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- go only reads refs and `still`
  }, [auto, tick]);
  useEffect(() => () => run.current?.stop(), []);

  return (
    <section className="ez-stories" id={id}>
      {label && <span className="v8-compare">{label}</span>}
      <div className="ez-stories-thumb"><ImgReveal from="left" src="/images/summit-2025/audience.webp" alt="Delegates applauding at the 11th Annual Summit, 2025" /></div>
      <div className="ez-stories-content">
        <SecTitle light sub="Leader's Voice" title="Healthcare Leaders in Their Own Words" />
        <div className="ez-stories-slider" role="group" aria-roledescription="carousel" aria-label="Leader's Voice videos"
          onPointerEnter={() => setHold((h) => ({ ...h, pointer: true }))} onPointerLeave={() => setHold((h) => ({ ...h, pointer: false }))}
          onFocus={(e) => setHold((h) => ({ ...h, focus: e.target.matches(":focus-visible") }))} onBlur={() => setHold((h) => ({ ...h, focus: false }))}>
          <div className="ez-stories-track" ref={track} onWheel={stop} onPointerDown={(e) => { if (e.pointerType !== "mouse") stop(); }}>
            {[...voices, ...voices].map((v, i) => (
              <article key={i} className={`ez-story${stills ? " v8-story-still" : ""}`} aria-hidden={i >= N || undefined}>
                <div className="ez-story-top"><Video size={40} strokeWidth={1.5} aria-hidden /><span>Leader&rsquo;s Voice</span></div>
                <div className="ez-story-media">
                  {stills
                    ? <button type="button" className="v8-voice-tile v8-still" aria-label={`Play video: ${v.name}`} tabIndex={i >= N ? -1 : undefined} onClick={() => setOpen(i % N)}><img src={v.still} alt="" loading="lazy" draggable={false} /><span><Play size={20} fill="currentColor" /></span></button>
                    : <button type="button" className={`v8-voice-tile v8-tone-${i % 4}`} aria-label={`Play video: ${v.name}`} tabIndex={i >= N ? -1 : undefined} onClick={() => setOpen(i % N)}><span><Play size={22} fill="currentColor" /></span></button>}
                </div>
                <div className="ez-story-info"><h4>{v.name}</h4><p>{stills ? v.role : <>Leader&rsquo;s Voice</>}</p></div>
              </article>
            ))}
          </div>
          <div className="ez-stories-bottom">
            <div>
              <button type="button" aria-label="Previous video" onClick={() => go(-1, 0.8)}><ArrowLeft size={20} /></button>
              <button type="button" aria-label="Next video" onClick={() => go(1, 0.8)}><ArrowRight size={20} /></button>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>{open !== null && <VoiceModal key="vm" name={voices[open].name} role={stills ? voices[open].role : undefined} id={voices[open].id} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
