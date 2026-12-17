"use client";

import { Briefcase, Building2, Mail, Phone, User } from "lucide-react";
import { useState } from "react";
import { Wow } from "../../v5/V5Page";
import { SUMMIT } from "../data";
import { EMAIL, submit, type FormState } from "../submit";
import { Breadcrumb, SecTitle, V7Frame, social } from "../shared";

// /v7/contact: the Evenza contact page (evenzax/contact.html) as the public "Show Your Interest" form.
// The RSVP form for invitees is separate and not built yet. Address, email and social links are from nathealthindia.org/contact-us/.
const ADDRESS = "Surya Kiran Building, Flat No. 112, 1st Floor, K.G. Marg, New Delhi - 110002";
// The site has no map embed; this is Google Maps' keyless embed searched for the communication address above.
const MAP = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&z=16&output=embed`;

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");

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
    <V7Frame inner>
      <Breadcrumb title="Show Your Interest" img="podium" />

      {/* Location */}
      <section className="ez-section">
        <div className="ez-container ez-location">
          <div className="ez-location-left">
            <SecTitle sub="Show Your Interest" title="Be Part of the 2027 Annual Summit" />
            <Wow delay={0.3}><p className="ez-mt">Attend, speak at or sponsor the 13th Annual Arogya Bharat Summit. Fill in the form below, or write to the NATHEALTH secretariat.</p></Wow>
            <div className="ez-contact-list">
              <ul>
                <li><Wow><span>Call Us:</span><p>000000000</p></Wow></li>
                <li><Wow><span>Our Social:</span><div className="ez-contact-social">{social.map(({ Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={15} /></a>)}</div></Wow></li>
              </ul>
              <ul>
                <li><Wow><span>Our Location:</span><p>{ADDRESS}</p></Wow></li>
                <li><Wow><span>Our Email:</span><p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p></Wow></li>
              </ul>
            </div>
          </div>
          <Wow delay={0.3} className="ez-map">
            <iframe src={MAP} title="Map of the NATHEALTH office, K.G. Marg, New Delhi" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Wow>
        </div>
      </section>

      {/* Public interest form */}
      <section className="ez-section ez-pt-0">
        <div className="ez-container">
          <form className="ez-form-box" onSubmit={send}>
            <Wow><h3>Show Your Interest in the 2027 Summit</h3></Wow>
            <div className="ez-form-grid">
              <Wow delay={0.2} className="ez-field"><input name="name" required placeholder="Name*" aria-label="Name" /><User size={18} /></Wow>
              <Wow delay={0.4} className="ez-field"><input name="email" type="email" required placeholder="Email*" aria-label="Email" /><Mail size={18} /></Wow>
              <Wow delay={0.3} className="ez-field"><input name="organisation" required placeholder="Organisation*" aria-label="Organisation" /><Building2 size={18} /></Wow>
              <Wow delay={0.5} className="ez-field"><input name="designation" required placeholder="Designation*" aria-label="Designation" /><Briefcase size={18} /></Wow>
              <Wow delay={0.6} className="ez-field ez-field-wide"><input name="phone" type="tel" required placeholder="Phone* (000000000)" aria-label="Phone" /><Phone size={18} /></Wow>
            </div>
            <Wow delay={0.9} className="ez-center"><button type="submit" className="ez-btn" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Submit Interest"}</button></Wow>
            <p className="ez-form-note" role="status">
              {state === "sent" && "Thank you. The NATHEALTH secretariat will write to you as the summit details are confirmed."}
              {state === "mail" && "Your email app has opened with the details filled in. Press send there to finish."}
              {state === "error" && `That did not go through. Please try again, or write to ${EMAIL}.`}
            </p>
          </form>
        </div>
      </section>
    </V7Frame>
  );
}
