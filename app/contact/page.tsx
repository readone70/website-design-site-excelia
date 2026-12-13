import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { SITE, bookingHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Excelia Studio, or reach Ridwan about a design role.",
};

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="mono rv" style={{ display: "inline-flex", alignItems: "center", gap: 10 }}><span className="dot" />Taking new projects &amp; open to roles</div>
          <h1 className="rv">Let&apos;s <span className="accent">talk.</span></h1>
          <p className="lead rv">Tell me a little about what you need. I usually reply within a day.</p>
        </div>
      </section>
      <section style={{ paddingBottom: "clamp(60px,8vw,120px)" }}>
        <div className="wrap contact-grid">
          <div className="contact-cards">
            {SITE.booking && <a className="ccard rv" href={bookingHref()} target="_blank" rel="noopener"><div><small>Free · 30 minutes</small><b>Book a discovery call</b></div><span className="go">→</span></a>}
            <a className="ccard rv" href={SITE.whatsapp} target="_blank" rel="noopener"><div><small>Fastest reply</small><b>Chat on WhatsApp</b></div><span className="go">→</span></a>
            <a className="ccard rv" href={`mailto:${SITE.email}`}><div><small>Email</small><b>{SITE.email}</b></div><span className="go">→</span></a>
            <a className="ccard rv" href={SITE.linkedin} target="_blank" rel="noopener"><div><small>Hiring?</small><b>View my LinkedIn</b></div><span className="go">↗</span></a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
