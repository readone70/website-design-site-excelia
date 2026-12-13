import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy", description: "How Excelia Studio handles your information." };

// TODO: review this with your own setup (e.g. if you add analytics or a form service, list it here).
export default function Privacy() {
  return (
    <section className="page-head">
      <div className="wrap legal">
        <div className="mono eyebrow">Privacy</div>
        <h1 style={{ fontSize: "clamp(48px,7vw,96px)" }}>Privacy <span className="accent">policy.</span></h1>
        <p className="lead">Short and plain: I only collect what I need to reply to you and do the work.</p>

        <h2>What I collect</h2>
        <p>When you contact me by email, WhatsApp or a booking link, I receive what you choose to share: usually your name, contact details, company and project information.</p>

        <h2>How I use it</h2>
        <ul>
          <li>To reply to your enquiry and discuss your project or role.</li>
          <li>To deliver and invoice work if we work together.</li>
        </ul>
        <p>I don&apos;t sell or share your information with anyone for marketing.</p>

        <h2>Cookies</h2>
        <p>This site doesn&apos;t use advertising or tracking cookies. Your browser stores a few small preferences (such as whether you dismissed the top banner) that never leave your device.</p>

        <h2>Your rights</h2>
        <p>You can ask me to see, correct or delete any information I hold about you. Email <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>

        <p style={{ marginTop: 40, fontSize: 14, color: "var(--fg-3)" }}>Last updated: December 2026</p>
      </div>
    </section>
  );
}
