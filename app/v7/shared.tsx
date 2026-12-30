"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { Shell, Wow, ext, media } from "../v5/V5Page";
import { INTEREST, N, SUMMIT_LOGO, art } from "./data";
import { SiteHeader } from "./Header";
import { submit, type FormState } from "./submit";
import { social } from "./social";
import { useSmoothWheel } from "./useSmoothWheel";
import "./v7.css";
import "./responsive.css";

export { N, social };

// Shared by every /v7 page (home, about, event, news, contact): data, the template's motion, header, footer and CTA.
// Content and every outbound link come from nathealthindia.org. See docs/context/nathealth-v7.md.

// shortcut: phone shows 000000000 until NATHEALTH confirms a public number.
// Headlines from the "In The News" list on nathealthindia.org; that list is the link (the press-releases page itself is empty).
export const NEWS_HREF = `${N}/in-the-news/`;
export const news = [
  { img: `/images/media/Nat_2.jpg`, day: "19", mon: "Mar 2025", tag: "In The News", title: "NatHealth urges stronger PPPs to meet India's growing healthcare demands" },
  { img: `/images/media/Nat_3.jpg`, day: "23", mon: "Mar 2025", tag: "In The News", title: "Universal cover and care for a healthy population" },
  { img: `/images/media/Nat_4.jpg`, day: "03", mon: "Apr 2025", tag: "In The News", title: "Annual General Meet PR 2025" }
];

// GSAP SplitText + ScrollTrigger scrub from the template: each char goes from (opacity o0, x x0) to (1, 0) as the title
// moves from `start` to "top 60%", 0.2 stagger and 0.7 duration per char. One scroll value drives every char through CSS vars.
export function Scrub({ text, as: Tag = "h2", o0, x0, start, className = "", before, children }: {
  text: string; as?: "h2" | "h6"; o0: number; x0: number; start: string; className?: string; before?: React.ReactNode; children?: React.ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${start}`, "start 60%"] as ["start 90%", "start 60%"] });
  // GSAP's scrub: 1 lets the letters trail the scroll by about a second; the spring gives the same catch-up wave
  const p = useSpring(scrollYProgress, { stiffness: 40, damping: 18, restDelta: 0.001 });
  useMotionValueEvent(p, "change", (v) => ref.current?.style.setProperty("--p", v.toFixed(3)));
  const chars = [...text];
  const total = (chars.length - 1) * 0.2 + 0.7;
  let i = 0;
  return (
    <Tag ref={ref} className={`ez-scrub ${className}`} aria-label={text} style={{ "--p": 0, "--T": total, "--o0": o0, "--x0": `${x0}px` } as React.CSSProperties}>
      {before}
      {text.split(" ").map((w, wi) => (
        <span key={wi} aria-hidden>
          <span className="ez-word">{[...w].map((c) => <span key={i} className="ez-char" style={{ "--i": i++ } as React.CSSProperties}>{c}</span>)}</span>
          {" "}
        </span>
      ))}
      {children}
    </Tag>
  );
}

export function SecTitle({ sub, title, center = false, light = false }: { sub: string; title: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`ez-title${center ? " center" : ""}${light ? " light" : ""}`}>
      <Scrub as="h6" text={sub} o0={0} x0={7} start="90%" className="ez-sub" before={center && <span className="ez-line-1" aria-hidden />}><span className="ez-line-2" aria-hidden /></Scrub>
      <Scrub text={title} o0={0.3} x0={-7} start="92%" />
    </div>
  );
}

export function ThemeBtn({ children, href = INTEREST, className = "" }: { children: React.ReactNode; href?: string; className?: string }) {
  const props = { href, className: `ez-btn ${className}`, children: <>{children}<ArrowUpRight size={16} /></> };
  return href.startsWith("/") ? <Link {...props} /> : <a {...props} {...ext(href)} />;
}

// data-speed=".8" (ScrollSmoother effects): the image drifts slower than the page.
export function Parallax({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return <div ref={ref} className="ez-parallax"><motion.img src={src} alt={alt} style={{ y }} /></div>;
}

// Swiper brand slider: 5 per view, steps one box every 2s with a 2s slide, loops.
export function BrandSlider() {
  const [step, setStep] = useState(0);
  const [jump, setJump] = useState(false);
  const at = useRef(0);
  at.current = step;
  // The list is shown twice, so after `media.length` steps the picture is identical to step 0: snap back there (no transition), then carry on.
  // The earlier version waited with a second timer that its own interval kept cancelling, so the track ran off the end and the row went blank.
  useEffect(() => {
    const id = setInterval(() => {
      if (at.current >= media.length) {
        setJump(true); setStep(0);
        requestAnimationFrame(() => requestAnimationFrame(() => { setJump(false); setStep(1); }));
      } else setStep((s) => s + 1);
    }, 2000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="ez-brand-viewport">
      <div className="ez-brand-track" style={{ transform: `translateX(calc(${-step} * (100% + 30px) / var(--per)))`, transition: jump ? "none" : "transform 2s ease" }}>
        {[...media, ...media].map((m, i) => (
          <div key={i} className="ez-brand-box">
            <span className="ez-brand-img"><img src={`/images/media/${m.split("/").pop()}`} alt="" loading="lazy" /></span>
            <span className="ez-brand-img"><img src={`/images/media/${m.split("/").pop()}`} alt="" loading="lazy" /></span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="ez-footer" id="contact" style={{ backgroundImage: `url(${art("audience")})` }}>
      <div className="ez-container ez-footer-grid">
        <Wow delay={0.2}>
          <Link href="/" className="ez-footer-logo"><img src="/images/nathealth-logo.webp" alt="NATHEALTH, Healthcare Federation of India" width={830} height={190} /></Link>
          <p className="ez-footer-text">A credible and unified voice of the healthcare ecosystem, working to improve access and quality of healthcare in India.</p>
          <div className="ez-footer-social">{social.map(({ Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={15} /></a>)}</div>
        </Wow>
        <Wow delay={0.4}>
          <h3 className="ez-widget-head">Quick Links<span /></h3>
          <ul className="ez-list">
            {[["About us", "/v7/about"], ["Speakers", "/v7/speakers"], ["Events", "/v7/event"], ["Become a Member", `${N}/become-a-member/`], ["NATHEALTH Speaks", `${N}/nathealth-speaks/`], ["Careers", `${N}/careers/`]].map(([l, h]) => (
              <li key={l}>{h.startsWith("/") ? <Link href={h}><ChevronRight size={14} />{l}</Link> : <a href={h} {...ext(h)}><ChevronRight size={14} />{l}</a>}</li>
            ))}
          </ul>
        </Wow>
        <Wow delay={0.6}>
          <h3 className="ez-widget-head">Contact Us<span /></h3>
          <ul className="ez-icon-area">
            <li><span className="ez-icon"><Phone size={24} /></span><div><p>Call Us</p><span>000000000</span></div></li>
            <li><span className="ez-icon"><MapPin size={24} /></span><div><p>Visit Us</p><span>Surya Kiran Building, Flat No. 112, 1st Floor, K.G. Marg, New Delhi - 110002</span></div></li>
            <li><span className="ez-icon"><Mail size={24} /></span><div><p>Email Us</p><a href="mailto:secretariat@nathealth.co.in">secretariat@nathealth.co.in</a></div></li>
          </ul>
        </Wow>
        <Wow delay={0.8}>
          <h3 className="ez-widget-head">Recent News<span /></h3>
          <ul className="ez-recent">
            {news.slice(0, 2).map((n) => (
              <li key={n.title}>
                <img src={n.img} alt="" loading="lazy" />
                <div><p><CalendarDays size={14} /> {n.day} {n.mon}</p><h4><a href={NEWS_HREF} target="_blank" rel="noreferrer">{n.title}</a></h4></div>
              </li>
            ))}
          </ul>
        </Wow>
      </div>
      <div className="ez-footer-bottom">
        <div className="ez-container">
          <p>©2026 Healthcare Federation of India. All rights reserved.</p>
          <ul>
            <li><Link href="/v7/contact">Show Interest</Link></li>
            <li><a href={`${N}/ucpmp/`} target="_blank" rel="noreferrer">UCPMP</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function Cta() {
  const [state, setState] = useState<FormState>("idle");
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email"));
    setState("sending");
    setState(await submit("Subscribe to NATHEALTH updates", { email }));
  }
  return (
    <section className="ez-cta" style={{ backgroundImage: `url(${art("network")})` }}>
      <div className="ez-container ez-cta-wrapper">
        <Scrub text="Subscribe to NATHEALTH for regular updates" o0={0.3} x0={-7} start="92%" className="ez-cta-title" />
        <motion.form initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} onSubmit={send}>
          <input name="email" type="email" required placeholder="Email Address" aria-label="Email address" />
          <button type="submit" className="ez-btn" disabled={state === "sending"}>Subscribe Now</button>
          <p role="status">{{ idle: "", sending: "", sent: "Thank you, you are on the list.", mail: "Your email app has opened. Press send there to finish.", error: "That did not go through. Please try again." }[state]}</p>
        </motion.form>
      </div>
    </section>
  );
}

// Inner-page banner (template breadcrumb-wrapper): page title over a dimmed illustration, with Home > Page.
export function Breadcrumb({ title, img = "stage" }: { title: string; img?: Parameters<typeof art>[0] }) {
  return (
    <section className="ez-breadcrumb" style={{ backgroundImage: `url(${art(img)})` }}>
      <div className="ez-container">
        <motion.div className="ez-page-heading" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9 }}>
          <h1>{title}</h1>
          <ul><li><Link href="/">Home</Link></li><li aria-hidden><ArrowRight size={16} /></li><li>{title}</li></ul>
        </motion.div>
      </div>
    </section>
  );
}

// Page frame for every /v7 page: preloader, cursor, header, newsletter CTA and footer.
// inner: the template's inner-page header (see-through over the banner, thin line below) instead of the home page's white pill header
export function V7Frame({ children, cta = true, inner = false, home, topbar, onePage = false, className = "" }: { children: React.ReactNode; cta?: boolean; inner?: boolean; home?: string; topbar?: boolean; onePage?: boolean; className?: string }) {
  useSmoothWheel();
  return (
    <Shell className={`v5-violet v7${inner ? " v7-inner" : ""}${className ? ` ${className}` : ""}`} preloaderLogo={SUMMIT_LOGO} header={(sticky) => <SiteHeader inner={inner} sticky={sticky} home={home} topbar={topbar} onePage={onePage} />} footer={<Footer />}>
      {children}
      {cta && <Cta />}
    </Shell>
  );
}
