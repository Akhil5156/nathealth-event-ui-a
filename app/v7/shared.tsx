"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronRight, Facebook, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import { IMG, Shell, UP, Wow, YOUTUBE, ext, media } from "../v5/V5Page";
import "./v7.css";

// Shared by every /v7 page (home, about, event, news, contact): data, the template's motion, header, footer and CTA.
// Content and every outbound link come from nathealthindia.org. See docs/context/nathealth-v7.md.
export const N = "https://nathealthindia.org";
export const social = [
  { Icon: Facebook, href: "https://www.facebook.com/nathealthindia", label: "Facebook" },
  { Icon: Twitter, href: "https://x.com/nathealthindia", label: "X (Twitter)" },
  { Icon: Linkedin, href: "https://www.linkedin.com/company/nathealthindia/", label: "LinkedIn" },
  { Icon: Youtube, href: YOUTUBE, label: "YouTube" }
];

export const nav = [["Home", "/v7"], ["About Us", "/v7/about"], ["Experts", "/v7/experts"], ["Events", "/v7/event"], ["Show Interest", "/v7/contact"]];

export const summits = [
  {
    year: "2025", date: "19, Mar 2025", venue: "Shangri La Eros, New Delhi", href: `${N}/etn/annual-summit-2025/`,
    cards: [
      ["opening-address", "Viksit Bharat – Catalyzing Stronger Partnerships between Public and Private Sector"],
      ["ministry-session", "A New Look at Healthcare Compliances in India"],
      ["panel", "Realizing the full potential of MedTech Industry in India 2.0"],
      ["panel-wide", "Accelerating Digital Health Adoption & Scalable Healthcare Innovations"],
      ["speaker", "Role of National Health Claim Exchange (NHCX) in Digital Health Convergence"],
      ["audience", "Igniting Medical Value Travel (MVT) and Building the Heal in India Brand"]
    ]
  },
  {
    // The 2024 page lists no sessions; these are its photo-gallery headings. It exposes no photo URLs, so cards show a year tile.
    year: "2024", date: "21, Mar 2024", venue: "The Lalit, New Delhi", href: `${N}/etn/annual-summit-2024/`,
    cards: ["Curtain Raiser", "Health Financing", "Digital Health", "Patient Safety", "NATHEALTH Healthcare CSR Awards", "Startup Pavilion"].map((t) => ["", t])
  },
  {
    year: "2023", date: "22, Mar 2023", venue: "The Lalit, New Delhi", href: `${N}/etn/annual-summit-2023/`,
    cards: [["", "Addressing current barriers & unlocking critical pathways towards universal health coverage"]]
  }
];

// current leadership and photos, from nathealthindia.org/our-team/
export const leaders = [
  { name: "Dr. Sangita Reddy", role: "President - NATHEALTH", org: "Group Managing Director - Apollo Hospitals Group", img: "/images/leaders/sangita-reddy.jpg" /* resized copy of 2026/03/Dr-Sangita-Reddy-scaled.jpg */ },
  { name: "Mr. Himanshu Baid", role: "Senior Vice President - NATHEALTH", org: "Managing Director - Poly Medicure", img: "/images/leaders/himanshu-baid.jpg" /* JPEG copy of 2026/03/Himanshu-Baid_pic.png */ },
  { name: "Mr. Varun Khanna", role: "Vice President - NATHEALTH", org: "Group Managing Director - Quality Care India Ltd", img: `${UP}/2026/03/Care_Varun_082.jpg` },
  { name: "Mr. Shankha Banerjee", role: "Treasurer - NATHEALTH", org: "CEO - Dr. Lal PathLabs", img: "/images/leaders/shankha-banerjee.jpg" /* resized JPEG of 2026/05/Picture_Mr-Shankha-Banerjee.png (1.4 MB) */ },
  { name: "Mr. Mandeep Singh Kumar", role: "Secretary - NATHEALTH", org: "Managing Director & Vice President - Medtronic", img: `${UP}/2026/05/Mandeep-Singh-Kumar.jpg` }
];

// shortcut: phone shows 000000000 until NATHEALTH confirms a public number.
// The Secretariat leads from nathealthindia.org/our-team/
export const secretariat = [
  { name: "Ms. Anwesha Pandey", role: "Assistant Secretary General - NATHEALTH", img: `${UP}/2026/04/no_change-Photoroom-57.jpg` }
];

// "The Governing Council" list on nathealthindia.org/our-team/ (names only there, no photos)
export const council: [string, string][] = [
  ["Dr. Sangita Reddy", "Apollo Hospitals Group"],
  ["Mr. Himanshu Baid", "Poly Medicure Ltd"],
  ["Mr. Varun Khanna", "Quality Care India Ltd"],
  ["Mr. Shankha Banerjee", "Dr. Lal PathLabs Ltd"],
  ["Mr. Mandeep Singh Kumar", "Medtronic India"],
  ["Dr. Rishubh Gupta", "Roche Diagnostics India"],
  ["Mr. Sanjay Murdeshwar", "Danaher India"],
  ["Mr. Jaivardhan Iyer", "IQVIA Consulting and Information Services India"],
  ["Mr. Anuj Virmani", "Johnson & Johnson Pvt Ltd"],
  ["Mr. Aman Rishi", "Stryker India Pvt. Ltd."],
  ["Mr. Ramesh Swaminathan", "Lupin Limited"],
  ["Mr. Mohit Khullar", "Alvarez and Marsal India"],
  ["Dr. Anand K", "Agilus Diagnostics Ltd."],
  ["Dr. Vishal Goyal", "GPT Healthcare Limited"],
  ["Mr. Rohitt Mahajan", "Intuitive Surgical India"],
  ["Dr. Ankit Thakker", "Jupiter Life Line Hospitals Ltd."],
  ["Dr. Mradul Kaushik", "Max Healthcare Institute Ltd"],
  ["Mr. Gautam Khanna", "PD Hinduja Hospital and MRC"],
  ["Mr. Yash Mutha", "Krsnaa Diagnostics Ltd"],
  ["Mr. Prashant Sharma", "Charnok Hospitals Pvt Ltd"],
  ["Mr. Shishir Agarwal", "Terumo India Pvt Ltd"],
  ["Ms. Ameera Shah", "Metropolis Healthcare"],
  ["Mr. Bharat R Sesha", "Philips India Ltd"],
  ["Mr. Chaitanya Sarawate", "Wipro GE Healthcare Pvt Ltd"],
  ["Mr. Manu Kapila", "Fortis Healthcare Ltd."],
  ["Dr. Upasana Arora", "Yashoda Super Speciality Hospitals"]
];

// Headlines from the "In The News" list on nathealthindia.org; the press-releases page is the link since per-article URLs weren't verified.
export const NEWS_HREF = `${N}/in-the-news/press-releases/`;
export const news = [
  { img: `${UP}/2022/10/Nat_2.jpg`, day: "19", mon: "Mar", tag: "Press Release", title: "NatHealth urges stronger PPPs to meet India's growing healthcare demands" },
  { img: `${UP}/2022/10/Nat_3.jpg`, day: "23", mon: "Mar", tag: "In The News", title: "Universal cover and care for a healthy population" },
  { img: `${UP}/2022/10/Nat_4.jpg`, day: "03", mon: "Apr", tag: "Press Release", title: "Annual General Meet PR 2025" }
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

export function ThemeBtn({ children, href = "/v7/contact", className = "" }: { children: React.ReactNode; href?: string; className?: string }) {
  return <a href={href} {...ext(href)} className={`ez-btn ${className}`}>{children}<ArrowUpRight size={16} /></a>;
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
  useEffect(() => {
    const id = setInterval(() => setStep((s) => s + 1), 2000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (step < media.length) return;
    const t = setTimeout(() => { setJump(true); setStep(0); requestAnimationFrame(() => requestAnimationFrame(() => setJump(false))); }, 2000);
    return () => clearTimeout(t);
  }, [step]);
  return (
    <div className="ez-brand-viewport">
      <div className="ez-brand-track" style={{ transform: `translateX(calc(${-step} * (100% + 30px) / var(--per)))`, transition: jump ? "none" : "transform 2s ease" }}>
        {[...media, ...media].map((m, i) => (
          <div key={i} className="ez-brand-box">
            <span className="ez-brand-img"><img src={`${UP}/${m}`} alt="" loading="lazy" /></span>
            <span className="ez-brand-img"><img src={`${UP}/${m}`} alt="" loading="lazy" /></span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="ez-footer" id="contact" style={{ backgroundImage: `url(${IMG}/audience.webp)` }}>
      <div className="ez-container ez-footer-grid">
        <Wow delay={0.2}>
          <a href="/v7" className="ez-footer-logo"><img src={`${UP}/2022/08/nathealth-logo.webp`} alt="NATHEALTH" /></a>
          <p className="ez-footer-text">A credible and unified voice of the healthcare ecosystem, working to improve access and quality of healthcare in India.</p>
          <div className="ez-footer-social">{social.map(({ Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={15} /></a>)}</div>
        </Wow>
        <Wow delay={0.4}>
          <h3 className="ez-widget-head">Quick Links<span /></h3>
          <ul className="ez-list">
            {[["About us", `${N}/about-us/`], ["Our Team", `${N}/our-team/`], ["Become a Member", `${N}/become-a-member/`], ["NATHEALTH Speaks", `${N}/nathealth-speaks/`], ["Careers", `${N}/careers/`]].map(([l, h]) => (
              <li key={l}><a href={h} target="_blank" rel="noreferrer"><ChevronRight size={14} />{l}</a></li>
            ))}
          </ul>
        </Wow>
        <Wow delay={0.6}>
          <h3 className="ez-widget-head">Contact Us<span /></h3>
          <ul className="ez-icon-area">
            <li><span className="ez-icon"><Phone size={24} /></span><div><p>Call Us</p><span>000000000</span></div></li>
            <li><span className="ez-icon"><Mail size={24} /></span><div><p>Email Us</p><a href="mailto:secretariat@nathealth.co.in">secretariat@nathealth.co.in</a></div></li>
          </ul>
        </Wow>
        <Wow delay={0.8}>
          <h3 className="ez-widget-head">Recent News<span /></h3>
          <ul className="ez-recent">
            {news.slice(0, 2).map((n) => (
              <li key={n.title}>
                <img src={n.img} alt="" loading="lazy" />
                <div><p><CalendarDays size={14} /> {n.day} {n.mon}, 2025</p><h4><a href={NEWS_HREF} target="_blank" rel="noreferrer">{n.title}</a></h4></div>
              </li>
            ))}
          </ul>
        </Wow>
      </div>
      <div className="ez-footer-bottom">
        <div className="ez-container">
          <p>©2026 Healthcare Federation of India. All rights reserved.</p>
          <ul>
            <li><a href={`${N}/contact-us/`} target="_blank" rel="noreferrer">Contact us</a></li>
            <li><a href={`${N}/ucpmp/`} target="_blank" rel="noreferrer">UCPMP</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function TopBar() {
  return (
    <div className="ez-topbar">
      <ul>
        <li><MapPin size={15} />K.G. Marg, New Delhi</li><li className="ez-sep" />
        <li><Phone size={15} />000000000</li><li className="ez-sep" />
        <li><Mail size={15} /><a href="mailto:secretariat@nathealth.co.in">secretariat@nathealth.co.in</a></li>
      </ul>
      <ul>
        <li>Healthcare Federation of India</li><li className="ez-sep" />
        <li className="ez-topbar-social">{social.map(({ Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={14} /></a>)}</li>
      </ul>
    </div>
  );
}

export function Cta() {
  return (
    <section className="ez-cta" style={{ backgroundImage: `url(${IMG}/panel-wide.webp)` }}>
      <div className="ez-container ez-cta-wrapper">
        <Scrub text="Subscribe to NATHEALTH for regular updates" o0={0.3} x0={-7} start="92%" className="ez-cta-title" />
        {/* shortcut: not wired to a mailing service; hook up before launch. */}
        <motion.form initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} onSubmit={(e) => e.preventDefault()}>
          <input type="email" required placeholder="Email Address" aria-label="Email address" />
          <button type="submit" className="ez-btn">Subscribe Now</button>
        </motion.form>
      </div>
    </section>
  );
}

// Inner-page banner (template breadcrumb-wrapper): page title over a dimmed summit photo, with Home > Page.
export function Breadcrumb({ title, img = "hero-hall" }: { title: string; img?: string }) {
  return (
    <section className="ez-breadcrumb" style={{ backgroundImage: `url(${IMG}/${img}.webp)` }}>
      <div className="ez-container">
        <motion.div className="ez-page-heading" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9 }}>
          <h1>{title}</h1>
          <ul><li><a href="/v7">Home</a></li><li aria-hidden><ArrowRight size={16} /></li><li>{title}</li></ul>
        </motion.div>
      </div>
    </section>
  );
}

// Page frame for every /v7 page: preloader, cursor, header, newsletter CTA and footer.
// inner: the template's inner-page header (transparent over the breadcrumb, no top bar) instead of the home pill header
export function V7Frame({ children, cta = true, inner = false }: { children: React.ReactNode; cta?: boolean; inner?: boolean }) {
  return (
    <Shell className={`v5-violet v7${inner ? " v7-inner" : ""}`} nav={nav} topBar={inner ? undefined : <TopBar />} footer={<Footer />}>
      {children}
      {cta && <Cta />}
    </Shell>
  );
}
