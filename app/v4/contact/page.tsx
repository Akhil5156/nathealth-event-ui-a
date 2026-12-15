"use client";

import { useState } from "react";
import { Globe, Mail, MapPin, Send, Youtube } from "lucide-react";
import { Head, PageBanner, REGISTER, Reveal, Shell } from "../shared";

// Template contact.html: contact details beside a map, then a contact form.
const info = [
  { Icon: Globe, label: "Website", lines: [["nathealthindia.org", "https://nathealthindia.org/"]] },
  { Icon: Youtube, label: "NATHEALTH Speaks", lines: [["Watch the video series", "/nathealth-speaks"]] },
  { Icon: MapPin, label: "Our location", lines: [["New Delhi, India", ""]] },
  { Icon: Mail, label: "Write to us", lines: [["secretariat@nathealth.co.in", "mailto:secretariat@nathealth.co.in"]] }
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <Shell>
      <PageBanner title="Contact Us" image="group" />

      <section className="v4-section">
        <div className="v4-wrap v4-two v4-contact-top">
          <div>
            <Head kicker="Get in touch" title="Contact us for *any help*" />
            <Reveal delay={0.1}>
              <p className="v4-lead">Questions about the summit, partnerships or speaking? We&apos;d love to hear from you.</p>
              <div className="v4-contact-info">
                {info.map(({ Icon, label, lines }) => (
                  <div key={label}>
                    <span className="v4-ic"><Icon size={22} /></span>
                    <div>
                      <small>{label}</small>
                      {lines.map(([t, href]) => href ? <a key={t} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{t}</a> : <strong key={t}>{t}</strong>)}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal className="v4-map" delay={0.1}>
            <iframe title="Map of New Delhi" src="https://www.google.com/maps?q=New+Delhi,+India&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </div>
      </section>

      <section className="v4-section pt-0">
        <div className="v4-wrap">
          <Reveal className="v4-form-card">
            <Head center kicker="Send a message" title="Get in *touch*" />
            {sent ? <p className="v4-thanks center">Thanks, we&apos;ll get back to you soon.</p> : (
              // shortcut: the form is not sent anywhere yet; wire it to NATHEALTH's inbox or CRM before launch.
              <form className="v4-form" onSubmit={e => { e.preventDefault(); setSent(true); }}>
                <label>Your name<input name="name" required autoComplete="name" /></label>
                <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
                <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
                <label>Topic
                  <select name="topic" defaultValue="Delegate registration">
                    <option>Delegate registration</option>
                    <option>Partnership & sponsorship</option>
                    <option>Speaking</option>
                    <option>Media</option>
                  </select>
                </label>
                <label className="wide">Message<textarea name="message" rows={5} required /></label>
                <button className="v4-btn v4-btn-lg" type="submit">Submit message <Send size={18} /></button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </Shell>
  );
}
