"use client";

import { Briefcase, Building2, Mail, Phone, User } from "lucide-react";
import { Wow } from "../../v5/V5Page";
import { Breadcrumb, SecTitle, V7Frame, social } from "../shared";

// /v7/contact: the Evenza contact page (evenzax/contact.html) as the public "Show Your Interest" form.
// The RSVP form for invitees is separate and not built yet. Address, email and social links are from nathealthindia.org/contact-us/.
const EMAIL = "secretariat@nathealth.co.in";
const ADDRESS = "Surya Kiran Building, Flat No. 112, 1st Floor, K.G. Marg, New Delhi - 110002";
// The site has no map embed; this is Google Maps' keyless embed searched for the communication address above.
const MAP = `https://maps.google.com/maps?q=${encodeURIComponent("Surya Kiran Building, K.G. Marg, New Delhi 110002")}&z=16&output=embed`;

// shortcut: no form backend, so Send opens the visitor's mail app with the message to the secretariat; wire a backend before launch.
function send(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const v = (k: string) => String(f.get(k) ?? "");
  const body = ["name", "designation", "org", "email", "phone"].map((k) => v(k)).join("\n");
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Interest in the NATHEALTH Summit: ${v("name")}`)}&body=${encodeURIComponent(body)}`;
}

export default function ContactPage() {
  return (
    <V7Frame inner>
      <Breadcrumb title="Show Your Interest" img="speaker" />

      {/* Location */}
      <section className="ez-section">
        <div className="ez-container ez-location">
          <div className="ez-location-left">
            <SecTitle sub="Get In Touch" title="Contact NATHEALTH For Any Help" />
            <Wow delay={0.3}><p className="ez-mt">Questions about membership, our summits or our work with policy makers? Write to the NATHEALTH secretariat or call us.</p></Wow>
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
            <Wow delay={0.2}><p className="ez-reg-address"><span>Registration Address:</span> 1005, Roots Tower, Plot No. 7, Laxmi Nagar District Centre, Delhi - 110092</p></Wow>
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
            <Wow><h3>Show Your Interest</h3></Wow>
            <div className="ez-form-grid">
              <Wow delay={0.2} className="ez-field"><input name="name" required placeholder="Name*" aria-label="Name" /><User size={18} /></Wow>
              <Wow delay={0.4} className="ez-field"><input name="email" type="email" required placeholder="Email*" aria-label="Email" /><Mail size={18} /></Wow>
              <Wow delay={0.3} className="ez-field"><input name="org" required placeholder="Organisation*" aria-label="Organisation" /><Building2 size={18} /></Wow>
              <Wow delay={0.5} className="ez-field"><input name="designation" required placeholder="Designation*" aria-label="Designation" /><Briefcase size={18} /></Wow>
              <Wow delay={0.6} className="ez-field ez-field-wide"><input name="phone" type="tel" required placeholder="Phone* (000000000)" aria-label="Phone" /><Phone size={18} /></Wow>
            </div>
            <Wow delay={0.9} className="ez-center"><button type="submit" className="ez-btn">Submit Interest</button></Wow>
          </form>
        </div>
      </section>
    </V7Frame>
  );
}
