"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUpRight, Mail, MapPin, Menu, Phone, Search, X } from "lucide-react";
import { INTEREST, SUMMIT, SUMMIT_LOGO, events, faqs } from "./data";
import { InterestModal } from "./InterestModal";
import { social } from "./social";

// Evenza headers. Home: contact bar plus white pill menu (index.html). Inner pages: transparent over the banner with a full-width
// hairline (header-2 header-inner). Both use the template's wide header containers (1536 and 1621px), not the 1320px body width.
export const nav = [["Home", "/"], ["About Us", "/v7/about"], ["Speakers", "/v7/speakers"], ["Events", "/v7/event"]];
// On the one-page landing (`onePage`) the same four items scroll to their section instead of opening another page (user, 2026-12-29).
// "Events" goes to the previous-summits highlights.
const onePageNav = [["Home", "#top"], ["About Us", "#about"], ["Speakers", "#speakers"], ["Events", "#events"]];
const ADDRESS = "Surya Kiran Building, Flat No. 112, 1st Floor, K.G. Marg, New Delhi - 110002";
const EMAIL = "secretariat@nathealth.co.in";

const index: [string, string, string][] = [
  ...nav.map(([l, h]) => [l, "Page", h] as [string, string, string]),
  ["Show Interest", "Page", INTEREST], ["News", "Page", "/v7/news"], ["Sponsors", "Section", "/#sponsors"], ["One NATHEALTH Community", "Section", "/v7#community"],
  ...faqs.map((f) => [f.q, "FAQ", "/#faq"] as [string, string, string]),
  ...Object.entries(events).flatMap(([y, list]) => list.map((e) => [`${e.title} (${y})`, "Event", "/v7/event"] as [string, string, string]))
];

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => input.current?.focus(), []);
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? index.filter(([l]) => l.toLowerCase().includes(t)).slice(0, 7) : index.slice(0, 5);
  }, [q]);
  return (
    <motion.div className="ez-search" role="dialog" aria-modal aria-label="Search" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose} data-lenis-prevent>
      <motion.div className="ez-search-box" initial={{ y: -40 }} animate={{ y: 0 }} exit={{ y: -40 }} onClick={(e) => e.stopPropagation()}>
        <div className="ez-search-field">
          <Search size={22} />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search events, questions" aria-label="Search this site" />
          <button type="button" aria-label="Close search" onClick={onClose}><X size={22} /></button>
        </div>
        <ul>{hits.map(([l, k, h]) => <li key={k + l}><Link href={h} onClick={onClose}><span>{l}</span><em>{k}</em></Link></li>)}</ul>
        {!hits.length && <p>Nothing found for &ldquo;{q}&rdquo;.</p>}
      </motion.div>
    </motion.div>
  );
}

// home: the landing page the logo and "Home" point to (/ by default). topbar: the address, phone and email in the strip above the home header (off on the main page, which keeps only the social icons).
export function SiteHeader({ inner, sticky, home = "/", topbar = true, onePage = false }: { inner: boolean; sticky: boolean; home?: string; topbar?: boolean; onePage?: boolean }) {
  const [open, setOpen] = useState<"menu" | "search" | "interest" | null>(null);
  const path = usePathname();
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [open]);
  // On the one-page landing every "Show Interest" link (header, menu, search results, footer) opens the form as a pop-up instead of the /v7/contact page.
  useEffect(() => {
    if (!onePage) return;
    const intercept = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.(`a[href="${INTEREST}"]`);
      if (!a) return;
      e.preventDefault(); e.stopPropagation();
      setOpen("interest");
    };
    document.addEventListener("click", intercept, true);
    return () => document.removeEventListener("click", intercept, true);
  }, [onePage]);
  const lenis = useLenis();
  const [here, setHere] = useState("#top");
  const links = onePage ? onePageNav : nav.map(([l, h]) => [l, h === "/" ? home : h]);
  const active = (h: string) => (onePage ? h === here : h === home ? path === h : path.startsWith(h));
  // highlight the section in view
  useEffect(() => {
    if (!onePage) return;
    const ids = onePageNav.map(([, h]) => h.slice(1));
    const on = () => {
      const line = window.innerHeight * 0.35;
      let cur = "#top", best = -Infinity;
      for (const id of ids.slice(1)) { const t = document.getElementById(id)?.getBoundingClientRect().top; if (t !== undefined && t <= line && t > best) { best = t; cur = `#${id}`; } }
      setHere(cur);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [onePage]);
  const go = (e: React.MouseEvent, h: string) => {
    setOpen(null);
    if (!onePage || !h.startsWith("#")) return;
    const el = document.querySelector(h);
    if (!el) return;
    e.preventDefault();
    window.history.replaceState(null, "", h === "#top" ? window.location.pathname : h);
    if (lenis) lenis.scrollTo(h === "#top" ? 0 : (el as HTMLElement), { offset: h === "#top" ? 0 : -72 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className={`ez-header${inner ? " inner" : ""}${sticky ? " sticky" : ""}${topbar ? "" : " no-topbar"}`}>
        {!inner && !sticky && (
          <div className="ez-header-wrap ez-topbar">
            {topbar && (
              <ul>
                <li><MapPin size={15} />{ADDRESS}</li><li className="ez-sep" />
                <li><Phone size={15} />000000000</li><li className="ez-sep" />
                <li><Mail size={15} /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              </ul>
            )}
            <ul className="ez-topbar-right"><li className="ez-topbar-social">{social.map(({ Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={14} /></a>)}</li></ul>
          </div>
        )}
        <div className="ez-header-wrap ez-header-bar">
          <Link href={home} className="ez-logo"><img src={SUMMIT_LOGO} alt={`${SUMMIT.name}, NATHEALTH`} width={1587} height={788} /></Link>
          <nav className="ez-nav" aria-label="Main">{links.map(([l, h]) => <a key={h} href={h} onClick={(e) => go(e, h)} className={active(h) ? "active" : ""} aria-current={active(h) ? (onePage ? "location" : "page") : undefined}>{l}</a>)}</nav>
          <div className="ez-header-right">
            <button type="button" className="ez-round" aria-label="Search" onClick={() => setOpen("search")}><Search size={18} /></button>
            <Link href={INTEREST} className="ez-btn ez-header-btn">Show Interest<ArrowUpRight size={16} /></Link>
            <button type="button" className="ez-round ez-burger" aria-label="Open menu" aria-expanded={open === "menu"} onClick={() => setOpen("menu")}><Menu size={20} /></button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open === "search" && <SearchPanel key="s" onClose={() => setOpen(null)} />}
        {open === "interest" && <InterestModal key="i" onClose={() => setOpen(null)} />}
        {open === "menu" && (
          <motion.div key="m" className="ez-offcanvas-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={() => setOpen(null)} data-lenis-prevent>
            <motion.aside className="ez-offcanvas" role="dialog" aria-modal aria-label="Menu" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.45, ease: [0.645, 0.045, 0.355, 1] }} onClick={(e) => e.stopPropagation()}>
              <div className="ez-offcanvas-top">
                <img src={SUMMIT_LOGO} alt={`${SUMMIT.name}, NATHEALTH`} width={1587} height={788} />
                <button type="button" className="ez-round" aria-label="Close menu" onClick={() => setOpen(null)}><X size={20} /></button>
              </div>
              <nav aria-label="Mobile">{links.map(([l, h]) => <a key={h} href={h} onClick={(e) => go(e, h)} className={active(h) ? "active" : ""}>{l}</a>)}</nav>
              <Link href={INTEREST} className="ez-btn">Show Interest<ArrowUpRight size={16} /></Link>
              <ul>
                <li><MapPin size={18} /><span>{ADDRESS}</span></li>
                <li><Mail size={18} /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              </ul>
              <div className="ez-offcanvas-social">{social.map(({ Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={16} /></a>)}</div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
