"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Building2, Mail, Phone, User, X } from "lucide-react";
import { SUMMIT } from "./data";
import { EMAIL, submit, type FormState } from "./submit";

// "Show Interest" as a pop-up on the one-page landing (user, 2026-12-29), so visitors do not leave the page. Same fields and the same
// submit helper as the /v7/contact page, which stays for the inner pages.
export function InterestModal({ onClose }: { onClose: () => void }) {
  const [state, setState] = useState<FormState>("idle");
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.documentElement.style.overflow = ""; };
  }, [onClose]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
    setState("sending");
    const result = await submit(`Interest in the ${SUMMIT.name}: ${data.name}`, data);
    if (result === "sent") form.reset();
    setState(result);
  }

  return (
    <motion.div className="ez-interest-wrap" role="dialog" aria-modal aria-labelledby="ez-interest-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose} data-lenis-prevent>
      <motion.div className="ez-interest" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="ez-interest-x" aria-label="Close" onClick={onClose}><X size={20} /></button>
        {state === "sent" ? (
          <div className="ez-interest-done">
            <h3 id="ez-interest-title">Thank you</h3>
            <p>The NATHEALTH secretariat will write to you as the summit details are confirmed.</p>
            <button type="button" className="ez-btn" onClick={onClose}>Close</button>
          </div>
        ) : (
          <form onSubmit={send}>
            <p className="ez-interest-eyebrow">13th Annual Arogya Bharat Summit · 12–13 April 2027</p>
            <h3 id="ez-interest-title">Show Your Interest</h3>
            <p className="ez-interest-lead">Attend, speak at or sponsor the summit. Tell us who you are and the NATHEALTH secretariat will be in touch.</p>
            <div className="ez-form-grid">
              <div className="ez-field"><input name="name" required placeholder="Name*" aria-label="Name" autoFocus autoComplete="name" /><User size={18} /></div>
              <div className="ez-field"><input name="email" type="email" required placeholder="Email*" aria-label="Email" autoComplete="email" /><Mail size={18} /></div>
              <div className="ez-field"><input name="organisation" required placeholder="Organisation*" aria-label="Organisation" autoComplete="organization" /><Building2 size={18} /></div>
              <div className="ez-field"><input name="designation" required placeholder="Designation*" aria-label="Designation" autoComplete="organization-title" /><Briefcase size={18} /></div>
              <div className="ez-field ez-field-wide"><input name="phone" type="tel" required placeholder="Phone*" aria-label="Phone" autoComplete="tel" /><Phone size={18} /></div>
            </div>
            <button type="submit" className="ez-btn ez-interest-submit" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Submit Interest"}</button>
            <p className="ez-form-note" role="status">
              {state === "mail" && "Your email app has opened with the details filled in. Press send there to finish."}
              {state === "error" && `That did not go through. Please try again, or write to ${EMAIL}.`}
            </p>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
