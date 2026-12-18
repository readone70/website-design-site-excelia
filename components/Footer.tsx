"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ALL_PAGES, SITE, SOCIALS, bookingHref } from "@/lib/site";

function Clock() {
  const [time, setTime] = useState("—");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: SITE.timezone, timeZoneName: "short" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return <span>{time}</span>;
}

export default function Footer() {
  const onContact = usePathname() === "/contact";
  return (
    <footer className="footer" style={onContact ? { paddingTop: 40 } : undefined}>
      <div className="wrap">
        {!onContact && (
          <>
            <div className="f-top rv">
              <span className="avatar"><Image src="/images/ridwan.png" alt="" width={76} height={76} quality={90} /></span>
              <div className="mono">
                {SITE.owner} · {SITE.name}
                <br />
                <span style={{ color: "#c9c9cf" }}>Usually replies within a day</span>
              </div>
            </div>
            <h2 className="rv">
              Let&apos;s create
              <br />
              something <em>great.</em>
            </h2>
            <p className="f-promise rv">
              <b>Tell me what you&apos;re building.</b> Within a day I&apos;ll come back with the right scope, a realistic timeline and clear next steps. No pressure, no jargon.
            </p>
            <div className="f-line">
              <Link className="big-cta magnetic" href="/contact">
                Get in
                <br />
                touch →
              </Link>
            </div>
            <div className="f-pills rv">
              <a className="btn" href={bookingHref()} target="_blank" rel="noopener" style={{ background: "#fff", color: "var(--ink)", borderColor: "#fff" }}>Book a call →</a>
              <a className="btn" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a className="btn" href={SITE.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
            </div>
          </>
        )}
        <div className="f-bottom" style={onContact ? { marginTop: 0, borderTop: 0 } : undefined}>
          <div>
            <span className="mono">Studio</span>
            <span>© {new Date().getFullYear()} {SITE.name}</span>
          </div>
          <div>
            <span className="mono">Local time</span>
            <Clock />
          </div>
          <div>
            <span className="mono">Pages</span>
            <div className="links">
              {ALL_PAGES.map((p) => (
                <Link key={p.href} href={p.href}>{p.label}</Link>
              ))}
            </div>
          </div>
          <div>
            <span className="mono">Socials</span>
            <div className="links">
              {SOCIALS.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener">{s.label}</a>)}
            </div>
            <Link href="/privacy" style={{ fontSize: 13, color: "var(--footer-dim)", marginTop: 6 }}>Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
